import {test} from "node:test";
import assert from "node:assert/strict";
import {readFile} from "node:fs/promises";
import {createHash} from "node:crypto";
import sharp from "sharp";
import {referenceStories as journalStories} from "../lib/journal/content";
import {journalVisuals,fabricReference} from "../lib/journal/visuals";
import {formats,channels} from "../lib/journal/model";
import {creativeSocialPackage} from "../lib/journal/creative-social";
import {creativeConcepts} from "../lib/journal/creative-concepts";
import inventory from "../lib/journal/creative-inventory.json";
import {editorialOverview} from "../lib/journal/overview";
import {referenceDrafts} from "../lib/journal/seed";
import {buildTopicRegister} from "../lib/journal/topics";

test("R02 inventory describes 125 existing, distinct, dimension-correct proofs",async()=>{
 const validation=JSON.parse(await readFile("docs/apex-journal-r02/creative-validation.json","utf8"));
 assert.equal(validation.count,125);assert.equal(inventory.proofs,125);
 const hashes=new Set<string>();
 for(const p of validation.items){const bytes=await readFile(`docs/apex-journal-r02/proofs/${p.article}/${p.filename}`),m=await sharp(bytes).metadata();const digest=createHash("sha256").update(bytes).digest("hex");assert.equal(digest,p.sha256);hashes.add(digest);assert.equal(m.width,formats[p.format as keyof typeof formats].width);assert.equal(m.height,formats[p.format as keyof typeof formats].height);}
 assert.equal(hashes.size,125);
 for(const s of journalStories){const p=validation.items.filter((p:{article:string})=>p.article===s.id);assert.equal(p.length,25);assert.equal(new Set(p.map((p:{concept:string})=>p.concept)).size,5);}
});
test("R02 imagery has provenance, actual supplier references and bounded web payloads",async()=>{
 for(const story of journalStories){const v=journalVisuals[story.id],fabric=fabricReference(v.texture);assert.ok(v.detail.caption.includes("Genuine"));assert.ok(fabric.source.startsWith("https://www.prestigious.co.uk/"));assert.ok(fabric.reference);const bytes=await readFile(`public${v.study}`),m=await sharp(bytes).metadata();assert.equal(m.width,2160);assert.equal(m.height,720);assert.ok(bytes.length<300000);assert.ok(!JSON.stringify(v).includes("\u2014"));}
 const source=JSON.parse(await readFile("docs/apex-journal-r02/supplier-reference-check.json","utf8"));assert.equal(source.length,5);assert.ok(source.every((s:{status:number;titleMatched:boolean;referenceMatched:boolean})=>s.status===200&&s.titleMatched&&s.referenceMatched));
});
test("R02 reference packages exist for each concept without replacing the R01 API contract",async()=>{
 const manifests=JSON.parse(await readFile("docs/apex-journal-r02/package-validation.json","utf8"));assert.equal(manifests.length,25);
 for(const s of journalStories)for(const concept of Object.keys(creativeConcepts)){const bytes=await readFile(`docs/apex-journal-r02/packages/${s.id}-${concept}-R02.zip`);assert.equal(bytes.subarray(0,2).toString(),"PK");assert.ok(bytes.length<4500000);}
 const api=await readFile("app/api/journal/package/[id]/route.ts","utf8");assert.ok(api.includes('Object.hasOwn(creativeConcepts'));assert.ok(api.includes('requireJournal'));assert.ok(api.includes('"Cache-Control": "private, no-store"'));assert.ok(api.includes('-REVIEW.zip'));
});
test("operational overview uses loaded evidence and gives R02 fresh unapproved revisions",()=>{
 const d=referenceDrafts().slice(0,5),s=editorialOverview(d,buildTopicRegister(),[],[]);assert.equal(s.research,20);assert.equal(s.awaitingReview,5);assert.equal(s.approved,0);assert.equal(s.slots,0);assert.equal(s.evidence,0);assert.ok(d.every(d=>d.revision===2&&d.reviews.length===0&&!d.rightsConfirmed));
 const empty=editorialOverview([],buildTopicRegister(),[],[]);assert.equal(empty.research,25);assert.equal(empty.drafts,0);assert.equal(empty.next,undefined);
});
test("each concept exports captions and alt text for its actual imagery",()=>{
 for(const story of journalStories)for(const concept of Object.keys(creativeConcepts) as (keyof typeof creativeConcepts)[])for(const channel of channels){
  const p=creativeSocialPackage(story,channel,concept);assert.equal(p.concept,concept);assert.ok(!JSON.stringify(p).includes("\u2014"));
  if(concept==="education"||concept==="comparison")assert.ok(p.accessibility.includes("AI-generated"));
  if(concept==="detail")assert.ok(p.accessibility.includes("supplier swatch"));
  if(channel==="x")assert.ok(p.caption.replace(/https:\/\/\S+/g,"x".repeat(23)).length<=280);
  if(channel==="pinterest")assert.ok(p.caption.length<=500);
 }
});
