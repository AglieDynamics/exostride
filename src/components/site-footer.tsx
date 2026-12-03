import Image from "next/image";
import logo from "@/assets/images/exostride-logo.png";
import { site, type NavLink } from "@/content/site";
import styles from "./site-footer.module.css";

const columns: readonly { heading: string; links: readonly NavLink[] }[] = [
  {
    heading: "Product",
    links: [
      { label: "T-1000 Series", href: "#t1000" },
      { label: "StrideMind AI", href: "#technology" },
      { label: "Exo OS", href: "#exo-os" },
      { label: "Robotics Software Factory", href: "#factory" },
    ],
  },
  {
    heading: "Business",
    links: [
      { label: "Exo-as-a-Service", href: "#business" },
      { label: "Pilots", href: "#business" },
      { label: "Partners", href: "#contact" },
    ],
  },
  {
    heading: "Company",
    links: [
      { label: "Insights", href: "#insights" },
      { label: "Team", href: "#team" },
      { label: "White paper", href: site.whitePaperHref, opensInNewTab: true },
      { label: "AXION Technology Foundation", href: site.axionUrl, opensInNewTab: true },
      { label: "Contact", href: "#contact" },
      { label: site.email.sales, href: `mailto:${site.email.sales}` },
    ],
  },
];

export function SiteFooter() {
  return (
    <footer className={styles.footer}>
      <div className="container">
        <div className={styles.columns}>
          <div>
            <Image src={logo} alt="ExoStride" width={139} height={44} className={styles.logo} />
            <p>
              Intelligent wearable systems that combine advanced AI, precision robotics and human-centred
              engineering.
            </p>
          </div>
          {columns.map((column) => (
            <div key={column.heading}>
              <h2 className={styles.heading}>{column.heading}</h2>
              <ul className={styles.links}>
                {column.links.map((link) => (
                  <li key={link.label}>
                    <a href={link.href} {...(link.opensInNewTab && { target: "_blank", rel: "noopener" })}>
                      {link.label}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
        <div className={styles.legal}>
          <p>
            Specifications shown are preliminary design targets and may change before launch. ExoStride T-1000 is
            not a medical device. StrideMind is a trademark of ExoStride.
          </p>
          <span>© 2026 ExoStride · {new URL(site.url).host}</span>
        </div>
      </div>
    </footer>
  );
}
