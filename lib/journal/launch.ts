import one from "./launch-batch-one.json";
import two from "./launch-batch-two.json";
import three from "./launch-batch-three.json";
import four from "./launch-batch-four.json";
import {windowCatalogue} from "@/lib/architectural-windows/catalogue";
import type {JournalStory} from "./content";

export const launchRecords=[...one,...two,...three,...four];
export const launchStories:JournalStory[]=launchRecords.map(entry=>{
 const {visual,research,...copy}=entry;
 const isLocal=entry.windowId==="triangular"||entry.windowId==="angled";
 const gable=entry.windowId==="gable";
 const hero:JournalStory["hero"]=gable?{
  src:"/projects/portfolio/pinch-pleat-curtains-oxford-oxford.webp",width:1600,height:1200,kind:"genuine",project:"pinch-pleat-curtains-oxford-oxford",alt:"Genuine Oxford installation with shaped curtains framing a broad gable and garden doors",caption:"Oxford. Genuine Apex installation. The concept comparison is a separate illustrative room and operating arrangement."
 }:{src:isLocal?`/journal/r03/${entry.windowId}-hero.webp`:`/architectural-windows/${entry.windowId}-concept.webp`,width:isLocal?1200:1536,height:isLocal?1200:1024,kind:"concept",alt:`Illustrative ${entry.windowId.replaceAll("-"," ")} interior with curtains; not an Apex installation`,caption:"AI-generated architectural concept. Not an Apex installation.",...(isLocal?{}:{concept:entry.windowId})};
 const green=entry.windowId==="bow"||entry.windowId==="angled";
 return {...copy,hero,specialist:windowCatalogue.find(w=>w.id===entry.windowId)!.href,visualiser:"/room-visualiser",researchDate:"30 November 2026",research,
  palette:[{name:"Warm plaster",hex:"#e8e1d3"},{name:green?"Muted olive":"Soft stone",hex:green?"#8b9279":"#b7aa96"},{name:"Deep timber",hex:"#64533f"}],
  states:entry.states.map((note,i)=>({id:["open","day","evening"][i],label:["Open arrangement","Daytime layer","Evening coverage"][i],title:["The open view and resting cloth","The independent daytime layer","The agreed evening envelope"][i],note})),
  sections:entry.sections.map((section,i)=>({...section,id:`chapter-${i+1}`})),sourceIds:["ks","cs","shuttle","fes","pt"],relatedAdvice:[],socialHook:visual.question,posterTitle:entry.title};
});
