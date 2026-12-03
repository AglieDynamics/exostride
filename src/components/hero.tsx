import { ArrowRightIcon } from "./arrow-icon";
import { ContactLink } from "./contact-intent";
import { HeroVideo } from "./hero-video";
import styles from "./hero.module.css";

const posterSrc = "/media/hero-poster.jpg";

const stats = [
  { value: "1.7", unit: "kg", label: "Net weight, both models" },
  { value: "13–18", unit: "N·m", label: "Peak assist torque" },
  { value: "4–8", unit: "h", label: "Runtime per charge" },
  { value: "11–16", unit: "km/h", label: "Max assisted speed" },
];

export function Hero() {
  return (
    <section id="top" className={styles.hero}>
      {/* The poster is the first paint of the hero; React hoists this link into <head>. */}
      <link rel="preload" as="image" href={posterSrc} fetchPriority="high" />
      <div className={styles.backdrop}>
        <HeroVideo
          className={styles.video}
          src="/media/hero.mp4"
          poster={posterSrc}
          label="Hiker wearing an exoskeleton walking a mountain ridge along a glowing orange path"
        />
      </div>
      <div className={`container ${styles.content}`}>
        <div className={styles.intro}>
          <span className="eyebrow">ExoStride T-1000 Series</span>
          <h1 className={styles.title}>
            Every stride, <em>amplified.</em>
          </h1>
          <p className={styles.summary}>
            An AI-powered hip exoskeleton that reads your gait a thousand times a second and adds power exactly
            when you need it. On the trail, on the stairs, on the shop floor.
          </p>
          <div className={styles.ctas}>
            <a href="#t1000" className="btn btn-primary">
              Explore T-1000 <ArrowRightIcon />
            </a>
            <ContactLink intent="demo" className="btn btn-ghost">
              Book a demo
            </ContactLink>
          </div>
          <dl className={styles.stats}>
            {stats.map((stat) => (
              <div key={stat.label} className={styles.stat}>
                <dt>{stat.label}</dt>
                <dd>
                  {stat.value}
                  <small>{stat.unit}</small>
                </dd>
              </div>
            ))}
          </dl>
        </div>
      </div>
    </section>
  );
}
