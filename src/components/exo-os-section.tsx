import Image from "next/image";
import exoOsDashboard from "@/assets/images/exo-os-dashboard.jpg";
import { Disclosure } from "./disclosure";
import styles from "./exo-os-section.module.css";

const layers = [
  {
    code: "L1",
    title: "Fleet management",
    body: "Device health, charging, assignment, fit profiles and wear time across every site, in one view.",
  },
  {
    code: "L2",
    title: "AI ergonomics",
    body: "Computer vision and wearable IMUs score task risk with NIOSH and REBA methods, before and after assistance.",
  },
  {
    code: "L3",
    title: "Outcome reporting",
    body: "Ready-made ESG, safety and insurer packs that show what changed and what it was worth.",
  },
  {
    code: "L4",
    title: "Adaptive assistance",
    body: "Task-aware assist profiles co-developed with hardware vendors, tuned from real fleet data.",
  },
];

const layerClassNames = { root: styles.layer, trigger: styles.layerTrigger, panel: styles.layerPanel };

export function ExoOsSection() {
  return (
    <section id="exo-os" className={`section ${styles.section}`}>
      <div className={`container ${styles.grid}`}>
        <div className={styles.image} data-reveal>
          <Image
            src={exoOsDashboard}
            alt="Exo OS dashboard showing fleet status, task risk scores and quarterly outcomes"
            fill
            sizes="(max-width: 1024px) 100vw, 640px"
          />
        </div>
        <div>
          <span className="eyebrow" data-reveal>
            Exo OS
          </span>
          <h2 data-reveal>Whoever owns the data owns the outcome.</h2>
          <p className="lead" data-reveal>
            Exo OS is the software layer above the hardware. It works across device brands and turns every shift
            into evidence.
          </p>
          <div className={styles.layers} data-reveal data-reveal-delay="1">
            {layers.map((layer, index) => (
              <Disclosure
                key={layer.code}
                defaultOpen={index === 0}
                classNames={layerClassNames}
                summary={
                  <>
                    <span className={styles.layerCode}>{layer.code}</span>
                    <span className={styles.layerTitle}>{layer.title}</span>
                    <span className={styles.plus} aria-hidden="true" />
                  </>
                }
              >
                <p>{layer.body}</p>
              </Disclosure>
            ))}
          </div>
          <p className={styles.pricing} data-reveal>
            <b>Simple pricing.</b> A monthly fee per worker, plus a per-site vision module.
          </p>
        </div>
      </div>
    </section>
  );
}
