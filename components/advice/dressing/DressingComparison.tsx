import type { JournalStory } from "@/lib/journal/content";
import Image from "next/image";
import { journalVisuals,type VisualDirection } from "@/lib/journal/visuals";
import JournalArrangement,{launchGeometryKinds} from "./JournalArrangement";
import NextJournalArrangement,{nextGeometryKinds} from "./NextJournalArrangement";

function Room({
  kind,
  mode,
  colour,
}: {
  kind: string;
  mode: string;
  colour: string;
}) {
  if(launchGeometryKinds.has(kind))return <JournalArrangement kind={kind} mode={mode} colour={colour}/>;
  if(nextGeometryKinds.has(kind))return <NextJournalArrangement kind={kind} mode={mode} colour={colour}/>;
  const id = `study-${kind}-${mode}`;
  const tall = kind === "double-height";
  const curve = kind === "curved";
  const arch = kind === "arched";
  const apex = kind === "apex";
  const pane = apex
    ? "M200 550V300L500 90 800 300V550Z"
    : curve
      ? "M160 130Q500 250 840 130V525Q500 405 160 525Z"
      : arch
        ? "M280 550V310A220 220 0 0 1 720 310V550Z"
        : tall
          ? "M355 620V80H645V620Z"
          : "M100 535V180H900V535Z";
  const curtain = `url(#${id}-fold)`;
  const voile = `url(#${id}-sheer)`;
  const layer = mode === "day" ? voile : curtain;
  return (
    <svg
      viewBox="0 0 1000 720"
      role="img"
      aria-labelledby={`${id}-title ${id}-description`}
    >
      <title
        id={`${id}-title`}
      >{`${kind.replaceAll("-", " ")} room, ${mode === "open" ? "open curtains" : mode === "day" ? "daytime layer" : "evening layer"}`}</title>
      <desc
        id={`${id}-description`}
      >{`Illustrative room-side styling study. The architecture and furniture stay the same. ${apex ? "Fixed shaped drapes remain in place and only the lower level curtain changes. The triangle stays exposed." : "Curtains operate from an assessed level route, curved horizontally only in the curved-window study."} No measurements or hardware approvals are implied.`}</desc>
      <defs>
        <linearGradient id={`${id}-sky`} x2="0" y2="1">
          <stop stopColor="#b8cdcc" />
          <stop offset="1" stopColor="#e4e9db" />
        </linearGradient>
        <pattern
          id={`${id}-fold`}
          width="30"
          height="720"
          patternUnits="userSpaceOnUse"
        >
          <rect width="30" height="720" fill={colour} />
          <path
            d="M2 0V720"
            stroke="#fff"
            strokeOpacity=".25"
            strokeWidth="7"
          />
          <path
            d="M25 0V720"
            stroke="#203b33"
            strokeOpacity=".15"
            strokeWidth="5"
          />
        </pattern>
        <pattern
          id={`${id}-sheer`}
          width="23"
          height="720"
          patternUnits="userSpaceOnUse"
        >
          <rect width="23" height="720" fill="#fffaf1" fillOpacity=".65" />
          <path
            d="M5 0V720"
            stroke="#fffaf1"
            strokeOpacity=".8"
            strokeWidth="3"
          />
        </pattern>
        <clipPath id={`${id}-window`}>
          <path d={pane} />
        </clipPath>
      </defs>
      <rect width="1000" height="720" fill="#e8e1d5" />
      <path d="M0 590H1000V720H0Z" fill="#d4c6b1" />
      <path
        d="M0 590H1000M0 650H1000M70 720 225 590M400 720 440 590M700 720 655 590M995 720 870 590"
        stroke="#b8a78e"
        strokeWidth="1.2"
      />
      <path
        d={pane}
        fill={`url(#${id}-sky)`}
        stroke="#34483f"
        strokeWidth="7"
      />
      <g clipPath={`url(#${id}-window)`}>
        <path
          d="M0 450Q170 330 335 405T660 390T1000 430V720H0Z"
          fill="#a4b6a0"
        />
        <path
          d="M0 480Q160 410 355 465T700 450T1000 465V720H0Z"
          fill="#788d77"
          fillOpacity=".55"
        />
        <g stroke="#52665b" strokeWidth="4" opacity=".9">
          <path d="M500 40V650" />
          {curve ? (
            <>
              <path d="M330 160V510M670 160V510" />
              <path d="M160 325Q500 325 840 325" />
            </>
          ) : tall ? (
            <path d="M355 320H645" />
          ) : arch ? (
            <path d="M280 310H720" />
          ) : apex ? (
            <path d="M200 300H800" />
          ) : (
            <path d="M300 180V535M700 180V535" />
          )}
        </g>
      </g>
      {tall && (
        <g fill="none" stroke="#8b806e">
          <path
            d="M50 290H270V310H50M65 290V220H260V290M100 220V290M150 220V290M200 220V290"
            strokeWidth="5"
          />
          <path d="M50 310 0 345" strokeWidth="10" />
        </g>
      )}
      {apex ? (
        <>
          <path d="M200 298H800" stroke="#536057" strokeWidth="4" />
          {mode !== "open" && (
            <rect x="200" y="301" width="600" height="249" fill={layer} />
          )}
          <path
            d="M500 90 200 300 175 552H245L235 408Q330 340 500 90ZM500 90 800 300 825 552H755L765 408Q670 340 500 90Z"
            fill={curtain}
            stroke="#8d826e"
            strokeWidth="1"
          />
          <path
            d="m185 402 52 12m526 0 52-12"
            fill="none"
            stroke="#77684f"
            strokeWidth="13"
          />
        </>
      ) : curve ? (
        <>
          <path
            d="M150 112Q500 230 850 112"
            stroke="#536057"
            strokeWidth="5"
            fill="none"
          />
          {mode !== "open" && (
            <path
              d="M150 123Q500 240 850 123V535Q500 415 150 535Z"
              fill={layer}
            />
          )}
          {mode !== "evening" && (
            <path
              d="M150 123Q195 140 235 151V508L150 535ZM850 123Q805 140 765 151V508L850 535Z"
              fill={curtain}
            />
          )}
        </>
      ) : (
        <>
          <path
            d={tall ? "M285 65H715" : arch ? "M205 65H795" : "M65 155H935"}
            stroke="#536057"
            strokeWidth="5"
          />
          {mode !== "open" && (
            <rect
              x={tall ? 295 : arch ? 215 : 75}
              y={tall || arch ? 76 : 166}
              width={tall ? 410 : arch ? 570 : 850}
              height={tall ? 548 : arch ? 478 : 377}
              fill={layer}
            />
          )}
          {mode !== "evening" && (
            <>
              <rect
                x={tall ? 295 : arch ? 215 : 75}
                y={tall || arch ? 76 : 166}
                width={tall ? 60 : 65}
                height={tall ? 548 : arch ? 478 : 377}
                fill={curtain}
              />
              <rect
                x={tall ? 645 : arch ? 720 : 860}
                y={tall || arch ? 76 : 166}
                width={tall ? 60 : 65}
                height={tall ? 548 : arch ? 478 : 377}
                fill={curtain}
              />
            </>
          )}
          {mode === "evening" && (
            <path
              d={tall ? "M500 76V624" : arch ? "M500 76V554" : "M500 166V543"}
              stroke="#526052"
              strokeWidth="2"
              opacity=".45"
            />
          )}
        </>
      )}
      <g>
        <path
          d="M35 622Q35 605 55 605H242Q262 605 262 622V673H35Z"
          fill="#b5b6a1"
        />
        <path
          d="M48 624H250M56 672V690M242 672V690"
          stroke="#647264"
          strokeWidth="5"
        />
        <path
          d="M735 650h150m-126 0-7 42m108-42 7 42"
          fill="none"
          stroke="#80715b"
          strokeWidth="6"
        />
        <ellipse cx="810" cy="644" rx="79" ry="12" fill="#b5a181" />
        <path
          d="M825 640v-23q-24-16-20-34 22 2 20 34 5-31 21-34 8 20-21 34"
          fill="#667d63"
        />
      </g>
    </svg>
  );
}

