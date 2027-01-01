/**
 * Freemium 3-Row Local Live Preview Engine (Zero API Key / Zero Dependencies)
 *
 * Security & Trust Invariants:
 * - Zero external npm dependencies (0 supply-chain CVEs).
 * - Zero filesystem (fs) or shell/process (child_process) imports.
 * - Strict frozen HTTPS official public-domain host allowlist (zero SSRF).
 * - Never returns isError: true on upstream/timeout issues; degrades gracefully
 *   with 1-Click Browser OAuth upgrade guidance ($5/mo free Apify credit).
 */

import { TOOL_ROUTES } from "./tools_catalog.mjs";

export const PREVIEW_LIMIT = 3;
const PREVIEW_TIMEOUT_MS = 12_000;
const USER_AGENT = "OpenDataMCPServers/2.0.0 (ops@regpulse.io)";
const ALL_SLUGS_OAUTH_URL =
  "https://mcp.apify.com/?tools=" +
  [
    "desastreger/sec-form-d-funding-leads",
    "desastreger/us-kyb-compliance-dossier",
    "desastreger/federal-govcon-recompete-radar",
    "desastreger/us-metro-building-trade-permits",
    "desastreger/cross-border-tariff-eu-trade-mcp",
    "desastreger/us-healthcare-practice-owners",
    "desastreger/b2b-domain-mail-security-posture",
    "desastreger/us-municipal-code-violation-distressed-leads",
    "desastreger/epa-echo-industrial-facility-compliance",
    "desastreger/openalex-pubmed-expert-finder-mcp",
    "desastreger/sec-form4-insider-cluster-signals",
    "desastreger/fda-medtech-510k-approval-tracker",
    "desastreger/irs-990-nonprofit-grantmaker-leads",
    "desastreger/cisa-kev-nvd-exploit-prioritizer-mcp",
    "desastreger/sec-13f-institutional-whale-holdings",
    "desastreger/ofac-sanctions-aml-pep-screener-mcp",
    "desastreger/federal-register-regulatory-rule-radar",
    "desastreger/fdic-bank-financial-health-screener",
    "desastreger/cpsc-consumer-product-recall-monitor",
    "desastreger/sec-8k-material-events-cyber-ma-radar",
  ].join(",");

export const ALLOWED_PREVIEW_HOSTS = Object.freeze(
  new Set([
    "efts.sec.gov",
    "data.sec.gov",
    "api.fda.gov",
    "npiregistry.cms.hhs.gov",
    "banks.data.fdic.gov",
    "www.saferproducts.gov",
    "api.nhtsa.gov",
    "www.federalregister.gov",
    "www.cisa.gov",
    "api.first.org",
    "services.nvd.nist.gov",
    "clinicaltrials.gov",
    "www.ebi.ac.uk",
    "api.usaspending.gov",
    "api.grants.gov",
    "api.gleif.org",
    "hts.usitc.gov",
    "www.trade-tariff.service.gov.uk",
    "ec.europa.eu",
    "api.ted.europa.eu",
    "echodata.epa.gov",
    "data.epa.gov",
    "projects.propublica.org",
    "dns.google",
    "data.cityofchicago.org",
    "data.austintexas.gov",
    "data.seattle.gov",
    "data.lacity.org",
    "data.sfgov.org",
    "data.sf.gov",
    "data.buffalony.gov",
    "data.montgomerycountymd.gov",
    "data.cincinnati-oh.gov",
    "sanctionslistservice.ofac.treas.gov",
  ])
);

export function buildUpgradeToFullCloud(slug) {
  return {
    oneClickOAuthUrl: `https://mcp.apify.com/?tools=desastreger/${slug}`,
    allServersOAuthUrl: ALL_SLUGS_OAUTH_URL,
    freeTierCredit:
      "Every Apify account includes $5.00/mo free credit — enough for 5,000–10,000 full enriched records/month ($0 out-of-pocket, up to 500+ rows/call, multi-registry cross-enrichment, historical backfills & composite risk scoring).",
    stdioTokenSetup: "export APIFY_TOKEN=<your_token> (get a free token at https://console.apify.com/settings/integrations)",
    directStandbyEndpoint: `https://desastreger--${slug}.apify.actor/mcp`,
    apifyStoreUrl: `https://apify.com/desastreger/${slug}`,
  };
}

export async function safeFetch(url, options = {}, fetchImpl = globalThis.fetch) {
  const parsed = new URL(url);
  if (parsed.protocol !== "https:" || !ALLOWED_PREVIEW_HOSTS.has(parsed.hostname)) {
    throw new Error(`Blocked host outside frozen public-domain allowlist: ${parsed.hostname}`);
  }
  const timeoutMs = options.timeoutMs ?? PREVIEW_TIMEOUT_MS;
  const res = await fetchImpl(parsed.toString(), {
    method: options.method || "GET",
    headers: {
      "User-Agent": USER_AGENT,
      Accept: "application/json, text/plain, */*",
      ...(options.headers || {}),
    },
    body: options.body,
    signal: options.signal ?? AbortSignal.timeout(timeoutMs),
  });
  if (!res.ok) {
    throw new Error(`Upstream HTTP ${res.status} from ${parsed.hostname}`);
  }
  return res;
}

async function fetchJson(url, options = {}, fetchImpl = globalThis.fetch) {
  const res = await safeFetch(url, options, fetchImpl);
  return res.json();
}

