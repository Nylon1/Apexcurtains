import windowsA from "./next25-windows-a.json";
import windowsB from "./next25-windows-b.json";
import materialsA from "./next25-materials-a.json";
import materialsB from "./next25-materials-b.json";
import {windowCatalogue} from "@/lib/architectural-windows/catalogue";
import {specialistProject} from "@/lib/specialist-editions";
import type {JournalStory} from "./content";

export type Next25Record={
  id:string;windowId:string;slug:string;title:string;headline:string;dek:string;category:string;
  heroRef:string;heroNote?:string;detailProject:string;projectSlug:string;projectReason:string;
  question:string;texture:string;comparison:string;sources:string[];states:string[];
  sections:{title:string;text:string}[];
};
export const next25Records=[...windowsA,...windowsB,...materialsA,...materialsB] as Next25Record[];
const materialGuides:Record<string,[string,string]>={
 "AJ-0039":["/curtain-colours-and-tones","Colour guidance and sample comparisons"],
 "AJ-0040":["/curtain-colours-and-tones","Colour guidance for your room"],
 "AJ-0041":["/curtain-colours-and-tones","Explore curtain colours and tones"],
 "AJ-0042":["/curtain-fabrics","Fabric selection and composition guidance"],
 "AJ-0043":["/curtain-fabrics","Fabric selection and product-specific care"],
 "AJ-0044":["/oversized-curtain-manufacturing","Pattern, joins and specialist curtain manufacturing"],
 "AJ-0045":["/curtain-fabrics","Explore fabric, texture and construction"],
 "AJ-0046":["/curtain-solutions","Lining, light control and privacy guidance"],
 "AJ-0047":["/curtain-fabrics","Choose fabric for the complete room brief"],
 "AJ-0048":["/services/measure-consultation","Prepare for a fabric and measurement consultation"],
 "AJ-0049":["/curtain-headings","Compare curtain headings and their requirements"],
 "AJ-0050":["/services/premium-installation","Installation coordination and aftercare guidance"],
};
const related:Record<string,string[]>={
 "AJ-0026":["AJ-0002","AJ-0027","AJ-0046","AJ-0049"],"AJ-0027":["AJ-0026","AJ-0028","AJ-0047","AJ-0046"],
 "AJ-0028":["AJ-0004","AJ-0029","AJ-0045","AJ-0046"],"AJ-0029":["AJ-0003","AJ-0030","AJ-0034","AJ-0049"],
 "AJ-0030":["AJ-0003","AJ-0029","AJ-0031","AJ-0045"],"AJ-0031":["AJ-0030","AJ-0029","AJ-0035","AJ-0050"],
 "AJ-0032":["AJ-0005","AJ-0036","AJ-0037","AJ-0040"],"AJ-0033":["AJ-0001","AJ-0041","AJ-0042","AJ-0044"],
 "AJ-0034":["AJ-0004","AJ-0028","AJ-0044","AJ-0049"],"AJ-0035":["AJ-0004","AJ-0040","AJ-0046","AJ-0050"],
 "AJ-0036":["AJ-0005","AJ-0032","AJ-0037","AJ-0049"],"AJ-0037":["AJ-0032","AJ-0036","AJ-0040","AJ-0050"],
 "AJ-0038":["AJ-0001","AJ-0040","AJ-0046","AJ-0050"],"AJ-0039":["AJ-0040","AJ-0048","AJ-0041","AJ-0042"],
 "AJ-0040":["AJ-0039","AJ-0042","AJ-0048","AJ-0037"],"AJ-0041":["AJ-0033","AJ-0039","AJ-0043","AJ-0048"],
 "AJ-0042":["AJ-0040","AJ-0043","AJ-0044","AJ-0048"],"AJ-0043":["AJ-0041","AJ-0042","AJ-0048","AJ-0049"],
 "AJ-0044":["AJ-0033","AJ-0034","AJ-0042","AJ-0049"],"AJ-0045":["AJ-0028","AJ-0030","AJ-0042","AJ-0043"],
 "AJ-0046":["AJ-0004","AJ-0026","AJ-0028","AJ-0048"],"AJ-0047":["AJ-0004","AJ-0035","AJ-0045","AJ-0050"],
 "AJ-0048":["AJ-0039","AJ-0040","AJ-0042","AJ-0046"],"AJ-0049":["AJ-0002","AJ-0034","AJ-0036","AJ-0044"],
 "AJ-0050":["AJ-0035","AJ-0037","AJ-0038","AJ-0047"],
};
export const next25Stories:JournalStory[]=next25Records.map((r,index)=>{
 const concept=r.heroRef.startsWith("concept:"),ref=r.heroRef.slice(r.heroRef.indexOf(":")+1);
 const project=concept?undefined:specialistProject(ref),photo=project?.media[0];
 const hero:JournalStory["hero"]=concept?{
  src:`/architectural-windows/${ref}-concept.webp`,width:1536,height:1024,kind:"concept",concept:ref,
  alt:`Illustrative ${ref.replaceAll("-"," ")} room with curtains, not an Apex installation`,
  caption:"AI-generated architectural concept. Not an Apex installation or approved installation specification.",
 }:{src:photo!.src,width:photo!.width,height:photo!.height,kind:"genuine",project:ref,alt:photo!.alt,caption:r.heroNote||`${project!.label}. Genuine Apex installation. The adjacent styling studies are separate illustrations.`};
 const palette=r.id==="AJ-0041"||r.id==="AJ-0043"?
  [{name:"Warm plaster",hex:"#e8e1d3"},{name:"Muted olive",hex:"#727c59"},{name:"Deep timber",hex:"#64533f"}]:
  [{name:"Warm chalk",hex:"#e8e1d3"},{name:r.id==="AJ-0040"?"Warm ivory":"Soft stone",hex:r.id==="AJ-0040"?"#e6dfce":"#b7aa96"},{name:"Smoked timber",hex:"#64533f"}];
 const guide=materialGuides[r.id];
 return {id:r.id,windowId:r.windowId,slug:r.slug,title:r.title,headline:r.headline,dek:r.dek,
  layout:["triple-height","atrium","stairwell","georgian-sash"].includes(r.windowId)?"portrait":index%4===0?"wide":"landscape",
  hero,specialist:guide?.[0]||windowCatalogue.find(w=>w.id===r.windowId)!.href,guideLabel:guide?.[1],
  editorialCategory:r.category,comparisonKind:r.comparison,
  visualiser:"/room-visualiser",palette,project:{slug:r.projectSlug,reason:r.projectReason},
  states:r.states.map((note,i)=>({id:["open","day","evening"][i],label:["Open arrangement","Daytime layer","Evening coverage"][i],title:["The view and resting cloth","The separate daytime layer","The intended evening coverage"][i],note})),
  sections:r.sections.map((s,i)=>({...s,id:`chapter-${i+1}`})),sourceIds:r.sources,relatedAdvice:[],
  relatedArticles:related[r.id],
  socialHook:r.question,posterTitle:r.headline,researchDate:"2 December 2026",
  research:{readerTask:r.question,differentFrom:r.windowId?"Room-side styling and everyday coverage, distinct from the corresponding commercial and technical window guide.":"A focused interior decision, distinct from the fabric, lining, heading or consultation authority page.",limits:"Editorial recommendations and indicative diagrams. No project dimensions, universal fixings, motor capacities, colour matches or performance guarantees. Project-specific engineering and supplier confirmation remain required."},
 };
});
