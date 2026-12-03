import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const ROOT = path.resolve(__dirname, '..');
const SAMPLES_DIR = path.join(ROOT, 'docs', 'feeds', 'samples');
const USER_AGENT = process.env.SEC_USER_AGENT || 'RegPulseOpenData/2.0 (ops@regpulse.io)';

function sanitizeCsvCell(val) {
  if (val === null || val === undefined) return '';
  if (typeof val === 'number' || typeof val === 'boolean') return String(val);
  let str = String(val).replace(/\r\n/g, ' ').replace(/[\r\n]+/g, ' ').trim();
  if (/^[=+\-@]/.test(str) && !/^-\d+(\.\d+)?$/.test(str)) {
    str = `'${str}`;
  }
  return str;
}

function toCsv(rows, columns) {
  const escapeField = (raw) => {
    const s = sanitizeCsvCell(raw);
    return /[",\n]/.test(s) ? `"${s.replace(/"/g, '""')}"` : s;
  };
  const header = columns.map(escapeField).join(',');
  const body = rows.map((r) => columns.map((c) => escapeField(r[c])).join(','));
  return '\uFEFF' + [header, ...body].join('\r\n') + '\r\n';
}

function maskRows(rows, unlockedCount, maskedCols) {
  const maskSet = new Set(maskedCols);
  return rows.map((r, i) => {
    if (i < unlockedCount) return { ...r };
    const copy = { ...r };
    for (const c of maskSet) {
      if (copy[c]) copy[c] = '[Pro Feed — Unlock Full Daily CSV]';
    }
    return copy;
  });
}

function xmlTag(xml, tag) {
  const m = xml.match(new RegExp(`<${tag}[^>]*>([\\s\\S]*?)<\\/${tag}>`, 'i'));
  return m ? m[1].replace(/<[^>]+>/g, '').trim() : '';
}

async function fetchJson(url, opts = {}) {
  const res = await fetch(url, {
    ...opts,
    headers: { 'User-Agent': USER_AGENT, ...(opts.headers || {}) },
    signal: AbortSignal.timeout(20000)
  });
  if (!res.ok) throw new Error(`HTTP ${res.status} for ${url}`);
  return res.json();
}

async function fetchText(url) {
  const res = await fetch(url, {
    headers: { 'User-Agent': USER_AGENT },
    signal: AbortSignal.timeout(20000)
  });
  if (!res.ok) throw new Error(`HTTP ${res.status} for ${url}`);
  return res.text();
}

async function buildVentureSample(editionDate) {
  const startDt = new Date(Date.now() - 6 * 86400 * 1000).toISOString().slice(0, 10);
  const idxUrl = `https://efts.sec.gov/LATEST/search-index?forms=D&startdt=${startDt}&enddt=${editionDate}&from=0&size=85`;
  const idx = await fetchJson(idxUrl);
  const hits = idx?.hits?.hits || [];
  const rows = [];

  for (const h of hits) {
    if (rows.length >= 30) break;
    const src = h._source || {};
    if (String(src.form || '') !== 'D') continue;
    const cik = String((src.ciks || [])[0] || '').padStart(10, '0');
    const cikInt = cik.replace(/^0+/, '');
    const acc = String(h._id || '').split(':')[0];
    const accClean = acc.replace(/-/g, '');
    if (!cikInt || !accClean) continue;

    try {
      await new Promise((r) => setTimeout(r, 140));
      const xml = await fetchText(`https://www.sec.gov/Archives/edgar/data/${cikInt}/${accClean}/primary_doc.xml`);
      const industryGroup = xmlTag(xml, 'industryGroupType');
      if (/Pooled Investment Fund/i.test(industryGroup) || /<investmentFundInfo>/i.test(xml)) continue;

      const sold = Number(xmlTag(xml, 'totalAmountSold') || 0);
      if (sold < 250000) continue;
      const offering = Number(xmlTag(xml, 'totalOfferingAmount') || sold || 0);
      const companyName = xmlTag(xml, 'entityName');
      const phone = xmlTag(xml, 'issuerPhoneNumber');
      const city = xmlTag(xml, 'city');
      const state = xmlTag(xml, 'stateOrCountry');
      const street1 = xmlTag(xml, 'street1');
      const entityType = xmlTag(xml, 'entityType');
      const yearInc = xmlTag(xml, 'yearOfInc') || '';
      const investors = Number(xmlTag(xml, 'totalNumberAlreadyInvested') || 0);

      const personBlock = (xml.match(/<relatedPersonInfo>([\s\S]*?)<\/relatedPersonInfo>/i) || [])[1] || '';
      const firstName = xmlTag(personBlock, 'firstName');
      const lastName = xmlTag(personBlock, 'lastName');
      const execName = [firstName, lastName].filter(Boolean).join(' ').trim();
      const execTitle = xmlTag(personBlock, 'relationshipClarification') || xmlTag(personBlock, 'relationship');

      const pct = offering > 0 ? Math.round((sold / offering) * 1000) / 10 : 100;
      const score = Math.min(100, 55 + (sold >= 2000000 ? 20 : 10) + (phone ? 15 : 0) + (execName ? 10 : 0));

      rows.push({
        'Filing Date': src.file_date || editionDate,
        'Lead Tier': score >= 80 ? 'HOT' : 'WARM',
        'Lead Score': score,
        'Company Name': companyName,
        'Industry': industryGroup || 'Operating Business',
        'Amount Sold ($)': sold,
        'Offering Total ($)': offering,
        '% Filled': pct,
        'Investors': investors,
        'Executive Contact': execName,
        'Executive Title': execTitle,
        'Direct Phone': phone,
        'City': city,
        'State': state,
        'Full Street Address': [street1, city, state].filter(Boolean).join(', '),
        'Entity Type': entityType,
        'Year Inc': yearInc,
        'SEC EIN': '',
        'CIK': cik,
        'Accession Number': acc,
        'EDGAR Filing URL': `https://www.sec.gov/Archives/edgar/data/${cikInt}/${accClean}/${acc}-index.htm`
      });
    } catch {
      // skip transient filing fetch failure
    }
  }

  rows.sort((a, b) => b['Lead Score'] - a['Lead Score'] || b['Amount Sold ($)'] - a['Amount Sold ($)']);
  return rows;
}

async function buildGovconSample(editionDate) {
  const minEnd = new Date(Date.now() + 30 * 86400 * 1000).toISOString().slice(0, 10);
  const maxEnd = new Date(Date.now() + 270 * 86400 * 1000).toISOString().slice(0, 10);
  const data = await fetchJson('https://api.usaspending.gov/api/v2/search/spending_by_award/', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({
      fields: [
        'Award ID',
        'Recipient Name',
        'Recipient UEI',
        'Award Amount',
        'Awarding Agency',
        'Awarding Sub Agency',
        'End Date',
        'NAICS Code',
        'NAICS Description',
        'Product or Service Code',
        'Place of Performance State Code',
        'Description',
        'generated_internal_id'
      ],
      filters: {
        award_type_codes: ['A', 'B', 'C', 'D'],
        time_period: [{ start_date: '2022-01-01', end_date: maxEnd }],
        award_amounts: [{ lower_bound: 100000 }]
      },
      limit: 60,
      page: 1,
      sort: 'Award Amount',
      order: 'desc'
    })
  });

  const rows = [];
  for (const r of data?.results || []) {
    const end = String(r['End Date'] || '');
    if (!end || end < minEnd || end > maxEnd) continue;
    const days = Math.max(1, Math.round((Date.parse(end) - Date.parse(editionDate)) / 86400000));
    const val = Math.round(Number(r['Award Amount'] || 0));
    const internalId = r.generated_internal_id || '';
    rows.push({
      'End Date': end,
      'Days Until Expiration': days,
      'Priority Tier': days <= 120 ? 'HIGH' : 'MEDIUM',
      'Priority Score': days <= 120 ? 92 : 78,
      'Contract Value ($)': val,
      'Incumbent Vendor': r['Recipient Name'] || '',
      'Incumbent UEI': r['Recipient UEI'] || '',
      'Agency': r['Awarding Agency'] || '',
      'Sub-Agency / Office': r['Awarding Sub Agency'] || '',
      'NAICS Code': r['NAICS Code'] || '',
      'NAICS Description': r['NAICS Description'] || '',
      'PSC Code': r['Product or Service Code'] || '',
      'State': r['Place of Performance State Code'] || '',
      'Award ID': r['Award ID'] || '',
      'Contract Description': r['Description'] || '',
      'USAspending URL': internalId ? `https://www.usaspending.gov/award/${internalId}` : 'https://www.usaspending.gov'
    });
    if (rows.length >= 30) break;
  }
  return rows;
}

async function build8kSample(editionDate) {
  const startDt = new Date(Date.now() - 14 * 86400 * 1000).toISOString().slice(0, 10);
  const idx = await fetchJson(
    `https://efts.sec.gov/LATEST/search-index?forms=8-K&startdt=${startDt}&enddt=${editionDate}&from=0&size=80`
  );
  const rows = [];
  for (const h of idx?.hits?.hits || []) {
    const src = h._source || {};
    const items = Array.isArray(src.items) ? src.items : [];
    const targetItems = items.filter((i) => ['1.05', '1.01', '2.01', '5.02', '2.05', '4.02'].includes(String(i)));
    if (targetItems.length === 0) continue;

    const rawName = (src.display_names || [])[0] || 'Public Issuer';
    const tickerMatch = rawName.match(/\(([A-Z]{1,5})\)/);
    const companyName = rawName.replace(/\s*\([^)]*\)\s*/g, ' ').trim();
    const cik = String((src.ciks || [])[0] || '').padStart(10, '0');
    const cikInt = cik.replace(/^0+/, '');
    const acc = String(h._id || '').split(':')[0];
    const accClean = acc.replace(/-/g, '');

    let cat = 'EXECUTIVE_TURNOVER';
    let angle = 'Executive search, interim leadership & enterprise GTM re-engagement';
    if (targetItems.includes('1.05')) {
      cat = 'CYBERSECURITY_BREACH';
      angle = 'Incident response, digital forensics, cyber insurance & CISO advisory';
    } else if (targetItems.includes('1.01') || targetItems.includes('2.01')) {
      cat = 'MA_DEFINITIVE_DEAL';
      angle = 'Post-merger integration, cloud consolidation & transaction advisory';
    }

    rows.push({
      'Filing Date': src.file_date || editionDate,
      'Severity Tier': cat === 'CYBERSECURITY_BREACH' ? 'CRITICAL' : 'HIGH',
      'Materiality Score': cat === 'CYBERSECURITY_BREACH' ? 95 : 84,
      'Ticker': tickerMatch ? tickerMatch[1] : '',
      'Company Name': companyName,
      'Primary Category': cat,
      '8-K Items': targetItems.join('; '),
      'Item Labels': targetItems.join(', '),
      'Location': (src.biz_locations || [])[0] || '',
      'SIC': (src.sics || [])[0] || '',
      'Outreach Angle': angle,
      'CIK': cik,
      'Accession Number': acc,
      'EDGAR Filing URL': `https://www.sec.gov/Archives/edgar/data/${cikInt}/${accClean}/${acc}-index.htm`,
      'Primary Doc URL': `https://www.sec.gov/Archives/edgar/data/${cikInt}/${accClean}/${acc}-index.htm`
    });
    if (rows.length >= 30) break;
  }
  return rows;
}

async function main() {
  const editionDate = new Date().toISOString().slice(0, 10);
  fs.mkdirSync(SAMPLES_DIR, { recursive: true });

  const [ventureRaw, govconRaw, eventRaw] = await Promise.all([
    buildVentureSample(editionDate),
    buildGovconSample(editionDate),
    build8kSample(editionDate)
  ]);

  if (ventureRaw.length === 0 && govconRaw.length === 0) {
    console.warn('[refresh_b2b_feeds] Upstream returned 0 rows; keeping existing sample snapshot.');
    return;
  }

  const ventureCols = Object.keys(ventureRaw[0] || {});
  const govconCols = Object.keys(govconRaw[0] || {});
  const eventCols = Object.keys(eventRaw[0] || {});

  const ventureMasked = maskRows(ventureRaw, 10, [
    'Executive Contact',
    'Executive Title',
    'Direct Phone',
    'Full Street Address',
    'SEC EIN'
  ]);
  const govconMasked = maskRows(govconRaw, 10, ['Incumbent UEI', 'Sub-Agency / Office', 'Award ID']);
  const eventMasked = maskRows(eventRaw, 10, ['Outreach Angle', 'Primary Doc URL']);

  if (ventureMasked.length > 0) {
    fs.writeFileSync(path.join(SAMPLES_DIR, 'venture-radar-sec-form-d-sample.csv'), toCsv(ventureMasked, ventureCols));
  }
  if (govconMasked.length > 0) {
    fs.writeFileSync(path.join(SAMPLES_DIR, 'recompete-radar-govcon-sample.csv'), toCsv(govconMasked, govconCols));
  }
  if (eventMasked.length > 0) {
    fs.writeFileSync(path.join(SAMPLES_DIR, 'event-radar-sec-8k-sample.csv'), toCsv(eventMasked, eventCols));
  }

  const totalVentureUsd = ventureRaw.reduce((s, r) => s + Number(r['Amount Sold ($)'] || 0), 0);
  const phonesCount = ventureRaw.filter((r) => Boolean(r['Direct Phone'])).length;
  const totalGovconUsd = govconRaw.reduce((s, r) => s + Number(r['Contract Value ($)'] || 0), 0);
  const cyberOrMaCount = eventRaw.filter((r) => /1\.05|1\.01|2\.01/.test(r['8-K Items'])).length;

  const preview = {
    editionDate,
    generatedAt: new Date().toISOString(),
    feeds: {
      venture_radar: {
        title: 'VentureRadar — Newly Funded US Operating Startups (SEC Form D)',
        shortTitle: 'VentureRadar (SEC Form D)',
        priceMonthlyUsd: 49,
        apifyActorUrl: 'https://apify.com/desastreger/sec-form-d-funding-leads',
        unlockedSampleRows: 10,
        sampleCsvFilename: 'venture-radar-sec-form-d-sample.csv',
        stats: {
          rowCount: ventureMasked.length,
          totalCapitalSoldUsd: totalVentureUsd,
          directPhonesCount: phonesCount
        },
        columns: ventureCols,
        rows: ventureMasked
      },
      recompete_radar: {
        title: 'RecompeteRadar — Expiring US Federal Contracts (90–365 Day Pipeline)',
        shortTitle: 'RecompeteRadar (GovCon)',
        priceMonthlyUsd: 79,
        apifyActorUrl: 'https://apify.com/desastreger/federal-govcon-recompete-radar',
        unlockedSampleRows: 10,
        sampleCsvFilename: 'recompete-radar-govcon-sample.csv',
        stats: {
          rowCount: govconMasked.length,
          totalExpiringValueUsd: totalGovconUsd
        },
        columns: govconCols,
        rows: govconMasked
      },
      event_radar: {
        title: 'EventRadar — SEC Form 8-K Cyber Breaches, M&A & C-Suite Turnover',
        shortTitle: 'EventRadar (SEC 8-K)',
        priceMonthlyUsd: 49,
        apifyActorUrl: 'https://apify.com/desastreger/sec-8k-material-events-cyber-ma-radar',
        unlockedSampleRows: 10,
        sampleCsvFilename: 'event-radar-sec-8k-sample.csv',
        stats: {
          rowCount: eventMasked.length,
          cyberOrMaCount
        },
        columns: eventCols,
        rows: eventMasked
      }
    }
  };

  fs.writeFileSync(path.join(SAMPLES_DIR, 'live_feeds_preview.json'), JSON.stringify(preview, null, 2) + '\n');
  console.log(`[refresh_b2b_feeds] Updated samples (${ventureMasked.length} Form D, ${govconMasked.length} GovCon, ${eventMasked.length} 8-K).`);
}

main().catch((err) => {
  console.error('[refresh_b2b_feeds:warn]', err.message);
  process.exit(0);
});