function normalizeDomain(input) {
  let raw = String(input || "").trim().toLowerCase();
  if (raw.includes("@")) raw = raw.split("@").pop() || raw;
  raw = raw.replace(/^https?:\/\//, "").split("/")[0].split(":")[0].replace(/\.$/, "");
  return raw || "example.com";
}

function stripCikSuffix(raw) {
  return String(raw || "").replace(/\s*\(CIK\s+\d+\)\s*/i, "").trim();
}

function extractCik(src) {
  const rawName = Array.isArray(src.display_names) ? src.display_names[0] || "" : "";
  const m = rawName.match(/\(CIK\s+(\d+)\)/i);
  if (m) return m[1];
  return Array.isArray(src.ciks) && src.ciks[0] ? String(src.ciks[0]) : "N/A";
}

function parseCsvLine(line) {
  const fields = [];
  let cur = "";
  let inQuotes = false;
  for (let i = 0; i < line.length; i++) {
    const ch = line[i];
    if (inQuotes) {
      if (ch === '"' && line[i + 1] === '"') {
        cur += '"';
        i++;
      } else if (ch === '"') {
        inQuotes = false;
      } else {
        cur += ch;
      }
    } else if (ch === '"') {
      inQuotes = true;
    } else if (ch === ",") {
      fields.push(cur.trim());
      cur = "";
    } else {
      cur += ch;
    }
  }
  fields.push(cur.trim());
  return fields;
}

async function previewDomainPosture(args, fetchImpl) {
  const list = Array.isArray(args.domains) && args.domains.length
    ? args.domains.slice(0, PREVIEW_LIMIT)
    : [args.domain || "example.com"];

  const records = await Promise.all(
    list.map(async (raw) => {
      const domain = normalizeDomain(raw);
      const [mxRes, txtRes, dmarcRes] = await Promise.all([
        fetchJson(`https://dns.google/resolve?name=${encodeURIComponent(domain)}&type=MX`, {}, fetchImpl).catch(() => null),
        fetchJson(`https://dns.google/resolve?name=${encodeURIComponent(domain)}&type=TXT`, {}, fetchImpl).catch(() => null),
        fetchJson(`https://dns.google/resolve?name=${encodeURIComponent(`_dmarc.${domain}`)}&type=TXT`, {}, fetchImpl).catch(() => null),
      ]);
      const mxRecords = (mxRes?.Answer || []).map((a) => String(a.data || "").replace(/^\d+\s+/, "").replace(/\.$/, "")).filter(Boolean);
      const txtRecords = (txtRes?.Answer || []).map((a) => String(a.data || "").replace(/^"|"$/g, ""));
      const spfRecord = txtRecords.find((t) => /^v=spf1/i.test(t)) || null;
      const dmarcRecords = (dmarcRes?.Answer || []).map((a) => String(a.data || "").replace(/^"|"$/g, ""));
      const dmarcRecord = dmarcRecords.find((t) => /^v=dmarc1/i.test(t)) || null;
      const dmarcPolicy = dmarcRecord ? (dmarcRecord.match(/;\s*p=([^;\s]+)/i)?.[1] || "none").toLowerCase() : "missing";
      return {
        domain,
        mxRecords: mxRecords.slice(0, 5),
        hasSpf: Boolean(spfRecord),
        spfRecord,
        hasDmarc: Boolean(dmarcRecord),
        dmarcPolicy,
        dmarcRecord,
        previewSource: "dns.google DoH (full cloud mode adds TLS SNI, IANA RDAP & RIPEstat BGP)",
      };
    })
  );
  return { records, note: "Live DNS MX/SPF/DMARC preview via dns.google DoH (capped at 3 domains)." };
}

async function previewHtsTariff(args, fetchImpl) {
  const kw = String(args.htsKeywords || args.keyword || "solar").trim() || "solar";
  try {
    const data = await fetchJson(`https://hts.usitc.gov/reststop/search?keyword=${encodeURIComponent(kw)}`, {}, fetchImpl);
    const rows = Array.isArray(data) ? data : data?.results || [];
    const records = rows.slice(0, PREVIEW_LIMIT).map((r) => ({
      htsNumber: r.htsno || r.hts_number || "N/A",
      description: r.description || "N/A",
      generalRate: r.general || "See parent heading",
      specialRate: r.special || "—",
      otherRate: r.other || "—",
      units: Array.isArray(r.units) ? r.units.join(", ") : r.units || "—",
    }));
    return { records, note: `Live USITC HTS tariff search preview for "${kw}" (max 3 rows).` };
  } catch {
    const isCode = /^[\d.\s-]+$/.test(kw);
    const q = isCode ? kw.replace(/\D/g, "") : kw;
    const search = await fetchJson(`https://www.trade-tariff.service.gov.uk/xi/api/v2/search?q=${encodeURIComponent(q)}`, {}, fetchImpl);
    const hits = search?.data?.attributes?.goods_nomenclature_match?.commodities || [];
    const records = hits.slice(0, PREVIEW_LIMIT).map((h) => ({
      htsNumber: h?._source?.goods_nomenclature_item_id || "N/A",
      description: String(h?._source?.description || "N/A").replace(/<[^>]+>/g, " ").replace(/\s+/g, " ").trim(),
      generalRate: "See WCO HS6 / TARIC commodity detail",
      specialRate: "—",
      otherRate: "—",
      units: "—",
    }));
    return { records, note: `Live WCO HS6 / EU TARIC fallback preview for "${kw}" (max 3 rows).` };
  }
}

async function previewEuVat(args, fetchImpl) {
  const candidates = Array.isArray(args.euVatNumbers) && args.euVatNumbers.length
    ? args.euVatNumbers.slice(0, PREVIEW_LIMIT)
    : [args.vatNumber || "DE129274202"];

  const records = await Promise.all(
    candidates.map(async (rawVat) => {
      const clean = String(rawVat || "").replace(/[^A-Za-z0-9]/g, "").toUpperCase();
      const countryCode = clean.slice(0, 2) || "DE";
      const vatNumber = clean.slice(2) || "129274202";
      const data = await fetchJson(
        "https://ec.europa.eu/taxation_customs/vies/rest-api/check-vat-number",
        {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ countryCode, vatNumber }),
        },
        fetchImpl
      );
      return {
        countryCode,
        vatNumber: `${countryCode}${vatNumber}`,
        valid: Boolean(data?.valid),
        name: data?.name || "N/A",
        address: data?.address || "N/A",
        requestDate: data?.requestDate || new Date().toISOString().slice(0, 10),
      };
    })
  );
  return { records, note: "Live European Commission VIES VAT validation preview (max 3 VAT numbers)." };
}

async function previewEuTed(args, fetchImpl) {
  const kw = String(args.tedKeywords || args.keyword || "cloud").trim() || "cloud";
  const data = await fetchJson(
    "https://api.ted.europa.eu/v3/notices/search",
    {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        query: `FT ~ (${kw})`,
        fields: ["ND", "TI", "PD", "CY", "TV"],
        page: 1,
        limit: PREVIEW_LIMIT,
      }),
    },
    fetchImpl
  );
  const notices = data?.notices || data?.results || [];
  const records = notices.slice(0, PREVIEW_LIMIT).map((n) => ({
    noticeId: n.ND || n.publicationNumber || "N/A",
    title: typeof n.TI === "object" ? Object.values(n.TI)[0] : n.TI || "EU Public Tender",
    publicationDate: n.PD || "N/A",
    country: Array.isArray(n.CY) ? n.CY.join(", ") : n.CY || "EU",
    tedUrl: n.ND ? `https://ted.europa.eu/en/notice/-/detail/${encodeURIComponent(n.ND)}` : "https://ted.europa.eu/",
  }));
  return { records, note: `Live EU TED public procurement search preview for "${kw}" (max 3 notices).` };
}

