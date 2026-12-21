"use client";

import { useState } from "react";
import { curtainWeight, defaultWeightInput, driveReferences, engineeringSources, referenceRatio, weightFields, type CurtainWeightInput, type WeightKey } from "@/lib/curtain-engineering";

export default function EngineeringCalculators({ publicEdition = false }: { publicEdition?: boolean }) {
  const [values, setValues] = useState<Record<WeightKey, string>>(() => Object.fromEntries(Object.entries(defaultWeightInput).map(([key, value]) => [key, String(value)])) as Record<WeightKey, string>);
  const [geometry, setGeometry] = useState<"straight" | "curved">("straight");
  const numeric = Object.fromEntries(Object.entries(values).map(([key, value]) => [key, value.trim() === "" ? NaN : Number(value)])) as CurtainWeightInput;
  const result = curtainWeight(numeric);
  const update = (key: WeightKey, value: string) => setValues(previous => ({ ...previous, [key]: value }));

  return <section className="eng-calculator" id="calculator" aria-labelledby="weight-heading">
    <p className="ed-kicker">Explore the assumptions</p>
    <h2 id="weight-heading">How heavy could the curtains be?</h2>
    <p>Estimate one set of lined curtains. Face fabric and lining use the same assumed fullness. A separate voile layer, track hardware and structural design are excluded.</p>
    <div className="eng-calc-grid">
      <div className="eng-inputs">
        {weightFields.map(field => {
          const valid = values[field.key].trim() !== "" && Number.isFinite(numeric[field.key]) && numeric[field.key] >= field.min && numeric[field.key] <= field.max;
          return <div className="eng-field" key={field.key}>
            <label htmlFor={`eng-${field.key}`}>{field.label}</label>
            <div className="eng-field-controls">
              <input type="range" aria-label={`${field.label} slider`} min={field.min} max={field.max} step={field.step} value={valid ? numeric[field.key] : field.value} onChange={event => update(field.key, event.target.value)} />
              <span className="eng-number"><input id={`eng-${field.key}`} type="number" inputMode="decimal" min={field.min} max={field.max} step="any" value={values[field.key]} onChange={event => update(field.key, event.target.value)} aria-invalid={!valid} aria-describedby={`eng-${field.key}-unit${valid ? "" : ` eng-${field.key}-error`}`} /><span id={`eng-${field.key}-unit`}>{field.unit}</span></span>
            </div>
            {!valid && <p className="eng-error" id={`eng-${field.key}-error`}>Enter a value from {field.min} to {field.max} {field.unit}.</p>}
          </div>;
        })}
      </div>
      <div className="eng-result" aria-live="polite" aria-atomic="true">
        <p>Estimated finished curtain weight</p>
        <strong data-testid="curtain-weight">{result ? `${result.total.toFixed(1)} kg` : "Check inputs"}</strong>
        {result && <dl><div><dt>Face fabric</dt><dd>{result.face.toFixed(1)} kg</dd></div><div><dt>Lining</dt><dd>{result.lining.toFixed(1)} kg</dd></div><div><dt>Making allowance</dt><dd>{result.allowance.toFixed(1)} kg</dd></div></dl>}
        <p className="eng-small">An estimate for discussion. The making allowance is not an engineering safety factor. Confirm the cutting plan and finished weight before specification.</p>
      </div>
    </div>
    <details className="eng-method"><summary>Calculation and assumptions</summary><p>Area = track coverage × finished drop × fullness. Fabric subtotal = area × (face gsm + lining gsm) ÷ 1,000. The selected making allowance is added to that subtotal. Returns, overlaps, heading construction and different lining fullness need a project-specific cutting plan.</p><p>At 8 m × 7 m, 2.0 fullness, 450 gsm face fabric and 10% allowance: 250 gsm lining gives 86.2 kg; 225 gsm lining gives 83.2 kg.</p></details>
    <div className="eng-comparison-heading"><div><p className="ed-kicker">Arithmetic comparison only</p><h3>Estimated weight relative to published maxima</h3></div><label>Reference geometry<select value={geometry} onChange={event => setGeometry(event.target.value as "straight" | "curved")}><option value="straight">Straight headline</option><option value="curved">Curved headline</option></select></label></div>
    <p className="eng-small">These percentages do not indicate suitability, safety margin or available capacity for your layout. Length, bends, carriers, opening arrangement and duty can reduce the permitted load. A result below 100% does not approve a system.</p>
    <div className="eng-ratios" data-testid="reference-ratios">
      {driveReferences.filter(drive => !drive.provisional).map(drive => {
        const ratio = result ? referenceRatio(result.total, drive, geometry) : null;
        return <div className="eng-ratio" key={drive.id}>
          <div className="eng-row"><a href={engineeringSources[drive.source].url}>{drive.name}</a><strong>{ratio ? `${Math.round(ratio.percent)}%` : "Not calculated"}</strong></div>
          {ratio && <div className={`eng-bar ${ratio.aboveHeadline ? "eng-exceeds" : ""}`} role="img" aria-label={`${Math.round(ratio.percent)} percent of ${ratio.capacity} kilogram ${geometry} headline${ratio.aboveHeadline ? ", exceeds headline" : ", suitability unconfirmed"}`}><span style={{ width: `${Math.min(ratio.percent, 100)}%` }} /></div>}
          <p className="eng-small">{ratio ? `${ratio.capacity} kg reference. ${ratio.aboveHeadline ? "Estimate exceeds this headline." : "Project suitability remains unconfirmed."}` : result ? "Obtain a geometry-specific loading chart; no curved rating is inferred." : "Complete valid weight inputs to compare."}</p>
        </div>;
      })}
    </div>
    <p className="eng-small">{publicEdition ? "Unconfirmed Mottura and Goelst numerical capacities are withheld from this public edition and excluded from the calculator." : "Mottura and Goelst references appear in the capacity comparison below. Their outstanding current-issue or configuration clarification excludes them from these calculated percentages."}</p>
  </section>;
}
