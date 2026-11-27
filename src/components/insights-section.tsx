import Image from "next/image";
import axionLogo from "@/assets/images/axion-logo.png";
import paulLalovich from "@/assets/images/paul-lalovich.jpg";
import { site } from "@/content/site";
import { ArrowRightIcon } from "./arrow-icon";
import styles from "./insights-section.module.css";

export function InsightsSection() {
  return (
    <section id="insights" className="section surface-light">
      <div className="container">
        <span className="eyebrow" data-reveal>
          Insights
        </span>
        <h2 data-reveal>Thinking behind ExoStride.</h2>
        <article className={styles.card} data-reveal>
          <div className={styles.cover}>
            <div>
              <span className={styles.kind}>Point of view</span>
              <h3 className={styles.title}>Exoskeletons: Own the Intelligence</h3>
            </div>
            <div className={styles.byline}>
              <Image
                src={paulLalovich}
                alt="Portrait of Paul Lalovich, PhD"
                width={72}
                height={72}
                className={styles.avatar}
              />
              <div>
                <b>Paul Lalovich, PhD</b>
                Agile Dynamics ·{" "}
                <a href={site.axionUrl} target="_blank" rel="noopener">
                  AXION Technology Foundation
                </a>
                <a
                  href={site.axionUrl}
                  target="_blank"
                  rel="noopener"
                  className={styles.axion}
                  aria-label="Visit AXION Technology Foundation"
                >
                  <Image src={axionLogo} alt="" width={105} height={26} />
                </a>
              </div>
            </div>
          </div>
          <div className={styles.body}>
            <blockquote className={styles.quote}>
              “The service business is not the destination. It is the data-collection engine for the business that
              matters.”
            </blockquote>
            <p className={styles.takeaway}>
              <b>Key takeaway:</b> in exoskeletons, whoever owns the outcome data owns the customer.
            </p>
            <p className={styles.meta}>November 2026 · 8 min read · PDF</p>
            <div className={styles.actions}>
              <a href={site.whitePaperHref} target="_blank" rel="noopener" className="btn btn-dark">
                Read the white paper <ArrowRightIcon />
              </a>
            </div>
          </div>
        </article>
      </div>
    </section>
  );
}
