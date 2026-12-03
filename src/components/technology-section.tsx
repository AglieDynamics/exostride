"use client";

import Image, { type StaticImageData } from "next/image";
import { useEffect, useRef, useState } from "react";
import driveUnitCloseup from "@/assets/images/drive-unit-closeup.jpg";
import driveUnit from "@/assets/images/drive-unit.jpg";
import foldedInBackpack from "@/assets/images/folded-in-backpack.jpg";
import stoneSteps from "@/assets/images/stone-steps.jpg";
import styles from "./technology-section.module.css";

interface Feature {
  label: string;
  kicker: string;
  title: string;
  body: string;
  facts: readonly { value: string; label: string }[];
  image: StaticImageData;
  alt: string;
  /** Product shots on white are letterboxed rather than cropped. */
  contain?: { stage: boolean; inline: boolean };
}

const features: readonly Feature[] = [
  {
    label: "StrideMind AI",
    kicker: "01 — StrideMind™ AI",
    title: "It learns how you move.",
    body: "Three 9-axis motion sensors track your hips and thighs. StrideMind reads them a thousand times a second, recognises how you are moving and adjusts assistance before your next step lands.",
    facts: [
      { value: "1,000 Hz", label: "gait sensing" },
      { value: "< 20 ms", label: "assist response" },
      { value: "5", label: "motion types recognised" },
      { value: "OTA", label: "updates that keep improving the model" },
    ],
    image: driveUnit,
    alt: "ExoStride drive unit with orange glow",
  },
  {
    label: "Precision drive",
    kicker: "02 — Precision drive",
    title: "Power where your body needs it.",
    body: "Dual hip motors deliver smooth, quiet torque through carbon-composite struts. Pick a mode, fine-tune the level, and the system handles the rest.",
    facts: [
      { value: "18 N·m", label: "peak torque (Plus)" },
      { value: "15", label: "assist levels" },
      { value: "4 modes", label: "Everyday, Trail, Fitness, Sport" },
    ],
    image: driveUnitCloseup,
    alt: "Close-up of the ExoStride buckle and drive unit",
    contain: { stage: false, inline: true },
  },
  {
    label: "Fall-aware safety",
    kicker: "03 — Fall-aware safety",
    title: "Steady on every step.",
    body: "When StrideMind detects a stumble or an unusual gait pattern, it eases assistance off within milliseconds so you stay in control. Downhill and stair modes reduce load on the knees.",
    facts: [
      { value: "~13 kg", label: "perceived load relief (target)" },
      { value: "up to 18%", label: "energy saving (target)" },
      { value: "IP54", label: "rain and dust resistant" },
    ],
    image: stoneSteps,
    alt: "Woman climbing coastal stone steps wearing the exoskeleton",
  },
  {
    label: "Pack and go",
    kicker: "04 — Pack and go",
    title: "Folds into your daypack.",
    body: "The T-1000 folds to the size of a water bottle pouch and charges over USB-C in about two hours. Take it on the plane, the bus, or the trail.",
    facts: [
      { value: "320 mm", label: "folded length" },
      { value: "~2 h", label: "USB-C PD fast charge" },
      { value: "−15 to 45 °C", label: "operating range" },
    ],
    image: foldedInBackpack,
    alt: "Folded ExoStride inside an open backpack",
    contain: { stage: true, inline: true },
  },
];

export function TechnologySection() {
  const [activeIndex, setActiveIndex] = useState(0);
  const featureRefs = useRef<(HTMLElement | null)[]>([]);

  useEffect(() => {
    const indexByElement = new Map<Element, number>();
    featureRefs.current.forEach((element, index) => {
      if (element) indexByElement.set(element, index);
    });

    // A feature becomes active when it crosses a thin band in the middle of the viewport.
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          const index = indexByElement.get(entry.target);
          if (entry.isIntersecting && index !== undefined) setActiveIndex(index);
        }
      },
      { rootMargin: "-45% 0px -45% 0px" },
    );

    indexByElement.forEach((_, element) => observer.observe(element));
    return () => observer.disconnect();
  }, []);

  return (
    <section id="technology" className={`section ${styles.section}`}>
      <div className={`container ${styles.grid}`}>
        <div className={styles.stage} aria-hidden="true">
          {features.map((feature, index) => (
            <Image
              key={feature.label}
              src={feature.image}
              alt=""
              fill
              sizes="(max-width: 1240px) 100vw, 1280px"
              className={styles.stageImage}
              data-active={index === activeIndex || undefined}
              data-contain={feature.contain?.stage || undefined}
            />
          ))}
          <div className={styles.hud}>
            <span>{features[activeIndex].label}</span>
            <span className={styles.dots}>
              {features.map((feature, index) => (
                <i key={feature.label} data-active={index === activeIndex || undefined} />
              ))}
            </span>
          </div>
        </div>

        <div>
          <div className={styles.intro}>
            <span className="eyebrow">Technology</span>
            <h2>Intelligence you wear.</h2>
            <p className="lead">
              Advanced AI, precision robotics and human-centred engineering, packed into a belt that weighs less
              than a laptop.
            </p>
          </div>

          {features.map((feature, index) => (
            <article
              key={feature.label}
              ref={(element) => {
                featureRefs.current[index] = element;
              }}
              className={styles.feature}
              data-active={index === activeIndex || undefined}
            >
              <div className={styles.inlineImage} data-contain={feature.contain?.inline || undefined}>
                <Image src={feature.image} alt={feature.alt} fill sizes="100vw" />
              </div>
              <span className={styles.kicker}>{feature.kicker}</span>
              <h3 className={styles.title}>{feature.title}</h3>
              <p className={styles.body}>{feature.body}</p>
              <ul className={styles.facts}>
                {feature.facts.map((fact) => (
                  <li key={fact.label}>
                    <b>{fact.value}</b>
                    {fact.label}
                  </li>
                ))}
              </ul>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
