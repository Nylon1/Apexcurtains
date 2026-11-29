import assert from "node:assert/strict";
import test from "node:test";
import { existsSync, readFileSync } from "node:fs";
import {
  windowCatalogue,
  resolveArchitecturalWindow,
  architecturalWindowLabels,
} from "../lib/architectural-windows/catalogue";
import {
  curvedTrackEvidence,
  forestSource,
} from "../lib/architectural-windows/technical";
import { parseArchitecturalEnquiry } from "../lib/architectural-enquiry";
import { architecturalPages } from "../lib/architectural-windows/pages";

test("each expanded guide has a real route, enquiry category, image and registered technical sources", () => {
  assert.equal(architecturalPages.length, 9);
  assert.equal(new Set(architecturalPages.map((page) => page.route)).size, 9);
  const verification = JSON.parse(
    readFileSync(
      "docs/architectural-window-review/source-verification.json",
      "utf8",
    ),
  );
  for (const page of architecturalPages) {
    assert.ok(
      windowCatalogue.some(
        (item) => item.id === page.id && item.href === page.route,
      ),
      page.id,
    );
    assert.ok(resolveArchitecturalWindow(page.id), page.id);
    for (const variant of [
      "concept.webp",
      "concept.avif",
      "768.avif",
      "1280.avif",
    ])
      assert.ok(
        existsSync(`public/architectural-windows/${page.id}-${variant}`),
      );
    for (const id of page.engineering.sources) {
      const source = forestSource(id);
      assert.ok(
        verification.some(
          (item: { id: string; sha256: string }) =>
            item.id === id && item.sha256 === source.sha256,
        ),
      );
    }
  }
});

test("directory preserves existing destinations and contains no unpublished destination", () => {
  for (const item of windowCatalogue)
    assert.ok(existsSync(`app${item.href}/page.tsx`), item.href);
  for (const path of [
    "/apex-curtains",
    "/triangular-window-curtains",
    "/angled-window-curtains",
    "/gable-end-curtains",
    "/barn-conversion-curtains",
    "/large-window-curtains",
  ])
    assert.ok(windowCatalogue.some((item) => item.href === path));
  assert.equal(windowCatalogue.filter((item) => item.forthcoming).length, 0);
  assert.equal(
    new Set(windowCatalogue.map((item) => item.id)).size,
    windowCatalogue.length,
  );
});
test("only allowlisted single window parameters can prefill the editable enquiry field", () => {
  for (const [key, label] of Object.entries(architecturalWindowLabels))
    assert.equal(resolveArchitecturalWindow(key), label);
  for (const invalid of [
    undefined,
    "",
    "unknown",
    "__proto__",
    "constructor",
    "<script>",
    ["curved"],
    ["curved", "corner"],
  ])
    assert.equal(resolveArchitecturalWindow(invalid), "");
});
test("prefilled architectural categories pass existing enquiry validation without additional questions", () => {
  for (const shape of Object.values(architecturalWindowLabels)) {
    const data = new FormData();
    for (const [key, value] of Object.entries({
      type: "residential",
      name: "Preview QA",
      email: "qa@example.com",
      postcode: "SW1A 1AA",
      property: "House",
      shape,
      installation: "Survey and installation",
    }))
      data.set(key, value);
    const parsed = parseArchitecturalEnquiry(data);
    assert.ok(parsed.success, shape);
    assert.equal(parsed.data.shape, shape);
    assert.equal(parsed.data.width, "");
  }
});
test("public capability claims resolve to verified manufacturer sources and exact pages", () => {
  const verification = JSON.parse(
    readFileSync(
      "docs/architectural-window-review/source-verification.json",
      "utf8",
    ),
  );
  for (const claim of curvedTrackEvidence) {
    const source = forestSource(claim.source);
    assert.ok(new URL(source.url).hostname === "www.forestgroup.com");
    assert.ok(claim.page > 0 && claim.page <= source.pages);
    assert.ok(
      verification.some(
        (item: { id: string; sha256: string; matchesPrevious: boolean }) =>
          item.id === source.id &&
          item.sha256 === source.sha256 &&
          item.matchesPrevious,
      ),
    );
  }
});
