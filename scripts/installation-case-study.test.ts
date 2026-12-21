import test from "node:test";
import assert from "node:assert/strict";
import { existsSync } from "node:fs";
import sharp from "sharp";
import approved from "../lib/installation-curved-bay.json";
import layered from "../lib/installation-layered-windows.json";
import lShapedBedroom from "../lib/installation-l-shaped-bedroom.json";
import fourWindowWall from "../lib/installation-four-window-wall.json";
import pelmetBox from "../lib/installation-pelmet-box.json";
import wideWallCurtains from "../lib/installation-wide-wall-curtains.json";
import sevenMetreMotorised from "../lib/installation-seven-metre-motorised.json";
import curvedMotorisedRoom from "../lib/installation-curved-motorised-room.json";
import archedVoile from "../lib/installation-arched-voile.json";
import voilesBehindArches from "../lib/installation-voiles-behind-arches.json";
import type { PortfolioStory } from "../lib/portfolio-types";
import { getInstallationReview } from "../lib/installation-case-studies";
import { newPortfolioProjects, portfolio } from "../lib/portfolio";
import { resolveArchitecturalWindow } from "../lib/architectural-windows/catalogue";

test("the review draft is inaccessible in production and absent from the published project inventory", () => {
  const installationDraftSlug = "unpublished-test-fixture";
  const fixture: Record<string, PortfolioStory> = { [installationDraftSlug]: { ...layered, caseStudy: { ...layered.caseStudy, status: "draft" } } as PortfolioStory };
  const previous = { NODE_ENV: process.env.NODE_ENV, VERCEL_ENV: process.env.VERCEL_ENV };
  try {
    Object.assign(process.env, { NODE_ENV: "production", VERCEL_ENV: "production" });
    assert.equal(getInstallationReview(installationDraftSlug, fixture), null);
    assert.equal(getInstallationReview("voiles-behind-decorative-arches"), null);
    assert.equal(getInstallationReview("lightweight-voile-following-arched-window"), null);
    assert.equal(getInstallationReview("wide-curved-motorised-pencil-pleat-curtains"), null);
    assert.equal(getInstallationReview("tall-l-shaped-bedroom-curtains-and-voiles"), null);
    assert.equal(getInstallationReview("four-window-curtain-stack-back"), null);
    assert.equal(getInstallationReview("tall-wave-curtains-pelmet-box"), null);
    assert.equal(getInstallationReview("wide-wall-heavy-pinch-pleat-curtains"), null);
    assert.equal(getInstallationReview("seven-metre-layered-motorised-curtains"), null);
    delete process.env.VERCEL_ENV;
    assert.equal(getInstallationReview(installationDraftSlug, fixture), null);
    process.env.VERCEL_ENV = "preview";
    assert.equal(getInstallationReview("voiles-behind-decorative-arches"), null);
    assert.equal(getInstallationReview("lightweight-voile-following-arched-window"), null);
    assert.equal(getInstallationReview("wide-curved-motorised-pencil-pleat-curtains"), null);
    assert.equal(getInstallationReview("wide-wall-heavy-pinch-pleat-curtains"), null);
    assert.equal(getInstallationReview("seven-metre-layered-motorised-curtains"), null);
    assert.equal(getInstallationReview("tall-l-shaped-bedroom-curtains-and-voiles"), null);
    assert.equal(getInstallationReview("four-window-curtain-stack-back"), null);
    assert.equal(getInstallationReview("tall-wave-curtains-pelmet-box"), null);
    assert.equal(getInstallationReview(installationDraftSlug, fixture)?.story?.caseStudy?.status, "draft");
    assert.equal(getInstallationReview("another-project"), null);
    assert.ok(!newPortfolioProjects.some((project) => project.slug === installationDraftSlug));
    assert.equal(newPortfolioProjects.filter(project => project.slug === "voiles-behind-decorative-arches").length, 1);
    assert.equal(newPortfolioProjects.filter(project => project.slug === "lightweight-voile-following-arched-window").length, 1);
    for (const slug of ["tall-l-shaped-bedroom-curtains-and-voiles", "four-window-curtain-stack-back", "tall-wave-curtains-pelmet-box", "wide-wall-heavy-pinch-pleat-curtains", "seven-metre-layered-motorised-curtains", "wide-curved-motorised-pencil-pleat-curtains"]) {
      assert.equal(newPortfolioProjects.filter(project => project.slug === slug).length, 1);
      assert.equal(portfolio.projects[slug].caseStudy?.status, "approved");
      assert.equal(portfolio.projects[slug].caseStudy?.publishedAt, "2026-12-20");
    }
    assert.equal(Object.keys(portfolio.projects).length + Object.keys(portfolio.archive).length, 41);
    for (const slug of ["voiles-behind-decorative-arches", "lightweight-voile-following-arched-window"]) {
      assert.equal(portfolio.projects[slug].caseStudy?.status, "approved");
      assert.equal(portfolio.projects[slug].caseStudy?.publishedAt, "2026-12-21");
    }
    assert.ok(!Object.values(portfolio.projects).some(story => story.caseStudy?.reference === "APX-CS-0009"), "The latest wave-curtain intake remains unpublished");
    assert.equal(newPortfolioProjects.filter(project => project.slug === "tall-curtains-curved-residential-bay").length, 1);
    assert.equal(portfolio.projects["tall-curtains-curved-residential-bay"].caseStudy?.status, "approved");
    assert.equal(newPortfolioProjects.filter(project => project.slug === "tall-layered-curtains-and-voiles").length, 1);
    assert.equal(portfolio.projects["tall-layered-curtains-and-voiles"].caseStudy?.status, "approved");
  } finally {
    for (const [key, value] of Object.entries(previous)) {
      if (value === undefined) delete process.env[key]; else process.env[key] = value;
    }
  }
});

