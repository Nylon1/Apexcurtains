import {phaseTwoOutlines} from "@/lib/architectural-windows/phase-two-geometry";
export const launchGeometryKinds=new Set(["triangular","angled","gable","trapezoidal","circular","half-moon","polygonal","sawtooth","mezzanine","clerestory","industrial-conversion","penthouse","split-level","courtyard","orangery","glass-box-extension","retractable-glass-wall","pivot-door","bow","oversized-bay"]);

// Room-side explanatory views, without setting-out dimensions or hardware approval.
// Coverage follows the article's chosen arrangement, not a default for the category.
export default function JournalArrangement({kind,mode,colour}:{kind:string;mode:string;colour:string}){
 if(!launchGeometryKinds.has(kind))throw new Error(`No reviewed Journal arrangement: ${kind}`);
 const id=`journal-${kind}-${mode}`,open=mode==="open",day=mode==="day",bay=kind==="oversized-bay";
 let glass=phaseTwoOutlines[kind]||"M35 35H265V190H35Z";
 let left=22,right=278,top=8,bottom=195;
 if(kind==="triangular")glass="M45 190V35L255 190Z";
 if(kind==="angled"||kind==="trapezoidal")glass="M45 190V35L255 85V190Z";
 if(kind==="gable"){glass="M35 190V85L150 12 265 85V190Z";left=35;right=265;top=91;bottom=190;}
 if(kind==="half-moon"){glass="M55 190V100H245V190Z";left=45;right=255;top=91;}
 if(kind==="sawtooth"){glass="M35 190V88H265V190Z";top=76;}
 if(kind==="mezzanine"){glass="M110 190V20H240V190Z";left=98;right=252;top=8;}
 if(kind==="clerestory"){glass="M65 190V95H235V190Z";left=52;right=248;top=83;}
 if(kind==="penthouse"){glass="M35 190V60H220V190Z";left=22;right=230;top=48;}
 if(kind==="split-level"){glass="M125 190V40H260V190Z";left=113;right=272;top=28;}
 if(kind==="orangery"){glass="M35 190V88H265V190Z";top=76;}
 if(kind==="glass-box-extension"){glass="M40 190V85H220V190Z";left=28;right=230;top=76;}
 if(kind==="pivot-door"){glass="M75 190V30H225V190Z";left=35;right=265;top=18;}
 if(kind==="courtyard"||kind==="retractable-glass-wall")glass="M35 190V35H265V190Z";
 const fold=`url(#${id}-folds)`,sheer=`url(#${id}-sheer)`;
 return <svg viewBox="0 0 300 230" role="img" aria-labelledby={`${id}-title ${id}-desc`}>
  <title id={`${id}-title`}>{`${kind.replaceAll("-"," ")} styling arrangement, ${mode}`}</title>
  <desc id={`${id}-desc`}>{`Illustrative room-side arrangement, not measured design. ${kind==="bow"?"A straight route crosses the bow mouth, in front of the seat. All hems remain at the main floor.":kind==="gable"?"Fixed shaped framing remains while only the lower rectangular layer changes. The triangle stays exposed.":kind==="half-moon"?"Only the lower rectangle is covered. The fanlight stays exposed.":kind==="clerestory"?"Only the lower opening is covered. The clerestory stays exposed.":kind==="sawtooth"||kind==="orangery"||kind==="glass-box-extension"?"Curtains serve the principal vertical glazing only. Roof glass stays exposed.":kind==="split-level"?"The curtain stays over the lower continuous floor and does not cross the steps.":kind==="pivot-door"?"The leaf stays closed. Both sides of the pivot sweep need individual assessment; no clearance is dimensioned.":bay?"The route follows the three-sided bay horizontally in plan. The apparent changes of line are perspective, not uphill travel.":"The chosen curtain route is level. Its actual support, coverage and operation require assessment."}`}</desc>
  <defs><clipPath id={`${id}-glass`}><path d={glass}/></clipPath><pattern id={`${id}-folds`} width="12" height="230" patternUnits="userSpaceOnUse"><rect width="12" height="230" fill={colour}/><path d="M2 0V230" stroke="#fffaf1" strokeOpacity=".35" strokeWidth="3"/><path d="M11 0V230" stroke="#203b33" strokeOpacity=".2"/></pattern><pattern id={`${id}-sheer`} width="9" height="230" patternUnits="userSpaceOnUse"><rect width="9" height="230" fill="#fffaf1" fillOpacity=".68"/><path d="M2 0V230" stroke="#fffaf1" strokeOpacity=".85"/></pattern></defs>
  <rect width="300" height="230" fill="#e8e1d5"/><path d="M0 200H300V230H0Z" fill="#d4c6b1"/>
  <path d={glass} fill="#c5d8d3" stroke="#45615e" strokeWidth="2"/>
  <g clipPath={`url(#${id}-glass)`}><path d="M0 155Q60 100 130 145T300 130V210H0Z" fill="#a5b59c"/><path d="M0 175Q100 140 200 170T300 155V220H0Z" fill="#7c9477"/><path d="M100 10V195M200 10V195M20 105H280" stroke="#60776a" strokeWidth="1.2" fill="none"/></g>
  {kind==="half-moon"&&<path d="M55 85A95 65 0 0 1 245 85Z" fill="#c5d8d3" stroke="#45615e" strokeWidth="2"/>}
  {kind==="clerestory"&&<g fill="#c5d8d3" stroke="#45615e" strokeWidth="2"><path d="M35 20H265V55H35Z"/><path d="M90 20V55M150 20V55M210 20V55"/></g>}
  {kind==="sawtooth"&&<g stroke="#45615e" strokeWidth="2"><path d="M20 65V45L90 10V45L160 10V45L230 10V65" fill="#e5e2d9"/><path d="M81 18H90V45H81ZM151 18H160V45H151ZM221 18H230V45H221Z" fill="#c5d8d3"/></g>}
  {kind==="orangery"&&<path d="M55 58 105 18H195L245 58ZM105 18V58M195 18V58" fill="#c5d8d3" stroke="#45615e" strokeWidth="2"/>}
  {kind==="glass-box-extension"&&<g stroke="#45615e" strokeWidth="2"><path d="M40 62 90 20H270L220 62ZM235 85 275 60V165L235 190Z" fill="#c5d8d3"/><path d="M25 66H233V77H25Z" fill="#aa9270"/></g>}
  {kind==="penthouse"&&<path d="M240 60H278V190H240Z" fill="#c5d8d3" stroke="#45615e" strokeWidth="2"/>}
  {kind==="mezzanine"&&<path d="M0 90H83V80H0M8 80V40H78V80M25 40V80M45 40V80M65 40V80" fill="none" stroke="#68766d" strokeWidth="3"/>}
  {kind==="split-level"&&<path d="M0 125H45V145H70V165H95V200H300" fill="none" stroke="#68766d" strokeWidth="3"/>}
  {kind==="industrial-conversion"&&<g stroke="#596459" strokeWidth="4"><path d="M14 20V200M286 20V200"/><path d="M35 45H265M35 80H265M35 115H265M35 150H265" strokeWidth="1.5"/></g>}
  {kind==="courtyard"&&<g stroke="#70867b" strokeWidth="1.2" fill="#e5dfd0"><path d="M100 90H200V155H100ZM150 90V155M100 120H200"/><path d="M82 175V125M75 140Q50 115 75 110Q95 115 85 140" fill="none"/></g>}
  {kind==="bow"&&<path d="M57 145H243V177H57ZM57 153H243" fill="#d9cfba" stroke="#8f826d"/>}
  {kind==="pivot-door"&&<path d="M190 30V190M95 95V120" stroke="#8b6842" strokeWidth="2" strokeDasharray="3 2"/>}
  {bay?<><path d="M20 20 90 45H210L280 20" fill="none" stroke="#264b40" strokeWidth="3"/>{!open&&<path d="M20 24 90 49H210L280 24V155L210 180H90L20 155Z" fill={day?sheer:fold}/>} {mode!=="evening"&&<g fill={fold}><path d="M20 24 45 33V164L20 155Z"/><path d="M255 33 280 24V155L255 164Z"/></g>}</>:<><path d={`M${left} ${top}H${right}`} stroke="#264b40" strokeWidth="3"/>{!open&&<rect x={left} y={top+4} width={right-left} height={bottom-top-4} fill={day?sheer:fold}/>} {mode!=="evening"&&<g fill={fold}><rect x={left} y={top+4} width="23" height={bottom-top-4}/><rect x={right-23} y={top+4} width="23" height={bottom-top-4}/></g>}</>}
  {kind==="gable"&&<g fill={fold} stroke="#998871" strokeWidth=".6"><path d="M150 12 30 85 22 190H49L45 135Q100 90 150 12ZM150 12 270 85 278 190H251L255 135Q200 90 150 12Z"/><path d="m29 136 18 5m206 0 18-5" fill="none" stroke="#77684f" strokeWidth="5"/></g>}
  <path d="M8 207H292" stroke="#b1a38c"/><text x="150" y="222" textAnchor="middle" fill="#536057" fontSize="8">Illustrative arrangement / Not a measured installation drawing</text>
 </svg>;
}
