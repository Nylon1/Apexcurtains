import {mkdir,readFile,writeFile} from "node:fs/promises";
import assert from "node:assert/strict";
import {journalStories,journalSources,storyMarkdown,articlePath} from "../lib/journal/content";
import {next25Stories,next25Records} from "../lib/journal/next25";
import {journalVisuals,fabricReference} from "../lib/journal/visuals";
import {encodeJournalContent,parseJournalRow,journalCategory,fingerprint} from "../lib/journal/cms-format";
import {resolveArchitecturalWindow} from "../lib/architectural-windows/catalogue";
const root="docs/journal-next25";
async function main(){
 await mkdir(root,{recursive:true});
 const baseline=JSON.parse(await readFile(`${root}/live-edition-fingerprints.json`,"utf8")) as {id:string;payload:string}[];
 for(const old of baseline){const s=journalStories.find(s=>s.id===old.id)!;assert.equal(fingerprint(encodeJournalContent(s)),old.payload,`Existing live edition changed: ${old.id}`);}
 const rows=[],register=[];
 for(const s of next25Stories){
  assert.equal(s.releaseState,"draft");assert.equal(s.sections.length,8);assert.ok(!JSON.stringify(s).includes("\u2014"));
  if(s.windowId)assert.ok(resolveArchitecturalWindow(s.windowId));
  const visual=journalVisuals[s.id];assert.ok(visual);assert.ok(fabricReference(visual.texture));
  const content=encodeJournalContent(s),row={id:`draft:${s.id}`,slug:s.slug,title:s.title,excerpt:s.dek,content,image_url:s.hero.src,category:journalCategory(s.id),published:false,meta_title:`${s.title} | Apex Journal`,meta_description:s.dek,related_service:s.specialist.slice(1),author_name:"Apex Curtains"};
  assert.equal(parseJournalRow(row),undefined);assert.equal(parseJournalRow({...row,published:true})?.story.sections.length,8);
  const media=[];for(const src of [...new Set([s.hero.src,visual.detail.src,visual.room.src,fabricReference(visual.texture).image])]){const bytes=await readFile(`public${src}`);media.push({src,sha256:fingerprint(bytes),bytes:bytes.length});}
  const record=next25Records.find(r=>r.id===s.id)!;
  rows.push(row);register.push({id:s.id,title:s.title,slug:s.slug,path:articlePath(s),category:row.category,window:s.windowId||null,registerRelationship:s.windowId?`Window department: ${s.windowId}; room-side styling commission`:`${row.category} department; focused room decision`,readerTask:s.research!.readerTask,difference:s.research!.differentFrom,specialistAuthority:s.specialist,relatedArticles:s.relatedArticles,bodyWords:storyMarkdown(s).split(/\s+/).length,bodySha256:fingerprint(storyMarkdown(s)),contentSha256:fingerprint(content),sources:s.sourceIds.map(id=>({id,...journalSources[id]})),heroDisclosure:s.hero.caption,comparisonNotes:record.states,media,technicalApproval:{status:"Pending for this new batch",reviewer:null},publicationApproval:{status:"Pending for this new batch"},imagePermission:{basis:"Existing user approval: All images have approval for use",scope:"Reuse of existing website images with provenance captions. No new external distribution."},status:"Review draft, not a CMS record or a publication instruction"});
 }
 await writeFile(`${root}/draft-cms-rows.json`,JSON.stringify(rows,null,2));
 await writeFile(`${root}/editorial-register.json`,JSON.stringify({revision:"NEXT25-R01",preparedAt:new Date().toISOString(),articles:register,liveEditionsUnchanged:baseline.length,publication:"No CMS writes, production deployment or social activation authorised by this review preparation"},null,2));
 await writeFile(`${root}/article-index.md`,"# Next 25 Journal review editions\n\nDraft content for review. Production currently retains 25 editions.\n\n"+register.map(r=>`- **${r.id}** [${r.title}](${r.path})\n  ${r.readerTask}`).join("\n\n")+"\n");
 console.log(`Prepared ${rows.length} unpublished review editions. All ${baseline.length} existing CMS payloads unchanged.`);
}
main().catch(e=>{console.error(e);process.exitCode=1});
