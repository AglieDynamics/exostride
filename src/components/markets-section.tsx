import { site } from "@/content/site";
import styles from "./markets-section.module.css";

const marketStats = [
  { value: "$2.0–2.35bn", label: "Projected global exoskeleton market by 2030–31" },
  { value: "20–29%", label: "Forecast annual growth across leading analyst estimates" },
  { value: "~85%", label: "Share of demand from industrial and commercial users" },
];

const regions = [
  {
    code: "GCC",
    name: "Gulf states",
    body: "Logistics hubs, airports, construction and outdoor work in extreme heat.",
  },
  {
    code: "WB · CEE",
    name: "Western Balkans & Central Europe",
    body: "Manufacturing and logistics corridors that brand distributors still underserve.",
  },
  {
    code: "HK · SEA",
    name: "Hong Kong & Southeast Asia",
    body: "Ports, baggage handling and fast-ageing elderly care.",
  },
];

export function MarketsSection() {
  return (
    <section className={`section ${styles.section}`}>
      <div className="container">
        <span className="eyebrow" data-reveal>
          Markets
        </span>
        <h2 data-reveal>Where the work is heaviest.</h2>
        <dl className={styles.stats}>
          {marketStats.map((stat, index) => (
            <div key={stat.label} data-reveal data-reveal-delay={index || undefined}>
              <dt>{stat.label}</dt>
              <dd>{stat.value}</dd>
            </div>
          ))}
        </dl>
        <ul className={styles.regions}>
          {regions.map((region, index) => (
            <li key={region.code} className={styles.region} data-reveal data-reveal-delay={index || undefined}>
              <span className={styles.code}>{region.code}</span>
              <h3>{region.name}</h3>
              <p>{region.body}</p>
            </li>
          ))}
        </ul>
        <p className={styles.sources} data-reveal>
          Market data:{" "}
          <a href={site.marketSources.abi} target="_blank" rel="noopener">
            ABI Research
          </a>
          ,{" "}
          <a href={site.marketSources.mordor} target="_blank" rel="noopener">
            Mordor Intelligence
          </a>
          .
        </p>
      </div>
    </section>
  );
}
