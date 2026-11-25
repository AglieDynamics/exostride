import Image, { type StaticImageData } from "next/image";
import exoOsDashboard from "@/assets/images/exo-os-dashboard.jpg";
import trailRunner from "@/assets/images/trail-runner.jpg";
import warehouseLift from "@/assets/images/warehouse-lift.jpg";
import { ArrowRightIcon } from "./arrow-icon";
import styles from "./platform-section.module.css";

interface PathTile {
  href: string;
  tag: string;
  title: string;
  body: string;
  cta: string;
  image: StaticImageData;
  alt: string;
  objectPosition?: string;
  /** Moves the tag to the right edge when the photo's subject sits on the left. */
  tagAtEnd?: boolean;
  sizes: string;
}

const tiles: readonly PathTile[] = [
  {
    href: "#t1000",
    tag: "For you",
    title: "T-1000 Series",
    body: "Personal hip assist for hiking, running, city walking and staying active for longer.",
    cta: "See the specs",
    image: trailRunner,
    alt: "Trail runner wearing the ExoStride exoskeleton on a misty ridge at dawn",
    sizes: "(max-width: 1024px) 100vw, 480px",
  },
  {
    href: "#business",
    tag: "For business",
    title: "Exo-as-a-Service",
    body: "Assessed, fitted, trained and supported fleets on a monthly subscription.",
    cta: "How pilots work",
    image: warehouseLift,
    alt: "Warehouse associate lifting a box while wearing an ExoStride exoskeleton",
    objectPosition: "40% center",
    sizes: "(max-width: 560px) 100vw, (max-width: 1024px) 50vw, 400px",
  },
  {
    href: "#exo-os",
    tag: "Software",
    title: "Exo OS",
    body: "Fleet management, AI ergonomics and outcome reporting across any device brand.",
    cta: "Explore Exo OS",
    image: exoOsDashboard,
    alt: "Exo OS fleet dashboard floating above a laptop",
    objectPosition: "30% center",
    tagAtEnd: true,
    sizes: "(max-width: 560px) 100vw, (max-width: 1024px) 50vw, 400px",
  },
];

export function PlatformSection() {
  return (
    <section className="section">
      <div className="container">
        <span className="eyebrow" data-reveal>
          One platform, three ways in
        </span>
        <h2 data-reveal>
          Built for people.
          <br />
          Run like a service.
        </h2>
        <p className="lead" data-reveal>
          ExoStride starts with the wearable and grows into the intelligence behind it. Choose the path that fits
          you or your team.
        </p>
        <div className={styles.tiles}>
          {tiles.map((tile, index) => (
            <a key={tile.href} href={tile.href} className={styles.tile} data-reveal data-reveal-delay={index || undefined}>
              <Image
                src={tile.image}
                alt={tile.alt}
                fill
                sizes={tile.sizes}
                className={styles.image}
                style={tile.objectPosition ? { objectPosition: tile.objectPosition } : undefined}
              />
              <span className={styles.tag} data-at-end={tile.tagAtEnd || undefined}>
                {tile.tag}
              </span>
              <h3 className={styles.title}>{tile.title}</h3>
              <p className={styles.body}>{tile.body}</p>
              <span className={styles.go}>
                {tile.cta} <ArrowRightIcon />
              </span>
            </a>
          ))}
        </div>
      </div>
    </section>
  );
}
