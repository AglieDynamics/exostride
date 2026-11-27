export const site = {
  name: "ExoStride",
  url: "https://www.exostride.tech",
  slogan: "Every stride, amplified.",
  title: "ExoStride — Every stride, amplified",
  description:
    "ExoStride T-1000: an AI-powered hip exoskeleton that adapts to your gait 1,000 times a second. Plus Exo-as-a-Service fleets and Exo OS outcome analytics for business.",
  email: {
    sales: "sales@exostride.tech",
    partners: "partners@exostride.tech",
  },
  whitePaperHref: "/assets/ExoStride_Own_the_Outcome_White_Paper.pdf",
  pointOfViewHref: "/assets/AD_POV_Exoskeletons_Own_the_Intelligence.pdf",
  axionUrl: "https://axiontechnology.foundation/",
  marketSources: {
    abi: "https://www.abiresearch.com/news-resources/chart-data/exoskeleton-market-forecast-size-outlook",
    mordor: "https://www.mordorintelligence.com/industry-reports/exoskeleton-market",
  },
} as const;

export interface NavLink {
  label: string;
  href: string;
  opensInNewTab?: boolean;
}

export const primaryNav: readonly NavLink[] = [
  { label: "T-1000", href: "#t1000" },
  { label: "Technology", href: "#technology" },
  { label: "For Business", href: "#business" },
  { label: "Insights", href: "#insights" },
  { label: "Team", href: "#team" },
  { label: "White paper", href: site.whitePaperHref, opensInNewTab: true },
  { label: "Contact", href: "#contact" },
];
