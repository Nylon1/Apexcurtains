import fs from "node:fs";
import path from "node:path";
import {execFileSync} from "node:child_process";
const phase=process.env.MEASUREMENT_PHASE,cli=process.env.LIGHTHOUSE_CLI;
if(!["baseline","released"].includes(phase)||!cli)throw Error("Set baseline/released phase and pinned Lighthouse CLI.");
const output=process.env.PERFORMANCE_OUTPUT;if(!output)throw Error("Set local raw-report output directory.");fs.mkdirSync(output,{recursive:true});
const routes=["/","/curved-window-curtains","/advice/the-art-of-dressing-architectural-windows","/advice/styling-curtains-for-curved-windows"],rows=[];
for(let repetition=1;repetition<=3;repetition++)for(const [index,route] of routes.entries()){
 const file=path.join(output,`${phase}-${index}-${repetition}.json`);
 execFileSync(process.execPath,[cli,`https://www.apexcurtains.com${route}`,"--only-categories=performance,accessibility,seo","--save-assets","--output=json",`--output-path=${file}`,"--throttling-method=simulate","--chrome-flags=--headless --no-sandbox","--quiet"],{stdio:"inherit"});
 const report=JSON.parse(fs.readFileSync(file,"utf8"));if(report.runtimeError)throw Error(JSON.stringify(report.runtimeError));const a=report.audits;
 rows.push({route,repetition,lighthouse:report.lighthouseVersion,browser:report.environment.hostUserAgent,settings:report.configSettings.throttling,lcp:a["largest-contentful-paint"].numericValue,cls:a["cumulative-layout-shift"].numericValue,tbt:a["total-blocking-time"].numericValue,performance:report.categories.performance.score*100,accessibility:report.categories.accessibility.score*100,seo:report.categories.seo.score*100});console.log(phase,route,repetition,Math.round(rows.at(-1).lcp));
 fs.mkdirSync("docs/journal-next25/release/live-performance",{recursive:true});fs.writeFileSync(`docs/journal-next25/release/live-performance/${phase}-measurements.json`,JSON.stringify({phase,checkedAt:new Date().toISOString(),method:"Supplementary live-URL Lighthouse 13.6.0, unchanged default simulated-mobile settings, fresh Chrome profile per navigation, three sequential runs per route on the same Windows computer. No concurrent local browser/test work. Not physical-device or field data; does not replace the failed GitHub gate.",rows},null,2));
}
