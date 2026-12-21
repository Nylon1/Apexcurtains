import assert from "node:assert/strict";
import test from "node:test";
import { readFileSync } from "node:fs";
import { curtainWeight, defaultWeightInput, driveReferences, engineeringDraftAllowed, referenceRatio } from "../lib/curtain-engineering";

test("independently reconciles the briefing and screenshot weight examples", () => {
  const result = curtainWeight(defaultWeightInput)!;
  assert.equal(result.face, 50.4);
  assert.equal(result.lining, 28);
  assert.ok(Math.abs(result.total - 86.24) < 1e-9);
  assert.ok(Math.abs(curtainWeight({ ...defaultWeightInput, lining: 225 })!.total - 83.16) < 1e-9);
  assert.equal(curtainWeight({ ...defaultWeightInput, lining: 0, allowance: 0 })!.total, 50.4);
});
test("invalid and non-finite values never produce a comparison", () => {
  for (const width of [NaN, Infinity, -1, 0, 31]) assert.equal(curtainWeight({ ...defaultWeightInput, width }), null);
  assert.equal(referenceRatio(NaN, driveReferences[0], "straight"), null);
});
test("does not transfer straight capacities to curves or calculate pending references", () => {
  const sdrive = driveReferences.find(d => d.id === "sdrive")!;
  assert.equal(referenceRatio(86.24, sdrive, "straight")!.capacity, 150);
  assert.equal(referenceRatio(86.24, sdrive, "curved")!.capacity, 100);
  const forest = driveReferences.find(d => d.id === "forest-m")!;
  assert.equal(referenceRatio(86.24, forest, "curved"), null);
  assert.equal(referenceRatio(86.24, forest, "straight")!.aboveHeadline, true);
  for (const drive of driveReferences.filter(d => d.provisional)) assert.equal(referenceRatio(86.24, drive, "straight"), null);
});
test("draft is restricted to Vercel preview or local development", () => {
  assert.equal(engineeringDraftAllowed("production", "production"), false);
  assert.equal(engineeringDraftAllowed(undefined, "production"), false);
  assert.equal(engineeringDraftAllowed("development", "production"), false);
  assert.equal(engineeringDraftAllowed("preview", "production"), true);
  assert.equal(engineeringDraftAllowed(undefined, "development"), true);
});
test("draft has explicit noindex, a production guard and no invented publication schema", () => {
  const route = readFileSync(new URL("../app/advice/drafts/oversized-curtain-engineering/page.tsx", import.meta.url), "utf8");
  assert.match(route, /index: false/);
  assert.match(route, /engineeringDraftAllowed/);
  assert.doesNotMatch(route, /datePublished|application\/ld\+json/);
  const content = readFileSync(new URL("../components/advice/engineering/EngineeringDraft.tsx", import.meta.url), "utf8");
  assert.doesNotMatch(content, /\u2014/);
});
