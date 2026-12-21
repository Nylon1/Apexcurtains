/** Preliminary editorial comparisons, not a product-selection or structural tool. */
export const engineeringRevision = { reference: "APX-RES-003", revision: "D01", reviewed: "2026-12-21", status: "Unpublished technical review draft" };

export const engineeringSources = {
  sdrive: { title: "Triple E SDrive Basic MDU6303 datasheet", url: "https://triplee.ltd/products/download-documents/track-drive-documents/mdu6303-sdrive-basic-data-sheet/", limitation: "Erail compatibility. 150 kg straight and 100 kg curved are published maxima, not approval of a particular layout." },
  tdrive: { title: "Triple E TDrive product information", url: "https://triplee.ltd/product-list/motor-drive-unit-for-unitrack-unibeam-erail/", limitation: "300 kg straight and 200 kg curved. Confirm the supported track, drive assembly and project layout." },
  hd: { title: "Triple E TDrive HD product information", url: "https://triplee.ltd/product-list/hd-motor-drive-unit-for-unitrack-unibeam/", limitation: "400 kg straight and 300 kg curved. Complete system approval remains necessary." },
  forest: { title: "Forest Shuttle technical brochure, January 2026", url: "https://forestgroup.com/user_files/download_files/download_2149_FOREST_ShuttleSeries_EN_290126_WEB.pdf", limitation: "Shuttle M 70 kg and L 40 kg are maxima without curves. Obtain the current length and geometry-specific load chart for the selected assembly." },
  somfy: { title: "Somfy UK Glydea Ultra 60e RTS product information", url: "https://www.somfypro.co.uk/products/1240230", limitation: "60 kg single-motor headline; the page separately identifies Glydea 60 WT/(DCT) tandem at 100 kg. This does not establish RTS tandem compatibility or a curved-system capacity." },
  sg: { title: "Silent Gliss SG 5600 system information", url: "https://www.silentgliss.nl/fileadmin/redaktion/contentserv/Smart-Documents/SGBNL/SGBNL_EL_SG5600_NL-NL.pdf", limitation: "65 kg headline is configuration-dependent. Length, bends and carrier type change the load chart; even a straight 8 m layout must not be assumed to carry 65 kg." },
  mottura: { title: "Mottura Power 801 indexed manufacturer catalogue", url: "https://www.mottura.com/storage/Power.pdf", limitation: "Indexed catalogue describes up to 250 kg and 30 m. Current issue loading charts and exact configurations remain unconfirmed. Excluded from calculator ratios." },
  goelst: { title: "Goelst international G-Motion technical manual", url: "https://goelst-international.com/wp-content/uploads/Technical_manual_G-Motion.pdf", limitation: "Contains 180 kg tandem configurations. UK availability, current issue and exact motor, glider and opening configuration require written clarification. Excluded from calculator ratios." },
  unibeam: { title: "Triple E UniBeam system specification sheet", url: "https://triplee.ltd/products/download-documents/unibeam-documents/unibeam-specification-sheet/", limitation: "1,070 kg UDL at 1 m suspension centres is a rail rating under stated conditions, not drive capacity or building support capacity. Published profile dimensions vary between web page and sheet; obtain the current drawing." },
  mounting: { title: "Triple E track drive systems and mounting options", url: "https://triplee.ltd/products/track-drive-systems/", limitation: "Wall mounting exists for compatible drives. Routing, guarding, support and servicing must be designed and approved by the manufacturer." },
  doughty: { title: "Doughty Sixtrack official product information", url: "https://doughty-engineering.co.uk/products/tracks-rails-and-staging/sixtrack/", limitation: "Modular steel track; 6 kg individual runner WLL is not a total system or drive capacity. No total curtain capacity is inferred." },
  hse: { title: "HSE working at height: step-by-step guide", url: "https://www.hse.gov.uk/work-at-height/step-by-step-guide.htm", limitation: "Access arrangements require competent planning for the actual work and site." },
} as const;
export type SourceId = keyof typeof engineeringSources;
export type DriveReference = { id: string; name: string; straight: number; curved: number | null; source: SourceId; note: string; provisional?: boolean };
export const driveReferences: DriveReference[] = [
  { id: "hd", name: "Triple E TDrive HD", straight: 400, curved: 300, source: "hd", note: "Published straight / curved maxima" },
  { id: "tdrive", name: "Triple E TDrive", straight: 300, curved: 200, source: "tdrive", note: "Published straight / curved maxima" },
  { id: "mottura", name: "Mottura Power 801", straight: 250, curved: null, source: "mottura", note: "Indexed headline only; current loading chart required", provisional: true },
  { id: "goelst", name: "Goelst G-Motion tandem", straight: 180, curved: null, source: "goelst", note: "Specific tandem configurations; UK clarification required", provisional: true },
  { id: "sdrive", name: "Triple E SDrive Basic", straight: 150, curved: 100, source: "sdrive", note: "MDU6303; compatible Erail assembly" },
  { id: "somfy-tandem", name: "Somfy Glydea 60 WT/(DCT) tandem", straight: 100, curved: null, source: "somfy", note: "Specified wired tandem; not every Glydea variant" },
  { id: "forest-m", name: "Forest Shuttle M", straight: 70, curved: null, source: "forest", note: "Headline maximum without curves" },
  { id: "sg", name: "Silent Gliss SG 5600", straight: 65, curved: null, source: "sg", note: "Length and carrier-specific load chart applies" },
  { id: "somfy", name: "Somfy Glydea Ultra 60e RTS", straight: 60, curved: null, source: "somfy", note: "Single-motor headline; layout assessment required" },
  { id: "forest-l", name: "Forest Shuttle L", straight: 40, curved: null, source: "forest", note: "Headline maximum without curves" },
];

