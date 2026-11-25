import Image from "next/image";
import exostrideMark from "@/assets/images/exostride-mark.png";
import { ContactLink } from "./contact-intent";
import styles from "./closing-section.module.css";

export function ClosingSection() {
  return (
    <section className={styles.section}>
      <div className="container">
        <Image src={exostrideMark} alt="" width={150} className={styles.mark} data-reveal />
        <h2 className={styles.title} data-reveal>
          Every stride,
          <br />
          <span className="accent">amplified.</span>
        </h2>
        <div className={styles.ctas} data-reveal>
          <a href="#t1000" className="btn btn-primary">
            Explore T-1000
          </a>
          <ContactLink intent="demo" className="btn btn-ghost">
            Book a demo
          </ContactLink>
        </div>
      </div>
    </section>
  );
}
