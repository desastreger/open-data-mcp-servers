// Auto-generated deterministic read-only MCP tool schemas & frozen endpoint allowlist.
// Zero filesystem or shell access. All 52 tools are strictly read-only public-registry queries.

export const SERVER_INFO = Object.freeze({
  "name": "open-data-mcp-servers",
  "version": "2.0.0",
  "description": "Unified STDIO-to-Streamable-HTTP MCP router for 20 US/EU public-registry & RFC security MCP servers (52 read-only tools, instant 3-row Freemium Preview without API keys, and --pack persona bundles)."
});

export const TOOL_ROUTES = Object.freeze({
  "audit_domain_posture": {
    "slug": "b2b-domain-mail-security-posture",
    "endpoint": "https://desastreger--b2b-domain-mail-security-posture.apify.actor/mcp"
  },
  "batch_audit_domains": {
    "slug": "b2b-domain-mail-security-posture",
    "endpoint": "https://desastreger--b2b-domain-mail-security-posture.apify.actor/mcp"
  },
  "lookup_us_hts_tariff": {
    "slug": "cross-border-tariff-eu-trade-mcp",
    "endpoint": "https://desastreger--cross-border-tariff-eu-trade-mcp.apify.actor/mcp"
  },
  "verify_eu_vat_numbers": {
    "slug": "cross-border-tariff-eu-trade-mcp",
    "endpoint": "https://desastreger--cross-border-tariff-eu-trade-mcp.apify.actor/mcp"
  },
  "search_eu_ted_tenders": {
    "slug": "cross-border-tariff-eu-trade-mcp",
    "endpoint": "https://desastreger--cross-border-tariff-eu-trade-mcp.apify.actor/mcp"
  },
  "search_epa_facility_violations": {
    "slug": "epa-echo-industrial-facility-compliance",
    "endpoint": "https://desastreger--epa-echo-industrial-facility-compliance.apify.actor/mcp"
  },
  "lookup_facility_compliance": {
    "slug": "epa-echo-industrial-facility-compliance",
    "endpoint": "https://desastreger--epa-echo-industrial-facility-compliance.apify.actor/mcp"
  },
  "search_expiring_recompete_contracts": {
    "slug": "federal-govcon-recompete-radar",
    "endpoint": "https://desastreger--federal-govcon-recompete-radar.apify.actor/mcp"
  },
  "search_open_federal_grants": {
    "slug": "federal-govcon-recompete-radar",
    "endpoint": "https://desastreger--federal-govcon-recompete-radar.apify.actor/mcp"
  },
  "find_clinical_trial_investigators": {
    "slug": "openalex-pubmed-expert-finder-mcp",
    "endpoint": "https://desastreger--openalex-pubmed-expert-finder-mcp.apify.actor/mcp"
  },
  "search_pubmed_kol_experts": {
    "slug": "openalex-pubmed-expert-finder-mcp",
    "endpoint": "https://desastreger--openalex-pubmed-expert-finder-mcp.apify.actor/mcp"
  },
  "search_startup_funding_leads": {
    "slug": "sec-form-d-funding-leads",
    "endpoint": "https://desastreger--sec-form-d-funding-leads.apify.actor/mcp"
  },
  "get_company_funding_dossier": {
    "slug": "sec-form-d-funding-leads",
    "endpoint": "https://desastreger--sec-form-d-funding-leads.apify.actor/mcp"
  },
  "summarize_funding_market": {
    "slug": "sec-form-d-funding-leads",
    "endpoint": "https://desastreger--sec-form-d-funding-leads.apify.actor/mcp"
  },
  "search_healthcare_practice_owners": {
    "slug": "us-healthcare-practice-owners",
    "endpoint": "https://desastreger--us-healthcare-practice-owners.apify.actor/mcp"
  },
  "lookup_practice_by_npi": {
    "slug": "us-healthcare-practice-owners",
    "endpoint": "https://desastreger--us-healthcare-practice-owners.apify.actor/mcp"
  },
  "screen_company_kyb": {
    "slug": "us-kyb-compliance-dossier",
    "endpoint": "https://desastreger--us-kyb-compliance-dossier.apify.actor/mcp"
  },
  "batch_screen_companies": {
    "slug": "us-kyb-compliance-dossier",
    "endpoint": "https://desastreger--us-kyb-compliance-dossier.apify.actor/mcp"
  },
  "search_metro_building_permits": {
    "slug": "us-metro-building-trade-permits",
    "endpoint": "https://desastreger--us-metro-building-trade-permits.apify.actor/mcp"
  },
  "list_supported_permit_metros": {
    "slug": "us-metro-building-trade-permits",
    "endpoint": "https://desastreger--us-metro-building-trade-permits.apify.actor/mcp"
  },
  "search_code_violation_leads": {
    "slug": "us-municipal-code-violation-distressed-leads",
    "endpoint": "https://desastreger--us-municipal-code-violation-distressed-leads.apify.actor/mcp"
  },
  "list_code_violation_metros": {
    "slug": "us-municipal-code-violation-distressed-leads",
    "endpoint": "https://desastreger--us-municipal-code-violation-distressed-leads.apify.actor/mcp"
  },
  "search_form4_insider_trades": {
    "slug": "sec-form4-insider-cluster-signals",
    "endpoint": "https://desastreger--sec-form4-insider-cluster-signals.apify.actor/mcp"
  },
  "get_company_insider_dossier": {
    "slug": "sec-form4-insider-cluster-signals",
    "endpoint": "https://desastreger--sec-form4-insider-cluster-signals.apify.actor/mcp"
  },
  "detect_insider_cluster_buys": {
    "slug": "sec-form4-insider-cluster-signals",
    "endpoint": "https://desastreger--sec-form4-insider-cluster-signals.apify.actor/mcp"
  },
  "search_fda_device_clearances": {
    "slug": "fda-medtech-510k-approval-tracker",
    "endpoint": "https://desastreger--fda-medtech-510k-approval-tracker.apify.actor/mcp"
  },
  "get_medtech_applicant_dossier": {
    "slug": "fda-medtech-510k-approval-tracker",
    "endpoint": "https://desastreger--fda-medtech-510k-approval-tracker.apify.actor/mcp"
  },
  "lookup_fda_clearance_by_id": {
    "slug": "fda-medtech-510k-approval-tracker",
    "endpoint": "https://desastreger--fda-medtech-510k-approval-tracker.apify.actor/mcp"
  },
  "search_nonprofit_990_leads": {
    "slug": "irs-990-nonprofit-grantmaker-leads",
    "endpoint": "https://desastreger--irs-990-nonprofit-grantmaker-leads.apify.actor/mcp"
  },
  "get_nonprofit_990_dossier": {
    "slug": "irs-990-nonprofit-grantmaker-leads",
    "endpoint": "https://desastreger--irs-990-nonprofit-grantmaker-leads.apify.actor/mcp"
  },
  "screen_high_asset_foundations": {
    "slug": "irs-990-nonprofit-grantmaker-leads",
    "endpoint": "https://desastreger--irs-990-nonprofit-grantmaker-leads.apify.actor/mcp"
  },
  "search_exploited_vulnerabilities": {
    "slug": "cisa-kev-nvd-exploit-prioritizer-mcp",
    "endpoint": "https://desastreger--cisa-kev-nvd-exploit-prioritizer-mcp.apify.actor/mcp"
  },
  "score_cve_exploit_risk": {
    "slug": "cisa-kev-nvd-exploit-prioritizer-mcp",
    "endpoint": "https://desastreger--cisa-kev-nvd-exploit-prioritizer-mcp.apify.actor/mcp"
  },
  "summarize_vendor_kev_exposure": {
    "slug": "cisa-kev-nvd-exploit-prioritizer-mcp",
    "endpoint": "https://desastreger--cisa-kev-nvd-exploit-prioritizer-mcp.apify.actor/mcp"
  },
  "search_13f_whale_holdings": {
    "slug": "sec-13f-institutional-whale-holdings",
    "endpoint": "https://desastreger--sec-13f-institutional-whale-holdings.apify.actor/mcp"
  },
  "get_fund_13f_portfolio": {
    "slug": "sec-13f-institutional-whale-holdings",
    "endpoint": "https://desastreger--sec-13f-institutional-whale-holdings.apify.actor/mcp"
  },
  "find_institutional_holders_by_issuer": {
    "slug": "sec-13f-institutional-whale-holdings",
    "endpoint": "https://desastreger--sec-13f-institutional-whale-holdings.apify.actor/mcp"
  },
  "screen_entities_ofac_aml": {
    "slug": "ofac-sanctions-aml-pep-screener-mcp",
    "endpoint": "https://desastreger--ofac-sanctions-aml-pep-screener-mcp.apify.actor/mcp"
  },
  "screen_crypto_wallet_sanctions": {
    "slug": "ofac-sanctions-aml-pep-screener-mcp",
    "endpoint": "https://desastreger--ofac-sanctions-aml-pep-screener-mcp.apify.actor/mcp"
  },
  "search_ofac_sanctions_by_program": {
    "slug": "ofac-sanctions-aml-pep-screener-mcp",
    "endpoint": "https://desastreger--ofac-sanctions-aml-pep-screener-mcp.apify.actor/mcp"
  },
  "search_federal_register_rules": {
    "slug": "federal-register-regulatory-rule-radar",
    "endpoint": "https://desastreger--federal-register-regulatory-rule-radar.apify.actor/mcp"
  },
  "track_open_comment_deadlines": {
    "slug": "federal-register-regulatory-rule-radar",
    "endpoint": "https://desastreger--federal-register-regulatory-rule-radar.apify.actor/mcp"
  },
  "get_federal_register_document": {
    "slug": "federal-register-regulatory-rule-radar",
    "endpoint": "https://desastreger--federal-register-regulatory-rule-radar.apify.actor/mcp"
  },
  "screen_us_bank_health": {
    "slug": "fdic-bank-financial-health-screener",
    "endpoint": "https://desastreger--fdic-bank-financial-health-screener.apify.actor/mcp"
  },
  "search_fdic_bank_failures": {
    "slug": "fdic-bank-financial-health-screener",
    "endpoint": "https://desastreger--fdic-bank-financial-health-screener.apify.actor/mcp"
  },
  "compare_bank_financial_ratios": {
    "slug": "fdic-bank-financial-health-screener",
    "endpoint": "https://desastreger--fdic-bank-financial-health-screener.apify.actor/mcp"
  },
  "search_cpsc_product_recalls": {
    "slug": "cpsc-consumer-product-recall-monitor",
    "endpoint": "https://desastreger--cpsc-consumer-product-recall-monitor.apify.actor/mcp"
  },
  "check_nhtsa_vehicle_recalls": {
    "slug": "cpsc-consumer-product-recall-monitor",
    "endpoint": "https://desastreger--cpsc-consumer-product-recall-monitor.apify.actor/mcp"
  },
  "search_fda_enforcement_recalls": {
    "slug": "cpsc-consumer-product-recall-monitor",
    "endpoint": "https://desastreger--cpsc-consumer-product-recall-monitor.apify.actor/mcp"
  },
  "search_sec_8k_material_events": {
    "slug": "sec-8k-material-events-cyber-ma-radar",
    "endpoint": "https://desastreger--sec-8k-material-events-cyber-ma-radar.apify.actor/mcp"
  },
  "scan_cyber_and_distress_8k_alerts": {
    "slug": "sec-8k-material-events-cyber-ma-radar",
    "endpoint": "https://desastreger--sec-8k-material-events-cyber-ma-radar.apify.actor/mcp"
  },
  "get_company_8k_event_timeline": {
    "slug": "sec-8k-material-events-cyber-ma-radar",
    "endpoint": "https://desastreger--sec-8k-material-events-cyber-ma-radar.apify.actor/mcp"
  }
});

