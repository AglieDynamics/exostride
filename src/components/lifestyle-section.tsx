import Image, { type StaticImageData } from "next/image";
import stoneSteps from "@/assets/images/stone-steps.jpg";
import trailHiker from "@/assets/images/trail-hiker.jpg";
import trailRunner from "@/assets/images/trail-runner.jpg";
import warehouseLift from "@/assets/images/warehouse-lift.jpg";
import styles from "./lifestyle-section.module.css";

interface Moment {
  title: string;
  caption: string;
  image: StaticImageData;
  alt: string;
  /** "wide" tiles span 7 of 12 columns; "narrow" tiles span 5 and match the row height. */
  width: "wide" | "narrow";
  objectPosition?: string;
}

const moments: readonly Moment[] = [
  {
    title: "Trail",
    caption: "Climb assist that eases off on the descent.",
    image: trailHiker,
    alt: "Hiker in an orange jacket wearing the ExoStride on a mountain trail",
    width: "wide",
  },
  {
    title: "Everyday",
    caption: "Stairs, hills and long days on your feet.",
    image: stoneSteps,
    alt: "Active older woman climbing village stairs with the exoskeleton",
    width: "narrow",
    objectPosition: "45% center",
  },
  {
    title: "Run & fitness",
    caption: "Cadence support and resistance training modes.",
    image: trailRunner,
    alt: "Runner mid-stride on a ridge path",
    width: "narrow",
    objectPosition: "45% center",
  },
  {
    title: "Work",
    caption: "Less strain through thousands of lifts and steps per shift.",
    image: warehouseLift,
    alt: "Warehouse associate lifting a box",
    width: "wide",
  },
];

export function LifestyleSection() {
  return (
    <section className="section">
      <div className="container">
        <span className="eyebrow" data-reveal>
          Made for real life
        </span>
        <h2 data-reveal>Go further. Stay out longer.</h2>
        <p className="lead" data-reveal>
          From a summit push to the walk home from the market, the T-1000 adapts to where you are and how you
          feel that day.
        </p>
        <div className={styles.grid}>
          {moments.map((moment, index) => (
            <figure
              key={moment.title}
              className={styles.moment}
              data-width={moment.width}
              data-reveal
              data-reveal-delay={index % 2 === 1 ? 1 : undefined}
            >
              <Image
                src={moment.image}
                alt={moment.alt}
                fill
                sizes={moment.width === "wide" ? "(max-width: 860px) 100vw, 720px" : "(max-width: 860px) 100vw, 880px"}
                className={styles.image}
                style={moment.objectPosition ? { objectPosition: moment.objectPosition } : undefined}
              />
              <figcaption className={styles.caption}>
                <b>{moment.title}</b>
                <span>{moment.caption}</span>
              </figcaption>
            </figure>
          ))}
        </div>
      </div>
    </section>
  );
}