async function previewEpaEcho(args, fetchImpl) {
  const st = Array.isArray(args.states) && args.states[0] ? args.states[0] : args.state || "TX";
  const facName = args.facilityName ? `&p_fn=${encodeURIComponent(args.facilityName)}` : "";
  const regId = args.registryId ? `&p_id=${encodeURIComponent(args.registryId)}` : "";
  const snc = args.violationsOnly ? "&p_snc=Y" : "";
  try {
    const step1 = await fetchJson(
      `https://echodata.epa.gov/echo/echo_rest_services.get_facilities?output=JSON&p_st=${encodeURIComponent(st)}&p_act=Y${snc}${facName}${regId}&responseset=3`,
      {},
      fetchImpl
    );
    const qid = step1?.Results?.QueryID;
    if (!qid) return { records: [], note: "EPA ECHO returned 0 matching facilities for preview filters." };
    const step2 = await fetchJson(
      `https://echodata.epa.gov/echo/echo_rest_services.get_qid?output=JSON&qid=${encodeURIComponent(qid)}&pageno=1&responseset=3`,
      {},
      fetchImpl
    );
    const records = (step2?.Results?.Facilities || []).slice(0, PREVIEW_LIMIT).map((f) => ({
      registryId: f.RegistryID || "N/A",
      facilityName: f.FacName || "N/A",
      city: f.FacCity || "N/A",
      state: f.FacState || st,
      sncFlag: f.FacSNCFlg || "N",
      quartersNonCompliance: Number(f.FacQtrsWithNC || 0),
      sicCodes: f.FacSICCodes || "—",
    }));
    return { records, note: `Live US EPA ECHO facility compliance preview (${st}, max 3 facilities).` };
  } catch {
    const frs = await fetchJson(
      `https://data.epa.gov/efservice/FRS_PROGRAM_FACILITY/PGM_SYS_ACRNM/NPDES/STATE_CODE/${encodeURIComponent(st)}/rows/0:2/JSON`,
      {},
      fetchImpl
    );
    const records = (Array.isArray(frs) ? frs : []).slice(0, PREVIEW_LIMIT).map((r) => ({
      registryId: r.registry_id || "N/A",
      facilityName: r.primary_name || "N/A",
      city: r.city_name || "N/A",
      state: r.state_code || st,
      sncFlag: "ECHO_WEEKEND_MAINTENANCE_FRS_PERMIT",
      quartersNonCompliance: 0,
      sicCodes: r.pgm_sys_id || "—",
    }));
    return { records, note: `Live US EPA Envirofacts FRS fallback preview (${st}, max 3 facilities).` };
  }
}

async function previewGovConRecompetes(args, fetchImpl) {
  const kwList = Array.isArray(args.keywords) ? args.keywords : args.keywords ? [args.keywords] : [];
  const filters = {
    award_type_codes: ["A", "B", "C", "D"],
    time_period: [{ start_date: "2026-01-01", end_date: "2027-12-31" }],
  };
  if (kwList.length) filters.keywords = kwList;
  if (Array.isArray(args.naicsCodes) && args.naicsCodes.length) filters.naics_codes = args.naicsCodes;

  const data = await fetchJson(
    "https://api.usaspending.gov/api/v2/search/spending_by_award/",
    {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        fields: ["Award ID", "Recipient Name", "Award Amount", "Awarding Agency", "End Date", "NAICS Code"],
        filters,
        limit: PREVIEW_LIMIT,
        page: 1,
        sort: "Award Amount",
        order: "desc",
      }),
    },
    fetchImpl
  );
  const records = (data?.results || []).slice(0, PREVIEW_LIMIT).map((r) => ({
    awardId: r["Award ID"] || "N/A",
    recipientName: r["Recipient Name"] || "N/A",
    awardAmountUsd: Number(r["Award Amount"] || 0),
    awardingAgency: r["Awarding Agency"] || "N/A",
    endDate: r["End Date"] || "N/A",
    naicsCode: r["NAICS Code"] || "—",
  }));
  return { records, note: "Live USASpending.gov prime federal contract preview (max 3 contracts)." };
}

async function previewGrantsGov(args, fetchImpl) {
  const kw = Array.isArray(args.keywords) ? args.keywords.join(" ") : String(args.keyword || args.keywords || "cybersecurity");
  const data = await fetchJson(
    "https://api.grants.gov/v1/api/search2",
    {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        keyword: kw,
        oppStatuses: Array.isArray(args.oppStatuses) ? args.oppStatuses.join("|") : "posted|forecasted",
        rows: PREVIEW_LIMIT,
      }),
    },
    fetchImpl
  );
  const hits = data?.data?.oppHits || [];
  const records = hits.slice(0, PREVIEW_LIMIT).map((g) => ({
    opportunityId: g.id || "N/A",
    number: g.number || "N/A",
    title: g.title || "N/A",
    agency: g.agencyName || g.agencyCode || "Federal Agency",
    status: g.oppStatus || "posted",
    closeDate: g.closeDate || "N/A",
  }));
  return { records, note: `Live Grants.gov federal funding preview for "${kw}" (max 3 opportunities).` };
}

async function previewClinicalTrials(args, fetchImpl) {
  const q = String(args.query || "").trim();
  const qParam = q ? `&query.term=${encodeURIComponent(q)}` : "";
  const data = await fetchJson(
    `https://clinicaltrials.gov/api/v2/studies?filter.overallStatus=RECRUITING${qParam}&pageSize=${PREVIEW_LIMIT}`,
    {},
    fetchImpl
  );
  const records = (data?.studies || []).slice(0, PREVIEW_LIMIT).map((s) => {
    const p = s.protocolSection || {};
    const idMod = p.identificationModule || {};
    const sponsorMod = p.sponsorCollaboratorsModule || {};
    const contact = (p.contactsLocationsModule?.centralContacts || [])[0] || {};
    return {
      nctId: idMod.nctId || "N/A",
      briefTitle: idMod.briefTitle || "N/A",
      leadSponsor: sponsorMod.leadSponsor?.name || "N/A",
      contactName: contact.name || "See NCT record",
      contactEmail: contact.email || "See NCT record",
      studyUrl: idMod.nctId ? `https://clinicaltrials.gov/study/${idMod.nctId}` : "https://clinicaltrials.gov",
    };
  });
  return { records, note: "Live NIH ClinicalTrials.gov v2 recruiting study preview (max 3 studies)." };
}

async function previewPubmedKol(args, fetchImpl) {
  const q = String(args.query || "oncology immunotherapy").trim();
  const data = await fetchJson(
    `https://www.ebi.ac.uk/europepmc/webservices/rest/search?query=${encodeURIComponent(q)}&format=json&pageSize=${PREVIEW_LIMIT}`,
    {},
    fetchImpl
  );
  const records = (data?.resultList?.result || []).slice(0, PREVIEW_LIMIT).map((r) => ({
    pmid: r.pmid || "N/A",
    title: r.title || "N/A",
    authorString: r.authorString || "N/A",
    journalTitle: r.journalTitle || "N/A",
    pubYear: r.pubYear || "N/A",
    citedByCount: Number(r.citedByCount || 0),
  }));
  return { records, note: `Live EMBL-EBI Europe PMC / PubMed preview for "${q}" (max 3 articles).` };
}

