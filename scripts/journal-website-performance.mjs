import fs from "node:fs";
import path from "node:path";
import {execFileSync} from "node:child_process";
const output=process.env.PERFORMANCE_OUTPUT,cli=process.env.LIGHTHOUSE_CLI;
if(!output||!cli)throw Error("Set performance output and Lighthouse CLI.");
fs.mkdirSync(output,{recursive:true});
const rows=[],articles=JSON.parse(fs.readFileSync("docs/journal-website-release/cms-rows.json","utf8"));
function measure(name,version,route,repetition){const file=path.join(output,name+".json"),port=version==="baseline"?3023:3024;
 execFileSync(process.execPath,[cli,`http://localhost:${port}${route}`,"--only-categories=performance,accessibility,seo","--save-assets","--output=json",`--output-path=${file}`,"--throttling-method=simulate","--chrome-flags=--headless --no-sandbox","--quiet"],{stdio:"inherit"});
 const report=JSON.parse(fs.readFileSync(file,"utf8"));if(report.runtimeError)throw Error(JSON.stringify(report.runtimeError));const a=report.audits;
 rows.push({name,version,route,repetition,lighthouse:report.lighthouseVersion,settings:report.configSettings.throttling,lcp:a["largest-contentful-paint"].numericValue,cls:a["cumulative-layout-shift"].numericValue,tbt:a["total-blocking-time"].numericValue,performance:report.categories.performance.score*100,accessibility:report.categories.accessibility.score*100,seo:report.categories.seo.score*100});
 fs.writeFileSync(path.join(output,"measurements.json"),JSON.stringify({date:new Date().toISOString(),baseline:process.env.BASELINE_SHA,candidate:process.env.CANDIDATE_SHA,method:"Lighthouse 13.6.0 mobile simulated throttling. Fresh Chrome profile per navigation. No concurrent browsers or tests. Protected review fixtures use the exact planned CMS content; this does not measure production CMS latency.",rows},null,2));console.log(name,Math.round(rows.at(-1).lcp));}
for(let run=1;run<=3;run++)for(const [label,route] of [["home","/"],["curved-service","/curved-window-curtains"]])for(const version of ["baseline","candidate"])measure(`${version}-${label}-${run}`,version,route,run);
const landing="/advice/the-art-of-dressing-architectural-windows",curved="/advice/styling-curtains-for-curved-windows";
for(let run=1;run<=3;run++){measure(`candidate-journal-${run}`,"candidate",landing,run);measure(`candidate-curved-article-${run}`,"candidate",curved,run);}
for(const [i,a] of articles.entries())if('/advice/'+a.slug!==curved)measure(`article-${i+1}`,"candidate",'/advice/'+a.slug,1);
const median=a=>a.toSorted((a,b)=>a-b)[Math.floor(a.length/2)],summary=[...new Set(rows.filter(r=>r.version==="candidate").map(r=>r.route))].map(route=>{const own=rows.filter(r=>r.route===route&&r.version==="candidate"),base=rows.filter(r=>r.route===route&&r.version==="baseline");return {route,runs:own.length,lcp:median(own.map(r=>r.lcp)),baseline:base.length?median(base.map(r=>r.lcp)):null,clsMax:Math.max(...own.map(r=>r.cls)),accessibilityMin:Math.min(...own.map(r=>r.accessibility)),seoMin:Math.min(...own.map(r=>r.seo)),meets2500:median(own.map(r=>r.lcp))<2500};});
fs.writeFileSync(path.join(output,"summary.json"),JSON.stringify({gate:"Unchanged target: mobile LCP below 2500 ms. A failed result requires an explicit release exception; baseline failure is not a pass.",summary},null,2));
if(summary.some(r=>!r.meets2500))process.exitCode=1;
