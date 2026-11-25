import { site } from "@/content/site";
import { ContactForm } from "./contact-form";
import styles from "./contact-section.module.css";

export function ContactSection() {
  return (
    <section id="contact" className={`section ${styles.section}`}>
      <div className={`container ${styles.grid}`}>
        <div>
          <span className="eyebrow" data-reveal>
            Contact
          </span>
          <h2 data-reveal>Let&apos;s talk strides.</h2>
          <p className="lead" data-reveal>
            Reserve a T-1000, book a fleet demo, or explore a partnership. We reply within two working days.
          </p>
          <dl className={styles.details} data-reveal>
            <div>
              <dt>Sales &amp; demos</dt>
              <dd>
                <a href={`mailto:${site.email.sales}`}>{site.email.sales}</a>
              </dd>
            </div>
            <div>
              <dt>Partners &amp; distribution</dt>
              <dd>
                <a href={`mailto:${site.email.partners}`}>{site.email.partners}</a>
              </dd>
            </div>
            <div>
              <dt>Regions</dt>
              <dd>GCC · Western Balkans &amp; CEE · Hong Kong &amp; Southeast Asia</dd>
            </div>
          </dl>
        </div>
        {/* Reveal on a stable wrapper: the form swaps to a confirmation panel after sending. */}
        <div data-reveal data-reveal-delay="1">
          <ContactForm />
        </div>
      </div>
    </section>
  );
}
