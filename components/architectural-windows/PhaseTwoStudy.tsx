import { useId } from "react";
import { phaseTwoOutlines } from "@/lib/architectural-windows/phase-two-geometry";

export default function PhaseTwoStudy({ kind, title, keys }: {kind:string;title:string;keys:string[]}) {
  const id=useId(); const plan=["bow","oversized-bay","courtyard","pivot-door","retractable-glass-wall"].includes(kind);
  return <figure className="aw-technical-study"><p className="aw-kicker">{title}</p>
    <svg viewBox="0 0 600 360" role="img" aria-labelledby={`${id}-title ${id}-desc`}><title id={`${id}-title`}>{title}</title><desc id={`${id}-desc`}>{keys.join(" ")}</desc>
      {plan ? <g fill="none" strokeLinecap="round">
        <path d={kind==="bow"?"M65 280Q300 20 535 280":kind==="oversized-bay"?"M70 285V145L180 75H420L530 145V285":kind==="courtyard"?"M75 280V75H525V280": "M70 100H530"} stroke="#a9c4c8" strokeWidth="14"/>
        <path d={kind==="bow"?"M85 300Q300 65 515 300":kind==="oversized-bay"?"M100 285V165L195 110H405L500 165V285":kind==="courtyard"?"M40 270V60M100 40H500M560 60V270":"M70 65H530"} stroke="#264b40" strokeWidth="5"/>
        <path d={kind==="bow"?"M95 298Q300 95 505 298":kind==="oversized-bay"?"M115 285V175L200 125H400L485 175V285":kind==="courtyard"?"M25 270V60M100 25H500M575 60V270":"M70 80H530"} stroke="#b09a78" strokeWidth="8" strokeDasharray="8 6"/>
        {kind==="pivot-door"&&<><path d="M190 100L400 245M190 100A220 220 0 0 1 410 100M190 100L130 60" stroke="#8b6842" strokeWidth="3"/><circle cx="190" cy="100" r="6" fill="#8b6842"/></>}
        {kind==="retractable-glass-wall"&&<path d="M360 110L390 150L420 110L450 150L480 110M350 195H505M495 188L505 195L495 202" stroke="#8b6842" strokeWidth="3"/>}
        <path d="M150 320H450M150 312V328M450 312V328" stroke="#7c8277" strokeWidth="2"/>
      </g>:<g>
        <g transform="translate(75 25) scale(1.5)"><path d={phaseTwoOutlines[kind]} fill="#c8dbdc" stroke="#45615e" strokeWidth="2"/>
          {kind==="sawtooth"&&<path d="M20 65V40L95 15V40L170 15V40L245 15V65" fill="none" stroke="#68766d" strokeWidth="3"/>}
          {kind==="orangery"&&<path d="M20 58H280M65 50L110 20H190L235 50Z" fill="none" stroke="#68766d" strokeWidth="3"/>}
          {kind==="mezzanine"&&<path d="M10 75H85V65H10M15 65V40H80V65" fill="none" stroke="#68766d" strokeWidth="3"/>}
          {kind==="split-level"&&<path d="M15 124H130V140H155V160H285" fill="none" stroke="#68766d" strokeWidth="3"/>}
          {kind==="dormer"&&<path d="M35 160L65 55L150 10L235 55L265 160" fill="none" stroke="#68766d" strokeWidth="3"/>}
        </g>
        <path d={`M105 ${kind==="sawtooth"?132:kind==="orangery"||kind==="dormer"?100:35}H495`} stroke="#264b40" strokeWidth="5"/>
        <path d="M70 50V265M60 50H80M60 265H80" stroke="#7c8277" strokeWidth="2"/>
        <path d="M125 295H475M125 287V303M475 287V303" stroke="#7c8277" strokeWidth="2"/>
      </g>}
      {kind === "courtyard" && <text x="300" y="240" textAnchor="middle" fill="#45615e" fontSize="22">Open courtyard</text>}
      <g fill="none" stroke="#657267" strokeWidth="1.5">
        <path d={plan ? "M300 150V175H340" : "M300 105V125H340"}/>
        <path d={plan ? "M500 65H545V95" : "M490 35H545V95"}/>
        <path d="M300 295V320"/>
      </g>
      <g fill="#264b40" fontSize="24" fontFamily="Arial, sans-serif"><text x="345" y={plan?183:133}>1</text><text x="538" y="120">2</text><text x="293" y="345">3</text></g>
    </svg><figcaption><ol className="aw-study-key">{keys.map(key=><li key={key}>{key.replace(/^\d+\.\s*/, "")}</li>)}</ol>{kind === "courtyard" && <>Separate tracks sit within the surrounding rooms. The room-side view shows one elevation facing the courtyard. </>}Illustrative {plan?"plan":"elevation / section"} · not to scale · no installation dimensions or fixing capacities implied.</figcaption>
  </figure>;
}
