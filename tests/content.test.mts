// Checks the home page copy in both languages. Run: npm test
import assert from "node:assert/strict";
import test from "node:test";
import * as content from "../src/lib/content.ts";

const THAI = /[\u0E00-\u0E7F]/;

function localized(value: unknown, path: string, out: [string, Record<string, unknown>][]) {
  if (!value || typeof value !== "object") return out;
  const obj = value as Record<string, unknown>;
  if ("en" in obj && "th" in obj) out.push([path, obj]);
  else for (const [k, v] of Object.entries(obj)) localized(v, `${path}.${k}`, out);
  return out;
}

const entries = localized(content, "content", []);

test("finds the home page copy", () => {
  assert.ok(entries.length > 50, `only ${entries.length} text entries found`);
});

test("every text has both English and Thai", () => {
  for (const [path, { en, th }] of entries) {
    assert.equal(typeof en, "string", `${path}.en`);
    assert.equal(typeof th, "string", `${path}.th`);
    assert.ok((en as string).trim(), `${path}.en is empty`);
    assert.ok((th as string).trim(), `${path}.th is empty`);
  }
});

test("English text has no Thai left in it", () => {
  for (const [path, { en }] of entries) assert.doesNotMatch(en as string, THAI, path);
});

test("Thai text is in Thai", () => {
  // Names, codes and brands may stay in Latin script in Thai, but most entries must be Thai.
  const thai = entries.filter(([, { th }]) => THAI.test(th as string)).length;
  assert.ok(thai / entries.length > 0.8, `only ${thai} of ${entries.length} Thai entries contain Thai`);
});

test("project numbers and the app count match the visible projects", () => {
  const { projects, snapshot } = content;
  assert.deepEqual(
    projects.map((project) => project.index),
    projects.map((_, i) => String(i + 1).padStart(2, "0")),
  );
  const apps = projects.filter((project) => project.category === "app").length;
  assert.equal(snapshot[2].value, String(apps));
});

import { capabilityDetails } from "../src/lib/capability-details.ts";

test("every competency, framework and tool has a bilingual detail", () => {
  const keys = [...content.competencies.map((item) => item.title.en), ...content.frameworks, ...content.tools];
  assert.equal(Object.keys(capabilityDetails).length, keys.length);
  for (const key of keys) {
    const detail = capabilityDetails[key];
    assert.ok(detail, `Missing detail: ${key}`);
    for (const field of [detail.status, detail.body]) {
      assert.ok(field.en.trim());
      assert.match(field.th, THAI);
      assert.doesNotMatch(field.en, THAI);
    }
  }
});


test("selected cases lead with actual skincare work, then coaching and ADDIE", () => {
  assert.deepEqual(content.featuredProjects.map((item) => item.slug), [
    "skincare-sales-boost", "grow-coaching", "luxury-service-protocol",
  ]);
  assert.equal(content.featuredProjects[0].category, "initiative");
  assert.equal(content.featuredProjects[0].status.en, "Completed");
  assert.equal(content.ui.snapshotTitle.en, "Experience at a glance");
});
