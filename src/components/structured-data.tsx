import driveUnitCloseup from "@/assets/images/drive-unit-closeup.jpg";
import trailHiker from "@/assets/images/trail-hiker.jpg";
import { faq } from "@/content/faq";
import { site } from "@/content/site";
import { teamMembers } from "@/content/team";

const organizationId = `${site.url}/#org`;

const structuredData = [
  {
    "@context": "https://schema.org",
    "@type": "Organization",
    "@id": organizationId,
    name: site.name,
    url: `${site.url}/`,
    logo: `${site.url}/icon.png`,
    slogan: site.slogan,
    contactPoint: [
      {
        "@type": "ContactPoint",
        contactType: "sales",
        email: site.email.sales,
        areaServed: ["AE", "SA", "QA", "KW", "BH", "OM", "RS", "HR", "BA", "ME", "MK", "AL", "HK", "SG"],
      },
      { "@type": "ContactPoint", contactType: "partnerships", email: site.email.partners },
    ],
    employee: teamMembers.map((member) => ({
      "@type": "Person",
      name: member.name,
      jobTitle: member.role,
      image: `${site.url}${member.photo.src}`,
    })),
  },
  {
    "@context": "https://schema.org",
    "@type": "WebSite",
    name: site.name,
    url: `${site.url}/`,
    publisher: { "@id": organizationId },
  },
  {
    "@context": "https://schema.org",
    "@type": "Product",
    name: "ExoStride T-1000 Series",
    brand: { "@type": "Brand", name: site.name },
    category: "Wearable exoskeleton",
    image: [`${site.url}${driveUnitCloseup.src}`, `${site.url}${trailHiker.src}`],
    description:
      "AI-powered hip exoskeleton with StrideMind gait sensing at 1,000 Hz, up to 18 N·m peak assist torque and up to 8 hours runtime (T-1000 Plus). Preliminary design targets.",
    additionalProperty: [
      { "@type": "PropertyValue", name: "Net weight", value: "1.7 kg" },
      { "@type": "PropertyValue", name: "Weight with battery", value: "2.0 kg (T-1000), 2.3 kg (T-1000 Plus)" },
      { "@type": "PropertyValue", name: "Peak assist torque", value: "13–18 N·m" },
      { "@type": "PropertyValue", name: "Runtime", value: "4–8 h" },
      { "@type": "PropertyValue", name: "Protection", value: "IP54" },
    ],
  },
  {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: faq.map(({ question, answer }) => ({
      "@type": "Question",
      name: question,
      acceptedAnswer: { "@type": "Answer", text: answer },
    })),
  },
];

export function StructuredData() {
  return (
    <script
      type="application/ld+json"
      // Escape "<" so the JSON can never close the script tag early.
      dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData).replace(/</g, "\\u003c") }}
    />
  );
}
