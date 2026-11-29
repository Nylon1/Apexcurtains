import fs from "node:fs";
import path from "node:path";
import { execFileSync } from "node:child_process";

const output = process.env.PERFORMANCE_OUTPUT;
const cli = process.env.LIGHTHOUSE_CLI;
const method = process.env.THROTTLING_METHOD || "simulate";
if (!["simulate", "devtools"].includes(method)) throw new Error("Unsupported throttling method.");
if (!output || !cli) throw new Error("Set PERFORMANCE_OUTPUT and LIGHTHOUSE_CLI.");
fs.mkdirSync(output, { recursive: true });
const rows = [];
const routes = { home: "/", curved: "/curved-window-curtains" };
// Alternate versions, with a fresh Chrome process/profile for every navigation.
// Never run browsers, builds or other tests concurrently with these measurements.
for (let repetition = 1; repetition <= 3; repetition++) {
  for (const [page, route] of Object.entries(routes)) {
    for (const [version, port] of [["baseline", 3023], ["candidate", 3024]]) {
      const name = `${version}-${page}-${repetition}`;
      const file = path.join(output, `${name}.json`);
      execFileSync(process.execPath, [cli, `http://localhost:${port}${route}`,
        "--only-categories=performance,accessibility,seo", "--save-assets",
        "--output=json", `--output-path=${file}`,
        `--throttling-method=${method}`,
        "--chrome-flags=--headless --no-sandbox", "--quiet"], { stdio: "inherit" });
      const report = JSON.parse(fs.readFileSync(file, "utf8"));
      if (report.runtimeError) throw new Error(JSON.stringify(report.runtimeError));
      const audit = report.audits;
      rows.push({ name, version, page, repetition,
        lighthouse: report.lighthouseVersion, userAgent: report.environment.hostUserAgent,
        method,
        settings: report.configSettings.throttling,
        lcp: audit["largest-contentful-paint"].numericValue,
        fcp: audit["first-contentful-paint"].numericValue,
        cls: audit["cumulative-layout-shift"].numericValue,
        tbt: audit["total-blocking-time"].numericValue,
        performance: report.categories.performance.score * 100,
        accessibility: report.categories.accessibility.score * 100,
        seo: report.categories.seo.score * 100,
        cssBytes: audit["network-requests"].details.items
          .filter(item => item.resourceType === "Stylesheet")
          .reduce((sum, item) => sum + item.transferSize, 0),
      });
      fs.writeFileSync(path.join(output, "measurements.json"), JSON.stringify({
        date: new Date().toISOString(), platform: process.platform,
        baseline: process.env.BASELINE_SHA, candidate: process.env.CANDIDATE_SHA,
        methodology: `Lighthouse 13.6.0 mobile with ${method} throttling; same Linux runner and Chrome; alternating versions; fresh profile and cold resource cache; no concurrent work.`,
        rows,
      }, null, 2));
      console.log(`${name}: LCP ${Math.round(rows.at(-1).lcp)}ms`);
    }
  }
}
const median = values => [...values].sort((a, b) => a - b)[1];
const summary = Object.keys(routes).map(page => ({ page,
  baseline: median(rows.filter(r => r.page === page && r.version === "baseline").map(r => r.lcp)),
  candidate: median(rows.filter(r => r.page === page && r.version === "candidate").map(r => r.lcp)),
}));
fs.writeFileSync(path.join(output, "summary.json"), JSON.stringify(summary, null, 2));
const markdown = `## Architectural mobile LCP (${method})\n\n| Page | Approved baseline median | Candidate median | Target |\n|---|---:|---:|---:|\n`
  + summary.map(r => `| ${r.page} | ${Math.round(r.baseline)}ms | ${Math.round(r.candidate)}ms | <2500ms |`).join("\n")
  + "\n\nLab measurements, not field Core Web Vitals. Full reports and traces are in the artifact.\n";
if (process.env.GITHUB_STEP_SUMMARY) fs.appendFileSync(process.env.GITHUB_STEP_SUMMARY, markdown);
console.log(markdown);
if (summary.some(r => r.candidate >= 2500)) process.exitCode = 1;
