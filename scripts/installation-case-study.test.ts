import test from "node:test";
import assert from "node:assert/strict";
import { existsSync } from "node:fs";
import sharp from "sharp";
import draft from "../lib/installation-case-study-draft.json";
import { getInstallationReview, installationDraftSlug } from "../lib/installation-case-studies";
import { newPortfolioProjects, portfolio } from "../lib/portfolio";
import { resolveArchitecturalWindow } from "../lib/architectural-windows/catalogue";

test("the review draft is inaccessible in production and absent from the published project inventory", () => {
  const previous = { NODE_ENV: process.env.NODE_ENV, VERCEL_ENV: process.env.VERCEL_ENV };
  try {
    Object.assign(process.env, { NODE_ENV: "production", VERCEL_ENV: "production" });
    assert.equal(getInstallationReview(installationDraftSlug), null);
    delete process.env.VERCEL_ENV;
    assert.equal(getInstallationReview(installationDraftSlug), null);
    process.env.VERCEL_ENV = "preview";
    assert.equal(getInstallationReview(installationDraftSlug)?.story?.caseStudy?.status, "draft");
    assert.equal(getInstallationReview("another-project"), null);
    assert.ok(!newPortfolioProjects.some((project) => project.slug === installationDraftSlug));
    assert.equal(Object.keys(portfolio.projects).length + Object.keys(portfolio.archive).length, 31);
  } finally {
    for (const [key, value] of Object.entries(previous)) {
      if (value === undefined) delete process.env[key]; else process.env[key] = value;
    }
  }
});

test("the reference preserves the owner's dimension references and does not inherit illustrative specifications", () => {
  const specs = draft.caseStudy.specifications;
  assert.equal(specs.find((fact) => fact.label === "Finished curtain drop")?.value, "3.2 metres");
  assert.equal(specs.find((fact) => fact.label === "Track run")?.value, "5 metres measured along the curved tracks");
  assert.ok(!specs.some((fact) => /window height|opening width/i.test(fact.label)));
  assert.ok(specs.every((fact) => fact.value && fact.evidence));
  assert.ok(!/5\.8|4,200|5,800|symmetrical apex/i.test(JSON.stringify(draft)));
  assert.ok(!JSON.stringify(draft).includes("\u2014"));
  assert.equal("publishedAt" in draft.caseStudy, false);
  assert.equal("reviewer" in draft.caseStudy, false);
});

test("the finished photograph and consultation destination resolve to existing assets and routes", async () => {
  const image = draft.media[0];
  const metadata = await sharp(`public${image.src}`).metadata();
  assert.equal(metadata.width, image.width);
  assert.equal(metadata.height, image.height);
  for (const link of draft.services) assert.ok(existsSync(`app${link.href}/page.tsx`), link.href);
  const url = new URL(draft.caseStudy.consultationHref, "https://www.apexcurtains.com");
  assert.ok(existsSync(`app${url.pathname}/page.tsx`));
  assert.equal(resolveArchitecturalWindow(url.searchParams.get("window") ?? undefined), "Curved or bay");
  assert.equal(url.searchParams.get("type"), "residential");
  assert.equal(url.searchParams.has("height"), false);
});