export const TOOL_PACKS = Object.freeze({
  "all": null,
  "hero": Object.freeze([
    "us-kyb-compliance-dossier",
    "ofac-sanctions-aml-pep-screener-mcp",
    "fdic-bank-financial-health-screener",
    "sec-form-d-funding-leads",
    "sec-8k-material-events-cyber-ma-radar",
    "federal-govcon-recompete-radar",
    "us-metro-building-trade-permits"
  ]),
  "kyb-aml": Object.freeze([
    "us-kyb-compliance-dossier",
    "ofac-sanctions-aml-pep-screener-mcp",
    "fdic-bank-financial-health-screener",
    "cross-border-tariff-eu-trade-mcp"
  ]),
  "venture-sec": Object.freeze([
    "sec-form-d-funding-leads",
    "sec-8k-material-events-cyber-ma-radar",
    "sec-form4-insider-cluster-signals",
    "sec-13f-institutional-whale-holdings"
  ]),
  "govcon-reg": Object.freeze([
    "federal-govcon-recompete-radar",
    "federal-register-regulatory-rule-radar",
    "epa-echo-industrial-facility-compliance",
    "irs-990-nonprofit-grantmaker-leads"
  ]),
  "cyber-infra": Object.freeze([
    "cisa-kev-nvd-exploit-prioritizer-mcp",
    "b2b-domain-mail-security-posture"
  ]),
  "healthcare-safety": Object.freeze([
    "us-healthcare-practice-owners",
    "fda-medtech-510k-approval-tracker",
    "openalex-pubmed-expert-finder-mcp",
    "cpsc-consumer-product-recall-monitor"
  ]),
  "real-assets": Object.freeze([
    "us-metro-building-trade-permits",
    "us-municipal-code-violation-distressed-leads"
  ])
});

export function resolvePackName(rawPack) {
  const normalized = String(rawPack || "all").trim().toLowerCase();
  return Object.hasOwn(TOOL_PACKS, normalized) ? normalized : "all";
}

export function getToolsForPack(rawPack) {
  const packName = resolvePackName(rawPack);
  const allowedSlugs = TOOL_PACKS[packName];
  if (!allowedSlugs) return MCP_TOOLS;
  const slugSet = new Set(allowedSlugs);
  return MCP_TOOLS.filter((tool) => slugSet.has(TOOL_ROUTES[tool.name]?.slug));
}

