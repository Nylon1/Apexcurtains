import { useId } from "react";
import { phaseTwoOutlines } from "@/lib/architectural-windows/phase-two-geometry";

export default function PhaseTwoGeometry({ kind, position = "open" }: { kind: string; position?: "open" | "closed" | "single" }) {
  const id = useId().replaceAll(":", "");
  const top = kind === "sawtooth" ? 73 : kind === "clerestory" ? 18 : kind === "orangery" || kind === "dormer" ? 53 : 8;
  const bottom = kind === "clerestory" ? 73 : 155;
  return <svg viewBox="0 0 300 180" aria-hidden="true" focusable="false" className="aw-window-icon">
    <defs><clipPath id={`${id}-glass`}><path d={phaseTwoOutlines[kind]} /></clipPath><pattern id={`${id}-folds`} width="12" height="180" patternUnits="userSpaceOnUse"><rect width="12" height="180" fill="#d6c5ab"/><path d="M3 0V180M9 0V180" stroke="#ad9678" strokeWidth="1.2"/></pattern></defs>
    <path d={phaseTwoOutlines[kind]} fill="#c6dadb" stroke="#45615e" strokeWidth="2"/>
    <g clipPath={`url(#${id}-glass)`} stroke="#6a8480" strokeWidth="1.2" fill="none">
      {kind === "circular" || kind === "half-moon" ? <path d="M150 10V155M45 85H255"/> : kind === "palladian" ? <path d="M95 55V155M205 55V155M30 100H270M150 15V150"/> : kind === "industrial-conversion" ? <path d="M62 20V155M150 20V155M238 20V155M25 65H275M25 110H275"/> : kind === "georgian-sash" ? <path d="M65 83H235M120 20V150M180 20V150M65 50H235M65 115H235"/> : kind === "bow" ? <path d="M75 25V155M120 10V155M180 10V155M225 25V155M35 105Q150 75 265 105"/> : kind === "glass-box-extension" ? <path d="M95 20V125L35 150M95 125H250M190 45V150M35 45H190L250 20"/> : kind === "courtyard" || kind === "oversized-bay" ? <path d="M95 55V155M205 55V155M150 50V155"/> : <path d="M90 5V160M150 5V160M210 5V160M20 88H280"/>}
    </g>
    {kind === "courtyard" && <g fill="none" stroke="#70867b" strokeWidth="1.4"><path d="M110 70H190V120H110ZM150 70V120M110 95H190M85 140V105M78 115Q60 90 85 85Q110 90 92 115"/></g>}
    {kind === "sawtooth" && <path d="M20 65V40L95 15V40L170 15V40L245 15V65M95 15V40M170 15V40" fill="none" stroke="#6b776c" strokeWidth="3"/>}
    {kind === "mezzanine" && <path d="M10 75H85V65H10M15 65V40H80V65M25 40V65M45 40V65M65 40V65" fill="none" stroke="#68766d" strokeWidth="3"/>}
    {kind === "orangery" && <path d="M20 58H280M65 50L110 20H190L235 50ZM110 20V50M190 20V50" fill="none" stroke="#68766d" strokeWidth="3"/>}
    {kind === "dormer" && <path d="M35 160L65 55L150 10L235 55L265 160M65 55H235" fill="none" stroke="#68766d" strokeWidth="3"/>}
    {kind === "split-level" ? <path d="M15 124H130V140H155V160H285" fill="none" stroke="#68766d" strokeWidth="3"/> : <path d="M15 162H285" stroke="#bfb7a7"/>}
    <path d={`M22 ${top}H278`} stroke="#264b40" strokeWidth="3"/>
    {position === "closed" ? <g fill={`url(#${id}-folds)`}>{kind === "split-level" ? <><path d={`M25 ${top}H150V120H25Z`}/><path d={`M152 ${top}H275V155H152Z`}/></> : <rect x="25" y={top+4} width="250" height={bottom-top-4}/>}</g> : <g fill={`url(#${id}-folds)`} stroke="#a48c70" strokeWidth=".7"><path d={`M25 ${top+4}H${position === "single" ? 66 : 49}V${kind === "split-level" ? 120 : bottom}H25Z`}/>{position === "open" && <path d={`M251 ${top+4}H275V${bottom}H251Z`}/>}</g>}
    {kind === "pivot-door" && <path d="M115 150V25M115 150L200 118M115 150Q155 160 200 118" fill="none" stroke="#8b6842" strokeWidth="2" strokeDasharray="4 3"/>}
    {kind === "retractable-glass-wall" && position !== "closed" && <path d="M70 140L82 125L94 140L106 125L118 140M195 165H245M240 161L245 165L240 169" fill="none" stroke="#8b6842" strokeWidth="2"/>}
  </svg>;
}
