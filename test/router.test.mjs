import assert from "node:assert/strict";
import { spawn } from "node:child_process";
import fs from "node:fs";
import path from "node:path";
import test from "node:test";
import { handleJsonRpcMessage, parsePackArg } from "../src/index.mjs";
import { ALLOWED_PREVIEW_HOSTS, runLocalPreview, safeFetch } from "../src/local_preview.mjs";
import { getToolsForPack, MCP_TOOLS, SERVER_INFO, TOOL_PACKS, TOOL_ROUTES } from "../src/tools_catalog.mjs";

const ROOT = path.resolve(new URL("..", import.meta.url).pathname);

test("1. catalog exposes all 52 read-only tools at v2.0.0 with strict annotations and zero fs/child_process in src/", () => {
  assert.equal(SERVER_INFO.version, "2.0.0");
  assert.equal(MCP_TOOLS.length, 52);
  for (const tool of MCP_TOOLS) {
    assert.equal(tool.annotations.readOnlyHint, true);
    assert.equal(tool.annotations.destructiveHint, false);
    assert.equal(tool.annotations.idempotentHint, true);
    assert.equal(tool.inputSchema.additionalProperties, false);
    assert.ok(TOOL_ROUTES[tool.name]?.endpoint.startsWith("https://desastreger--"));
  }

  for (const fileName of ["index.mjs", "tools_catalog.mjs", "local_preview.mjs"]) {
    const srcCode = fs.readFileSync(path.join(ROOT, "src", fileName), "utf8");
    assert.ok(!/node:fs|from\s+["']fs["']/.test(srcCode), `${fileName} must not import fs`);
    assert.ok(!/node:child_process|from\s+["']child_process["']/.test(srcCode), `${fileName} must not import child_process`);
  }
});

test("2. persona tool-packs filter tools/list cleanly while defaulting to all 52 tools", async () => {
  const expectedCounts = {
    all: 52,
    hero: 18,
    "kyb-aml": 11,
    "venture-sec": 12,
    "govcon-reg": 10,
    "cyber-infra": 5,
    "healthcare-safety": 10,
    "real-assets": 4,
  };

  for (const [packName, expectedCount] of Object.entries(expectedCounts)) {
    const tools = getToolsForPack(packName);
    assert.equal(tools.length, expectedCount, `pack=${packName} tool count`);
    const res = await handleJsonRpcMessage(
      { jsonrpc: "2.0", id: 1, method: "tools/list", params: {} },
      { pack: packName }
    );
    assert.equal(res.result.tools.length, expectedCount);
  }

  assert.equal(Object.keys(TOOL_PACKS).length, 8);
  assert.equal(parsePackArg(["node", "src/index.mjs", "--pack=hero"], {}), "hero");
  assert.equal(parsePackArg(["node", "src/index.mjs", "--pack", "kyb-aml"], {}), "kyb-aml");
  assert.equal(parsePackArg(["node", "src/index.mjs"], { OPEN_DATA_PACK: "venture-sec" }), "venture-sec");
  assert.equal(parsePackArg(["node", "src/index.mjs"], {}), "all");
  assert.equal(parsePackArg(["node", "src/index.mjs", "--pack=nonexistent"], {}), "all");
});

test("3. Freemium Local Preview without APIFY_TOKEN returns isError: false, <= 3 records & upgradeToFullCloud", async () => {
  const mockFetch = async (url) => {
    const parsed = new URL(url);
    if (parsed.hostname === "api.gleif.org") {
      return new Response(
        JSON.stringify({
          data: [
            {
              id: "HWUPKR0MPOU8FGXBT394",
              attributes: { entity: { legalName: { name: "Apple Inc." }, status: "ACTIVE", jurisdiction: "US-CA" } },
            },
          ],
        }),
        { status: 200 }
      );
    }
    if (parsed.hostname === "efts.sec.gov") {
      return new Response(
        JSON.stringify({
          hits: {
            hits: [
              { _id: "0000320193-26-000010:doc.htm", _source: { display_names: ["Apple Inc. (CIK 0000320193)"], form: "8-K", file_date: "2026-11-20" } },
              { _id: "0000320193-26-000011:doc.htm", _source: { display_names: ["Beta Corp (CIK 0000000002)"], form: "8-K", file_date: "2026-11-19" } },
              { _id: "0000320193-26-000012:doc.htm", _source: { display_names: ["Gamma Corp (CIK 0000000003)"], form: "8-K", file_date: "2026-11-18" } },
              { _id: "0000320193-26-000013:doc.htm", _source: { display_names: ["Delta Corp (CIK 0000000004)"], form: "8-K", file_date: "2026-11-17" } },
            ],
          },
        }),
        { status: 200 }
      );
    }
    throw new Error(`Unexpected mock host: ${parsed.hostname}`);
  };

  const kybRes = await handleJsonRpcMessage(
    {
      jsonrpc: "2.0",
      id: 10,
      method: "tools/call",
      params: { name: "screen_company_kyb", arguments: { companyName: "Apple Inc" } },
    },
    { token: "", fetchImpl: mockFetch }
  );

  assert.equal(kybRes.result.isError, false);
  const kybPayload = JSON.parse(kybRes.result.content[0].text);
  assert.equal(kybPayload.mode, "FREEMIUM_LOCAL_PREVIEW");
  assert.equal(kybPayload.previewLimit, 3);
  assert.equal(kybPayload.records.length, 1);
  assert.equal(kybPayload.records[0].gleifLei, "HWUPKR0MPOU8FGXBT394");
  assert.equal(kybPayload.upgradeToFullCloud.oneClickOAuthUrl, "https://mcp.apify.com/?tools=desastreger/us-kyb-compliance-dossier");
  assert.match(kybPayload.upgradeToFullCloud.freeTierCredit, /\$5\.00\/mo/);

  const secRes = await runLocalPreview("search_sec_8k_material_events", { query: "cyber" }, mockFetch);
  assert.equal(secRes.isError, false);
  const secPayload = JSON.parse(secRes.content[0].text);
  assert.equal(secPayload.records.length, 3);

  const permitFailoverRes = await runLocalPreview(
    "search_metro_building_permits",
    { metros: ["chicago"] },
    async (url) => {
      const host = new URL(url).hostname;
      if (host === "data.cityofchicago.org") {
        return new Response('{"message":"Service unavailable","errorCode":"service-unavailable"}', { status: 503 });
      }
      if (host === "data.austintexas.gov") {
        return new Response(
          JSON.stringify([
            {
              permit_number: "2026-999111 BP",
              work_class: "Solar",
              description: "Install 10kW rooftop PV array",
              permit_location: "100 CONGRESS AVE",
              issue_date: "2026-12-06T00:00:00.000",
            },
          ]),
          { status: 200 }
        );
      }
      throw new Error(`Unexpected host: ${host}`);
    }
  );
  assert.equal(permitFailoverRes.isError, false);
  const permitFailoverPayload = JSON.parse(permitFailoverRes.content[0].text);
  assert.equal(permitFailoverPayload.upstreamStatus, "ok");
  assert.equal(permitFailoverPayload.records.length, 1);
  assert.equal(permitFailoverPayload.records[0].metro, "austin");
  assert.match(permitFailoverPayload.previewNote, /failed over from chicago/);

  const violationFailoverRes = await runLocalPreview(
    "search_code_violation_leads",
    { metros: ["austin"] },
    async (url) => {
      const host = new URL(url).hostname;
      if (host === "data.austintexas.gov") {
        return new Response('{"message":"Internal error","errorCode":"internal-error"}', { status: 500 });
      }
      if (host === "data.seattle.gov") {
        return new Response(
          JSON.stringify([
            {
              recordnum: "009912-27CP",
              statuscurrent: "Open",
              description: "Vacant structure",
              originaladdress1: "901 PIKE ST",
              opendate: "2027-01-01",
            },
          ]),
          { status: 200 }
        );
      }
      throw new Error(`Unexpected host: ${host}`);
    }
  );
  assert.equal(violationFailoverRes.isError, false);
  const violationFailoverPayload = JSON.parse(violationFailoverRes.content[0].text);
  assert.equal(violationFailoverPayload.upstreamStatus, "ok");
  assert.equal(violationFailoverPayload.records.length, 1);
  assert.equal(violationFailoverPayload.records[0].metro, "seattle");
  assert.match(violationFailoverPayload.previewNote, /failed over from austin/);
});

test("4. Local preview enforces strict HTTPS allowlist and degrades gracefully (isError: false) on upstream timeout", async () => {
  assert.ok(ALLOWED_PREVIEW_HOSTS.has("efts.sec.gov"));
  await assert.rejects(
    () => safeFetch("https://evil.attacker.example/ssrf", {}, async () => new Response("nope")),
    /Blocked host outside frozen public-domain allowlist/
  );
  await assert.rejects(
    () => safeFetch("http://efts.sec.gov/plain-http", {}, async () => new Response("nope")),
    /Blocked host outside frozen public-domain allowlist/
  );

  const timeoutRes = await handleJsonRpcMessage(
    {
      jsonrpc: "2.0",
      id: 11,
      method: "tools/call",
      params: { name: "screen_us_bank_health", arguments: { bankNames: ["JPMorgan Chase"] } },
    },
    {
      token: "",
      fetchImpl: async () => {
        throw new Error("The operation was aborted due to timeout");
      },
    }
  );
  assert.equal(timeoutRes.result.isError, false);
  const parsed = JSON.parse(timeoutRes.result.content[0].text);
  assert.equal(parsed.mode, "FREEMIUM_LOCAL_PREVIEW");
  assert.equal(parsed.upstreamStatus, "degraded_timeout_or_unavailable");
  assert.equal(parsed.records.length, 0);
  assert.equal(parsed.upgradeToFullCloud.oneClickOAuthUrl, "https://mcp.apify.com/?tools=desastreger/fdic-bank-financial-health-screener");
});

test("5. STDIO process handles --pack=hero, OPEN_DATA_PACK=kyb-aml, and zero-token preview safely", async () => {
  const runStdio = (args, env, messages) =>
    new Promise((resolve) => {
      const child = spawn(process.execPath, ["src/index.mjs", ...args], {
        cwd: ROOT,
        env: { PATH: process.env.PATH, ...env },
        stdio: ["pipe", "pipe", "pipe"],
      });
      const lines = [];
      let stdoutBuf = "";
      child.stdout.setEncoding("utf8");
      child.stdout.on("data", (chunk) => {
        stdoutBuf += chunk;
        const parts = stdoutBuf.split("\n");
        stdoutBuf = parts.pop() || "";
        for (const line of parts.filter(Boolean)) lines.push(JSON.parse(line));
      });
      for (const m of messages) child.stdin.write(JSON.stringify(m) + "\n");
      child.stdin.end();
      child.on("close", () => resolve(lines));
    });

  const heroLines = await runStdio(["--pack=hero"], {}, [
    { jsonrpc: "2.0", id: 1, method: "initialize", params: { protocolVersion: "2025-03-26" } },
    { jsonrpc: "2.0", method: "notifications/initialized" },
    { jsonrpc: "2.0", id: 2, method: "tools/list", params: {} },
    { jsonrpc: "2.0", id: 3, method: "tools/call", params: { name: "list_supported_permit_metros", arguments: {} } },
  ]);

  assert.equal(heroLines.length, 3);
  assert.equal(heroLines[0].result.serverInfo.name, "open-data-mcp-servers");
  assert.equal(heroLines[0].result.serverInfo.version, "2.0.0");
  assert.equal(heroLines[1].result.tools.length, 18);
  assert.equal(heroLines[2].result.isError, false);
  const previewBody = JSON.parse(heroLines[2].result.content[0].text);
  assert.equal(previewBody.mode, "FREEMIUM_LOCAL_PREVIEW");
  assert.equal(previewBody.records.length, 3);

  const kybLines = await runStdio([], { OPEN_DATA_PACK: "kyb-aml" }, [
    { jsonrpc: "2.0", id: 1, method: "tools/list", params: {} },
  ]);
  assert.equal(kybLines[0].result.tools.length, 11);
});

test("6. handleJsonRpcMessage forwards authenticated SSE/JSON responses and redacts token on upstream error", async () => {
  const secret = "test_secret_token_value";
  const okRes = await handleJsonRpcMessage(
    {
      jsonrpc: "2.0",
      id: 8,
      method: "tools/call",
      params: { name: "audit_domain_posture", arguments: { domain: "example.com" } },
    },
    {
      token: secret,
      fetchImpl: async (_url, init) => {
        assert.equal(init.headers.Authorization, `Bearer ${secret}`);
        return new Response(`event: message\ndata: ${JSON.stringify({ jsonrpc: "2.0", id: 1, result: { content: [{ type: "text", text: "{\"score\":95}" }] } })}\n\n`, {
          status: 200,
        });
      },
    }
  );
  assert.equal(okRes.result.content[0].text, "{\"score\":95}");

  const errRes = await handleJsonRpcMessage(
    {
      jsonrpc: "2.0",
      id: 9,
      method: "tools/call",
      params: { name: "audit_domain_posture", arguments: { domain: "example.com" } },
    },
    {
      token: secret,
      fetchImpl: async () => new Response(`Unauthorized ${secret}`, { status: 401 }),
    }
  );
  assert.equal(errRes.result.isError, true);
  assert.ok(!errRes.result.content[0].text.includes(secret));
  assert.match(errRes.result.content[0].text, /REDACTED_TOKEN/);
});

test("7. v2.0.0 manifests, directory configs, and Hero n8n stickyNotes are valid", () => {
  const pkg = JSON.parse(fs.readFileSync(path.join(ROOT, "package.json"), "utf8"));
  const serverJson = JSON.parse(fs.readFileSync(path.join(ROOT, "server.json"), "utf8"));
  const catalogJson = JSON.parse(fs.readFileSync(path.join(ROOT, "catalog.json"), "utf8"));
  const glamaJson = JSON.parse(fs.readFileSync(path.join(ROOT, "glama.json"), "utf8"));
  const smitheryYaml = fs.readFileSync(path.join(ROOT, "smithery.yaml"), "utf8");

  assert.equal(pkg.version, "2.0.0");
  assert.equal(serverJson.version, "2.0.0");
  assert.equal(serverJson.packages[0].version, "2.0.0");
  assert.ok(serverJson.description.length <= 100, `server.json description too long: ${serverJson.description.length}`);
  assert.equal(catalogJson.version, "2.0.0");
  assert.deepEqual(glamaJson.maintainers, ["desastreger"]);
  assert.match(smitheryYaml, /apifyToken/);
  assert.match(smitheryYaml, /default: ""/);

  const heroTemplates = [
    "sec-form-d-daily-funded-startups-slack.json",
    "ofac-aml-counterparty-screening-webhook.json",
    "sec-8k-cyber-breach-ma-webhook.json",
    "fdic-bank-counterparty-risk-monitor.json",
  ];
  for (const file of heroTemplates) {
    const wf = JSON.parse(fs.readFileSync(path.join(ROOT, "templates", "n8n", file), "utf8"));
    const stickyNotes = (wf.nodes || []).filter((n) => n.type === "n8n-nodes-base.stickyNote");
    assert.ok(stickyNotes.length >= 2, `${file} should have >= 2 stickyNote nodes`);
    assert.ok(stickyNotes.some((n) => /APIFY_TOKEN|\$5\.00\/mo|\$5\/mo/i.test(n.parameters?.content || "")));
  }
});
