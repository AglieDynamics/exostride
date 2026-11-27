import Image from "next/image";
import axionLogo from "@/assets/images/axion-logo.png";
import { site } from "@/content/site";
import { ArrowRightIcon } from "./arrow-icon";
import { TeamMembers } from "./team-members";
import styles from "./team-section.module.css";

export function TeamSection() {
  return (
    <section id="team" className={`section ${styles.section}`}>
      <div className="container">
        <span className="eyebrow" data-reveal>
          Team
        </span>
        <h2 data-reveal>The people behind the stride.</h2>
        <p className="lead" data-reveal>
          Strategy, talent and trusted-AI research from Agile Dynamics and the AXION Technology Foundation, applied
          to wearable robotics.
        </p>

        <div className={styles.partner} data-reveal>
          <a
            href={site.axionUrl}
            target="_blank"
            rel="noopener"
            className={styles.partnerLogo}
            aria-label="Visit AXION Technology Foundation"
          >
            <Image src={axionLogo} alt="" width={170} />
          </a>
          <div className={styles.partnerText}>
            <p>
              In partnership with the AXION Technology Foundation, our key focus is research and advancement in AI,
              with Exo OS at its centre.
            </p>
            <p className={styles.partnerQuote}>Whoever owns the data owns the outcome.</p>
          </div>
          <a href="#exo-os" className={styles.partnerLink}>
            Explore Exo OS <ArrowRightIcon />
          </a>
        </div>

        <TeamMembers />
      </div>
    </section>
  );
}
