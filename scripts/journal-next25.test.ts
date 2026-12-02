import {test} from "node:test";
import assert from "node:assert/strict";
import {readFile} from "node:fs/promises";
import {journalStories,journalSources,articleConsultation} from "../lib/journal/content";
import {next25Stories} from "../lib/journal/next25";
import {journalVisuals,fabricReference} from "../lib/journal/visuals";
import {encodeJournalContent,fingerprint} from "../lib/journal/cms-format";
import {resolveArchitecturalWindow,windowCatalogue} from "../lib/architectural-windows/catalogue";
test("new batch adds 25 distinct editions and completes all 38 window relationships",async()=>{
 const approval=JSON.parse(await readFile("docs/journal-next25/publication-approval.json","utf8"));
 assert.equal(approval.userInstruction,"Proceed with live deployment");assert.equal(approval.performanceTargetRetainedMs,2500);assert.equal(approval.failedGateRetained,true);assert.equal(approval.articleIds.length,25);
 assert.equal(next25Stories.length,25);assert.equal(journalStories.length,50);
 assert.equal(new Set(journalStories.map(s=>s.slug)).size,50);
 assert.equal(new Set(journalStories.map(s=>s.title)).size,50);
 for(const w of windowCatalogue)assert.ok(journalStories.some(s=>s.windowId===w.id),w.id);
 assert.equal(next25Stories.filter(s=>s.windowId).length,13);
 for(const s of next25Stories){assert.equal(s.releaseState,undefined);assert.ok(approval.articleIds.includes(s.id));for(const source of s.sourceIds)assert.ok(journalSources[source]);const v=journalVisuals[s.id];assert.ok(v);assert.ok(fabricReference(v.texture));assert.equal(v.dressingSteps.length,3);assert.equal(s.states.length,3);for(const id of s.relatedArticles!)assert.ok(journalStories.some(a=>a.id===id));const q=new URL(articleConsultation(s),"https://www.apexcurtains.com").searchParams;assert.equal(q.get("journal"),s.id);if(s.windowId)assert.ok(resolveArchitecturalWindow(q.get("window")||undefined));else assert.equal(q.get("window"),"");}
});
test("all 25 live CMS editions retain their exact approved content and visual payload",async()=>{
 const before=JSON.parse(await readFile("docs/journal-next25/live-edition-fingerprints.json","utf8"));assert.equal(before.length,25);
 for(const row of before)assert.equal(fingerprint(encodeJournalContent(journalStories.find(s=>s.id===row.id)!)),row.payload,row.id);
});