export default function DressingComparison({ story,visual }: { story: JournalStory;visual?:VisualDirection }) {
  const study = (visual||journalVisuals[story.id])?.study;
  return (
    <section className="ed-comparison" aria-labelledby="comparison-title">
      <div className="ed-section-title">
        <p className="ed-kicker">One room, three arrangements</p>
        <h2 id="comparison-title">
          See the room <em>change.</em>
        </h2>
        <p>
          Compare the open, daytime and evening arrangements in one illustrative
          setting.
        </p>
      </div>
      <fieldset>
        <legend className="ed-sr">
          Curtain arrangements for {story.title}
        </legend>
        <div className="ed-switches">
          {story.states.map((state, index) => (
            <label key={state.id}>
              <input
                type="radio"
                name={`study-${story.id}`}
                value={state.id}
                defaultChecked={index === 0}
                aria-controls={`scene-${story.id}-${state.id}`}
              />
              <span>{state.label}</span>
            </label>
          ))}
        </div>
        <div className="ed-scenes">
          {story.states.map((state, index) => (
            <figure
              className="ed-scene"
              data-mode={state.id}
              id={`scene-${story.id}-${state.id}`}
              key={state.id}
            >
              {study ? (
                <>
                  <div className="ed-real-study">
                    <Image
                      src={study}
                      width={2160}
                      height={720}
                      alt={`AI-generated ${story.windowId} room study: ${state.title}. ${state.note}`}
                      sizes="(max-width: 800px) 270vw, 180vw"
                      loading="lazy"
                      fetchPriority="low"
                      className="ed-triptych-image"
                      style={{
                        transform: `translateX(-${(index * 100) / 3}%)`,
                      }}
                    />
                  </div>
                  <details className="ed-study-schematic">
                    <summary>View the schematic arrangement</summary>
                    <Room
                      kind={story.comparisonKind||story.windowId}
                      mode={state.id}
                      colour={story.palette[1].hex}
                    />
                  </details>
                </>
              ) : (
                <Room
                  kind={story.comparisonKind||story.windowId}
                  mode={state.id}
                  colour={story.palette[1].hex}
                />
              )}
              <figcaption>
                <strong>{state.title}</strong>
                <p>{state.note}</p>
              </figcaption>
            </figure>
          ))}
        </div>
      </fieldset>
      <p className="ed-caption">
        {study
          ? "AI-generated styling concepts, not Apex installations, measured drawings or approved specifications. Minor generated details may vary. Light and opacity do not predict the performance of a particular fabric."
          : "Illustrative styling studies, not photographs, measured drawings or approved installation specifications. Light and fabric opacity are schematic."}
      </p>
    </section>
  );
}
