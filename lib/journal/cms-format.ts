import {createHash} from "node:crypto";
import {journalStories,storyMarkdown,type JournalStory} from "./content";
import {journalVisuals,type VisualDirection} from "./visuals";

export type JournalRow={id:string|number;slug:string;title?:string|null;excerpt?:string|null;content?:string|null;image_url?:string|null;published?:boolean|null;category?:string|null;created_at?:string|null;updated_at?:string|null};
export const journalCategories=["Styling & dressing","Architecture & interiors","Materials & colour","Light & privacy","Everyday living"] as const;
const categoryIndex=[0,0,1,3,0,1,2,1,0,1,3,0,2,1,3,2,3,1,3,1,0,4,4,4,0];
export function journalCategory(id:string){const story=journalStories.find(s=>s.id===id);if(story?.editorialCategory&&journalCategories.some(c=>c===story.editorialCategory))return story.editorialCategory;const i=journalStories.findIndex(s=>s.id===id);return journalCategories[categoryIndex[i]??0];}
export function fingerprint(value:string|Buffer){return createHash("sha256").update(value).digest("hex");}
export function encodeJournalContent(story:JournalStory){const payload=JSON.stringify({version:1,story,visual:journalVisuals[story.id]});return `${storyMarkdown(story)}\n\n<!-- apex-journal:v1:${Buffer.from(payload).toString("base64url")} -->`;}
const approvedPayloads=new Map(journalStories.map(s=>[s.slug,fingerprint(JSON.stringify({version:1,story:s,visual:journalVisuals[s.id]}))]));
export function stripJournalPresentation(content:string){return content.replace(/<!--\s*apex-journal:[\s\S]*?(?:-->|$)/g,"").trim();}
export function parseJournalRow(row:JournalRow):{story:JournalStory;visual:VisualDirection}|undefined{
 if(row.published!==true||!row.content||row.content.length>200000)return;
 const match=row.content.match(/\n\n<!-- apex-journal:v1:([A-Za-z0-9_-]{1,160000}) -->\s*$/);if(!match)return;
 const payload=Buffer.from(match[1],"base64url").toString("utf8");if(fingerprint(payload)!==approvedPayloads.get(row.slug))return;
 const data=JSON.parse(payload) as {version:number;story:JournalStory;visual:VisualDirection};
 if(data.story.slug!==row.slug||row.image_url!==data.story.hero.src)return;
 const body=row.content.slice(0,match.index).trim(),chapters=[...body.matchAll(/^## ([^\r\n]+)\r?\n([\s\S]*?)(?=^## |$(?![\s\S]))/gm)];
 if(!chapters.length||chapters.length>40)return;
 const sections=chapters.map((m,i)=>({id:`chapter-${i+1}`,title:m[1].trim(),text:m[2].trim()}));if(sections.some(s=>!s.text))return;
 return {story:{...data.story,title:row.title||data.story.title,headline:row.title&&row.title!==data.story.title?row.title:data.story.headline,dek:row.excerpt||data.story.dek,sections},visual:data.visual};
}
