import { faq } from "@/content/faq";
import { Disclosure } from "./disclosure";
import styles from "./faq-section.module.css";

const questionClassNames = { root: styles.item, trigger: styles.question, panel: styles.answer };

export function FaqSection() {
  return (
    <section className="section">
      <div className={`container ${styles.grid}`}>
        <div>
          <span className="eyebrow" data-reveal>
            FAQ
          </span>
          <h2 data-reveal>Good questions.</h2>
          <p className="lead" data-reveal>
            Something else on your mind?{" "}
            <a href="#contact" className="accent">
              Ask us directly.
            </a>
          </p>
        </div>
        <div data-reveal data-reveal-delay="1">
          {faq.map((entry) => (
            <Disclosure
              key={entry.question}
              classNames={questionClassNames}
              summary={
                <>
                  {entry.question}
                  <span className={styles.plus} aria-hidden="true" />
                </>
              }
            >
              <p>{entry.answer}</p>
            </Disclosure>
          ))}
        </div>
      </div>
    </section>
  );
}