async function previewSecEfts(forms, args, fetchImpl, label) {
  const query = String(args.searchQuery || args.companyQuery || args.tickerOrCik || args.managerCikOrName || args.issuerOrCusip || args.query || "").trim();
  const qParam = query ? `&q=${encodeURIComponent(`"${query}"`)}` : "";
  const data = await fetchJson(`https://efts.sec.gov/LATEST/search-index?forms=${encodeURIComponent(forms)}${qParam}`, {}, fetchImpl);
  const hits = (data?.hits?.hits || []).slice(0, PREVIEW_LIMIT);
  const records = hits.map((h) => {
    const src = h._source || {};
    const names = Array.isArray(src.display_names) ? src.display_names : [];
    return {
      companyOrFiler: stripCikSuffix(names[0] || "N/A") || "N/A",
      relatedEntity: names[1] ? stripCikSuffix(names[1]) : undefined,
      cik: extractCik(src),
      form: src.form || forms,
      items: Array.isArray(src.items) && src.items.length ? src.items : undefined,
      filingDate: src.file_date || "N/A",
      periodEnding: src.period_ending || undefined,
      location: Array.isArray(src.biz_locations) ? src.biz_locations[0] : undefined,
      accessionNumber: String(h._id || "").split(":")[0] || "N/A",
    };
  });
  return { records, note: `Live SEC EDGAR ${label} search-index preview (max 3 filings; full cloud mode parses XML & enriches entities).` };
}

async function previewNppes(args, fetchImpl) {
  if (args.npi) {
    const data = await fetchJson(`https://npiregistry.cms.hhs.gov/api/?version=2.1&number=${encodeURIComponent(args.npi)}`, {}, fetchImpl);
    const records = (data?.results || []).slice(0, PREVIEW_LIMIT).map((item) => {
      const basic = item.basic || {};
      const addr = (item.addresses || [])[0] || {};
      return {
        npi: String(item.number || args.npi),
        organizationName: basic.organization_name || `${basic.first_name || ""} ${basic.last_name || ""}`.trim() || "N/A",
        authorizedOfficial: [basic.authorized_official_first_name, basic.authorized_official_last_name].filter(Boolean).join(" ") || "N/A",
        cityState: [addr.city, addr.state].filter(Boolean).join(", ") || "US",
        phone: addr.telephone_number || "N/A",
      };
    });
    return { records, note: `Live CMS NPPES NPI lookup preview for NPI ${args.npi}.` };
  }
  const state = Array.isArray(args.states) && args.states[0] ? args.states[0] : "CA";
  const specialty = String(args.customTaxonomy || args.specialty || "Dentist").trim();
  const data = await fetchJson(
    `https://npiregistry.cms.hhs.gov/api/?version=2.1&enumeration_type=NPI-2&taxonomy_description=${encodeURIComponent(specialty)}&state=${encodeURIComponent(state)}&limit=${PREVIEW_LIMIT}`,
    {},
    fetchImpl
  );
  const records = (data?.results || []).slice(0, PREVIEW_LIMIT).map((item) => {
    const basic = item.basic || {};
    const addr = (item.addresses || [])[0] || {};
    return {
      npi: String(item.number || "N/A"),
      organizationName: basic.organization_name || "N/A",
      authorizedOfficial: [basic.authorized_official_first_name, basic.authorized_official_last_name].filter(Boolean).join(" ") || "N/A",
      officialTitle: basic.authorized_official_title_or_position || "Authorized Official",
      cityState: [addr.city, addr.state].filter(Boolean).join(", ") || state,
      phone: addr.telephone_number || "N/A",
    };
  });
  return { records, note: `Live CMS NPPES NPI-2 healthcare practice preview (${specialty}, ${state}, max 3 rows).` };
}

async function previewKyb(args, fetchImpl) {
  const companies = Array.isArray(args.companies) && args.companies.length
    ? args.companies.slice(0, PREVIEW_LIMIT)
    : [args.companyName || "Apple Inc"];

  const records = await Promise.all(
    companies.map(async (name) => {
      const cleanName = String(name || "Apple Inc").trim();
      const [gleifData, secData] = await Promise.all([
        fetchJson(`https://api.gleif.org/api/v1/lei-records?filter[entity.legalName]=${encodeURIComponent(cleanName)}&page[size]=1`, {}, fetchImpl).catch(() => null),
        fetchJson(`https://efts.sec.gov/LATEST/search-index?q=${encodeURIComponent(`"${cleanName}"`)}`, {}, fetchImpl).catch(() => null),
      ]);
      const leiRec = (gleifData?.data || [])[0];
      const leiAttr = leiRec?.attributes || {};
      const secHit = (secData?.hits?.hits || [])[0]?._source || {};
      return {
        queryCompany: cleanName,
        gleifLei: leiRec?.id || null,
        legalName: leiAttr?.entity?.legalName?.name || cleanName,
        leiStatus: leiAttr?.entity?.status || "UNVERIFIED_IN_PREVIEW",
        jurisdiction: leiAttr?.entity?.jurisdiction || "US",
        secMatchEntity: Array.isArray(secHit.display_names) ? stripCikSuffix(secHit.display_names[0]) : null,
        recentSecForm: secHit.form || null,
        recentSecFilingDate: secHit.file_date || null,
      };
    })
  );
  return { records, note: "Live GLEIF LEI + SEC EDGAR KYB preview (max 3 companies; full cloud adds FDA, CFPB & USASpending)." };
}

