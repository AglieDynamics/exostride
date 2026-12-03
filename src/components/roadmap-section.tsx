import styles from "./roadmap-section.module.css";

const phases = [
  {
    when: "Phase 1 · Months 0–18",
    title: "Exo-as-a-Service",
    body: "Certified reseller and service partner for leading suits. Assessments, pilots and fleet subscriptions.",
    current: true,
  },
  {
    when: "Phase 2 · Months 12–36",
    title: "Exo OS",
    body: "Vendor-neutral software for fleet management, AI ergonomics and outcome reporting.",
    current: false,
  },
  {
    when: "Phase 3 · Month 30+",
    title: "ExoStride hardware",
    body: "Niche devices designed in-house and built with a contract ODM partner, led by the T-1000 series.",
    current: false,
  },
];

export function RoadmapSection() {
  return (
    <section className="section">
      <div className="container">
        <span className="eyebrow" data-reveal>
          Roadmap
        </span>
        <h2 data-reveal>
          Service first. Then software.
          <br />
          Then our own hardware.
        </h2>
        <p className="lead" data-reveal>
          Each phase funds and informs the next. The service business is how we learn what workers and
          employers actually need. The Robotics Software Factory runs underneath all three.
        </p>
        <div className={styles.road} data-reveal>
          <span className={styles.progress} aria-hidden="true" />
          <ol className={styles.phases}>
            {phases.map((phase) => (
              <li
                key={phase.title}
                className={styles.phase}
                data-current={phase.current || undefined}
                aria-current={phase.current ? "step" : undefined}
              >
                <span className={styles.when}>{phase.when}</span>
                <h3>{phase.title}</h3>
                <p>{phase.body}</p>
              </li>
            ))}
          </ol>
        </div>
      </div>
    </section>
  );
}
