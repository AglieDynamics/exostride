"use client";

import Image from "next/image";
import { useState } from "react";
import { teamMembers } from "@/content/team";
import styles from "./team-section.module.css";

export function TeamMembers() {
  // All bios open and close together so the cards keep an even height.
  const [biosOpen, setBiosOpen] = useState(false);

  return (
    <div className={styles.grid}>
      {teamMembers.map((member, index) => (
        <article
          key={member.name}
          className={styles.person}
          data-reveal
          // Stagger by column so each row of three fades in left to right.
          data-reveal-delay={index % 3 || undefined}
        >
          <div className={styles.header}>
            <Image
              src={member.photo}
              alt={`Portrait of ${member.name}`}
              width={96}
              height={96}
              className={styles.photo}
            />
            <div>
              <h3 className={styles.name}>{member.name}</h3>
              <p className={styles.role}>{member.role}</p>
            </div>
          </div>
          <p className={styles.summary}>{member.summary}</p>
          <details
            className={styles.bio}
            open={biosOpen}
            onToggle={(event) => setBiosOpen(event.currentTarget.open)}
          >
            <summary>
              Read full bio<span className="sr-only"> of {member.name}</span>
            </summary>
            {member.fullBio.map((paragraph, paragraphIndex) => (
              <p key={paragraphIndex}>{paragraph}</p>
            ))}
          </details>
        </article>
      ))}
    </div>
  );
}