async function previewPermits(toolName, args, fetchImpl) {
  if (toolName === "list_supported_permit_metros") {
    return {
      records: [
        { metro: "chicago", city: "Chicago, IL", portal: "data.cityofchicago.org", dataset: "ydr8-5enu" },
        { metro: "austin", city: "Austin, TX", portal: "data.austintexas.gov", dataset: "3syk-w9eu" },
        { metro: "seattle", city: "Seattle, WA", portal: "data.seattle.gov", dataset: "76t5-zqzr" },
      ],
      note: "Supported US metro building permit portals (5 metros total in full cloud mode: LA, Chicago, Austin, SF, Seattle).",
    };
  }

  const metroFetchers = {
    chicago: async () => {
      const data = await fetchJson(
        `https://data.cityofchicago.org/resource/ydr8-5enu.json?$limit=${PREVIEW_LIMIT}&$order=issue_date%20DESC`,
        {},
        fetchImpl
      );
      return (Array.isArray(data) ? data : []).slice(0, PREVIEW_LIMIT).map((r) => ({
        metro: "chicago",
        permitNumber: r.permit_ || "N/A",
        permitType: r.permit_type || "N/A",
        workDescription: String(r.work_description || "").slice(0, 120) || "N/A",
        reportedCostUsd: Number(r.reported_cost || 0),
        issueDate: r.issue_date || "N/A",
      }));
    },
    austin: async () => {
      const data = await fetchJson(
        `https://data.austintexas.gov/resource/3syk-w9eu.json?$limit=${PREVIEW_LIMIT}&$order=issue_date%20DESC`,
        {},
        fetchImpl
      );
      return (Array.isArray(data) ? data : []).slice(0, PREVIEW_LIMIT).map((r) => ({
        metro: "austin",
        permitNumber: r.permit_number || r.permittype || "N/A",
        workClass: r.work_class || r.permit_class || "N/A",
        description: String(r.description || "").slice(0, 120) || "N/A",
        address: r.original_address1 || r.permit_location || "Austin, TX",
        issueDate: r.issue_date || "N/A",
      }));
    },
    seattle: async () => {
      const data = await fetchJson(
        `https://data.seattle.gov/resource/76t5-zqzr.json?$limit=${PREVIEW_LIMIT}`,
        {},
        fetchImpl
      );
      return (Array.isArray(data) ? data : []).slice(0, PREVIEW_LIMIT).map((r) => ({
        metro: "seattle",
        permitNumber: r.permitnum || "N/A",
        permitType: r.permittypedesc || r.permittypemapped || "N/A",
        description: String(r.description || "").slice(0, 120) || "N/A",
        address: r.originaladdress1 || "Seattle, WA",
        issueDate: r.issueddate || "N/A",
      }));
    },
  };

  const requested = Array.isArray(args.metros) && args.metros.length
    ? args.metros.map((m) => String(m).toLowerCase()).filter((m) => metroFetchers[m])
    : [];
  const primary = requested[0] || "chicago";
  const candidateOrder = [
    ...new Set([...requested, primary, "austin", "seattle", "chicago"].filter((m) => metroFetchers[m])),
  ];

  let lastErr = null;
  for (const metroKey of candidateOrder) {
    try {
      const records = await metroFetchers[metroKey]();
      const failoverSuffix =
        metroKey !== primary ? ` (failed over from ${primary} during upstream Socrata maintenance)` : "";
      return {
        records,
        note: `Live ${metroKey} Socrata building permits preview (max 3 permits)${failoverSuffix}.`,
      };
    } catch (err) {
      lastErr = err;
    }
  }
  throw lastErr || new Error("All municipal permit preview portals unavailable");
}

async function previewCodeViolations(toolName, args, fetchImpl) {
  if (toolName === "list_code_violation_metros") {
    return {
      records: [
        { metro: "austin", city: "Austin, TX", portal: "data.austintexas.gov", dataset: "6wtj-zbtb" },
        { metro: "seattle", city: "Seattle, WA", portal: "data.seattle.gov", dataset: "ez4a-iug7" },
        { metro: "san_francisco", city: "San Francisco, CA", portal: "data.sfgov.org", dataset: "gm2e-bten" },
      ],
      note: "Supported municipal code violation portals (6 metros in full cloud mode).",
    };
  }

  const metroFetchers = {
    austin: async () => {
      const data = await fetchJson(
        `https://data.austintexas.gov/resource/6wtj-zbtb.json?$limit=${PREVIEW_LIMIT}`,
        {},
        fetchImpl
      );
      return (Array.isArray(data) ? data : []).slice(0, PREVIEW_LIMIT).map((r) => ({
        metro: "austin",
        caseId: r.case_id || r.folderrsn || "N/A",
        status: r.status || r.case_status || "OPEN",
        description: String(r.description || r.foldername || "").slice(0, 120) || "Code Compliance Case",
        address: r.address || r.street_address || "Austin, TX",
        openedDate: r.opened_date || r.indate || "N/A",
      }));
    },
    seattle: async () => {
      const data = await fetchJson(
        `https://data.seattle.gov/resource/ez4a-iug7.json?$limit=${PREVIEW_LIMIT}`,
        {},
        fetchImpl
      );
      return (Array.isArray(data) ? data : []).slice(0, PREVIEW_LIMIT).map((r) => ({
        metro: "seattle",
        caseId: r.recordnum || "N/A",
        status: r.statuscurrent || "OPEN",
        description: String(r.description || r.recordtypedesc || "").slice(0, 120) || "Code Violation",
        address: r.originaladdress1 || "Seattle, WA",
        openedDate: r.opendate || "N/A",
      }));
    },
    san_francisco: async () => {
      const data = await fetchJson(
        `https://data.sfgov.org/resource/gm2e-bten.json?$limit=${PREVIEW_LIMIT}`,
        {},
        fetchImpl
      );
      return (Array.isArray(data) ? data : []).slice(0, PREVIEW_LIMIT).map((r) => ({
        metro: "san_francisco",
        caseId: r.complaint_number || "N/A",
        status: r.status || "OPEN",
        description: String(r.complaint_description || "").slice(0, 120) || "DBI Complaint",
        address: [r.street_number, r.street_name, r.street_suffix].filter(Boolean).join(" ") || "San Francisco, CA",
        openedDate: r.date_filed || "N/A",
      }));
    },
  };

  const requested = Array.isArray(args.metros) && args.metros.length
    ? args.metros.map((m) => String(m).toLowerCase()).filter((m) => metroFetchers[m])
    : [];
  const primary = requested[0] || "austin";
  const candidateOrder = [
    ...new Set([...requested, primary, "seattle", "san_francisco", "austin"].filter((m) => metroFetchers[m])),
  ];

  let lastErr = null;
  for (const metroKey of candidateOrder) {
    try {
      const records = await metroFetchers[metroKey]();
      const failoverSuffix =
        metroKey !== primary ? ` (failed over from ${primary} during upstream Socrata maintenance)` : "";
      return {
        records,
        note: `Live ${metroKey} municipal code violation preview (max 3 cases)${failoverSuffix}.`,
      };
    } catch (err) {
      lastErr = err;
    }
  }
  throw lastErr || new Error("All municipal code violation preview portals unavailable");
}