export const MCP_TOOLS = Object.freeze([
  {
    "name": "audit_domain_posture",
    "description": "Audit a single B2B domain (accepts raw domain, URL, or email address) via pure RFC protocols: DNS MX Email Provider (Google Workspace, Microsoft 365, Proofpoint, Mimecast, etc.), SPF policy & third-party SaaS senders (HubSpot, Salesforce, SendGrid, etc.), DMARC spoofing vulnerability, TLS X.509 certificate & SAN subdomains, IANA RDAP domain age & registrar, RIPEstat BGP/ASN hosting, and 0-100 security posture score.",
    "inputSchema": {
      "type": "object",
      "required": [
        "domain"
      ],
      "properties": {
        "domain": {
          "type": "string",
          "description": "Raw domain, website URL, or email address to audit (e.g., \"stripe.com\" or \"ceo@apify.com\")."
        },
        "includeTlsCertCheck": {
          "type": "boolean",
          "description": "Inspect live TLS X.509 certificate & SAN subdomains on port 443. Default: true.",
          "default": true
        },
        "includeRdapDomainAge": {
          "type": "boolean",
          "description": "Query official IANA RDAP bootstrap for domain registration age & registrar. Default: true.",
          "default": true
        },
        "includeBgpAsnLookup": {
          "type": "boolean",
          "description": "Query RIPEstat BGP/ASN prefix-overview for primary IPv4 hosting holder. Default: true.",
          "default": true
        }
      },
      "additionalProperties": false
    },
    "annotations": {
      "title": "Audit Domain Posture",
      "readOnlyHint": true,
      "destructiveHint": false,
      "idempotentHint": true,
      "openWorldHint": true
    }
  },
  {
    "name": "batch_audit_domains",
    "description": "Batch-audit up to 50 B2B domains concurrently via pure RFC protocols (DNS MX/SPF/DMARC/NS, TLS X.509 certificates, official IANA RDAP domain age & registrar, and RIPEstat BGP/ASN hosting) for GTM enrichment, MSP security prospecting, and vendor KYB triage.",
    "inputSchema": {
      "type": "object",
      "required": [
        "domains"
      ],
      "properties": {
        "domains": {
          "type": "array",
          "items": {
            "type": "string"
          },
          "description": "Array of domains, URLs, or email addresses to audit (1-50 per MCP call)."
        },
        "includeTlsCertCheck": {
          "type": "boolean",
          "description": "Inspect live TLS X.509 certificates on port 443. Default: true.",
          "default": true
        },
        "includeRdapDomainAge": {
          "type": "boolean",
          "description": "Query official IANA RDAP domain age & registrar. Default: true.",
          "default": true
        },
        "includeBgpAsnLookup": {
          "type": "boolean",
          "description": "Query RIPEstat BGP/ASN hosting infrastructure. Default: true.",
          "default": true
        },
        "concurrency": {
          "type": "integer",
          "description": "Parallel inspection concurrency (1-20). Default: 5.",
          "default": 5
        }
      },
      "additionalProperties": false
    },
    "annotations": {
      "title": "Batch Audit Domains",
      "readOnlyHint": true,
      "destructiveHint": false,
      "idempotentHint": true,
      "openWorldHint": true
    }
  },
  {
    "name": "lookup_us_hts_tariff",
    "description": "Look up official US Harmonized Tariff Schedule (HTS) duty rates from USITC, deterministically compute base ad-valorem USD duty estimates for a shipment value, inherit 8-digit parent rates on statistical subheadings, and flag Chapter 99 / Section 301 trade-remedy footnotes.",
    "inputSchema": {
      "type": "object",
      "properties": {
        "htsKeywords": {
          "type": "array",
          "items": {
            "type": "string"
          },
          "description": "Product keywords or 4-10 digit HTS code prefixes (e.g., [\"lithium ion\"], [\"8507.60\"], [\"semiconductor\"])."
        },
        "keyword": {
          "type": "string",
          "description": "Optional single keyword or HTS code query (alias merged with htsKeywords)."
        },
        "shipmentValueUsd": {
          "type": "number",
          "description": "Customs shipment value in USD for deterministic ad-valorem duty calculation. Default: 10000.",
          "default": 10000
        },
        "maxResults": {
          "type": "integer",
          "description": "Maximum HTS tariff records to return (1-50 in MCP mode). Default: 10.",
          "default": 10
        }
      },
      "additionalProperties": false
    },
    "annotations": {
      "title": "Lookup US HTS Tariff",
      "readOnlyHint": true,
      "destructiveHint": false,
      "idempotentHint": true,
      "openWorldHint": true
    }
  },
  {
    "name": "verify_eu_vat_numbers",
    "description": "Verify European Union corporate VAT numbers in real time via the official European Commission VIES REST API, returning legal entity names, registered addresses, and member-state availability status.",
    "inputSchema": {
      "type": "object",
      "properties": {
        "euVatNumbers": {
          "type": "array",
          "items": {
            "type": "string"
          },
          "description": "EU VAT numbers including 2-letter country prefix (e.g., [\"IE6388047V\", \"DE123456789\"])."
        },
        "vatNumber": {
          "type": "string",
          "description": "Optional single EU VAT number string (alias merged with euVatNumbers)."
        },
        "maxResults": {
          "type": "integer",
          "description": "Maximum VAT verification records to return (1-50 in MCP mode). Default: 10.",
          "default": 10
        }
      },
      "additionalProperties": false
    },
    "annotations": {
      "title": "Verify EU VAT Numbers",
      "readOnlyHint": true,
      "destructiveHint": false,
      "idempotentHint": true,
      "openWorldHint": true
    }
  },
  {
    "name": "search_eu_ted_tenders",
    "description": "Search European public procurement tenders and contract notices from the official EU Tenders Electronic Daily (TED) Open API v3 by keywords, 8-digit CPV codes, and 3-letter ISO country codes.",
    "inputSchema": {
      "type": "object",
      "properties": {
        "tedKeywords": {
          "type": "array",
          "items": {
            "type": "string"
          },
          "description": "Keywords (e.g., [\"cybersecurity\", \"cloud\"]) or 8-digit CPV codes (e.g., [\"72000000\"])."
        },
        "keyword": {
          "type": "string",
          "description": "Optional single keyword or CPV code string (alias merged with tedKeywords)."
        },
        "tedCountries": {
          "type": "array",
          "items": {
            "type": "string"
          },
          "description": "Optional 3-letter ISO country codes (e.g., [\"DEU\", \"FRA\", \"IRL\", \"NLD\"])."
        },
        "maxResults": {
          "type": "integer",
          "description": "Maximum EU tender notices to return (1-50 in MCP mode). Default: 10.",
          "default": 10
        }
      },
      "additionalProperties": false
    },
    "annotations": {
      "title": "Search EU TED Tenders",
      "readOnlyHint": true,
      "destructiveHint": false,
      "idempotentHint": true,
      "openWorldHint": true
    }
  },
  {
    "name": "search_epa_facility_violations",
    "description": "Screen US industrial facilities, manufacturing plants, refineries, and utilities for Clean Water Act (NPDES), Clean Air Act, and RCRA hazardous waste violations, SNC/HPV flags, inspections, and civil penalties via official US EPA ECHO REST APIs.",
    "inputSchema": {
      "type": "object",
      "properties": {
        "programs": {
          "type": "array",
          "items": {
            "type": "string",
            "enum": [
              "cwa",
              "air",
              "rcra"
            ]
          },
          "description": "EPA statute programs to query: \"cwa\" (Clean Water Act NPDES), \"air\" (Clean Air Act), \"rcra\" (RCRA Hazardous Waste). Default: [\"cwa\", \"air\"].",
          "default": [
            "cwa",
            "air"
          ]
        },
        "states": {
          "type": "array",
          "items": {
            "type": "string"
          },
          "description": "2-letter US state codes (e.g., [\"DE\"], [\"TX\", \"LA\"]). Default: [\"DE\"].",
          "default": [
            "DE"
          ]
        },
        "violationsOnly": {
          "type": "boolean",
          "description": "Return only facilities with violations, SNC/HPV flags, formal enforcement actions, or penalties. Default: true.",
          "default": true
        },
        "facilityName": {
          "type": "string",
          "description": "Optional partial or exact facility/company name filter."
        },
        "city": {
          "type": "string",
          "description": "Optional city name filter."
        },
        "naicsCode": {
          "type": "string",
          "description": "Optional 2-to-6 digit NAICS industry code prefix (e.g., \"325\")."
        },
        "minPenaltyUsd": {
          "type": "number",
          "description": "Minimum total formal enforcement civil penalties in USD. Default: 0.",
          "default": 0
        },
        "maxResults": {
          "type": "integer",
          "description": "Maximum facility records to return (1-50 in MCP mode). Default: 10.",
          "default": 10
        }
      },
      "additionalProperties": false
    },
    "annotations": {
      "title": "Search EPA Facility Violations",
      "readOnlyHint": true,
      "destructiveHint": false,
      "idempotentHint": true,
      "openWorldHint": true
    }
  },
  {
    "name": "lookup_facility_compliance",
    "description": "Look up cross-statute US EPA compliance history, permits, inspections, SNC status, and penalties for a specific facility by EPA FRS Registry ID, source permit ID (NPDES/AIR/RCRA), or facility name.",
    "inputSchema": {
      "type": "object",
      "properties": {
        "registryId": {
          "type": "string",
          "description": "EPA FRS 12-digit Registry ID (e.g., \"110000338652\")."
        },
        "sourcePermitId": {
          "type": "string",
          "description": "Program-specific NPDES, CAA, or RCRA source permit ID (e.g., \"DE0000299\")."
        },
        "facilityName": {
          "type": "string",
          "description": "Facility or company name when Registry ID / Permit ID is unknown."
        },
        "state": {
          "type": "string",
          "description": "Optional 2-letter US state code to scope facilityName lookups (e.g., \"DE\")."
        },
        "city": {
          "type": "string",
          "description": "Optional city filter for facilityName lookups."
        },
        "programs": {
          "type": "array",
          "items": {
            "type": "string",
            "enum": [
              "cwa",
              "air",
              "rcra"
            ]
          },
          "description": "Statute programs to check for this facility. Default: [\"cwa\", \"air\", \"rcra\"].",
          "default": [
            "cwa",
            "air",
            "rcra"
          ]
        },
        "violationsOnly": {
          "type": "boolean",
          "description": "When false (default for lookup), returns both clean and non-compliant permits held by the facility.",
          "default": false
        },
        "maxResults": {
          "type": "integer",
          "description": "Maximum permit compliance records to return (1-50). Default: 10.",
          "default": 10
        }
      },
      "additionalProperties": false
    },
    "annotations": {
      "title": "Lookup Facility Compliance",
      "readOnlyHint": true,
      "destructiveHint": false,
      "idempotentHint": true,
      "openWorldHint": true
    }
  },
  {
    "name": "search_expiring_recompete_contracts",
    "description": "Search active US federal contracts (USASpending.gov) expiring within the next N days to identify incumbent recompete capture opportunities, incumbent vendor names, obligated contract values, NAICS codes, and awarding agencies.",
    "inputSchema": {
      "type": "object",
      "properties": {
        "keywords": {
          "type": "array",
          "items": {
            "type": "string"
          },
          "description": "Optional domain keywords (e.g., [\"cybersecurity\", \"cloud migration\"])."
        },
        "naicsCodes": {
          "type": "array",
          "items": {
            "type": "string"
          },
          "description": "Optional 6-digit NAICS codes (e.g., [\"541512\", \"541511\"])."
        },
        "expiringWithinDays": {
          "type": "integer",
          "description": "Days ahead from today for Period of Performance End Date (1-1095). Default: 180.",
          "default": 180
        },
        "minAwardAmount": {
          "type": "number",
          "description": "Minimum contract award value in USD. Default: 50000.",
          "default": 50000
        },
        "states": {
          "type": "array",
          "items": {
            "type": "string"
          },
          "description": "Optional 2-letter US Place of Performance state codes (e.g., [\"VA\", \"MD\", \"DC\"])."
        },
        "sortBy": {
          "type": "string",
          "enum": [
            "amount_desc",
            "expiration_asc"
          ],
          "description": "Sort by highest contract value (\"amount_desc\") or soonest expiration (\"expiration_asc\").",
          "default": "amount_desc"
        },
        "maxResults": {
          "type": "integer",
          "description": "Maximum recompete contracts to return (1-50 in MCP mode). Default: 10.",
          "default": 10
        }
      },
      "additionalProperties": false
    },
    "annotations": {
      "title": "Search Expiring Recompete Contracts",
      "readOnlyHint": true,
      "destructiveHint": false,
      "idempotentHint": true,
      "openWorldHint": true
    }
  },
  {
    "name": "search_open_federal_grants",
    "description": "Search live open (\"posted\") and upcoming (\"forecasted\") US federal grant & R&D funding opportunities directly from official Grants.gov APIs.",
    "inputSchema": {
      "type": "object",
      "properties": {
        "keywords": {
          "type": "array",
          "items": {
            "type": "string"
          },
          "description": "Optional topic keywords (e.g., [\"artificial intelligence\", \"quantum\"])."
        },
        "keyword": {
          "type": "string",
          "description": "Optional single keyword string query (alias merged with keywords)."
        },
        "agencies": {
          "type": "array",
          "items": {
            "type": "string"
          },
          "description": "Optional federal agency codes filter (e.g., [\"DOD\", \"NSF\", \"HHS\", \"DOE\"])."
        },
        "oppStatuses": {
          "type": "string",
          "description": "Pipe-delimited Grants.gov statuses. Default: \"forecasted|posted\".",
          "default": "forecasted|posted"
        },
        "maxResults": {
          "type": "integer",
          "description": "Maximum grant opportunities to return (1-50 in MCP mode). Default: 10.",
          "default": 10
        }
      },
      "additionalProperties": false
    },
    "annotations": {
      "title": "Search Open Federal Grants",
      "readOnlyHint": true,
      "destructiveHint": false,
      "idempotentHint": true,
      "openWorldHint": true
    }
  },
  {
    "name": "find_clinical_trial_investigators",
    "description": "Find active Recruiting and upcoming clinical trial Principal Investigators, direct Central Contacts (unmasked emails and phone numbers), biotech/pharma vs academic sponsors, trial phases, and clinical sites via official NIH ClinicalTrials.gov REST API v2.",
    "inputSchema": {
      "type": "object",
      "properties": {
        "query": {
          "type": "string",
          "description": "Therapeutic area, biomarker, disease, or modality keyword (e.g., \"CAR-T immunotherapy\", \"CRISPR\", \"KRAS G12C\").",
          "default": "CAR-T immunotherapy"
        },
        "trialStatuses": {
          "type": "array",
          "items": {
            "type": "string"
          },
          "description": "ClinicalTrials.gov v2 recruitment statuses (e.g., [\"RECRUITING\", \"NOT_YET_RECRUITING\"]).",
          "default": [
            "RECRUITING",
            "NOT_YET_RECRUITING"
          ]
        },
        "requireDirectContact": {
          "type": "boolean",
          "description": "When true, only return trials exposing a direct unmasked contact email or phone number.",
          "default": false
        },
        "maxResults": {
          "type": "integer",
          "description": "Maximum trial investigator leads to return (1-50 in MCP mode). Default: 10.",
          "default": 10
        }
      },
      "additionalProperties": false
    },
    "annotations": {
      "title": "Find Clinical Trial Investigators",
      "readOnlyHint": true,
      "destructiveHint": false,
      "idempotentHint": true,
      "openWorldHint": true
    }
  },
  {
    "name": "search_pubmed_kol_experts",
    "description": "Search peer-reviewed biomedical Key Opinion Leaders (KOLs) and Principal Investigators from official PubMed / EMBL-EBI Europe PMC APIs, extracting institutional affiliations, corresponding emails, citation counts, NIH/research grant IDs, ORCIDs, and open-access links.",
    "inputSchema": {
      "type": "object",
      "properties": {
        "query": {
          "type": "string",
          "description": "Biomedical topic, disease, target, or R&D technology query (e.g., \"CAR-T immunotherapy\", \"GLP-1 obesity\").",
          "default": "CAR-T immunotherapy"
        },
        "minCitations": {
          "type": "integer",
          "description": "Minimum citation count filter for KOL publications. Default: 0.",
          "default": 0
        },
        "maxResults": {
          "type": "integer",
          "description": "Maximum PubMed KOL leads to return (1-50 in MCP mode). Default: 10.",
          "default": 10
        }
      },
      "additionalProperties": false
    },
    "annotations": {
      "title": "Search Pubmed KOL Experts",
      "readOnlyHint": true,
      "destructiveHint": false,
      "idempotentHint": true,
      "openWorldHint": true
    }
  },
  {
    "name": "search_startup_funding_leads",
    "description": "Search real-time US startup venture & private placement funding rounds from official SEC EDGAR Form D filings. Returns decision-maker names/titles, phone, HQ address, exact amount raised, EIN, and optional federal grant history.",
    "inputSchema": {
      "type": "object",
      "properties": {
        "daysBack": {
          "type": "integer",
          "description": "Lookback window in days (1-365). Default: 7.",
          "default": 7
        },
        "startDate": {
          "type": "string",
          "description": "Optional explicit YYYY-MM-DD start date."
        },
        "endDate": {
          "type": "string",
          "description": "Optional explicit YYYY-MM-DD end date."
        },
        "maxResults": {
          "type": "integer",
          "description": "Maximum leads to return (1-50 in MCP mode). Default: 10.",
          "default": 10
        },
        "operatingCompaniesOnly": {
          "type": "boolean",
          "description": "Exclude pooled hedge/PE/VC funds and SPVs so only operating startups are returned. Default: true.",
          "default": true
        },
        "minAmountSold": {
          "type": "number",
          "description": "Minimum USD capital already closed in the round (e.g., 250000).",
          "default": 0
        },
        "states": {
          "type": "array",
          "items": {
            "type": "string"
          },
          "description": "Filter by 2-letter US state codes (e.g., [\"CA\", \"NY\", \"TX\"])."
        },
        "industries": {
          "type": "array",
          "items": {
            "type": "string"
          },
          "description": "Filter by industry keywords (e.g., [\"Technology\", \"Biotechnology\", \"Health Care\"])."
        },
        "searchQuery": {
          "type": "string",
          "description": "Optional full-text keyword or company name filter."
        },
        "enrichWithFederalAwards": {
          "type": "boolean",
          "description": "Cross-check USASpending.gov for SBIR/STTR grants & federal contracts. Default: false.",
          "default": false
        }
      },
      "additionalProperties": false
    },
    "annotations": {
      "title": "Search Startup Funding Leads",
      "readOnlyHint": true,
      "destructiveHint": false,
      "idempotentHint": true,
      "openWorldHint": true
    }
  },
  {
    "name": "get_company_funding_dossier",
    "description": "Look up a specific US private company by name or CIK across SEC EDGAR Form D filings, SEC entity metadata (EIN, SIC, prior rounds), and USASpending.gov federal contracts/grants.",
    "inputSchema": {
      "type": "object",
      "required": [
        "companyQuery"
      ],
      "properties": {
        "companyQuery": {
          "type": "string",
          "description": "Company legal name or 10-digit SEC CIK."
        },
        "daysBack": {
          "type": "integer",
          "description": "Lookback window in days (default: 365).",
          "default": 365
        }
      },
      "additionalProperties": false
    },
    "annotations": {
      "title": "Get Company Funding Dossier",
      "readOnlyHint": true,
      "destructiveHint": false,
      "idempotentHint": true,
      "openWorldHint": true
    }
  },
  {
    "name": "summarize_funding_market",
    "description": "Aggregate recent US private placement volume, median/total capital raised, top states, and top industries from recent SEC Form D operating startup filings.",
    "inputSchema": {
      "type": "object",
      "properties": {
        "daysBack": {
          "type": "integer",
          "description": "Lookback window in days (default: 7).",
          "default": 7
        },
        "sampleSize": {
          "type": "integer",
          "description": "Number of operating startup filings to analyze (5-50, default: 20).",
          "default": 20
        }
      },
      "additionalProperties": false
    },
    "annotations": {
      "title": "Summarize Funding Market",
      "readOnlyHint": true,
      "destructiveHint": false,
      "idempotentHint": true,
      "openWorldHint": true
    }
  },
  {
    "name": "search_healthcare_practice_owners",
    "description": "Search US dental, medspa, dermatology, physical therapy, chiropractic, optometry, urgent care, pharmacy, and specialty healthcare practice organizations (CMS NPPES v2.1 NPI-2) to extract Authorized Official (owner/president) names, clinician credentials (DDS, DMD, MD, DO, PT), direct phone numbers, ownership classification, and 0-100 B2B lead scores.",
    "inputSchema": {
      "type": "object",
      "properties": {
        "specialty": {
          "type": "string",
          "enum": [
            "dentist",
            "orthodontics",
            "dermatology",
            "physical_therapy",
            "chiropractic",
            "optometry",
            "mental_health",
            "urgent_care",
            "ambulatory_surgery",
            "home_health",
            "pharmacy",
            "plastic_surgery",
            "custom"
          ],
          "description": "Healthcare specialty preset (e.g., \"dentist\", \"orthodontics\", \"dermatology\", \"physical_therapy\", \"chiropractic\", \"optometry\", \"plastic_surgery\", \"custom\"). Default: \"dentist\".",
          "default": "dentist"
        },
        "customTaxonomy": {
          "type": "string",
          "description": "Optional custom CMS NPPES taxonomy_description when specialty is \"custom\" (e.g., \"Podiatrist\", \"Ophthalmology\")."
        },
        "states": {
          "type": "array",
          "items": {
            "type": "string"
          },
          "description": "2-letter US state codes (e.g., [\"TX\", \"FL\"]). Default: [\"TX\"].",
          "default": [
            "TX"
          ]
        },
        "city": {
          "type": "string",
          "description": "Optional city filter (e.g., \"Austin\", \"Dallas\")."
        },
        "postalCode": {
          "type": "string",
          "description": "Optional 5-digit ZIP code or wildcard ZIP prefix (e.g., \"752*\")."
        },
        "requireAuthorizedOfficial": {
          "type": "boolean",
          "description": "Only emit practices with a named Authorized Official. Default: true.",
          "default": true
        },
        "independentPracticesOnly": {
          "type": "boolean",
          "description": "Filter out massive corporate hospital/pharmacy/DSO chains (Walgreens, CVS, HCA, Kaiser, Aspen Dental) and multi-location corporate groups. Default: false.",
          "default": false
        },
        "maxResults": {
          "type": "integer",
          "description": "Maximum practice owner leads to return (1-100 in MCP mode). Default: 10.",
          "default": 10
        }
      },
      "additionalProperties": false
    },
    "annotations": {
      "title": "Search Healthcare Practice Owners",
      "readOnlyHint": true,
      "destructiveHint": false,
      "idempotentHint": true,
      "openWorldHint": true
    }
  },
  {
    "name": "lookup_practice_by_npi",
    "description": "Look up a specific US healthcare practice organization by its 10-digit National Provider Identifier (NPI) from CMS NPPES v2.1 and return normalized Authorized Official, phones, taxonomy, ownership type, and lead score.",
    "inputSchema": {
      "type": "object",
      "required": [
        "npi"
      ],
      "properties": {
        "npi": {
          "type": "string",
          "description": "10-digit US National Provider Identifier (e.g., \"1043458821\")."
        }
      },
      "additionalProperties": false
    },
    "annotations": {
      "title": "Lookup Practice By NPI",
      "readOnlyHint": true,
      "destructiveHint": false,
      "idempotentHint": true,
      "openWorldHint": true
    }
  },
  {
    "name": "screen_company_kyb",
    "description": "Generate a deterministic Know-Your-Business (KYB) & vendor compliance dossier for a single company across 5 official public registries: GLEIF Global LEI, SEC EDGAR, FDA openFDA Recalls, CFPB Consumer Complaints, and USASpending Federal Contracts.",
    "inputSchema": {
      "type": "object",
      "required": [
        "companyName"
      ],
      "properties": {
        "companyName": {
          "type": "string",
          "description": "Company legal or trade name to screen (e.g., \"Pfizer\", \"Medtronic\")."
        },
        "includeGleifLei": {
          "type": "boolean",
          "description": "Cross-check GLEIF Global LEI registry (ACTIVE/ISSUED status, jurisdiction, HQ address). Default: true.",
          "default": true
        },
        "includeSecFilings": {
          "type": "boolean",
          "description": "Cross-check SEC EDGAR EFTS filings (CIK, display names, recent 10-K/10-Q/8-K/Form D filings). Default: true.",
          "default": true
        },
        "includeFdaEnforcement": {
          "type": "boolean",
          "description": "Cross-check FDA openFDA Drug & Device recall enforcement databases. Default: true.",
          "default": true
        },
        "includeCfpbComplaints": {
          "type": "boolean",
          "description": "Cross-check CFPB Consumer Complaint database. Default: true.",
          "default": true
        },
        "includeFederalAwards": {
          "type": "boolean",
          "description": "Cross-check USASpending.gov prime federal contract awards (A/B/C/D). Default: true.",
          "default": true
        }
      },
      "additionalProperties": false
    },
    "annotations": {
      "title": "Screen Company KYB",
      "readOnlyHint": true,
      "destructiveHint": false,
      "idempotentHint": true,
      "openWorldHint": true
    }
  },
  {
    "name": "batch_screen_companies",
    "description": "Batch-screen up to 20 companies across GLEIF LEI, SEC EDGAR, FDA openFDA Recalls, CFPB Consumer Complaints, and USASpending Federal Contracts, returning deterministic 0-100 KYB verification scores, verification statuses, and risk flags.",
    "inputSchema": {
      "type": "object",
      "required": [
        "companies"
      ],
      "properties": {
        "companies": {
          "type": "array",
          "items": {
            "type": "string"
          },
          "description": "Array of up to 20 company names to screen (e.g., [\"Pfizer\", \"Medtronic\"]).",
          "minItems": 1,
          "maxItems": 20
        },
        "includeGleifLei": {
          "type": "boolean",
          "description": "Cross-check GLEIF Global LEI registry (ACTIVE/ISSUED status, jurisdiction, HQ address). Default: true.",
          "default": true
        },
        "includeSecFilings": {
          "type": "boolean",
          "description": "Cross-check SEC EDGAR EFTS filings (CIK, display names, recent 10-K/10-Q/8-K/Form D filings). Default: true.",
          "default": true
        },
        "includeFdaEnforcement": {
          "type": "boolean",
          "description": "Cross-check FDA openFDA Drug & Device recall enforcement databases. Default: true.",
          "default": true
        },
        "includeCfpbComplaints": {
          "type": "boolean",
          "description": "Cross-check CFPB Consumer Complaint database. Default: true.",
          "default": true
        },
        "includeFederalAwards": {
          "type": "boolean",
          "description": "Cross-check USASpending.gov prime federal contract awards (A/B/C/D). Default: true.",
          "default": true
        }
      },
      "additionalProperties": false
    },
    "annotations": {
      "title": "Batch Screen Companies",
      "readOnlyHint": true,
      "destructiveHint": false,
      "idempotentHint": true,
      "openWorldHint": true
    }
  },
  {
    "name": "search_metro_building_permits",
    "description": "Search live municipal building, solar PV, roofing, electrical, HVAC/mechanical, plumbing, new construction, and commercial remodel permits across major US metros (Chicago, Austin, Seattle, Los Angeles, San Francisco) with contractor names, valuations, and B2B lead scores.",
    "inputSchema": {
      "type": "object",
      "properties": {
        "metros": {
          "type": "array",
          "items": {
            "type": "string",
            "enum": [
              "chicago",
              "austin",
              "seattle",
              "los_angeles",
              "san_francisco"
            ]
          },
          "description": "US metro portals to query. Supported keys: \"chicago\", \"austin\", \"seattle\", \"los_angeles\", \"san_francisco\". Default: [\"chicago\", \"austin\", \"seattle\"].",
          "default": [
            "chicago",
            "austin",
            "seattle"
          ]
        },
        "tradeFilter": {
          "type": "string",
          "enum": [
            "all",
            "solar",
            "roofing",
            "electrical",
            "hvac_mechanical",
            "plumbing",
            "new_construction",
            "commercial_remodel"
          ],
          "description": "Filter permits by specialty trade or construction category (\"all\", \"solar\", \"roofing\", \"electrical\", \"hvac_mechanical\", \"plumbing\", \"new_construction\", \"commercial_remodel\"). Default: \"all\".",
          "default": "all"
        },
        "minEstimatedCostUsd": {
          "type": "integer",
          "description": "Minimum reported project valuation / estimated cost in USD. Default: 0.",
          "default": 0
        },
        "keywords": {
          "type": "array",
          "items": {
            "type": "string"
          },
          "description": "Optional keywords matched against work description, permit type, contractor name, or address (e.g., [\"EV charger\", \"heat pump\"])."
        },
        "maxResults": {
          "type": "integer",
          "description": "Maximum permit leads to return (1-50 in MCP Standby mode). Default: 10.",
          "default": 10
        }
      },
      "additionalProperties": false
    },
    "annotations": {
      "title": "Search Metro Building Permits",
      "readOnlyHint": true,
      "destructiveHint": false,
      "idempotentHint": true,
      "openWorldHint": true
    }
  },
  {
    "name": "list_supported_permit_metros",
    "description": "List all supported US municipal building permit Socrata portals (Chicago, Austin, Seattle, Los Angeles, San Francisco), their live dataset URLs, ordering fields, and supported trade filters.",
    "inputSchema": {
      "type": "object",
      "properties": {},
      "additionalProperties": false
    },
    "annotations": {
      "title": "List Supported Permit Metros",
      "readOnlyHint": true,
      "destructiveHint": false,
      "idempotentHint": true,
      "openWorldHint": true
    }
  },
  {
    "name": "search_code_violation_leads",
    "description": "Search active municipal code enforcement, housing habitability violations, condemned/vacant structures, blight, and distressed property leads across 6 US Socrata portals (Austin, Seattle, San Francisco, Buffalo, Montgomery County MD, Cincinnati) with parcel IDs, geocodes, distress scores, and investor priority tiers.",
    "inputSchema": {
      "type": "object",
      "properties": {
        "metros": {
          "type": "array",
          "items": {
            "type": "string",
            "enum": [
              "austin",
              "seattle",
              "san_francisco",
              "buffalo",
              "montgomery_md",
              "cincinnati"
            ]
          },
          "description": "US municipal portals to query. Supported keys: \"austin\", \"seattle\", \"san_francisco\", \"buffalo\", \"montgomery_md\", \"cincinnati\". Default: [\"austin\", \"san_francisco\", \"buffalo\"].",
          "default": [
            "austin",
            "san_francisco",
            "buffalo"
          ]
        },
        "distressFilter": {
          "type": "string",
          "enum": [
            "all",
            "structural_hazard",
            "vacant_abandoned",
            "fire_electrical_plumbing",
            "housing_habitability",
            "unpermitted_zoning",
            "exterior_blight"
          ],
          "description": "Filter leads by property distress category (\"all\", \"structural_hazard\", \"vacant_abandoned\", \"fire_electrical_plumbing\", \"housing_habitability\", \"unpermitted_zoning\", \"exterior_blight\"). Default: \"all\".",
          "default": "all"
        },
        "openCasesOnly": {
          "type": "boolean",
          "description": "When true, returns only open/active/unresolved municipal code enforcement cases. Default: false.",
          "default": false
        },
        "keywords": {
          "type": "array",
          "items": {
            "type": "string"
          },
          "description": "Optional keywords matched against violation description, violation type, status, parcel ID, or address (e.g., [\"condemned\", \"mold\", \"vacant\"])."
        },
        "maxResults": {
          "type": "integer",
          "description": "Maximum code violation leads to return (1-50 in MCP Standby mode). Default: 10.",
          "default": 10
        }
      },
      "additionalProperties": false
    },
    "annotations": {
      "title": "Search Code Violation Leads",
      "readOnlyHint": true,
      "destructiveHint": false,
      "idempotentHint": true,
      "openWorldHint": true
    }
  },
  {
    "name": "list_code_violation_metros",
    "description": "List all 6 supported US municipal code enforcement Socrata portals (Austin, Seattle, San Francisco, Buffalo, Montgomery County MD, Cincinnati), their live dataset URLs, ordering fields, and supported distress filters.",
    "inputSchema": {
      "type": "object",
      "properties": {},
      "additionalProperties": false
    },
    "annotations": {
      "title": "List Code Violation Metros",
      "readOnlyHint": true,
      "destructiveHint": false,
      "idempotentHint": true,
      "openWorldHint": true
    }
  },
  {
    "name": "search_form4_insider_trades",
    "description": "Search real-time US corporate insider buys and sales from official SEC EDGAR Form 4 XML filings. Filter by stock tickers, CIKs, date window, open-market purchases only (code P), Rule 10b5-1 plan exclusion, or minimum USD transaction value. Returns insider role, 10b5-1 flag, transaction rows, clusterBuyCount, and 0-100 signalScore.",
    "inputSchema": {
      "type": "object",
      "properties": {
        "tickers": {
          "type": "array",
          "items": {
            "type": "string"
          },
          "description": "Optional US stock tickers (e.g., [\"NVDA\", \"AAPL\"]). Omit for market-wide Form 4 scan."
        },
        "ciks": {
          "type": "array",
          "items": {
            "type": "string"
          },
          "description": "Optional SEC CIK numbers (e.g., [\"0001045810\"])."
        },
        "daysBack": {
          "type": "integer",
          "description": "Lookback window in days (1-365). Default: 7.",
          "default": 7
        },
        "startDate": {
          "type": "string",
          "description": "Optional explicit YYYY-MM-DD start date."
        },
        "endDate": {
          "type": "string",
          "description": "Optional explicit YYYY-MM-DD end date."
        },
        "openMarketPurchasesOnly": {
          "type": "boolean",
          "description": "Only return filings with open-market purchases (transactionCode = P). Default: false.",
          "default": false
        },
        "exclude10b51Plans": {
          "type": "boolean",
          "description": "Exclude pre-scheduled Rule 10b5-1 plan trades (aff10b5One = true). Default: false.",
          "default": false
        },
        "minTransactionValueUsd": {
          "type": "number",
          "description": "Minimum transaction dollar value in USD. Default: 0.",
          "default": 0
        },
        "searchQuery": {
          "type": "string",
          "description": "Optional company, ticker, or insider name keyword."
        },
        "maxResults": {
          "type": "integer",
          "description": "Maximum signals to return (1-50 in MCP mode). Default: 10.",
          "default": 10
        }
      },
      "additionalProperties": false
    },
    "annotations": {
      "title": "Search SEC Form 4 Insider Trades",
      "readOnlyHint": true,
      "destructiveHint": false,
      "idempotentHint": true,
      "openWorldHint": true
    }
  },
  {
    "name": "get_company_insider_dossier",
    "description": "Pull a complete insider trading dossier for a specific US public company by stock ticker (e.g., \"NVDA\") or 10-digit SEC CIK, summarizing net insider buying vs selling, Rule 10b5-1 plan ratio, cluster buy count, and recent Form 4 / 4/A filings.",
    "inputSchema": {
      "type": "object",
      "required": [
        "tickerOrCik"
      ],
      "properties": {
        "tickerOrCik": {
          "type": "string",
          "description": "Stock ticker symbol (e.g., \"NVDA\") or 10-digit SEC CIK (e.g., \"0001045810\")."
        },
        "daysBack": {
          "type": "integer",
          "description": "Lookback window in days (1-365). Default: 90.",
          "default": 90
        },
        "maxResults": {
          "type": "integer",
          "description": "Maximum recent Form 4 filings to inspect (1-50). Default: 15.",
          "default": 15
        },
        "includeAmendments": {
          "type": "boolean",
          "description": "Include Form 4/A amended filings. Default: true.",
          "default": true
        }
      },
      "additionalProperties": false
    },
    "annotations": {
      "title": "Get Company Insider Trading Dossier",
      "readOnlyHint": true,
      "destructiveHint": false,
      "idempotentHint": true,
      "openWorldHint": true
    }
  },
  {
    "name": "detect_insider_cluster_buys",
    "description": "Scan recent SEC Form 4 filings for multi-insider open-market cluster buys (2+ distinct insiders purchasing shares of the same company with code P), prioritizing discretionary C-suite buys outside Rule 10b5-1 plans.",
    "inputSchema": {
      "type": "object",
      "properties": {
        "tickers": {
          "type": "array",
          "items": {
            "type": "string"
          },
          "description": "Optional list of tickers to check for cluster buys. Omit for market-wide scan."
        },
        "daysBack": {
          "type": "integer",
          "description": "Lookback window in days (1-90). Default: 14.",
          "default": 14
        },
        "minClusterSize": {
          "type": "integer",
          "description": "Minimum distinct insiders buying the same ticker (default: 2).",
          "default": 2
        },
        "exclude10b51Plans": {
          "type": "boolean",
          "description": "Exclude Rule 10b5-1 scheduled purchases. Default: true.",
          "default": true
        },
        "minTransactionValueUsd": {
          "type": "number",
          "description": "Minimum USD purchase per filing. Default: 10000.",
          "default": 10000
        },
        "scanLimit": {
          "type": "integer",
          "description": "Number of open-market purchase filings to scan and group (5-100). Default: 40.",
          "default": 40
        }
      },
      "additionalProperties": false
    },
    "annotations": {
      "title": "Detect Insider Cluster Buys",
      "readOnlyHint": true,
      "destructiveHint": false,
      "idempotentHint": true,
      "openWorldHint": true
    }
  },
  {
    "name": "search_fda_device_clearances",
    "description": "Search newly cleared FDA 510(k) and Premarket Approval (PMA) medical devices via official openFDA APIs, returning normalized device names, direct applicant contact names, mailing addresses, product codes, device classes, FDA summary URLs, and optional openFDA device recall history.",
    "inputSchema": {
      "type": "object",
      "properties": {
        "daysBack": {
          "type": "integer",
          "description": "Number of past days of FDA decision_date records to scan (1-3650). Default: 90.",
          "default": 90
        },
        "submissionType": {
          "type": "string",
          "enum": [
            "all",
            "510k",
            "pma"
          ],
          "description": "Filter by FDA pathway: \"all\" (510k + PMA), \"510k\", or \"pma\". Default: \"all\".",
          "default": "all"
        },
        "applicantQuery": {
          "type": "string",
          "description": "Optional MedTech company/applicant name filter (e.g., \"Boston Scientific\", \"Medtronic\")."
        },
        "deviceKeyword": {
          "type": "string",
          "description": "Optional keyword across device_name, trade_name, or generic_name (e.g., \"catheter\", \"MRI\")."
        },
        "medicalSpecialty": {
          "type": "string",
          "description": "Optional FDA advisory committee / medical specialty (e.g., \"Cardiovascular\", \"Orthopedic\", \"Radiology\")."
        },
        "countryCode": {
          "type": "string",
          "description": "Optional 2-letter ISO country code filter (e.g., \"US\", \"DE\")."
        },
        "includeRecallHistory": {
          "type": "boolean",
          "description": "Enrich each clearance with applicant recall count and latest Class I/II/III recall status. Default: true.",
          "default": true
        },
        "maxResults": {
          "type": "integer",
          "description": "Maximum clearance leads to return (1-50 in MCP mode). Default: 10.",
          "default": 10
        }
      },
      "additionalProperties": false
    },
    "annotations": {
      "title": "Search FDA 510(k) & PMA Device Clearances",
      "readOnlyHint": true,
      "destructiveHint": false,
      "idempotentHint": true,
      "openWorldHint": true
    }
  },
  {
    "name": "get_medtech_applicant_dossier",
    "description": "Build a 360-degree FDA regulatory dossier for a specific MedTech manufacturer/applicant, combining recent 510(k) clearances (with direct regulatory contacts), PMA approvals/supplements, and full openFDA device recall/enforcement history.",
    "inputSchema": {
      "type": "object",
      "required": [
        "applicantName"
      ],
      "properties": {
        "applicantName": {
          "type": "string",
          "description": "MedTech manufacturer or applicant name (e.g., \"Boston Scientific\", \"Stryker\", \"Medtronic\")."
        },
        "daysBack": {
          "type": "integer",
          "description": "Historical decision_date lookback in days (1-3650). Default: 365.",
          "default": 365
        },
        "submissionType": {
          "type": "string",
          "enum": [
            "all",
            "510k",
            "pma"
          ],
          "description": "Filter clearances by \"all\", \"510k\", or \"pma\". Default: \"all\".",
          "default": "all"
        },
        "maxResults": {
          "type": "integer",
          "description": "Maximum clearance records to return in the dossier (1-50). Default: 15.",
          "default": 15
        }
      },
      "additionalProperties": false
    },
    "annotations": {
      "title": "Get MedTech Applicant Regulatory Dossier",
      "readOnlyHint": true,
      "destructiveHint": false,
      "idempotentHint": true,
      "openWorldHint": true
    }
  },
  {
    "name": "lookup_fda_clearance_by_id",
    "description": "Look up a specific FDA 510(k) K-number (e.g., \"K261026\") or PMA ID (e.g., \"P900056\") with direct applicant contact info and optional openFDA device recall history.",
    "inputSchema": {
      "type": "object",
      "required": [
        "clearanceId"
      ],
      "properties": {
        "clearanceId": {
          "type": "string",
          "description": "FDA 510(k) K-number (e.g., \"K261026\") or PMA number (e.g., \"P900056\")."
        },
        "includeRecallHistory": {
          "type": "boolean",
          "description": "Include applicant openFDA device recall history. Default: true.",
          "default": true
        }
      },
      "additionalProperties": false
    },
    "annotations": {
      "title": "Lookup FDA 510(k) or PMA Clearance by ID",
      "readOnlyHint": true,
      "destructiveHint": false,
      "idempotentHint": true,
      "openWorldHint": true
    }
  },
  {
    "name": "search_nonprofit_990_leads",
    "description": "Search US 501(c) nonprofits, hospitals, universities, and private grantmaking foundations via ProPublica Nonprofit Explorer API v2, enriched with latest IRS Form 990 / 990-PF / 990-EZ financials, executive compensation, grants paid, PDF filing URLs, and lead quality scores.",
    "inputSchema": {
      "type": "object",
      "properties": {
        "query": {
          "type": "string",
          "description": "Organization name, city, or mission keyword (e.g., \"foundation\", \"hospital\", \"university\"). Default: \"foundation\".",
          "default": "foundation"
        },
        "state": {
          "type": "string",
          "description": "Optional 2-letter US state abbreviation (e.g., \"NY\", \"CA\", \"TX\")."
        },
        "nteeCategory": {
          "type": "integer",
          "description": "Optional NTEE broad sector ID 1-10 (1=Arts, 2=Education, 3=Environment, 4=Health, 5=Human Services, 6=International, 7=Public/Societal Benefit & Foundations, 8=Religion, 9=Mutual, 10=Unknown)."
        },
        "subsectionCode": {
          "type": "integer",
          "description": "Optional IRS 501(c) subsection code (e.g., 3 for 501(c)(3), 4 for 501(c)(4), 6 for 501(c)(6))."
        },
        "minRevenueUsd": {
          "type": "integer",
          "description": "Minimum latest total revenue in USD. Default: 0.",
          "default": 0
        },
        "minAssetsUsd": {
          "type": "integer",
          "description": "Minimum latest total assets in USD. Default: 0.",
          "default": 0
        },
        "foundationsOnly": {
          "type": "boolean",
          "description": "When true, restrict to private foundations (990-PF) and grantmaking foundations (NTEE T* / grants paid). Default: false.",
          "default": false
        },
        "maxResults": {
          "type": "integer",
          "description": "Maximum leads to return (1-50 in MCP mode). Default: 10.",
          "default": 10
        }
      },
      "additionalProperties": false
    },
    "annotations": {
      "title": "Search IRS Form 990 Nonprofit Leads",
      "readOnlyHint": true,
      "destructiveHint": false,
      "idempotentHint": true,
      "openWorldHint": true
    }
  },
  {
    "name": "get_nonprofit_990_dossier",
    "description": "Retrieve a complete IRS Form 990/990-PF/990-EZ financial dossier for a specific US nonprofit or foundation by 9-digit EIN (e.g., \"13-1684331\") or organization name (e.g., \"Ford Foundation\"), including up to 5 recent multi-year filings.",
    "inputSchema": {
      "type": "object",
      "required": [
        "einOrQuery"
      ],
      "properties": {
        "einOrQuery": {
          "type": "string",
          "description": "9-digit IRS EIN (with or without hyphen, e.g., \"13-1684331\") or organization name (e.g., \"Ford Foundation\")."
        },
        "state": {
          "type": "string",
          "description": "Optional 2-letter US state filter when searching by name."
        },
        "nteeCategory": {
          "type": "integer",
          "description": "Optional NTEE category (1-10) when searching by name."
        }
      },
      "additionalProperties": false
    },
    "annotations": {
      "title": "Get IRS Form 990 Nonprofit Dossier",
      "readOnlyHint": true,
      "destructiveHint": false,
      "idempotentHint": true,
      "openWorldHint": true
    }
  },
  {
    "name": "screen_high_asset_foundations",
    "description": "Screen active US grantmaking foundations above a minimum asset threshold (default $1,000,000), returning ranked Form 990-PF and Community Foundation prospects with combined assets, total grants paid, and state breakdown.",
    "inputSchema": {
      "type": "object",
      "properties": {
        "query": {
          "type": "string",
          "description": "Foundation keyword, cause, or city (e.g., \"climate\", \"education\", \"foundation\"). Default: \"foundation\".",
          "default": "foundation"
        },
        "state": {
          "type": "string",
          "description": "Optional 2-letter US state filter (e.g., \"CA\", \"NY\", \"MA\")."
        },
        "nteeCategory": {
          "type": "integer",
          "description": "Optional NTEE sector category ID (1-10)."
        },
        "minAssetsUsd": {
          "type": "integer",
          "description": "Minimum total end-of-year assets in USD. Default: 1000000.",
          "default": 1000000
        },
        "minRevenueUsd": {
          "type": "integer",
          "description": "Minimum total annual revenue in USD. Default: 0.",
          "default": 0
        },
        "maxResults": {
          "type": "integer",
          "description": "Maximum foundations to return (1-50). Default: 10.",
          "default": 10
        }
      },
      "additionalProperties": false
    },
    "annotations": {
      "title": "Screen High-Asset Grantmaking Foundations",
      "readOnlyHint": true,
      "destructiveHint": false,
      "idempotentHint": true,
      "openWorldHint": true
    }
  },
  {
    "name": "search_exploited_vulnerabilities",
    "description": "Search and prioritize active CISA Known Exploited Vulnerabilities (KEV) filtered by vendor, product, keyword, ransomware linkage, KEV dateAdded window, or minimum FIRST.org EPSS probability. Returns 0-100 patchPriorityScore rankings, federal BOD due dates, EPSS scores, and optional NIST NVD v2 CVSS.",
    "inputSchema": {
      "type": "object",
      "properties": {
        "cveIds": {
          "type": "array",
          "items": {
            "type": "string"
          },
          "description": "Optional specific CVE IDs to include and score (e.g., [\"CVE-2024-3400\"])."
        },
        "vendorProject": {
          "type": "string",
          "description": "Optional vendor/project substring filter (e.g., \"Microsoft\", \"Cisco\", \"Fortinet\")."
        },
        "product": {
          "type": "string",
          "description": "Optional product substring filter (e.g., \"Windows\", \"PAN-OS\", \"IOS XE\")."
        },
        "keyword": {
          "type": "string",
          "description": "Optional keyword or CWE across CVE ID, vendor, product, title, and description."
        },
        "ransomwareOnly": {
          "type": "boolean",
          "description": "Filter to CVEs with knownRansomwareCampaignUse = \"Known\". Default: false.",
          "default": false
        },
        "daysBack": {
          "type": "integer",
          "description": "KEV dateAdded lookback window in days (1-3650). Falls back to most recent matches if 0 inside window when vendorProject/cveIds is set. Default: 90.",
          "default": 90
        },
        "minEpssScore": {
          "type": "number",
          "description": "Minimum FIRST.org EPSS 30d exploit probability (0.0 to 1.0). Default: 0.",
          "default": 0
        },
        "includeNvdCvss": {
          "type": "boolean",
          "description": "Optionally enrich top 3 matched CVEs with NIST NVD v2 CVSS severity/vector. Default: false.",
          "default": false
        },
        "maxResults": {
          "type": "integer",
          "description": "Maximum prioritized advisories to return (1-50 in MCP mode). Default: 10.",
          "default": 10
        }
      },
      "additionalProperties": false
    },
    "annotations": {
      "title": "Search CISA KEV Exploited Vulnerabilities",
      "readOnlyHint": true,
      "destructiveHint": false,
      "idempotentHint": true,
      "openWorldHint": true
    }
  },
  {
    "name": "score_cve_exploit_risk",
    "description": "Score 1 to 10 specific CVE identifiers (e.g., \"CVE-2024-3400\" or [\"CVE-2021-44228\", \"CVE-2026-132224\"]) by fusing CISA KEV active-exploitation status, FIRST.org EPSS probability/percentile, and NIST NVD v2 CVSS baseScore into a deterministic 0-100 patch priority dossier.",
    "inputSchema": {
      "type": "object",
      "properties": {
        "cveId": {
          "type": "string",
          "description": "Single CVE ID to score (e.g., \"CVE-2024-3400\")."
        },
        "cveIds": {
          "type": "array",
          "items": {
            "type": "string"
          },
          "description": "Optional array of up to 10 CVE IDs to score in one call."
        },
        "includeNvdCvss": {
          "type": "boolean",
          "description": "Fetch NIST NVD v2 CVSS baseScore, vector, and analysis status (capped at 3 CVEs unauthenticated). Default: true.",
          "default": true
        }
      },
      "additionalProperties": false
    },
    "annotations": {
      "title": "Score CVE Exploit Risk (KEV + EPSS + NVD)",
      "readOnlyHint": true,
      "destructiveHint": false,
      "idempotentHint": true,
      "openWorldHint": true
    }
  },
  {
    "name": "summarize_vendor_kev_exposure",
    "description": "Summarize a software or hardware vendor/project exposure across the live CISA KEV catalog, reporting total KEV entries, ransomware-linked count, overdue BOD directives, top affected products, top CWEs, and EPSS-ranked top vulnerabilities.",
    "inputSchema": {
      "type": "object",
      "required": [
        "vendorProject"
      ],
      "properties": {
        "vendorProject": {
          "type": "string",
          "description": "Vendor or project name substring (e.g., \"Cisco\", \"Microsoft\", \"Ivanti\", \"Fortinet\")."
        },
        "product": {
          "type": "string",
          "description": "Optional product substring filter within the vendor exposure summary."
        },
        "daysBack": {
          "type": "integer",
          "description": "Historical KEV lookback window in days (1-3650). Default: 3650 (full catalog).",
          "default": 3650
        },
        "ransomwareOnly": {
          "type": "boolean",
          "description": "Restrict vendor summary to ransomware-linked KEV entries. Default: false.",
          "default": false
        },
        "includeNvdCvss": {
          "type": "boolean",
          "description": "Optionally enrich top 3 vendor advisories with NIST NVD v2 CVSS. Default: false.",
          "default": false
        },
        "maxResults": {
          "type": "integer",
          "description": "Maximum top-ranked vulnerabilities to include in the vendor summary (1-50). Default: 15.",
          "default": 15
        }
      },
      "additionalProperties": false
    },
    "annotations": {
      "title": "Summarize Vendor CISA KEV Exposure",
      "readOnlyHint": true,
      "destructiveHint": false,
      "idempotentHint": true,
      "openWorldHint": true
    }
  },
  {
    "name": "search_13f_whale_holdings",
    "description": "Search real-time US institutional investor & hedge fund holdings from official SEC EDGAR Form 13F-HR XML filings (`primary_doc.xml` + `informationTable`). Filter by manager CIKs, issuer/ticker/CUSIP/fund keyword, Put/Call options only, minimum USD position value, and top N holdings per manager.",
    "inputSchema": {
      "type": "object",
      "properties": {
        "managerCiks": {
          "type": "array",
          "items": {
            "type": "string"
          },
          "description": "Optional SEC manager CIKs (e.g., [\"0001067983\"] for Berkshire Hathaway)."
        },
        "query": {
          "type": "string",
          "description": "Optional issuer name, ticker (e.g., \"NVDA\"), CUSIP, or fund name keyword."
        },
        "daysBack": {
          "type": "integer",
          "description": "Lookback window in days (1-365). Automatically expands to 90 days if empty. Default: 30.",
          "default": 30
        },
        "minPositionValueUsd": {
          "type": "number",
          "description": "Minimum USD position value. Default: 0.",
          "default": 0
        },
        "optionsOnly": {
          "type": "boolean",
          "description": "When true, returns only Put/Call options positions. Default: false.",
          "default": false
        },
        "topHoldingsPerManager": {
          "type": "integer",
          "description": "Top N largest positions per filing sorted by USD value desc (1-100). Default: 5.",
          "default": 5
        },
        "maxResults": {
          "type": "integer",
          "description": "Maximum total holding rows to return (1-50 in MCP mode). Default: 10.",
          "default": 10
        }
      },
      "additionalProperties": false
    },
    "annotations": {
      "title": "Search SEC Form 13F Whale Holdings",
      "readOnlyHint": true,
      "destructiveHint": false,
      "idempotentHint": true,
      "openWorldHint": true
    }
  },
  {
    "name": "get_fund_13f_portfolio",
    "description": "Pull the latest SEC Form 13F-HR portfolio summary and largest holdings for a specific institutional manager or hedge fund by CIK (e.g., \"0001067983\") or manager name (e.g., \"Berkshire Hathaway\"). Returns total reported AUM, tableEntryTotal, signer contact, and top positions with portfolio weights.",
    "inputSchema": {
      "type": "object",
      "required": [
        "managerCikOrName"
      ],
      "properties": {
        "managerCikOrName": {
          "type": "string",
          "description": "Institutional manager 10-digit SEC CIK (e.g., \"0001067983\") or fund name (e.g., \"Berkshire Hathaway\")."
        },
        "topHoldings": {
          "type": "integer",
          "description": "Number of largest positions to return (1-50). Default: 15.",
          "default": 15
        },
        "optionsOnly": {
          "type": "boolean",
          "description": "Return only Put/Call options holdings. Default: false.",
          "default": false
        },
        "minPositionValueUsd": {
          "type": "number",
          "description": "Minimum USD position size. Default: 0.",
          "default": 0
        },
        "includeAmendments": {
          "type": "boolean",
          "description": "Include Form 13F-HR/A amendments. Default: true.",
          "default": true
        }
      },
      "additionalProperties": false
    },
    "annotations": {
      "title": "Get Institutional Fund 13F Portfolio",
      "readOnlyHint": true,
      "destructiveHint": false,
      "idempotentHint": true,
      "openWorldHint": true
    }
  },
  {
    "name": "find_institutional_holders_by_issuer",
    "description": "Find institutional whale managers holding a specific stock issuer, ticker, or 9-character CUSIP across recent SEC Form 13F-HR filings (e.g., \"NVIDIA\", \"NVDA\", or \"67066G104\"), ranked by USD position value descending.",
    "inputSchema": {
      "type": "object",
      "required": [
        "issuerOrCusip"
      ],
      "properties": {
        "issuerOrCusip": {
          "type": "string",
          "description": "Issuer name (e.g., \"NVIDIA\"), stock ticker (e.g., \"NVDA\"), or 9-character CUSIP (e.g., \"67066G104\")."
        },
        "daysBack": {
          "type": "integer",
          "description": "Lookback window in days (1-365). Default: 30 (auto-expands to 90 if needed).",
          "default": 30
        },
        "optionsOnly": {
          "type": "boolean",
          "description": "Only include Put/Call options positions on this issuer. Default: false.",
          "default": false
        },
        "minPositionValueUsd": {
          "type": "number",
          "description": "Minimum USD position value. Default: 0.",
          "default": 0
        },
        "maxResults": {
          "type": "integer",
          "description": "Maximum institutional holders to return (1-50). Default: 15.",
          "default": 15
        }
      },
      "additionalProperties": false
    },
    "annotations": {
      "title": "Find Institutional Holders by Issuer or CUSIP",
      "readOnlyHint": true,
      "destructiveHint": false,
      "idempotentHint": true,
      "openWorldHint": true
    }
  },
  {
    "name": "screen_entities_ofac_aml",
    "description": "Screen 1 to 100 individual, company, vessel, or aircraft names against the live US Treasury OFAC SDN and Consolidated Non-SDN lists plus ALT.CSV aliases. Returns deterministic 0-100 matchScore, matchDecision (EXACT_SANCTIONS_HIT, STRONG_ALIAS_MATCH, POTENTIAL_FUZZY_MATCH, CLEAR_NO_HIT), programs, addresses, crypto wallets, and parsed IDs (Passport, Tax ID, LEI, IMO).",
    "inputSchema": {
      "type": "object",
      "properties": {
        "query": {
          "type": "string",
          "description": "Single entity, person, vessel, or aircraft name to screen (e.g., \"AEROCARIBBEAN AIRLINES\")."
        },
        "queries": {
          "type": "array",
          "items": {
            "type": "string"
          },
          "description": "Batch array of up to 100 entity, person, vessel, or aircraft names to screen."
        },
        "entityType": {
          "type": "string",
          "enum": [
            "all",
            "individual",
            "entity",
            "vessel",
            "aircraft"
          ],
          "description": "Optional OFAC entity type filter. Default: \"all\".",
          "default": "all"
        },
        "minMatchScore": {
          "type": "integer",
          "description": "Minimum deterministic 0-100 similarity score required for a hit (50-100). Default: 70.",
          "default": 70
        },
        "includeClearResults": {
          "type": "boolean",
          "description": "Emit explicit CLEAR_NO_HIT records when a screened name has no match above minMatchScore. Default: true.",
          "default": true
        },
        "maxMatchesPerQuery": {
          "type": "integer",
          "description": "Maximum candidate matches returned per screened name (1-10). Default: 3.",
          "default": 3
        },
        "maxResults": {
          "type": "integer",
          "description": "Maximum total dossiers to return across the batch (1-100). Default: 25.",
          "default": 25
        }
      },
      "additionalProperties": false
    },
    "annotations": {
      "title": "Screen Entities Against OFAC Sanctions & AML Lists",
      "readOnlyHint": true,
      "destructiveHint": false,
      "idempotentHint": true,
      "openWorldHint": true
    }
  },
  {
    "name": "screen_crypto_wallet_sanctions",
    "description": "Screen 1 to 100 cryptocurrency wallet addresses (BTC/XBT, ETH, USDT, USDC, TRX, XMR, LTC, SOL) against OFAC-sanctioned digital currency addresses parsed from SDN Remarks, or list sanctioned OFAC wallet holders filtered by blockchain currency or OFAC program.",
    "inputSchema": {
      "type": "object",
      "properties": {
        "address": {
          "type": "string",
          "description": "Single cryptocurrency wallet address to screen against OFAC SDN Digital Currency Addresses."
        },
        "cryptoAddresses": {
          "type": "array",
          "items": {
            "type": "string"
          },
          "description": "Batch array of up to 100 cryptocurrency wallet addresses to screen."
        },
        "currency": {
          "type": "string",
          "description": "Optional blockchain currency filter (e.g., \"XBT\", \"BTC\", \"ETH\", \"USDT\", \"TRX\", \"XMR\") to filter hits or list sanctioned wallets on that chain."
        },
        "programFilter": {
          "type": "string",
          "description": "Optional OFAC sanctions program filter (e.g., \"CYBER2\", \"SDGT\", \"DPRK4\", \"RUSSIA-EO14024\")."
        },
        "includeClearResults": {
          "type": "boolean",
          "description": "Emit CLEAR_NO_HIT records for unflagged wallet addresses. Default: true.",
          "default": true
        },
        "maxResults": {
          "type": "integer",
          "description": "Maximum dossiers to return (1-100). Default: 25.",
          "default": 25
        }
      },
      "additionalProperties": false
    },
    "annotations": {
      "title": "Screen Crypto Wallets Against OFAC Sanctions",
      "readOnlyHint": true,
      "destructiveHint": false,
      "idempotentHint": true,
      "openWorldHint": true
    }
  },
  {
    "name": "search_ofac_sanctions_by_program",
    "description": "Browse and filter live US Treasury OFAC SDN and Consolidated Non-SDN entries by sanctions program (SDGT, CYBER2, RUSSIA-EO14024, DPRK, IRAN, CMIC, CUBA), country, entity type (individual, entity, vessel, aircraft), or keyword.",
    "inputSchema": {
      "type": "object",
      "properties": {
        "programFilter": {
          "type": "string",
          "description": "OFAC program code filter (e.g., \"SDGT\", \"CYBER2\", \"RUSSIA-EO14024\", \"DPRK\", \"IRAN\", \"CMIC\", \"CUBA\")."
        },
        "countryFilter": {
          "type": "string",
          "description": "Case-insensitive country filter across OFAC ADD.CSV addresses (e.g., \"Iran\", \"Russia\", \"Cuba\")."
        },
        "entityType": {
          "type": "string",
          "enum": [
            "all",
            "individual",
            "entity",
            "vessel",
            "aircraft"
          ],
          "description": "Entity type filter. Default: \"all\".",
          "default": "all"
        },
        "listSource": {
          "type": "string",
          "enum": [
            "ALL",
            "OFAC_SDN",
            "OFAC_CONSOLIDATED_NON_SDN"
          ],
          "description": "Restrict to SDN or Consolidated Non-SDN list. Default: \"ALL\".",
          "default": "ALL"
        },
        "keyword": {
          "type": "string",
          "description": "Optional keyword across primary name, aliases, remarks, programs, or countries."
        },
        "maxResults": {
          "type": "integer",
          "description": "Maximum sanctioned dossiers to return (1-100). Default: 25.",
          "default": 25
        }
      },
      "additionalProperties": false
    },
    "annotations": {
      "title": "Search OFAC Sanctions by Program or Country",
      "readOnlyHint": true,
      "destructiveHint": false,
      "idempotentHint": true,
      "openWorldHint": true
    }
  },
  {
    "name": "search_federal_register_rules",
    "description": "Search newly published US Federal Register Final Rules, Proposed Rules, Notices, and Presidential Executive Orders via official federalregister.gov API v1. Returns normalized CFR citations, agencies, dockets, RINs, effective/comment countdowns, urgency tier, and 0-100 regulatory impact scores.",
    "inputSchema": {
      "type": "object",
      "properties": {
        "query": {
          "type": "string",
          "description": "Optional full-text search term (e.g., \"artificial intelligence\", \"PFAS\", \"Medicare\")."
        },
        "documentTypes": {
          "type": "array",
          "items": {
            "type": "string",
            "enum": [
              "RULE",
              "PRORULE",
              "NOTICE",
              "PRESDOCU"
            ]
          },
          "description": "Federal Register document types to include. Default: [\"RULE\", \"PRORULE\", \"PRESDOCU\"].",
          "default": [
            "RULE",
            "PRORULE",
            "PRESDOCU"
          ]
        },
        "agencySlugs": {
          "type": "array",
          "items": {
            "type": "string"
          },
          "description": "Optional Federal Register agency slugs (e.g., [\"securities-and-exchange-commission\", \"environmental-protection-agency\"])."
        },
        "daysBack": {
          "type": "integer",
          "description": "Lookback window in days (1-3650); falls back to 60 days if 0 hits. Default: 14.",
          "default": 14
        },
        "openCommentWindowOnly": {
          "type": "boolean",
          "description": "Return only documents with an open public comment window. Default: false.",
          "default": false
        },
        "significantOnly": {
          "type": "boolean",
          "description": "Filter to OMB economically/regulatorily significant rules. Default: false.",
          "default": false
        },
        "maxResults": {
          "type": "integer",
          "description": "Maximum documents to return (1-50 in MCP mode). Default: 10.",
          "default": 10
        }
      },
      "additionalProperties": false
    },
    "annotations": {
      "title": "Search US Federal Register Rules & Executive Orders",
      "readOnlyHint": true,
      "destructiveHint": false,
      "idempotentHint": true,
      "openWorldHint": true
    }
  },
  {
    "name": "track_open_comment_deadlines",
    "description": "Track US Federal Register Proposed Rules and Notices with active, open public comment windows (comments_close_on >= today), sorted by soonest closing deadline and regulatory impact score so legal and government-affairs teams never miss a comment cutoff.",
    "inputSchema": {
      "type": "object",
      "properties": {
        "query": {
          "type": "string",
          "description": "Optional topic or industry keyword filter."
        },
        "agencySlugs": {
          "type": "array",
          "items": {
            "type": "string"
          },
          "description": "Optional Federal Register agency slugs to monitor."
        },
        "documentTypes": {
          "type": "array",
          "items": {
            "type": "string",
            "enum": [
              "RULE",
              "PRORULE",
              "NOTICE",
              "PRESDOCU"
            ]
          },
          "description": "Document types to scan for open comments. Default: [\"PRORULE\", \"NOTICE\"].",
          "default": [
            "PRORULE",
            "NOTICE"
          ]
        },
        "significantOnly": {
          "type": "boolean",
          "description": "Filter to OMB significant rulemakings only. Default: false.",
          "default": false
        },
        "daysBack": {
          "type": "integer",
          "description": "Publication lookback window in days (1-3650). Default: 60.",
          "default": 60
        },
        "maxClosingInDays": {
          "type": "integer",
          "description": "Optional filter for deadlines closing within N days (e.g., 30 for deadlines closing in <= 30 days)."
        },
        "maxResults": {
          "type": "integer",
          "description": "Maximum open-comment rules to return (1-50). Default: 10.",
          "default": 10
        }
      },
      "additionalProperties": false
    },
    "annotations": {
      "title": "Track Open Federal Register Comment Deadlines",
      "readOnlyHint": true,
      "destructiveHint": false,
      "idempotentHint": true,
      "openWorldHint": true
    }
  },
  {
    "name": "get_federal_register_document",
    "description": "Look up a specific US Federal Register document by official document number (e.g., \"2026-24141\") with full normalized CFR citations, agencies, dockets, RINs, comment counts, effective/comment countdowns, and regulatory impact score.",
    "inputSchema": {
      "type": "object",
      "required": [
        "documentNumber"
      ],
      "properties": {
        "documentNumber": {
          "type": "string",
          "description": "Official Federal Register document number (e.g., \"2026-24141\")."
        }
      },
      "additionalProperties": false
    },
    "annotations": {
      "title": "Get Federal Register Document by Number",
      "readOnlyHint": true,
      "destructiveHint": false,
      "idempotentHint": true,
      "openWorldHint": true
    }
  },
  {
    "name": "screen_us_bank_health",
    "description": "Screen US FDIC-insured banks via official FDIC BankFind Suite REST API (institutions, latest Call Report financials, failure registry) and CFPB Consumer Complaint Database. Returns normalized assets/deposits/equity in $k and USD, Tier 1 leverage (RBC1AAJ), ROA/ROE, non-current loan ratio, CFPB complaint count, deterministic 0-100 bankHealthScore, and riskTier.",
    "inputSchema": {
      "type": "object",
      "properties": {
        "bankNames": {
          "type": "array",
          "items": {
            "type": "string"
          },
          "description": "Optional bank names to screen (e.g., [\"JPMorgan Chase\", \"Cross River\", \"Evolve Bank\"]). Leave empty to pull largest active banks matching state/asset filters."
        },
        "certNumbers": {
          "type": "array",
          "items": {
            "type": "string"
          },
          "description": "Optional FDIC Certificate Numbers (e.g., [\"628\", \"58410\", \"1299\"])."
        },
        "states": {
          "type": "array",
          "items": {
            "type": "string"
          },
          "description": "Optional 2-letter US state codes (e.g., [\"CA\", \"NY\", \"NJ\"])."
        },
        "minAssetsMillions": {
          "type": "integer",
          "description": "Optional minimum total assets in USD millions (e.g., 1000 for $1B+).",
          "default": 0
        },
        "activeOnly": {
          "type": "boolean",
          "description": "Restrict to active FDIC charters (true) or include closed/failed banks (false). Default: true.",
          "default": true
        },
        "includeFailureHistory": {
          "type": "boolean",
          "description": "Cross-check FDIC failure registry for closed/CERT matches. Default: true.",
          "default": true
        },
        "includeCfpbComplaints": {
          "type": "boolean",
          "description": "Include total CFPB complaint volume and latest 3 complaints. Default: true.",
          "default": true
        },
        "sortBy": {
          "type": "string",
          "enum": [
            "ASSET",
            "BANK_HEALTH_SCORE",
            "ROA"
          ],
          "description": "Sort order for returned banks. Default: \"ASSET\".",
          "default": "ASSET"
        },
        "maxResults": {
          "type": "integer",
          "description": "Maximum banks to return (1-50 in MCP mode). Default: 5.",
          "default": 5
        }
      },
      "additionalProperties": false
    },
    "annotations": {
      "title": "Screen US FDIC Bank Financial Health",
      "readOnlyHint": true,
      "destructiveHint": false,
      "idempotentHint": true,
      "openWorldHint": true
    }
  },
  {
    "name": "search_fdic_bank_failures",
    "description": "Search the official FDIC Bank Failures & Assistance Transactions registry (/api/failures) by bank name, FDIC CERT number, state, or failure year range. Returns failure dates, resolution type (RESTYPE), insurance fund (DIF/BIF/SAIF), assets/deposits at failure, and estimated DIF loss cost.",
    "inputSchema": {
      "type": "object",
      "properties": {
        "bankName": {
          "type": "string",
          "description": "Optional failed bank name search term (e.g., \"Silicon Valley\", \"First Republic\", \"Signature\")."
        },
        "certNumber": {
          "type": "string",
          "description": "Optional exact FDIC CERT number (e.g., \"24735\")."
        },
        "states": {
          "type": "array",
          "items": {
            "type": "string"
          },
          "description": "Optional 2-letter state codes (e.g., [\"CA\", \"NY\"])."
        },
        "startYear": {
          "type": "integer",
          "description": "Optional earliest failure year (e.g., 2023)."
        },
        "endYear": {
          "type": "integer",
          "description": "Optional latest failure year (e.g., 2026)."
        },
        "includeCfpbComplaints": {
          "type": "boolean",
          "description": "Optionally enrich with CFPB consumer complaint history. Default: false.",
          "default": false
        },
        "maxResults": {
          "type": "integer",
          "description": "Maximum failure records to return (1-50). Default: 10.",
          "default": 10
        }
      },
      "additionalProperties": false
    },
    "annotations": {
      "title": "Search FDIC Bank Failures Registry",
      "readOnlyHint": true,
      "destructiveHint": false,
      "idempotentHint": true,
      "openWorldHint": true
    }
  },
  {
    "name": "compare_bank_financial_ratios",
    "description": "Compare 2 or more US FDIC-insured banks side-by-side across Call Report capital adequacy (Tier 1 leverage RBC1AAJ, equity/assets), profitability (ROA, ROE), asset quality (non-current loan ratio), CFPB complaint counts, and 0-100 bankHealthScore for sponsor-bank or treasury counterparty selection.",
    "inputSchema": {
      "type": "object",
      "properties": {
        "bankNames": {
          "type": "array",
          "items": {
            "type": "string"
          },
          "description": "List of bank names to compare (e.g., [\"Cross River\", \"Evolve Bank\", \"JPMorgan Chase\"])."
        },
        "certNumbers": {
          "type": "array",
          "items": {
            "type": "string"
          },
          "description": "Optional list of exact FDIC CERT numbers to compare (e.g., [\"58410\", \"1299\", \"628\"])."
        },
        "includeCfpbComplaints": {
          "type": "boolean",
          "description": "Include CFPB complaint counts in comparison. Default: true.",
          "default": true
        }
      },
      "additionalProperties": false
    },
    "annotations": {
      "title": "Compare US Bank Financial Ratios",
      "readOnlyHint": true,
      "destructiveHint": false,
      "idempotentHint": true,
      "openWorldHint": true
    }
  },
  {
    "name": "search_cpsc_product_recalls",
    "description": "Search official US CPSC SaferProducts consumer product recalls by keyword, retailer (Amazon, Walmart, Target, Costco), lookback window (daysBack), and minimum severity score. Returns normalized UPCs, models, retailers, hazards, injuries, remedies, and 0-100 recallSeverityScore.",
    "inputSchema": {
      "type": "object",
      "properties": {
        "query": {
          "type": "string",
          "description": "Optional keyword filter across product name, description, hazard, or manufacturer (e.g., \"lithium\", \"magnet\", \"bouncer\")."
        },
        "retailer": {
          "type": "string",
          "description": "Optional retailer or marketplace channel filter (e.g., \"Amazon\", \"Walmart\", \"Target\", \"Costco\")."
        },
        "daysBack": {
          "type": "integer",
          "description": "Lookback window in days (1-3650). Default: 30 (keeps payload fast and compact).",
          "default": 30
        },
        "minSeverityScore": {
          "type": "integer",
          "description": "Optional minimum recallSeverityScore (0-100). Default: 0.",
          "default": 0
        },
        "maxResults": {
          "type": "integer",
          "description": "Maximum recall alerts to return (1-50 in MCP mode). Default: 10.",
          "default": 10
        }
      },
      "additionalProperties": false
    },
    "annotations": {
      "title": "Search US CPSC Product Recalls",
      "readOnlyHint": true,
      "destructiveHint": false,
      "idempotentHint": true,
      "openWorldHint": true
    }
  },
  {
    "name": "check_nhtsa_vehicle_recalls",
    "description": "Check official US NHTSA Vehicle & Equipment Recalls by make/model/modelYear or NHTSA campaignNumber. Returns parkOutSide / DO_NOT_DRIVE flags, affected components, crash/fire consequences, dealer remedies, and 0-100 recallSeverityScore.",
    "inputSchema": {
      "type": "object",
      "properties": {
        "make": {
          "type": "string",
          "description": "Vehicle make (e.g., \"Toyota\", \"Ford\", \"Tesla\"). Pair with model and modelYear."
        },
        "model": {
          "type": "string",
          "description": "Vehicle model (e.g., \"Camry\", \"F-150\", \"Model Y\")."
        },
        "modelYear": {
          "type": "integer",
          "description": "Vehicle model year (e.g., 2023)."
        },
        "campaignNumber": {
          "type": "string",
          "description": "Official NHTSA recall campaign number (e.g., \"23V432000\", \"24V854000\")."
        },
        "maxResults": {
          "type": "integer",
          "description": "Maximum NHTSA recalls to return (1-50). Default: 10.",
          "default": 10
        }
      },
      "additionalProperties": false
    },
    "annotations": {
      "title": "Check NHTSA Vehicle Recalls",
      "readOnlyHint": true,
      "destructiveHint": false,
      "idempotentHint": true,
      "openWorldHint": true
    }
  },
  {
    "name": "search_fda_enforcement_recalls",
    "description": "Search official openFDA Food & Drug Enforcement recalls (Class I / II / III) by productType (\"food\", \"drug\", or \"both\"), keyword query, retailer/distribution channel, FDA classification, and daysBack. Handles 0-match queries cleanly and returns normalized UPCs/NDCs, recalling firms, and 0-100 severity scores.",
    "inputSchema": {
      "type": "object",
      "properties": {
        "productType": {
          "type": "string",
          "enum": [
            "food",
            "drug",
            "both"
          ],
          "description": "openFDA enforcement feed to query: \"food\", \"drug\", or \"both\". Default: \"both\".",
          "default": "both"
        },
        "query": {
          "type": "string",
          "description": "Optional keyword filter across reason_for_recall, product_description, recalling_firm, or lot codes (e.g., \"salmonella\", \"undeclared\", \"acetaminophen\")."
        },
        "retailer": {
          "type": "string",
          "description": "Optional retailer or distribution pattern filter (e.g., \"Walmart\", \"Costco\", \"nationwide\")."
        },
        "classification": {
          "type": "string",
          "enum": [
            "Class I",
            "Class II",
            "Class III"
          ],
          "description": "Optional FDA hazard classification filter (\"Class I\", \"Class II\", \"Class III\")."
        },
        "daysBack": {
          "type": "integer",
          "description": "Report date lookback window in days (1-3650). Default: 30.",
          "default": 30
        },
        "maxResults": {
          "type": "integer",
          "description": "Maximum FDA enforcement recalls to return (1-50). Default: 10.",
          "default": 10
        }
      },
      "additionalProperties": false
    },
    "annotations": {
      "title": "Search openFDA Food & Drug Recalls",
      "readOnlyHint": true,
      "destructiveHint": false,
      "idempotentHint": true,
      "openWorldHint": true
    }
  },
  {
    "name": "search_sec_8k_material_events",
    "description": "Search US public company SEC Form 8-K & 8-K/A material event filings via official SEC EDGAR EFTS API. Filter by eventCategory (cybersecurity, ma_deals, exec_changes, layoffs_distress, accounting), explicit 8-K itemCodes (e.g. [\"1.05\",\"5.02\"]), keyword query, or stock tickers/CIKs. Returns decoded item labels, materialityScore (0-100), severityTier, B2B outreachAngle, and direct EDGAR filing URLs.",
    "inputSchema": {
      "type": "object",
      "properties": {
        "eventCategory": {
          "type": "string",
          "enum": [
            "all",
            "cybersecurity",
            "ma_deals",
            "exec_changes",
            "layoffs_distress",
            "accounting"
          ],
          "description": "High-intent B2B trigger category filter. Default: \"all\".",
          "default": "all"
        },
        "itemCodes": {
          "type": "array",
          "items": {
            "type": "string"
          },
          "description": "Optional explicit Form 8-K item codes (e.g., [\"1.05\", \"2.01\", \"5.02\"]). Overrides eventCategory if provided."
        },
        "query": {
          "type": "string",
          "description": "Optional full-text search phrase across Form 8-K filings (e.g., \"ransomware\", \"chief financial officer\")."
        },
        "ciksOrTickers": {
          "type": "array",
          "items": {
            "type": "string"
          },
          "description": "Optional stock tickers (e.g., [\"AAPL\", \"MSFT\"]) or 10-digit SEC CIKs."
        },
        "daysBack": {
          "type": "integer",
          "description": "Lookback window in days (1-3650); automatically widens to 90 days if 0 hits. Default: 7.",
          "default": 7
        },
        "excludeRegFdOnly": {
          "type": "boolean",
          "description": "Skip routine filings that contain only Item 7.01 (Reg FD), 8.01 (Other), or 9.01 (Exhibits). Default: false.",
          "default": false
        },
        "enrichSubmissions": {
          "type": "boolean",
          "description": "Enrich each hit with SIC description, stock exchange, and full ticker list from data.sec.gov/submissions. Default: false.",
          "default": false
        },
        "maxResults": {
          "type": "integer",
          "description": "Maximum Form 8-K events to return (1-50 in MCP mode). Default: 10.",
          "default": 10
        }
      },
      "additionalProperties": false
    },
    "annotations": {
      "title": "Search SEC Form 8-K Material Events",
      "readOnlyHint": true,
      "destructiveHint": false,
      "idempotentHint": true,
      "openWorldHint": true
    }
  },
  {
    "name": "scan_cyber_and_distress_8k_alerts",
    "description": "Scan high-severity SEC Form 8-K & 8-K/A trigger alerts across Item 1.05 (material cybersecurity incidents), Item 1.03 (bankruptcy), Item 2.04/2.05/2.06 (debt acceleration, layoffs, impairments), Item 3.01 (exchange delisting), Item 4.01/4.02 (auditor changes & restatements), and Item 5.02 (CEO/CFO turnover), ranked by highest materialityScore.",
    "inputSchema": {
      "type": "object",
      "properties": {
        "focus": {
          "type": "string",
          "enum": [
            "all_alerts",
            "cyber_only",
            "distress_and_layoffs",
            "restatements_and_auditors",
            "exec_turnover"
          ],
          "description": "Alert focus bucket. Default: \"all_alerts\".",
          "default": "all_alerts"
        },
        "query": {
          "type": "string",
          "description": "Optional keyword filter within alert filings."
        },
        "minMaterialityScore": {
          "type": "integer",
          "description": "Minimum materialityScore threshold (0-100). Default: 70.",
          "default": 70
        },
        "daysBack": {
          "type": "integer",
          "description": "Lookback window in days (1-3650). Default: 30.",
          "default": 30
        },
        "enrichSubmissions": {
          "type": "boolean",
          "description": "Enrich matched issuers via data.sec.gov/submissions. Default: false.",
          "default": false
        },
        "maxResults": {
          "type": "integer",
          "description": "Maximum high-severity alerts to return (1-50). Default: 10.",
          "default": 10
        }
      },
      "additionalProperties": false
    },
    "annotations": {
      "title": "Scan SEC Form 8-K Cyber & Distress Alerts",
      "readOnlyHint": true,
      "destructiveHint": false,
      "idempotentHint": true,
      "openWorldHint": true
    }
  },
  {
    "name": "get_company_8k_event_timeline",
    "description": "Retrieve a complete Form 8-K / 8-K/A material event timeline for a specific US public company by stock ticker (e.g., \"AAPL\", \"CRWD\") or 10-digit SEC CIK via official data.sec.gov/submissions, including SIC classification, exchanges, decoded item codes, materiality scores, and direct filing URLs.",
    "inputSchema": {
      "type": "object",
      "required": [
        "tickerOrCik"
      ],
      "properties": {
        "tickerOrCik": {
          "type": "string",
          "description": "Stock ticker (e.g., \"AAPL\", \"MSFT\") or SEC CIK (e.g., \"0000320193\")."
        },
        "eventCategory": {
          "type": "string",
          "enum": [
            "all",
            "cybersecurity",
            "ma_deals",
            "exec_changes",
            "layoffs_distress",
            "accounting"
          ],
          "description": "Optional trigger category filter. Default: \"all\".",
          "default": "all"
        },
        "itemCodes": {
          "type": "array",
          "items": {
            "type": "string"
          },
          "description": "Optional explicit 8-K item codes filter."
        },
        "daysBack": {
          "type": "integer",
          "description": "Lookback window in days (1-3650). Default: 365.",
          "default": 365
        },
        "excludeRegFdOnly": {
          "type": "boolean",
          "description": "Exclude routine Reg FD / Exhibits-only filings. Default: false.",
          "default": false
        },
        "maxResults": {
          "type": "integer",
          "description": "Maximum 8-K filings to return (1-50). Default: 15.",
          "default": 15
        }
      },
      "additionalProperties": false
    },
    "annotations": {
      "title": "Get Company Form 8-K Event Timeline",
      "readOnlyHint": true,
      "destructiveHint": false,
      "idempotentHint": true,
      "openWorldHint": true
    }
  }
]);
