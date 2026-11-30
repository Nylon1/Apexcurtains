import {test} from "node:test";
import assert from "node:assert/strict";
import {readFile} from "node:fs/promises";
import {createHash} from "node:crypto";
import sharp from "sharp";
import {launchRecords,launchStories} from "../lib/journal/launch";
import {journalStories,journalEdition,journalSources} from "../lib/journal/content";
import {windowCatalogue,resolveArchitecturalWindow} from "../lib/architectural-windows/catalogue";
import {specialistProject} from "../lib/specialist-editions";
import {journalVisuals} from "../lib/journal/visuals";
import {launchGeometryKinds} from "../components/advice/dressing/JournalArrangement";
import {referenceDrafts} from "../lib/journal/seed";
import {buildTopicRegister} from "../lib/journal/topics";
import {editorialOverview} from "../lib/journal/overview";
import {journalContext} from "../lib/journal/attribution";
import {channels,formats} from "../lib/journal/model";
import {creativeConcepts} from "../lib/journal/creative-concepts";
import {creativeSocialPackage} from "../lib/journal/creative-social";
import inventory from "../lib/journal/r03-creative-inventory.json";

test("twenty launch articles have distinct reader purposes, existing authority routes and genuine project references",()=>{
 assert.equal(launchStories.length,20);assert.equal(journalStories.length,25);
 for(const key of ["id","slug","windowId","headline"] as const)assert.equal(new Set(launchStories.map(s=>s[key])).size,20);
 const paragraphs=new Set<string>();
 for(const s of launchStories){assert.equal(journalEdition(s.id),"R03");assert.ok(windowCatalogue.some(w=>w.id===s.windowId&&w.href===s.specialist));assert.ok(specialistProject(s.project.slug).media.length);assert.equal(s.sections.length,8);assert.equal(s.states.length,3);assert.ok(s.research?.readerTask);assert.ok(s.research?.differentFrom);assert.ok(s.research?.limits);assert.ok(launchGeometryKinds.has(s.windowId));assert.ok(!JSON.stringify(s).includes("\u2014"));for(const section of s.sections){assert.ok(!paragraphs.has(section.text),"A complete chapter is repeated");paragraphs.add(section.text);}for(const source of s.sourceIds)assert.ok(journalSources[source]?.url.startsWith("https://"));for(const id of s.relatedArticles||[])assert.ok(journalStories.some(s=>s.id===id));}
 assert.equal(journalEdition("AJ-0001"),"R02");assert.throws(()=>journalEdition("AJ-0026"));
});

test("new imagery and schematic coverage retain their individual limitations",async()=>{
 for(const s of launchStories){const v=journalVisuals[s.id],bytes=await readFile(`public${v.study}`),meta=await sharp(bytes).metadata();assert.equal(meta.width,2160);assert.equal(meta.height,720);assert.ok(bytes.length<400000);assert.ok(v.detail.caption.includes("Genuine"));assert.ok(s.project.reason.length>80);assert.ok(!JSON.stringify(v).includes("\u2014"));const generation=JSON.parse(await readFile(`docs/apex-journal-r03/generation-${s.id}.json`,"utf8"));assert.ok(generation.prompt);}
 const byWindow=(id:string)=>launchStories.find(s=>s.windowId===id)!;
 assert.match(byWindow("half-moon").states[2].note,/upper half-moon remains exposed/i);
 assert.match(byWindow("penthouse").states[2].note,/terrace|door/i);
 assert.match(byWindow("bow").research!.limits,/straight|mouth/i);
 assert.match(journalVisuals["AJ-0013"].study!,/-v2.webp$/);assert.match(journalVisuals["AJ-0024"].study!,/-v2.webp$/);
});

test("all twenty enquiries remain allowlisted and all twenty-five drafts stay unapproved",()=>{
 const drafts=referenceDrafts(),overview=editorialOverview(drafts,buildTopicRegister(),[],[]);assert.equal(drafts.length,25);assert.equal(overview.research,0);assert.equal(overview.awaitingReview,25);assert.equal(overview.approved,0);assert.equal(overview.slots,0);assert.equal(overview.evidence,0);
 for(const d of drafts){assert.equal(d.status,"draft");assert.equal(d.reviews.length,0);assert.equal(d.rightsConfirmed,false);assert.equal(d.intentReviewed,false);assert.equal(d.revision,Number(d.articleRef.slice(3))<=5?2:1);assert.equal(journalContext(d.articleRef,"instagram")?.articleRef,d.articleRef);assert.ok(resolveArchitecturalWindow(d.windowId));}
 assert.equal(journalContext("AJ-0026","instagram"),undefined);assert.equal(journalContext("AJ-0025","unexpected")?.source,"direct");
 for(const r of launchRecords)assert.ok(drafts.find(d=>d.articleRef===r.id)?.intent.includes(r.research.readerTask));
});

test("all five creative concepts have channel-specific source labels and bounded short-form captions",()=>{
 for(const s of launchStories)for(const concept of Object.keys(creativeConcepts) as (keyof typeof creativeConcepts)[])for(const channel of channels){const p=creativeSocialPackage(s,channel,concept);assert.equal(p.concept,concept);assert.ok(!JSON.stringify(p).includes("\u2014"));assert.ok(p.trackedUrl.includes(s.slug));if(concept==="comparison"||concept==="education")assert.ok(p.accessibility.includes("AI-generated"));if(concept==="detail")assert.ok(p.accessibility.includes("supplier swatch"));if(channel==="x")assert.ok(p.caption.replace(/https:\/\/\S+/g,"x".repeat(23)).length<=280);if(channel==="pinterest")assert.ok(p.caption.length<=500);}
});

test("500 generated proofs and 100 packages exist with exact formats, hashes and download limits",async()=>{
 const validation=JSON.parse(await readFile("docs/apex-journal-r03/creative-validation.json","utf8")),packages=JSON.parse(await readFile("docs/apex-journal-r03/package-validation.json","utf8"));assert.equal(validation.count,500);assert.equal(inventory.proofs,500);assert.equal(inventory.articles.length,20);assert.equal(packages.length,100);const hashes=new Set<string>();
 for(const p of validation.items){const bytes=await readFile(`docs/apex-journal-r03/proofs/${p.article}/${p.filename}`),m=await sharp(bytes).metadata(),digest=createHash("sha256").update(bytes).digest("hex");assert.equal(digest,p.sha256);hashes.add(digest);assert.equal(m.width,formats[p.format as keyof typeof formats].width);assert.equal(m.height,formats[p.format as keyof typeof formats].height);}
 assert.equal(hashes.size,500);
 for(const s of launchStories){assert.equal(validation.items.filter((p:{article:string})=>p.article===s.id).length,25);for(const concept of Object.keys(creativeConcepts)){const bytes=await readFile(`docs/apex-journal-r03/packages/${s.id}-${concept}-R03.zip`);assert.equal(bytes.subarray(0,2).toString(),"PK");assert.ok(bytes.length<4500000);}}
 const api=await readFile("app/api/journal/package/[id]/route.ts","utf8");assert.ok(api.includes("requireJournal"));assert.ok(api.includes('journalEdition(id)'));assert.ok(api.includes('"Cache-Control": "private, no-store"'));
});
