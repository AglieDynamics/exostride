"use client";

import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import logo from "@/assets/images/exostride-logo.png";
import { primaryNav } from "@/content/site";
import { useScrolledPast } from "@/hooks/use-scrolled-past";
import { ContactLink } from "./contact-intent";
import styles from "./site-header.module.css";

const solidAfter = () => 40;

export function SiteHeader() {
  const scrolled = useScrolledPast(solidAfter);
  const [menuOpen, setMenuOpen] = useState(false);
  const menuButtonRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    if (!menuOpen) return;
    const closeOnEscape = (event: KeyboardEvent) => {
      if (event.key !== "Escape") return;
      setMenuOpen(false);
      menuButtonRef.current?.focus();
    };
    window.addEventListener("keydown", closeOnEscape);
    return () => window.removeEventListener("keydown", closeOnEscape);
  }, [menuOpen]);

  const closeMenu = () => setMenuOpen(false);

  return (
    <>
      <header className={styles.header} data-solid={scrolled || menuOpen || undefined}>
        <div className={`container ${styles.bar}`}>
          <a href="#top" className={styles.logo} aria-label="ExoStride home">
            <Image src={logo} alt="" width={121} height={38} />
          </a>
          <nav aria-label="Primary">
            <ul className={styles.links}>
              {primaryNav.map((link) => (
                <li key={link.href}>
                  <a
                    href={link.href}
                    {...(link.opensInNewTab && { target: "_blank", rel: "noopener" })}
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </nav>
          <ContactLink intent="demo" className={`btn btn-primary ${styles.cta}`}>
            Book a demo
          </ContactLink>
          <button
            ref={menuButtonRef}
            type="button"
            className={styles.menuButton}
            aria-label={menuOpen ? "Close menu" : "Open menu"}
            aria-expanded={menuOpen}
            aria-controls="mobile-nav"
            onClick={() => setMenuOpen((open) => !open)}
          >
            <span aria-hidden="true" />
          </button>
        </div>
      </header>

      <div id="mobile-nav" className={styles.mobileNav} hidden={!menuOpen}>
        <nav aria-label="Mobile">
          {primaryNav.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className={styles.mobileLink}
              onClick={closeMenu}
              {...(link.opensInNewTab && { target: "_blank", rel: "noopener" })}
            >
              {link.label}
            </a>
          ))}
          <ContactLink intent="demo" className={`btn btn-primary ${styles.mobileCta}`} onClick={closeMenu}>
            Book a demo
          </ContactLink>
        </nav>
      </div>
    </>
  );
}