test("the reference preserves the owner's dimension references and does not inherit illustrative specifications", () => {
  const specs = approved.caseStudy.specifications;
  assert.equal(specs.find((fact) => fact.label === "Finished curtain drop")?.value, "3.2 metres");
  assert.equal(specs.find((fact) => fact.label === "Track run")?.value, "5 metres measured along the curved tracks");
  assert.ok(!specs.some((fact) => /window height|opening width/i.test(fact.label)));
  assert.ok(specs.every((fact) => fact.value && fact.evidence));
  assert.ok(!/5\.8|4,200|5,800|symmetrical apex/i.test(JSON.stringify(approved)));
  assert.ok(!JSON.stringify(approved).includes("\u2014"));
  assert.ok(approved.caseStudy.publishedAt);
  assert.equal(layered.caseStudy.specifications.find(fact => fact.label === "Finished curtain drop")?.value, "4 metres");
  assert.equal(layered.caseStudy.specifications.find(fact => fact.label === "Arrangement width")?.value, "Over 5 metres measured along the tracks");
  assert.ok(!JSON.stringify(layered).includes("3.2"));
  assert.ok(layered.caseStudy.publishedAt);
  assert.equal("reviewer" in layered.caseStudy, false);
});

test("the finished photograph and consultation destination resolve to existing assets and routes", async () => {
  for (const story of [approved, layered, lShapedBedroom, fourWindowWall, pelmetBox, wideWallCurtains, sevenMetreMotorised, curvedMotorisedRoom, archedVoile, voilesBehindArches]) {
    for (const image of story.media) {
      const metadata = await sharp(`public${image.src}`).metadata();
      assert.equal(metadata.width, image.width);
      assert.equal(metadata.height, image.height);
    }
    for (const link of story.services) assert.ok(existsSync(`app${link.href}/page.tsx`), link.href);
  }
  const url = new URL(approved.caseStudy.consultationHref, "https://www.apexcurtains.com");
  assert.ok(existsSync(`app${url.pathname}/page.tsx`));
  assert.equal(resolveArchitecturalWindow(url.searchParams.get("window") ?? undefined), "Curved or bay");
  assert.equal(url.searchParams.get("type"), "residential");
  assert.equal(url.searchParams.has("height"), false);
});
