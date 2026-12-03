"use client";

import Image from "next/image";
import { useCallback, useEffect, useRef, useState } from "react";
import driveUnit from "@/assets/images/drive-unit.jpg";
import {
  comparisonRows,
  modelDetailRows,
  modelHighlightRows,
  modelOrder,
  sharedSpecRows,
  t1000Models,
  type ModelId,
} from "@/content/t1000";
import { ArrowRightIcon } from "./arrow-icon";
import { ContactLink } from "./contact-intent";
import styles from "./specs-section.module.css";

export function SpecsSection() {
  const [modelId, setModelId] = useState<ModelId>("plus");
  const model = t1000Models[modelId];

  const toggleRef = useRef<HTMLDivElement>(null);
  const pillRef = useRef<HTMLSpanElement>(null);
  const buttonRefs = useRef<Partial<Record<ModelId, HTMLButtonElement | null>>>({});

  // Slides the highlight pill under the selected button; button widths differ, so measure them.
  const positionPill = useCallback(() => {
    const pill = pillRef.current;
    const button = buttonRefs.current[modelId];
    if (!pill || !button) return;
    pill.style.width = `${button.offsetWidth}px`;
    pill.style.transform = `translateX(${button.offsetLeft - pill.offsetLeft}px)`;
  }, [modelId]);

  useEffect(() => {
    positionPill();
    const toggle = toggleRef.current;
    if (!toggle) return;
    // Re-measure when the web fonts swap in or the layout changes size.
    const observer = new ResizeObserver(positionPill);
    observer.observe(toggle);
    return () => observer.disconnect();
  }, [positionPill]);

  return (
    <section id="t1000" className="section surface-light">
      <div className="container">
        <div className={styles.top}>
          <div>
            <span className="eyebrow" data-reveal>
              T-1000 Series
            </span>
            <h2 data-reveal>Two models. One stride.</h2>
            <p className="lead" data-reveal>
              The T-1000 for everyday walking and hiking. The T-1000 Plus for longer days, more torque and Sport
              mode.
            </p>
          </div>
          <div ref={toggleRef} className={styles.toggle} role="group" aria-label="Choose model" data-reveal>
            <span ref={pillRef} className={styles.pill} aria-hidden="true" />
            {modelOrder.map((id) => (
              <button
                key={id}
                ref={(element) => {
                  buttonRefs.current[id] = element;
                }}
                type="button"
                aria-pressed={id === modelId}
                onClick={() => setModelId(id)}
              >
                {t1000Models[id].name}
              </button>
            ))}
          </div>
        </div>

        <div className={styles.body}>
          <div className={styles.image} data-reveal>
            <Image src={driveUnit} alt="ExoStride T-1000 drive unit" fill sizes="(max-width: 1024px) 100vw, 880px" />
          </div>
          <div data-reveal data-reveal-delay="1">
            <p className={styles.model} aria-live="polite">
              Showing <b>{model.name}</b>
            </p>
            {/* Keyed by model so the values fade in again on every switch. */}
            <dl key={modelId} className={styles.highlights}>
              {modelHighlightRows.map((row) => (
                <div key={row.key}>
                  <dt>{row.label}</dt>
                  <dd>
                    {model.measures[row.key].value}
                    <small>{model.measures[row.key].unit}</small>
                  </dd>
                </div>
              ))}
            </dl>
            <dl className={styles.list}>
              {modelDetailRows.map((row) => (
                <div key={row.key}>
                  <dt>{row.label}</dt>
                  <dd key={modelId} className={styles.modelValue}>
                    {model.details[row.key]}
                  </dd>
                </div>
              ))}
              {sharedSpecRows.map((row) => (
                <div key={row.label}>
                  <dt>{row.label}</dt>
                  <dd>{row.value}</dd>
                </div>
              ))}
            </dl>
            <p className={styles.note}>Preliminary design targets. Final specifications will be confirmed at launch.</p>
            <div className={styles.comparison}>
              <table>
                <caption>Both models at a glance</caption>
                <thead>
                  <tr>
                    <th scope="col">Specification</th>
                    {modelOrder.map((id) => (
                      <th key={id} scope="col">
                        {t1000Models[id].name}
                      </th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  {comparisonRows.map((row) => (
                    <tr key={row.label}>
                      <th scope="row">{row.label}</th>
                      {modelOrder.map((id) => (
                        <td key={id}>{row.valueFor(t1000Models[id])}</td>
                      ))}
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
            <div className={styles.cta}>
              <ContactLink intent="reserve" className="btn btn-dark">
                Reserve yours <ArrowRightIcon />
              </ContactLink>
              <span className={styles.price}>Reserve now. Price announced at launch.</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
