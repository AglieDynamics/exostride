import Image from "next/image";
import warehouseLift from "@/assets/images/warehouse-lift.jpg";
import { site } from "@/content/site";
import styles from "./business-section.module.css";

const steps = [
  {
    number: "01",
    title: "Ergonomic risk assessment",
    body: "We study the tasks, shifts and injury history on site and identify where assistance will make a measurable difference.",
    duration: "2–3 weeks",
  },
  {
    number: "02",
    title: "Paid pilot",
    body: "10–25 units on real shifts, with agreed KPIs: strain incidents, fatigue scores, adoption and wear time.",
    duration: "8–12 weeks",
  },
  {
    number: "03",
    title: "Fleet subscription",
    body: "Hardware, service, training, replacements and software in one monthly fee, with a quarterly ROI report.",
    duration: "12–36 months",
  },
];

const assurances = [
  {
    title: "Insurers co-fund",
    body: "Outcome data supports premium and claims discussions with your insurer.",
  },
  {
    title: "Leasing partners carry the hardware",
    body: "No capital expense. The fleet sits off your balance sheet.",
  },
  {
    title: "Privacy by design",
    body: "Worker consent and data handling aligned with GDPR, UAE PDPL and Hong Kong PDPO.",
  },
];

export function BusinessSection() {
  return (
    <section id="business" className="section">
      <div className="container">
        <div className={styles.head}>
          <div>
            <span className="eyebrow" data-reveal>
              For business · Exo-as-a-Service
            </span>
            <h2 data-reveal>
              We don&apos;t sell suits.
              <br />
              We deliver <span className="accent">outcomes.</span>
            </h2>
          </div>
          <p className="lead" data-reveal data-reveal-delay="1">
            Most exoskeleton programmes stall after the pilot. Ours are built around measured results: fewer
            strain injuries, less fatigue, better retention. We assess, fit, train, maintain and report, so your
            safety team doesn&apos;t have to become an exoskeleton team.
          </p>
        </div>

        <div className={styles.image} data-reveal>
          <Image
            src={warehouseLift}
            alt="Logistics worker using an exoskeleton while lifting"
            fill
            sizes="(max-width: 1240px) 100vw, 1184px"
          />
          <div className={styles.chip}>
            <b>~85%</b>
            <span>
              of exoskeleton demand comes from industrial and commercial use (
              <a href={site.marketSources.abi} target="_blank" rel="noopener">
                ABI Research
              </a>
              )
            </span>
          </div>
        </div>

        <ol className={styles.steps}>
          {steps.map((step, index) => (
            <li key={step.number} className={styles.step} data-reveal data-reveal-delay={index || undefined}>
              <span className={styles.stepNumber} aria-hidden="true">
                {step.number}
              </span>
              <h3>{step.title}</h3>
              <p>{step.body}</p>
              <span className={styles.duration}>{step.duration}</span>
            </li>
          ))}
        </ol>

        <ul className={styles.assurances}>
          {assurances.map((item, index) => (
            <li key={item.title} data-reveal data-reveal-delay={index || undefined}>
              <h4>{item.title}</h4>
              <p>{item.body}</p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
