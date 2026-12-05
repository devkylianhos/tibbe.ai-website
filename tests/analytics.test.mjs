import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import test from "node:test";
import vm from "node:vm";
import ts from "typescript";

const source = ts.transpileModule(readFileSync(new URL("../src/lib/analytics.ts", import.meta.url), "utf8"), {
  compilerOptions: { module: ts.ModuleKind.CommonJS, target: ts.ScriptTarget.ES2017 },
}).outputText;

function setup({ blocked = false, stored = null } = {}) {
  const scripts = [];
  const removed = [];
  const storage = new Map(stored ? [["tibbe-analytics-consent-v1", stored]] : []);
  const document = {
    createElement: () => ({}),
    head: { appendChild: (script) => scripts.push(script) },
    get cookie() { return "_ga=123; _ga_FKRY4F52YP=456; tibbe_uid=keep"; },
    set cookie(value) { removed.push(value); },
  };
  const context = vm.createContext({
    exports: {}, window: {}, document, location: { hostname: "www.tibbe.app", pathname: "/websites", search: "?email=private@example.com" },
    localStorage: {
      getItem: (key) => { if (blocked) throw Error("blocked"); return storage.get(key) ?? null; },
      setItem: (key, value) => { if (blocked) throw Error("blocked"); storage.set(key, value); },
    },
  });
  vm.runInContext(source, context);
  return { api: context.exports, window: context.window, scripts, removed, storage };
}

test("unknown, invalid and refused consent never loads Google", () => {
  for (const stored of [null, "dismissed", "denied"]) {
    const { api, scripts, window } = setup({ stored });
    api.applyAnalyticsConsent(api.readAnalyticsConsent());
    assert.equal(scripts.length, 0);
    assert.equal(window["ga-disable-G-FKRY4F52YP"], true);
    assert.equal(window.dataLayer, undefined);
  }
});

test("acceptance persists, sets consent before configuration and loads exactly once", () => {
  const { api, scripts, window, storage } = setup();
  api.saveAnalyticsConsent("granted");
  api.applyAnalyticsConsent(api.readAnalyticsConsent());
  assert.equal(storage.get(api.CONSENT_KEY), "granted");
  assert.equal(scripts.length, 1);
  assert.equal(scripts[0].src, "https://www.googletagmanager.com/gtag/js?id=G-FKRY4F52YP");
  const commands = window.dataLayer.map((args) => Array.from(args));
  assert.equal(commands[0][0], "consent");
  assert.equal(commands[0][2].ad_storage, "denied");
  assert.equal(commands[1][2].analytics_storage, "granted");
  assert.equal(commands.filter(([command]) => command === "config").length, 1);
  assert.equal(window["ga-disable-G-FKRY4F52YP"], false);
});

test("revoking consent disables analytics and clears only GA cookies across domains", () => {
  const { api, window, removed, scripts } = setup();
  api.saveAnalyticsConsent("granted");
  api.saveAnalyticsConsent("denied");
  assert.equal(window["ga-disable-G-FKRY4F52YP"], true);
  assert.equal(api.readAnalyticsConsent(), "denied");
  assert.ok(removed.some((cookie) => cookie.includes("domain=tibbe.app")));
  assert.ok(removed.every((cookie) => cookie.startsWith("_ga")));
  api.saveAnalyticsConsent("granted");
  assert.equal(window["ga-disable-G-FKRY4F52YP"], false);
  assert.equal(scripts.length, 1);
});

test("blocked browser storage defaults to no tracking but allows explicit consent for this visit", () => {
  const { api, scripts } = setup({ blocked: true });
  assert.equal(api.readAnalyticsConsent(), null);
  api.applyAnalyticsConsent(null);
  assert.equal(scripts.length, 0);
  api.saveAnalyticsConsent("granted");
  assert.equal(scripts.length, 1);
});

test("contact events require consent and stop immediately after revocation", () => {
  const { api, window } = setup();
  api.trackContactEvent("contact_click");
  assert.equal(window.dataLayer, undefined);
  api.saveAnalyticsConsent("granted");
  api.trackContactEvent("contact_draft_created");
  const events = () => window.dataLayer.map((args) => Array.from(args)).filter(([command]) => command === "event");
  assert.equal(events().length, 1);
  assert.equal(events()[0][1], "contact_draft_created");
  assert.deepEqual(Object.keys(events()[0][2]), ["send_to", "contact_source", "source_page", "site_host"]);
  assert.equal(events()[0][2].source_page, "/websites");
  assert.ok(!JSON.stringify(events()).includes("private@example.com"));
  api.saveAnalyticsConsent("denied");
  api.trackContactEvent("contact_email_open");
  assert.equal(events().length, 1);
});

test("contact tracking works with explicit session consent when storage is blocked", () => {
  const { api, window } = setup({ blocked: true });
  api.saveAnalyticsConsent("granted");
  api.trackContactEvent("contact_email_open");
  assert.equal(Array.from(window.dataLayer.at(-1))[1], "contact_email_open");
});


test("confirmed leads require consent and a success receipt; retries count once", () => {
  const { api, window } = setup();
  api.trackConfirmedSubmission({ success: true, submissionId: "receipt-1" });
  assert.equal(window.dataLayer, undefined);
  api.saveAnalyticsConsent("granted");
  for (const result of [{ success: false }, { success: true }, { success: false, submissionId: "receipt-1" }]) api.trackConfirmedSubmission(result);
  api.trackConfirmedSubmission({ success: true, submissionId: "receipt-1" });
  api.trackConfirmedSubmission({ success: true, submissionId: "receipt-1" });
  const events = window.dataLayer.map(args => Array.from(args)).filter(([command]) => command === "event");
  assert.equal(events.length, 1);
  assert.equal(events[0][1], "generate_lead");
  assert.equal(events[0][2].contact_source, "contact_form");
  assert.ok(!JSON.stringify(events).includes("receipt-1"));
});