export const weightFields = [
  { key: "width", label: "Track coverage", unit: "m", min: 1, max: 30, step: 0.1, value: 8 },
  { key: "drop", label: "Finished curtain drop", unit: "m", min: 1, max: 15, step: 0.1, value: 7 },
  { key: "fullness", label: "Fullness", unit: "times", min: 1, max: 3.5, step: 0.1, value: 2 },
  { key: "face", label: "Face fabric weight", unit: "gsm", min: 50, max: 1500, step: 25, value: 450 },
  { key: "lining", label: "Lining weight", unit: "gsm", min: 0, max: 800, step: 25, value: 250 },
  { key: "allowance", label: "Illustrative making allowance", unit: "%", min: 0, max: 30, step: 1, value: 10 },
] as const;
export type WeightKey = typeof weightFields[number]["key"];
export type CurtainWeightInput = Record<WeightKey, number>;
export const defaultWeightInput = Object.fromEntries(weightFields.map(f => [f.key, f.value])) as CurtainWeightInput;
export function curtainWeight(input: CurtainWeightInput) {
  if (weightFields.some(f => !Number.isFinite(input[f.key]) || input[f.key] < f.min || input[f.key] > f.max)) return null;
  const area = input.width * input.drop * input.fullness;
  const face = area * input.face / 1000;
  const lining = area * input.lining / 1000;
  const allowance = (face + lining) * input.allowance / 100;
  return { area, face, lining, allowance, total: face + lining + allowance };
}
export function referenceRatio(weight: number, drive: DriveReference, geometry: "straight" | "curved") {
  const capacity = geometry === "straight" ? drive.straight : drive.curved;
  if (drive.provisional || capacity === null || !Number.isFinite(weight) || weight < 0) return null;
  return { capacity, percent: weight / capacity * 100, aboveHeadline: weight > capacity };
}
export function engineeringDraftAllowed(environment: string | undefined, nodeEnvironment: string | undefined) {
  return environment === "preview" || (!environment && nodeEnvironment === "development");
}
