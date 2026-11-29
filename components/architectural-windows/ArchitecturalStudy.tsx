import { useId } from "react";
import { isPhaseTwoGeometry } from "@/lib/architectural-windows/phase-two-geometry";
import PhaseTwoStudy from "./PhaseTwoStudy";
export default function ArchitecturalStudy({
  kind,
  title,
  keys,
}: {
  kind: string;
  title: string;
  keys: string[];
}) {
  const id = useId();
  if (isPhaseTwoGeometry(kind)) return <PhaseTwoStudy kind={kind} title={title} keys={keys} />;
  const glass = "#a9c4c8",
    track = "#264b40",
    cloth = "#b09a78";
  return (
    <figure className="aw-technical-study">
      <p className="aw-kicker">{title}</p>
      <svg
        viewBox="0 0 600 360"
        role="img"
        aria-labelledby={`${id}-title ${id}-desc`}
      >
        <title id={`${id}-title`}>{title}</title>
        <desc id={`${id}-desc`}>{keys.join(" ")}</desc>
        <defs>
          <pattern
            id={`${id}-hatch`}
            width="8"
            height="8"
            patternUnits="userSpaceOnUse"
          >
            <path d="M0 8L8 0" stroke="#a29a89" strokeWidth="1" />
          </pattern>
        </defs>
        {kind === "panoramic" && (
          <g>
            <rect
              x="70"
              y="80"
              width="460"
              height="220"
              fill={glass}
              stroke={track}
              strokeWidth="3"
            />
            <path
              d="M165 80V300M260 80V300M355 80V300M445 80V300"
              stroke={track}
              strokeWidth="2"
            />
            <path d="M30 63H570" stroke={track} strokeWidth="5" />
            <path d="M35 72h60v230H35ZM505 72h60v230h-60Z" fill={cloth} />
            <path
              d="M50 75V295M65 75V295M80 75V295M520 75V295M535 75V295M550 75V295"
              stroke="#efe5d4"
            />
            <path
              d="M280 280h55v-35M280 280l12-8M280 280l12 8M30 320H95M30 313V327M95 313V327M505 320H570M505 313V327M570 313V327"
              fill="none"
              stroke={track}
              strokeWidth="2"
            />
            <g fontSize="24" fill={track}>
              <text x="290" y="150">
                1
              </text>
              <text x="55" y="345">
                2
              </text>
              <text x="550" y="48">
                3
              </text>
            </g>
          </g>
        )}
        {kind === "corner" && (
          <g fill="none">
            <path d="M70 305V65H530" stroke={glass} strokeWidth="12" />
            <path
              d="M110 305V150Q110 105 155 105H530"
              stroke={track}
              strokeWidth="5"
            />
            <path
              d="M145 300V135M160 145H530"
              stroke={cloth}
              strokeWidth="5"
              strokeDasharray="9 5"
            />
            <path
              d="M110 240l-7 13m7-13 7 13M430 105l-13-7m13 7-13 7"
              stroke={track}
              strokeWidth="2"
            />
            <path d="M65 45H165M45 65V165" stroke="#c7bcaa" />
            <g fontSize="26" fill={track} stroke="none">
              <text x="45" y="55">
                1
              </text>
              <text x="170" y="100">
                2
              </text>
              <text x="175" y="180">
                3
              </text>
            </g>
          </g>
        )}
        {kind === "wraparound" && (
          <g fill="none">
            <path d="M55 300V65H545V300" stroke={glass} strokeWidth="12" />
            <path
              d="M90 280V110M130 100H280M320 100H470M510 110V280"
              stroke={track}
              strokeWidth="5"
            />
            <path
              d="M80 230h20M80 242h20M80 254h20M500 230h20M500 242h20M500 254h20M135 90v20M147 90v20M159 90v20"
              stroke={cloth}
              strokeWidth="5"
            />
            <path
              d="M285 65V125M315 65V125M285 125Q315 125 315 95"
              stroke={track}
              strokeWidth="2"
            />
            <path
              d="M230 100l-12-7m12 7-12 7M510 160l-7 12m7-12 7 12"
              stroke={track}
              strokeWidth="2"
            />
            <g fontSize="26" fill={track} stroke="none">
              <text x="280" y="40">
                1
              </text>
              <text x="250" y="150">
                2
              </text>
              <text x="110" y="255">
                3
              </text>
            </g>
          </g>
        )}
        {kind === "glass-facade" && (
          <g>
            <path d="M100 20V330M112 20V330" stroke={glass} strokeWidth="5" />
            <path
              d="M125 60H540V100H125Z"
              fill={`url(#${id}-hatch)`}
              stroke="#77796b"
              strokeWidth="2"
            />
            <path
              d="M260 100V140M260 140H320M290 140V163"
              fill="none"
              stroke={track}
              strokeWidth="4"
            />
            <path d="M250 163H335" stroke={track} strokeWidth="7" />
            <path
              d="M285 170Q300 185 285 200V320"
              stroke={cloth}
              strokeWidth="12"
              fill="none"
            />
            <rect
              x="340"
              y="135"
              width="150"
              height="90"
              fill="none"
              stroke={track}
              strokeDasharray="7 5"
            />
            <path
              d="M155 120V320M155 300H240M155 300l9-6m-9 6 9 6M240 300l-9-6m9 6-9 6"
              stroke="#788b83"
              fill="none"
            />
            <g fontSize="26" fill={track}>
              <text x="385" y="85">
                1
              </text>
              <text x="170" y="270">
                2
              </text>
              <text x="405" y="190">
                3
              </text>
            </g>
          </g>
        )}
        {kind === "triple-height" && (
          <g>
            <rect
              x="225"
              y="35"
              width="170"
              height="285"
              fill={glass}
              stroke={track}
              strokeWidth="3"
            />
            <path
              d="M310 35V320M225 130H395M225 225H395"
              stroke={track}
              strokeWidth="2"
            />
            <path
              d="M45 130H205M45 225H205M30 330H560"
              stroke="#8f9382"
              strokeWidth="6"
            />
            <path
              d="M45 100H205V130M45 195H205V225"
              stroke="#8f9382"
              fill="none"
            />
            <path
              d="M210 25H410M205 36V320M408 36V320"
              stroke={cloth}
              strokeWidth="13"
            />
            <path
              d="M455 25V320M448 25h14M448 320h14"
              stroke={track}
              strokeWidth="2"
            />
            <rect
              x="95"
              y="250"
              width="95"
              height="75"
              fill="none"
              stroke={track}
              strokeDasharray="6 4"
            />
            <g fontSize="26" fill={track}>
              <text x="65" y="175">
                1
              </text>
              <text x="470" y="180">
                2
              </text>
              <text x="130" y="295">
                3
              </text>
            </g>
          </g>
        )}
        {kind === "arched" && (
          <g>
            {[0, 1, 2].map((n) => (
              <g key={n} transform={`translate(${15 + n * 195} 40)`}>
                <path
                  d="M25 230V110A65 75 0 0 1 155 110V230Z"
                  fill={glass}
                  stroke={track}
                  strokeWidth="2"
                />
                <path d="M25 110H155M90 35V230" stroke={track} />
                {n === 0 ? (
                  <>
                    <path d="M10 20H170" stroke={track} strokeWidth="4" />
                    <path
                      d="M13 26V232M167 26V232"
                      stroke={cloth}
                      strokeWidth="15"
                    />
                  </>
                ) : n === 1 ? (
                  <>
                    <path d="M10 110H170" stroke={track} strokeWidth="4" />
                    <path
                      d="M15 117V232M165 117V232"
                      stroke={cloth}
                      strokeWidth="15"
                    />
                  </>
                ) : (
                  <>
                    <path
                      d="M25 105A65 75 0 0 1 155 105"
                      stroke={cloth}
                      strokeWidth="18"
                      fill="none"
                    />
                    <path
                      d="M15 117V232M165 117V232"
                      stroke={cloth}
                      strokeWidth="15"
                    />
                    <path d="M10 110H170" stroke={track} strokeWidth="4" />
                  </>
                )}
                <text x="80" y="285" fontSize="26" fill={track}>
                  {n + 1}
                </text>
              </g>
            ))}
          </g>
        )}
        {kind === "atrium" && (
          <g fill="none">
            <path
              d="M60 85L300 20L540 85M120 70L300 20L480 70"
              stroke={glass}
              strokeWidth="7"
            />
            <path d="M60 85V320H540V85" stroke="#7b897d" strokeWidth="3" />
            <path
              d="M60 160H190M410 160H540M60 250H190M410 250H540"
              stroke="#7b897d"
              strokeWidth="7"
            />
            <path
              d="M60 135H190V160M410 135H540M60 225H190V250M410 225H540"
              stroke="#7b897d"
              strokeWidth="2"
            />
            <path d="M450 95V310M495 95V310" stroke={cloth} strokeWidth="12" />
            <path d="M435 87H510" stroke={track} strokeWidth="4" />
            <path
              d="M230 310V105H340"
              stroke={track}
              strokeDasharray="6 5"
              strokeWidth="2"
            />
            <g fontSize="26" fill={track} stroke="none">
              <text x="290" y="75">
                1
              </text>
              <text x="470" y="205">
                2
              </text>
              <text x="250" y="270">
                3
              </text>
            </g>
          </g>
        )}
        {kind === "stairwell" && (
          <g>
            <rect
              x="370"
              y="40"
              width="150"
              height="245"
              fill={glass}
              stroke={track}
              strokeWidth="2"
            />
            <path d="M370 130H520M445 40V285" stroke={track} />
            <path
              d="M45 320V280H90V240H135V200H180V160H225V120H270M270 120H330"
              stroke="#6d7f70"
              strokeWidth="4"
              fill="none"
            />
            <path
              d="M45 230L270 30M90 190V240M180 110V160"
              stroke="#6d7f70"
              strokeWidth="2"
              fill="none"
            />
            <path d="M500 42V285" stroke={cloth} strokeWidth="24" />
            <path d="M360 30H535" stroke={track} strokeWidth="4" />
            <rect
              x="350"
              y="20"
              width="195"
              height="280"
              fill="none"
              stroke={track}
              strokeDasharray="6 5"
            />
            <path d="M330 300H560" stroke="#9b9a88" strokeWidth="6" />
            <g fontSize="26" fill={track}>
              <text x="100" y="310">
                1
              </text>
              <text x="450" y="175">
                2
              </text>
              <text x="410" y="340">
                3
              </text>
            </g>
          </g>
        )}
        {kind === "heritage-gothic" && (
          <g>
            <path
              d="M135 300V150Q135 75 300 30Q465 75 465 150V300Z"
              fill="#e7dfcf"
              stroke="#a49983"
              strokeWidth="12"
            />
            <path
              d="M160 300V150Q160 95 300 55Q440 95 440 150V300Z"
              fill={glass}
              stroke={track}
              strokeWidth="2"
            />
            <path
              d="M300 55V300M220 130V300M380 130V300M160 165H440M220 130Q300 75 380 130"
              stroke={track}
              strokeWidth="3"
              fill="none"
            />
            <path d="M85 15H515" stroke={track} strokeWidth="4" />
            <path d="M95 25V305M505 25V305" stroke={cloth} strokeWidth="28" />
            <path
              d="M95 325H150M95 318V332M150 318V332"
              stroke={track}
              strokeWidth="2"
            />
            <g fontSize="26" fill={track}>
              <text x="290" y="145">
                1
              </text>
              <text x="540" y="28">
                2
              </text>
              <text x="115" y="352">
                3
              </text>
            </g>
          </g>
        )}
      </svg>
      <ol className="aw-study-key">
        {keys.map((key) => (
          <li key={key}>{key}</li>
        ))}
      </ol>
      <figcaption>
        Illustrative coordination study · not to scale. No fixing, clearance or
        engineering approval is implied.
      </figcaption>
    </figure>
  );
}