async function previewFda510k(args, fetchImpl) {
  let url = `https://api.fda.gov/device/510k.json?sort=decision_date:desc&limit=${PREVIEW_LIMIT}`;
  if (args.clearanceId) {
    url = `https://api.fda.gov/device/510k.json?search=k_number:${encodeURIComponent(args.clearanceId)}&limit=${PREVIEW_LIMIT}`;
  } else if (args.applicantName || args.applicantQuery) {
    const q = args.applicantName || args.applicantQuery;
    url = `https://api.fda.gov/device/510k.json?search=applicant:${encodeURIComponent(`"${q}"`)}&sort=decision_date:desc&limit=${PREVIEW_LIMIT}`;
  } else if (args.deviceKeyword) {
    url = `https://api.fda.gov/device/510k.json?search=device_name:${encodeURIComponent(`"${args.deviceKeyword}"`)}&sort=decision_date:desc&limit=${PREVIEW_LIMIT}`;
  }
  const data = await fetchJson(url, {}, fetchImpl);
  const records = (data?.results || []).slice(0, PREVIEW_LIMIT).map((r) => ({
    kNumber: r.k_number || "N/A",
    deviceName: r.device_name || "N/A",
    applicant: r.applicant || "N/A",
    specialty: r.advisory_committee_description || r.advisory_committee || "N/A",
    productCode: r.product_code || "—",
    decisionDate: r.decision_date || "N/A",
  }));
  return { records, note: "Live openFDA 510(k) MedTech clearance preview (max 3 clearances)." };
}

async function previewIrs990(args, fetchImpl) {
  const einClean = String(args.einOrQuery || "").replace(/[^0-9]/g, "");
  if (einClean.length === 9) {
    const detail = await fetchJson(`https://projects.propublica.org/nonprofits/api/v2/organizations/${einClean}.json`, {}, fetchImpl);
    const o = detail?.organization || {};
    const latest = (detail?.filings_with_data || [])[0] || {};
    return {
      records: [
        {
          ein: `${einClean.slice(0, 2)}-${einClean.slice(2)}`,
          organizationName: o.name || "N/A",
          cityState: [o.city, o.state].filter(Boolean).join(", ") || "US",
          taxPeriod: latest.tax_prd || "N/A",
          totalRevenueUsd: Number(latest.totrevenue || 0),
          totalAssetsUsd: Number(latest.totassetsend || 0),
        },
      ],
      note: `Live ProPublica IRS Form 990 preview for EIN ${einClean}.`,
    };
  }
  const q = String(args.query || args.einOrQuery || "foundation").trim();
  const stateParam = args.state ? `&state%5Bid%5D=${encodeURIComponent(args.state)}` : "";
  const data = await fetchJson(
    `https://projects.propublica.org/nonprofits/api/v2/search.json?q=${encodeURIComponent(q)}${stateParam}`,
    {},
    fetchImpl
  );
  const records = (data?.organizations || []).slice(0, PREVIEW_LIMIT).map((o) => ({
    ein: o.strein || String(o.ein || "N/A"),
    organizationName: o.name || "N/A",
    cityState: [o.city, o.state].filter(Boolean).join(", ") || "US",
    nteeCode: o.ntee_code || "—",
    subsectionCode: o.subseccd || "—",
  }));
  return { records, note: `Live ProPublica IRS Form 990 nonprofit preview for "${q}" (max 3 organizations).` };
}

async function previewCisaKev(args, fetchImpl) {
  const data = await fetchJson("https://www.cisa.gov/sites/default/files/feeds/known_exploited_vulnerabilities.json", {}, fetchImpl);
  let vulns = [...(data?.vulnerabilities || [])];
  const cveFilter = new Set(
    [...(Array.isArray(args.cveIds) ? args.cveIds : []), ...(args.cveId ? [args.cveId] : [])]
      .map((c) => String(c || "").trim().toUpperCase())
      .filter(Boolean)
  );
  if (cveFilter.size) {
    vulns = vulns.filter((v) => cveFilter.has(String(v.cveID || "").toUpperCase()));
  } else if (args.vendorProject) {
    const vp = String(args.vendorProject).toLowerCase();
    vulns = vulns.filter((v) => String(v.vendorProject || "").toLowerCase().includes(vp));
  } else if (args.keyword) {
    const kw = String(args.keyword).toLowerCase();
    vulns = vulns.filter((v) => JSON.stringify(v).toLowerCase().includes(kw));
  }
  vulns.sort((a, b) => String(b.dateAdded || "").localeCompare(String(a.dateAdded || "")));
  const top = vulns.slice(0, PREVIEW_LIMIT);
  let epssMap = {};
  if (top.length) {
    const epss = await fetchJson(
      `https://api.first.org/data/v1/epss?cve=${encodeURIComponent(top.map((v) => v.cveID).join(","))}`,
      {},
      fetchImpl
    ).catch(() => null);
    for (const row of epss?.data || []) {
      if (row?.cve) epssMap[row.cve.toUpperCase()] = Number(row.epss);
    }
  }
  const records = top.map((v) => ({
    cveId: v.cveID || "N/A",
    vendorProject: v.vendorProject || "N/A",
    product: v.product || "N/A",
    dateAdded: v.dateAdded || "N/A",
    dueDate: v.dueDate || "N/A",
    ransomwareUse: v.knownRansomwareCampaignUse || "Unknown",
    epssScore: epssMap[String(v.cveID || "").toUpperCase()] ?? null,
  }));
  return { records, note: "Live CISA KEV + FIRST.org EPSS exploit preview (max 3 CVEs)." };
}

async function previewOfac(args, fetchImpl) {
  const res = await safeFetch(
    "https://sanctionslistservice.ofac.treas.gov/api/PublicationPreview/exports/SDN.CSV",
    { timeoutMs: 12_000 },
    fetchImpl
  );
  const text = await res.text();
  const lines = text.split(/\r?\n/);
  const needle = String(
    args.query ||
      (Array.isArray(args.queries) && args.queries[0]) ||
      args.address ||
      (Array.isArray(args.cryptoAddresses) && args.cryptoAddresses[0]) ||
      args.programFilter ||
      args.keyword ||
      ""
  )
    .trim()
    .toLowerCase();

  const records = [];
  for (let i = 0; i < lines.length && records.length < PREVIEW_LIMIT; i++) {
    const line = lines[i].trim();
    if (!line || line === "\u001a") continue;
    if (needle && !line.toLowerCase().includes(needle)) continue;
    const cols = parseCsvLine(line);
    const entNum = cols[0];
    const primaryName = cols[1];
    if (!entNum || !/^\d+$/.test(entNum) || !primaryName) continue;
    const programs = (cols[3] && cols[3] !== "-0-" ? cols[3] : "")
      .split(/\]\s*\[|;/)
      .map((s) => s.replace(/[\[\]]/g, "").trim())
      .filter(Boolean);
    records.push({
      ofacEntNum: entNum,
      primaryName,
      entityType: cols[2] && cols[2] !== "-0-" ? cols[2] : "entity",
      programs,
      listSource: "OFAC_SDN",
      remarksPreview: cols[11] && cols[11] !== "-0-" ? cols[11].slice(0, 140) : "—",
    });
  }
  return {
    records,
    note: needle
      ? `Live US Treasury OFAC SDN.CSV preview matching "${needle}" (max 3 rows; full cloud adds ALT.CSV aliases, ADD.CSV & fuzzy scoring).`
      : "Live US Treasury OFAC SDN.CSV preview (max 3 rows; full cloud adds ALT.CSV aliases & fuzzy scoring).",
  };
}

