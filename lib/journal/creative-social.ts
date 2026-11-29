import type {JournalStory} from "./content";
import type {Channel} from "./model";
import type {CreativeConcept} from "./creative-concepts";
import {socialPackage} from "./social";
import {journalVisuals} from "./visuals";

export function creativeEvidence(story:JournalStory,concept:CreativeConcept){
 const v=journalVisuals[story.id];
 if(concept==="education")return "AI-generated styling concept. Three discussion points, not an Apex installation or installation specification.";
 if(concept==="comparison")return "AI-generated open and closed styling concepts in one illustrative setting. Not Apex installations, measured drawings or performance predictions.";
 if(concept==="detail")return `${v.detail.caption} The supplier swatch is a separate reference, not identification of the installed fabric.`;
 return `${story.hero.caption} Some formats also include a separately labelled genuine Apex detail photograph. These are separate visual references.`;
}
export function creativeSocialPackage(story:JournalStory,channel:Channel,concept:CreativeConcept){
 const base=socialPackage(story,channel),v=journalVisuals[story.id],source=creativeEvidence(story,concept);
 const previous=story.hero.kind==="concept"?"Illustrative architectural concept, not an Apex installation.":story.hero.caption;
 const hook=concept==="question"?v.question:concept==="education"?v.lessons.join(" "):concept==="detail"?v.detailTitle:story.socialHook;
 let caption=base.caption.replace(previous,source).replace(story.socialHook,hook);
 if(channel==="x")caption=`${hook.slice(0,160)}\n\n${base.trackedUrl}\n${concept==="education"||concept==="comparison"||story.hero.kind==="concept"?"Illustrative imagery.":"Genuine Apex references."}`;
 if(channel==="pinterest")caption=`${hook} ${story.dek}`.slice(0,Math.max(0,495-source.length))+` ${source}`;
 const description=concept==="comparison"?`Open and closed curtain arrangements for ${story.windowId} glazing in the same AI-generated room. ${story.states[2].note}`:concept==="education"?`AI-generated ${story.windowId} room with the curtains open. Discussion points: ${v.lessons.join(" ")}`:concept==="detail"?v.detail.alt:story.hero.alt;
 return {...base,concept,source,caption,accessibility:`${description} ${source}`,instructions:`${base.instructions} Use the alt text for this creative concept. Review every selected format's source labels and final crop.`};
}
