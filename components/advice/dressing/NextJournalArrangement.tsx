// Room-side styling illustrations. Routes are level, including when shown in
// perspective. These are not surveyed setting-out or manufacturer drawings.
export const nextGeometryKinds=new Set(["corner","wraparound","glass-facade","triple-height","atrium","stairwell","heritage-gothic","barn","oversized","large","palladian","georgian-sash","dormer","services-room"]);
export default function NextJournalArrangement({kind,mode,colour}:{kind:string;mode:string;colour:string}){
 if(!nextGeometryKinds.has(kind))throw new Error(`Missing Journal arrangement: ${kind}`);
 const id=`r04-${kind}-${mode}`,open=mode==="open",day=mode==="day",turn=kind==="corner"||kind==="wraparound";
 const tall=kind==="triple-height"||kind==="atrium"||kind==="stairwell";
 const barn=kind==="barn",dormer=kind==="dormer",historic=kind==="heritage-gothic"||kind==="palladian";
 let glass="M55 75H545V305H55Z",left=35,right=565,top=55,bottom=309;
 if(kind==="oversized"){glass="M35 85H565V290H35Z";left=20;right=580;top=65;bottom=295;}
 if(kind==="glass-facade"){glass="M45 40H555V310H45Z";left=30;right=570;top=25;}
 if(tall){glass=kind==="stairwell"?"M270 28H475V315H270Z":"M210 20H460V315H210Z";left=kind==="stairwell"?248:185;right=kind==="stairwell"?497:485;top=8;bottom=315;}
 if(kind==="heritage-gothic"){glass="M185 310V150Q185 90 300 40Q415 90 415 150V310Z";left=153;right=447;top=20;}
 if(kind==="palladian"){glass="M135 310V160H210V135A90 90 0 0 1 390 135V160H465V310Z";left=110;right=490;top=28;}
 if(kind==="georgian-sash"){glass="M190 310V50H410V310Z";left=155;right=445;top=30;}
 if(barn){glass="M90 310V150L300 30 510 150V310Z";left=80;right=520;top=160;bottom=310;}
 if(dormer){glass="M225 110H375V300H225Z";left=143;right=457;top=72;bottom=310;}
 if(kind==="services-room"){glass="M80 65H385V270H80Z";left=55;right=410;top=45;bottom=310;}
 const notes=turn?"Independent level curtain routes meet across the elevations. The changes of line are perspective, not vertical bends. No automatic transfer through the junction is implied.":barn?"Only the lower rectangular opening is covered. Upper gable glass remains exposed in every state.":historic?"The level route sits above the crown. Curtains do not travel around the vertical arch.":dormer?"A level room-side route crosses the alcove mouth. It does not follow sloping dormer cheeks.":kind==="stairwell"?"Curtains end over a continuous landing zone. They do not cross steps or the stair route.":kind==="atrium"?"Curtains serve the principal vertical glazing. The gallery and upper roof area remain separate.":kind==="services-room"?"The heat and ventilation service zone is outside the curtain footprint. All actual clearances require individual assessment.":"A level curtain route and independent voile layer are shown. Support, stacking and complete curtain specification require assessment.";
 const cloth=`url(#${id}-fold)`,layer=day?`url(#${id}-sheer)`:cloth;
 function route(x:number,y:number,width:number,height:number){return <g><path d={`M${x} ${y-5}h${width}`} stroke="#2c4a40" strokeWidth="3"/>{!open&&<rect x={x} y={y} width={width} height={height} fill={layer}/>} {mode!=="evening"&&<g fill={cloth}><rect x={x} y={y} width="29" height={height}/><rect x={x+width-29} y={y} width="29" height={height}/></g>}{mode==="evening"&&<path d={`M${x+width/2} ${y}v${height}`} stroke="#657262" strokeOpacity=".5"/>}</g>;}
 return <svg viewBox="0 0 600 370" role="img" aria-labelledby={`${id}-title ${id}-desc`}>
 <title id={`${id}-title`}>{`${kind.replaceAll("-"," ")} curtains, ${mode} arrangement`}</title><desc id={`${id}-desc`}>{`${notes} Illustrative styling guidance without dimensions or hardware approval.`}</desc>
 <defs><linearGradient id={`${id}-sky`} x2="0" y2="1"><stop stopColor="#b8cece"/><stop offset="1" stopColor="#e9e9da"/></linearGradient><clipPath id={`${id}-glass`}><path d={glass}/></clipPath><pattern id={`${id}-fold`} width="17" height="370" patternUnits="userSpaceOnUse"><rect width="17" height="370" fill={colour}/><path d="M3 0V370" stroke="#fffaf1" strokeOpacity=".4" strokeWidth="4"/><path d="M16 0V370" stroke="#203b33" strokeOpacity=".2" strokeWidth="2"/></pattern><pattern id={`${id}-sheer`} width="13" height="370" patternUnits="userSpaceOnUse"><rect width="13" height="370" fill="#fffaf1" fillOpacity=".72"/><path d="M3 0V370" stroke="#fffaf1" strokeOpacity=".9"/></pattern></defs>
 <rect width="600" height="370" fill="#e9e2d6"/><path d="M0 320H600V370H0Z" fill="#d5c8b3"/><path d="M0 350H600M100 370 150 320M480 370 445 320" stroke="#b7a58b" fill="none"/>
 {turn?<>
 <path d={kind==="corner"?"M45 80 300 105 555 60V305L300 320 45 300Z":"M45 75 200 105H400L555 75V300L400 315H200L45 300Z"} fill={`url(#${id}-sky)`} stroke="#50675c" strokeWidth="3"/>
 <g stroke="#60776a" strokeWidth="2" fill="none"><path d={kind==="corner"?"M300 105V320M170 92V310M430 83V312M45 190 300 210 555 180":"M200 105V315M400 105V315M120 90V307M480 90V307M45 185 200 210H400L555 185"}/></g>
 {kind==="corner"?<>
 <path d="M30 60 288 85M312 83 570 38" stroke="#2c4a40" strokeWidth="3" fill="none"/>
 {!open&&<g fill={layer}><path d="M30 66 288 91V318L30 300Z"/><path d="M312 89 570 44V300L312 318Z"/></g>}
 {mode!=="evening"&&<g fill={cloth}><path d="M30 66 65 69V303L30 300Z"/><path d="M535 50 570 44V300L535 303Z"/></g>}
 </>:<>
 <path d="M30 55 185 86M215 86H385M415 86 570 55" stroke="#2c4a40" strokeWidth="3" fill="none"/>
 {!open&&<g fill={layer}><path d="M30 61 185 92V312L30 300Z"/><rect x="215" y="92" width="170" height="220"/><path d="M415 92 570 61V300L415 312Z"/></g>}
 {mode!=="evening"&&<g fill={cloth}><path d="M30 61 60 67V302L30 300Z"/><rect x="215" y="92" width="29" height="220"/><path d="M540 67 570 61V300L540 302Z"/></g>}
 </>}
 </>:<>
 {dormer&&<path d="M115 310 190 95 240 60H360L410 95 485 310M190 95 225 110M410 95 375 110" fill="#d8cebe" stroke="#a49883" strokeWidth="2"/>}
 <path d={glass} fill={`url(#${id}-sky)`} stroke="#50675c" strokeWidth="3"/>
 <g clipPath={`url(#${id}-glass)`}><path d="M0 235Q110 155 250 215T600 190V335H0Z" fill="#a4b79a"/><path d="M0 275Q160 230 310 265T600 250V335H0Z" fill="#7e987a"/><g stroke="#61796b" strokeWidth={kind==="georgian-sash"?2:2.5} fill="none">{tall?<path d="M335 15V320M190 118H480M190 218H480"/>:kind==="palladian"?<path d="M210 135V310M390 135V310M300 45V310M135 220H465"/>:kind==="georgian-sash"?<path d="M263 50V310M337 50V310M190 115H410M190 180H410M190 245H410"/>:kind==="heritage-gothic"?<path d="M300 40V310M185 180H415M245 135V310M355 135V310"/>:barn?<path d="M90 150H510M300 30V310M195 150V310M405 150V310"/>:<path d="M220 25V315M380 25V315M45 190H555"/>}</g></g>
 {barn&&<path d="M55 145 300 5 545 145M65 155H535" fill="none" stroke="#7e6244" strokeWidth="12"/>}
 {kind==="atrium"&&<g stroke="#6e7c70" fill="none"><path d="M0 130H160V145H0M20 130V70H145V130M55 70V130M95 70V130" strokeWidth="4"/><path d="M505 25H595V320M505 165H595" strokeWidth="7"/></g>}
 {kind==="stairwell"&&<path d="M15 205H65V225H110V245H155V265H200V320M15 175 210 285" fill="none" stroke="#6e7c70" strokeWidth="4"/>}
 {kind==="triple-height"&&<path d="M0 115H150M0 218H150M25 115V75H140V115M25 218V178H140V218M65 75V115M100 75V115M65 178V218M100 178V218" stroke="#6e7c70" fill="none" strokeWidth="3"/>}
 {route(left,top+5,right-left,bottom-top-5)}
 {kind==="services-room"&&<g fill="#d9d8cd" stroke="#778577" strokeWidth="2"><rect x="452" y="235" width="106" height="65" rx="3"/><path d="M467 245V290M482 245V290M497 245V290M512 245V290M527 245V290M542 245V290"/><path d="M462 200H550M462 206H550M462 212H550"/></g>}
 </>}
 {!tall&&kind!=="services-room"&&<g><path d="M28 329Q28 317 42 317H125Q140 317 140 329V350H28Z" fill="#9aa58b"/><path d="M40 350V361M128 350V361" stroke="#62735b" strokeWidth="3"/></g>}
 </svg>;
}