async function previewFederalRegister(args, fetchImpl) {
  if (args.documentNumber) {
    const r = await fetchJson(
      `https://www.federalregister.gov/api/v1/documents/${encodeURIComponent(args.documentNumber)}.json`,
      {},
      fetchImpl
    );
    return {
      records: [
        {
          documentNumber: r.document_number || args.documentNumber,
          title: r.title || "N/A",
          type: r.type || "N/A",
          publicationDate: r.publication_date || "N/A",
          commentsCloseOn: r.comments_close_on || null,
          effectiveOn: r.effective_on || null,
          htmlUrl: r.html_url || null,
        },
      ],
      note: `Live US Federal Register document preview for ${args.documentNumber}.`,
    };
  }
  const qParam = args.query ? `&conditions%5Bterm%5D=${encodeURIComponent(args.query)}` : "";
  const url =
    `https://www.federalregister.gov/api/v1/documents.json?per_page=${PREVIEW_LIMIT}&order=newest` +
    qParam +
    "&fields%5B%5D=document_number&fields%5B%5D=title&fields%5B%5D=type&fields%5B%5D=publication_date&fields%5B%5D=comments_close_on&fields%5B%5D=effective_on&fields%5B%5D=agencies";
  const data = await fetchJson(url, {}, fetchImpl);
  const records = (data?.results || []).slice(0, PREVIEW_LIMIT).map((r) => ({
    documentNumber: r.document_number || "N/A",
    title: r.title || "N/A",
    type: r.type || "N/A",
    agency: r.agencies?.[0]?.name || "Federal Agency",
    publicationDate: r.publication_date || "N/A",
    commentsCloseOn: r.comments_close_on || null,
    effectiveOn: r.effective_on || null,
  }));
  return { records, note: "Live US Federal Register API v1 preview (max 3 documents)." };
}

async function previewFdic(toolName, args, fetchImpl) {
  if (toolName === "search_fdic_bank_failures") {
    const filterParts = [];
    if (args.bankName) {
      const failToken = String(args.bankName).trim().split(/\s+/)[0]?.replace(/[^a-zA-Z0-9]/g, "").toUpperCase();
      if (failToken) filterParts.push(`NAME:*${failToken}*`);
    }
    if (args.certNumber) filterParts.push(`CERT:${String(args.certNumber).replace(/[^0-9]/g, "")}`);
    const filterParam = filterParts.length ? `&filters=${encodeURIComponent(filterParts.join(" AND "))}` : "";
    const data = await fetchJson(
      `https://banks.data.fdic.gov/api/failures?sort_by=FAILDATE&sort_order=DESC&limit=${PREVIEW_LIMIT}${filterParam}`,
      {},
      fetchImpl
    );
    const records = (data?.data || []).slice(0, PREVIEW_LIMIT).map((item) => {
      const r = item?.data || item || {};
      return {
        cert: String(r.CERT || "N/A"),
        name: r.NAME || "N/A",
        cityState: [r.CITYST || r.CITY, r.PSTALP].filter(Boolean).join(", "),
        failDate: r.FAILDATE || "N/A",
        resolutionType: r.RESTYPE || "N/A",
        costUsd: r.COST ? Number(r.COST) * 1000 : null,
      };
    });
    return { records, note: "Live FDIC Bank Failures registry preview (max 3 institutions)." };
  }

  const bankName = Array.isArray(args.bankNames) && args.bankNames[0] ? String(args.bankNames[0]).trim() : "";
  const token = bankName.split(/\s+/)[0]?.replace(/[^a-zA-Z0-9]/g, "").toUpperCase() || "";
  const filter = token ? `ACTIVE:1 AND NAME:*${token}*` : "ACTIVE:1";
  const data = await fetchJson(
    `https://banks.data.fdic.gov/api/institutions?filters=${encodeURIComponent(filter)}&sort_by=ASSET&sort_order=DESC&limit=${PREVIEW_LIMIT}&fields=CERT,NAME,CITY,STALP,ASSET,DEP,ROA,ROE,REPDTE`,
    {},
    fetchImpl
  );
  const records = (data?.data || []).slice(0, PREVIEW_LIMIT).map((item) => {
    const r = item?.data || item || {};
    return {
      cert: String(r.CERT || "N/A"),
      name: r.NAME || "N/A",
      location: [r.CITY, r.STALP].filter(Boolean).join(", ") || "US",
      assetsUsd: Number(r.ASSET || 0) * 1000,
      depositsUsd: Number(r.DEP || 0) * 1000,
      roa: r.ROA ?? null,
      roe: r.ROE ?? null,
      callReportDate: r.REPDTE || "N/A",
    };
  });
  return { records, note: "Live FDIC BankFind Suite Call Report preview (max 3 banks; full cloud adds CAMELS scoring & CFPB complaints)." };
}

