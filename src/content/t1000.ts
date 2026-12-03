export type ModelId = "standard" | "plus";

export interface Measure {
  value: string;
  unit: string;
}

interface ModelMeasures {
  torque: Measure;
  runtime: Measure;
  speed: Measure;
}

interface ModelDetails {
  modes: string;
  range: string;
  levels: string;
  netWeight: string;
  weight: string;
  battery: string;
}

export interface T1000Model {
  id: ModelId;
  name: string;
  measures: ModelMeasures;
  details: ModelDetails;
  /** Short form of `details.modes` for the side-by-side comparison. */
  modesSummary: string;
}

export const t1000Models: Record<ModelId, T1000Model> = {
  standard: {
    id: "standard",
    name: "T-1000",
    measures: {
      torque: { value: "13", unit: "N·m" },
      runtime: { value: "4", unit: "h" },
      speed: { value: "11", unit: "km/h" },
    },
    details: {
      modes: "3 — Everyday, Trail, Fitness",
      range: "~14 km",
      levels: "12",
      netWeight: "1.7 kg",
      weight: "2.0 kg",
      battery: "1 × 3,400 mAh",
    },
    modesSummary: "3",
  },
  plus: {
    id: "plus",
    name: "T-1000 Plus",
    measures: {
      torque: { value: "18", unit: "N·m" },
      runtime: { value: "8", unit: "h" },
      speed: { value: "16", unit: "km/h" },
    },
    details: {
      modes: "4 — Everyday, Trail, Fitness, Sport",
      range: "~28 km",
      levels: "15",
      netWeight: "1.7 kg",
      weight: "2.3 kg",
      battery: "2 × 3,400 mAh, swappable",
    },
    modesSummary: "4, adds Sport",
  },
};

export const modelOrder: readonly ModelId[] = ["standard", "plus"];

export const modelHighlightRows: readonly { label: string; key: keyof ModelMeasures }[] = [
  { label: "Peak torque", key: "torque" },
  { label: "Runtime", key: "runtime" },
  { label: "Max assisted speed", key: "speed" },
];

export const modelDetailRows: readonly { label: string; key: keyof ModelDetails }[] = [
  { label: "Assist modes", key: "modes" },
  { label: "Range per charge", key: "range" },
  { label: "Assist levels", key: "levels" },
  { label: "Net weight (drive unit and frame)", key: "netWeight" },
  { label: "Weight with battery", key: "weight" },
  { label: "Battery", key: "battery" },
];

export const sharedSpecRows: readonly { label: string; value: string }[] = [
  { label: "Charging", value: "USB-C PD, ~2 h" },
  { label: "Sensors", value: "3 × 9-axis IMU, 1,000 Hz" },
  { label: "Protection", value: "IP54" },
  { label: "Fit", value: "Height 150–200 cm · waist 70–130 cm" },
  { label: "App", value: "iOS and Android" },
];

const formatMeasure = ({ value, unit }: Measure) => `${value} ${unit}`;

export const comparisonRows: readonly { label: string; valueFor: (model: T1000Model) => string }[] = [
  { label: "Peak torque", valueFor: (model) => formatMeasure(model.measures.torque) },
  { label: "Runtime", valueFor: (model) => formatMeasure(model.measures.runtime) },
  { label: "Max assisted speed", valueFor: (model) => formatMeasure(model.measures.speed) },
  { label: "Range per charge", valueFor: (model) => model.details.range },
  { label: "Net weight", valueFor: (model) => model.details.netWeight },
  { label: "Weight with battery", valueFor: (model) => model.details.weight },
  { label: "Battery", valueFor: (model) => model.details.battery },
  { label: "Assist modes", valueFor: (model) => model.modesSummary },
  { label: "Price", valueFor: () => "Announced at launch" },
];
