import { site } from "@/content/site";
import styles from "./factory-section.module.css";

const pipeline = [
  {
    number: "01",
    title: "Spec",
    body: "A person writes what the change must do and which safety limits it must respect.",
  },
  {
    number: "02",
    title: "Build",
    body: "Agents write the code and tests in an isolated sandbox, never on live devices.",
  },
  {
    number: "03",
    title: "Prove",
    body: "Clean rebuild, gait replay against consented fleet data, simulation and a hardware-in-the-loop rig.",
    emphasised: true,
  },
  {
    number: "04",
    title: "Approve",
    body: "An independent engineer signs off. Assistance changes also need our Safety Lead.",
  },
  {
    number: "05",
    title: "Release",
    body: "Staged over-the-air rollout, with every decision kept in a tamper-evident record.",
  },
];

// Highest risk first. T4 and T3 are styled by level in the stylesheet.
const tiers = [
  {
    level: "T4",
    title: "Firmware safety limits · people only",
    body: "Torque, speed and fall-safety limits. Agents write tests, never this code.",
  },
  {
    level: "T3",
    title: "StrideMind™ models · agents propose",
    body: "Gait replay, simulation and hardware rig. Two approvers including the Safety Lead. Staged rollout.",
  },
  {
    level: "T2",
    title: "Device connectors · agents write",
    body: "Contract tests against recorded device data. One independent approver.",
  },
  {
    level: "T1",
    title: "Exo OS cloud and reports · agents write",
    body: "Clean rebuild and full test suite. One independent approver.",
  },
];

const audiences = [
  {
    title: "For you",
    body: "Your T-1000 keeps improving through updates that are tested against real gait data before they reach your hips.",
  },
  {
    title: "For business",
    body: "New device brands connect to Exo OS faster, and every change comes with a record your safety team, insurer or auditor can check.",
  },
];

const measures = [
  { title: "First-pass approval", body: "Share of agent changes approved without rework" },
  { title: "Replay coverage", body: "Hours of real gait data each release is tested against" },
  { title: "Escaped defects", body: "Issues found after release. Target: zero safety-relevant" },
];

/** Staggers a row of items: the first appears at once, the rest alternate between the two delay steps. */
function revealDelay(index: number) {
  return index === 0 ? undefined : ((index - 1) % 2) + 1;
}

export function FactorySection() {
  return (
    <section id="factory" className="section" aria-labelledby="factory-title">
      <div className="container">
        <div className={styles.head}>
          <div>
            <span className="eyebrow" data-reveal>
              How we build · Robotics Software Factory
            </span>
            <h2 id="factory-title" data-reveal>
              Agents write the code.
              <br />
              Fleet data proves it is <span className="accent">safe.</span>
            </h2>
          </div>
          <p className="lead" data-reveal data-reveal-delay="1">
            The Robotics Software Factory is our in-house engineering system for Exo OS, device connectors and
            StrideMind™ models. AI coding agents write and test the code from written specifications. Nothing they
            write ships on trust: every change is replayed against real gait data and approved by an engineer who
            did not request it.
          </p>
        </div>

        <ol className={styles.pipeline}>
          {pipeline.map((step, index) => (
            <li
              key={step.number}
              className={styles.step}
              data-emphasised={step.emphasised || undefined}
              data-reveal
              data-reveal-delay={revealDelay(index)}
            >
              <span className={styles.stepNumber} aria-hidden="true">
                {step.number}
              </span>
              <h3>{step.title}</h3>
              <p>{step.body}</p>
            </li>
          ))}
        </ol>

        <div className={styles.split}>
          <div>
            <h3 className={styles.splitTitle} data-reveal>
              Autonomy is tiered by risk.
            </h3>
            <p className={styles.splitLead} data-reveal>
              The closer code sits to the body, the less freedom agents have.
            </p>
            <ul className={styles.tiers}>
              {tiers.map((tier, index) => (
                <li
                  key={tier.level}
                  className={styles.tier}
                  data-level={tier.level}
                  data-reveal
                  data-reveal-delay={revealDelay(index)}
                >
                  <span className={styles.level}>{tier.level}</span>
                  <div className={styles.tierBody}>
                    <h4>{tier.title}</h4>
                    <p>{tier.body}</p>
                  </div>
                </li>
              ))}
            </ul>
          </div>

          <div className={styles.aside}>
            {audiences.map((audience, index) => (
              <div key={audience.title} className={styles.card} data-reveal data-reveal-delay={revealDelay(index)}>
                <h4>{audience.title}</h4>
                <p>{audience.body}</p>
              </div>
            ))}
            <div className={styles.moat} data-reveal data-reveal-delay="2">
              <span className="eyebrow">Our moat</span>
              <p>
                Any competitor can buy coding agents. None can buy our fleet data, our safety tiers or our change
                history. The factory turns those into release speed that stays provably safe.
              </p>
            </div>
          </div>
        </div>

        <ul className={styles.measures}>
          {measures.map((measure, index) => (
            <li key={measure.title} data-reveal data-reveal-delay={revealDelay(index)}>
              <h4>{measure.title}</h4>
              <p>{measure.body}</p>
            </li>
          ))}
        </ul>

        <p className={styles.source} data-reveal>
          Built on the ANDRA governance method of the{" "}
          <a href={site.axionUrl} target="_blank" rel="noopener">
            AXION Technology Foundation
          </a>
          . Hardware-in-the-loop testing is planned for our Serbian lab.
        </p>
      </div>
    </section>
  );
}