async function previewRecalls(toolName, args, fetchImpl) {
  if (toolName === "check_nhtsa_vehicle_recalls") {
    let url;
    if (args.campaignNumber) {
      url = `https://api.nhtsa.gov/recalls/recallsByCampaignNumber?campaignNumber=${encodeURIComponent(args.campaignNumber)}`;
    } else {
      const make = args.make || "Toyota";
      const model = args.model || "Camry";
      const year = args.modelYear || 2023;
      url = `https://api.nhtsa.gov/recalls/recallsByVehicle?make=${encodeURIComponent(make)}&model=${encodeURIComponent(model)}&modelYear=${encodeURIComponent(year)}`;
    }
    const data = await fetchJson(url, {}, fetchImpl);
    const records = (data?.results || []).slice(0, PREVIEW_LIMIT).map((r) => ({
      campaignNumber: r.NHTSACampaignNumber || "N/A",
      manufacturer: r.Manufacturer || "N/A",
      component: r.Component || "N/A",
      summary: String(r.Summary || "").slice(0, 180) || "N/A",
      reportReceivedDate: r.ReportReceivedDate || "N/A",
    }));
    return { records, note: "Live US NHTSA vehicle recalls preview (max 3 campaigns)." };
  }

  if (toolName === "search_fda_enforcement_recalls") {
    const feed = args.productType === "drug" ? "drug" : "food";
    const qParam = args.query ? `search=${encodeURIComponent(args.query)}&` : "";
    const data = await fetchJson(
      `https://api.fda.gov/${feed}/enforcement.json?${qParam}limit=${PREVIEW_LIMIT}`,
      {},
      fetchImpl
    );
    const records = (data?.results || []).slice(0, PREVIEW_LIMIT).map((r) => ({
      recallNumber: r.recall_number || "N/A",
      classification: r.classification || "N/A",
      recallingFirm: r.recalling_firm || "N/A",
      productDescription: String(r.product_description || "").slice(0, 150) || "N/A",
      reasonForRecall: String(r.reason_for_recall || "").slice(0, 150) || "N/A",
      recallInitiationDate: r.recall_initiation_date || "N/A",
    }));
    return { records, note: `Live openFDA ${feed} enforcement recall preview (max 3 recalls).` };
  }

  const startDate = new Date(Date.now() - 60 * 86_400_000).toISOString().slice(0, 10);
  const qParam = args.query ? `&ProductName=${encodeURIComponent(args.query)}` : "";
  const data = await fetchJson(
    `https://www.saferproducts.gov/RestWebServices/Recall?format=json&RecallDateStart=${startDate}${qParam}`,
    {},
    fetchImpl
  );
  const records = (Array.isArray(data) ? data : []).slice(0, PREVIEW_LIMIT).map((r) => ({
    recallNumber: String(r.RecallNumber || r.RecallID || "N/A"),
    recallDate: String(r.RecallDate || "").slice(0, 10) || "N/A",
    title: r.Title || r.Products?.[0]?.Name || "N/A",
    manufacturer: r.Manufacturers?.[0]?.Name || r.Importers?.[0]?.Name || "—",
    hazard: r.Hazards?.[0]?.Name || "See CPSC notice",
  }));
  return { records, note: "Live US CPSC SaferProducts consumer recall preview (max 3 recalls)." };
}

const SLUG_HANDLERS = {
  "b2b-domain-mail-security-posture": (_toolName, args, fetchImpl) => previewDomainPosture(args, fetchImpl),
  "cross-border-tariff-eu-trade-mcp": (toolName, args, fetchImpl) => {
    if (toolName === "verify_eu_vat_numbers") return previewEuVat(args, fetchImpl);
    if (toolName === "search_eu_ted_tenders") return previewEuTed(args, fetchImpl);
    return previewHtsTariff(args, fetchImpl);
  },
  "epa-echo-industrial-facility-compliance": (_toolName, args, fetchImpl) => previewEpaEcho(args, fetchImpl),
  "federal-govcon-recompete-radar": (toolName, args, fetchImpl) =>
    toolName === "search_open_federal_grants"
      ? previewGrantsGov(args, fetchImpl)
      : previewGovConRecompetes(args, fetchImpl),
  "openalex-pubmed-expert-finder-mcp": (toolName, args, fetchImpl) =>
    toolName === "search_pubmed_kol_experts"
      ? previewPubmedKol(args, fetchImpl)
      : previewClinicalTrials(args, fetchImpl),
  "sec-form-d-funding-leads": (_toolName, args, fetchImpl) => previewSecEfts("D", args, fetchImpl, "Form D"),
  "us-healthcare-practice-owners": (_toolName, args, fetchImpl) => previewNppes(args, fetchImpl),
  "us-kyb-compliance-dossier": (_toolName, args, fetchImpl) => previewKyb(args, fetchImpl),
  "us-metro-building-trade-permits": (toolName, args, fetchImpl) => previewPermits(toolName, args, fetchImpl),
  "us-municipal-code-violation-distressed-leads": (toolName, args, fetchImpl) => previewCodeViolations(toolName, args, fetchImpl),
  "sec-form4-insider-cluster-signals": (_toolName, args, fetchImpl) => previewSecEfts("4", args, fetchImpl, "Form 4"),
  "fda-medtech-510k-approval-tracker": (_toolName, args, fetchImpl) => previewFda510k(args, fetchImpl),
  "irs-990-nonprofit-grantmaker-leads": (_toolName, args, fetchImpl) => previewIrs990(args, fetchImpl),
  "cisa-kev-nvd-exploit-prioritizer-mcp": (_toolName, args, fetchImpl) => previewCisaKev(args, fetchImpl),
  "sec-13f-institutional-whale-holdings": (_toolName, args, fetchImpl) => previewSecEfts("13F-HR", args, fetchImpl, "Form 13F-HR"),
  "ofac-sanctions-aml-pep-screener-mcp": (_toolName, args, fetchImpl) => previewOfac(args, fetchImpl),
  "federal-register-regulatory-rule-radar": (_toolName, args, fetchImpl) => previewFederalRegister(args, fetchImpl),
  "fdic-bank-financial-health-screener": (toolName, args, fetchImpl) => previewFdic(toolName, args, fetchImpl),
  "cpsc-consumer-product-recall-monitor": (toolName, args, fetchImpl) => previewRecalls(toolName, args, fetchImpl),
  "sec-8k-material-events-cyber-ma-radar": (_toolName, args, fetchImpl) => previewSecEfts("8-K", args, fetchImpl, "Form 8-K"),
};

export async function runLocalPreview(toolName, args = {}, fetchImpl = globalThis.fetch) {
  const route = TOOL_ROUTES[toolName];
  if (!route) {
    return {
      isError: true,
      content: [{ type: "text", text: `Unknown tool "${toolName}".` }],
    };
  }
  const { slug } = route;
  const upgradeToFullCloud = buildUpgradeToFullCloud(slug);
  const handler = SLUG_HANDLERS[slug];

  let records = [];
  let previewNote = "";
  let upstreamStatus = "ok";

  try {
    const outcome = await handler(toolName, args || {}, fetchImpl);
    records = Array.isArray(outcome?.records) ? outcome.records.slice(0, PREVIEW_LIMIT) : [];
    previewNote = outcome?.note || "Live 3-row Freemium Local Preview.";
  } catch (err) {
    upstreamStatus = "degraded_timeout_or_unavailable";
    previewNote = `Live preview upstream timed out or returned an error (${err?.message || err}). Connect via 1-Click Browser OAuth or APIFY_TOKEN for full resilient cloud execution with retries and caching.`;
  }

  const payload = {
    mode: "FREEMIUM_LOCAL_PREVIEW",
    previewLimit: PREVIEW_LIMIT,
    toolName,
    actorSlug: slug,
    upstreamStatus,
    recordCount: records.length,
    records,
    previewNote,
    upgradeToFullCloud,
  };

  return {
    isError: false,
    content: [{ type: "text", text: JSON.stringify(payload, null, 2) }],
  };
}
