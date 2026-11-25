export type ModelId = "standard" | "plus";

export interface Measure {
  value: string;
  unit: string;
}

interface ModelDetails {
  modes: string;
  range: string;
  levels: string;
  weight: string;
  battery: string;
}

export interface T1000Model {
  id: ModelId;
  name: string;
  highlights: readonly { label: string; measure: Measure }[];
  details: ModelDetails;
}

export const t1000Models: Record<ModelId, T1000Model> = {
  standard: {
    id: "standard",
    name: "T-1000",
    highlights: [
      { label: "Peak torque", measure: { value: "13", unit: "N·m" } },
      { label: "Runtime", measure: { value: "4", unit: "h" } },
      { label: "Max assisted speed", measure: { value: "11", unit: "km/h" } },
    ],
    details: {
      modes: "3 — Everyday, Trail, Fitness",
      range: "~14 km",
      levels: "12",
      weight: "2.0 kg",
      battery: "3,400 mAh",
    },
  },
  plus: {
    id: "plus",
    name: "T-1000 Plus",
    highlights: [
      { label: "Peak torque", measure: { value: "18", unit: "N·m" } },
      { label: "Runtime", measure: { value: "8", unit: "h" } },
      { label: "Max assisted speed", measure: { value: "16", unit: "km/h" } },
    ],
    details: {
      modes: "4 — Everyday, Trail, Fitness, Sport",
      range: "~28 km",
      levels: "15",
      weight: "2.2 kg",
      battery: "2 × 3,400 mAh, swappable",
    },
  },
};

export const modelOrder: readonly ModelId[] = ["standard", "plus"];

export const modelDetailRows: readonly { label: string; key: keyof ModelDetails }[] = [
  { label: "Assist modes", key: "modes" },
  { label: "Range per charge", key: "range" },
  { label: "Assist levels", key: "levels" },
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
