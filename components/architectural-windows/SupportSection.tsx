import { useId } from "react";
export default function SupportSection() {
  const id = useId();
  return (
    <figure className="aw-section-drawing">
      <svg
        viewBox="0 0 600 420"
        role="img"
        aria-labelledby={`${id}-title ${id}-desc`}
      >
        <title id={`${id}-title`}>
          Curtain support and independent layers: illustrative section
        </title>
        <desc id={`${id}-desc`}>
          Tracks connect to project-designed support above the ceiling finish.
          Voile and curtain need independent fold space. Glazing height and
          curtain drop start from different points. The motor location and
          maintenance access are coordinated separately.
        </desc>
        <defs>
          <pattern
            id={`${id}-hatch`}
            width="9"
            height="9"
            patternUnits="userSpaceOnUse"
            patternTransform="rotate(45)"
          >
            <path d="M0 0V9" stroke="#9b9c90" strokeWidth="2" />
          </pattern>
        </defs>
        <path
          d="M50 65H360V108H50Z"
          fill={`url(#${id}-hatch)`}
          stroke="#536057"
          strokeWidth="2"
        />
        <path
          d="M50 128H360M50 134H360M50 360H360"
          stroke="#24352e"
          strokeWidth="3"
        />
        <path d="M80 155V355" stroke="#9bb8bf" strokeWidth="9" />
        <path d="M145 105V143M220 105V143" stroke="#536057" strokeWidth="4" />
        <path d="M130 144H160V153H130ZM205 144H235V153H205Z" fill="#24352e" />
        <path
          d="M145 157Q157 180 145 203T145 250T145 300V350"
          fill="none"
          stroke="#bdc9c4"
          strokeWidth="7"
        />
        <path
          d="M220 157Q238 180 220 203T220 250T220 300V350"
          fill="none"
          stroke="#9d805d"
          strokeWidth="10"
        />
        <g stroke="#536057" fill="none">
          <path d="M260 65V30H390M290 130H390M220 250H390M145 305H390M320 155V350M312 155H328M312 350H328M55 155V355M48 155H62M48 355H62" />
        </g>
        <g className="aw-drawing-labels" fill="#24352e" fontSize="16">
          <text x="400" y="35">
            Designed support
          </text>
          <text x="400" y="135">
            Ceiling finish
          </text>
          <text x="400" y="255">
            Curtain
          </text>
          <text x="400" y="310">
            Separate voile
          </text>
          <text transform="translate(303 335) rotate(-90)" fontSize="14">
            Finished curtain drop
          </text>
          <text transform="translate(34 318) rotate(-90)" fontSize="14">
            Window height
          </text>
          <text x="50" y="398" fontSize="13">
            SECTION / ILLUSTRATIVE · NOT TO SCALE
          </text>
        </g>
        <g className="aw-drawing-numbers" fill="#24352e" fontSize="26">
          <text x="400" y="38">
            1
          </text>
          <text x="400" y="138">
            2
          </text>
          <text x="400" y="258">
            3
          </text>
          <text x="400" y="313">
            4
          </text>
        </g>
      </svg>
      <ol className="aw-drawing-key">
        <li>Project-designed support</li>
        <li>Ceiling finish</li>
        <li>Curtain</li>
        <li>Separate voile</li>
      </ol>
      <figcaption>
        Two layers, two routes. Support, track offsets, fold depth and finished
        drop are set for the actual assembly. Fixings are schematic; this is not
        a construction detail.
      </figcaption>
    </figure>
  );
}
