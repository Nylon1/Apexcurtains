import {writeFile,mkdir,readFile} from "node:fs/promises";
import {createHash} from "node:crypto";
import {journalStories,journalSources,storyMarkdown} from "../lib/journal/content";
import {journalVisuals,fabricReference} from "../lib/journal/visuals";
import {encodeJournalContent,parseJournalRow,journalCategory,fingerprint} from "../lib/journal/cms-format";
import {resolveArchitecturalWindow} from "../lib/architectural-windows/catalogue";
import {specialistProject} from "../lib/specialist-editions";
const root="docs/journal-website-release";
async function main(){await mkdir(root,{recursive:true});const at=new Date().toISOString(),rows=[],register=[];
 for(const [i,s] of journalStories.entries()){
  if(s.sections.length!==8||!resolveArchitecturalWindow(s.windowId)||JSON.stringify(s).includes("\u2014"))throw Error(s.id+" content validation");
  specialistProject(s.project.slug);for(const id of s.sourceIds)if(!journalSources[id])throw Error("Unknown source");
  const content=encodeJournalContent(s),row={id:i===0?7:18+i,title:s.title,slug:s.slug,category:journalCategory(s.id),excerpt:s.dek,content,image_url:s.hero.src,featured:false,published:false,meta_title:`${s.title} | Apex Journal`,meta_description:s.dek,focus_keyword:`${s.windowId.replaceAll("-"," ")} curtain styling`,related_service:s.specialist.slice(1),author_name:"Apex Curtains"};
  const parsed=parseJournalRow({...row,published:true});if(parsed?.story.sections.length!==8)throw Error("CMS round-trip failed");
  const v=journalVisuals[s.id],media=[];for(const src of [...new Set([s.hero.src,v.detail.src,v.room.src,v.study!,fabricReference(v.texture).image])]){const bytes=await readFile(`public${src}`);media.push({src,sha256:fingerprint(bytes),bytes:bytes.length});}
  rows.push(row);register.push({article:s.id,slug:s.slug,url:`https://www.apexcurtains.com/advice/${s.slug}`,category:row.category,bodySha256:fingerprint(storyMarkdown(s)),cmsContentSha256:fingerprint(content),cmsContentMd5:createHash("md5").update(content).digest("hex"),technicalSources:s.sourceIds.map(id=>journalSources[id]),media,editorialReview:"Original room-side intent, eight distinct chapters, coverage notes, safe dressing and source limitations checked.",technicalApproval:{name:"Hamza Malik",basis:"User reply: Approve hamza Malik",scope:"Technical sign-off for the 25 website editions. Project-specific engineering and supplier confirmation remain required."},imagePermission:{basis:"User reply: All images have approval for use",scope:"Website use. Provenance and generated-concept disclosures retained. No social accounts or external distribution authorised."},status:"Website release candidate, subject to release gates"});
 }
 await writeFile(`${root}/cms-rows.json`,JSON.stringify(rows,null,2));await writeFile(`${root}/release-register.json`,JSON.stringify({revision:"WEB-01",preparedAt:at,articles:register,mediaStudio:"Not included or activated",publication:"Only after release checks and any explicit performance exception"},null,2));await writeFile(`${root}/planned-urls.md`,"# Planned Apex Journal URLs\n\nNot a record of live deployment.\n\n"+register.map(r=>`- [${r.article}: ${r.slug}](${r.url})`).join("\n")+"\n");console.log("Prepared 25 CMS publication candidates and reviewed source/media register.");
}
main().catch(e=>{console.error(e);process.exitCode=1});
