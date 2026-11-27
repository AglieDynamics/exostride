import type { StaticImageData } from "next/image";
import type { ReactNode } from "react";
import nikolaMandic from "@/assets/images/team-nikola-mandic.jpg";
import paulLalovich from "@/assets/images/team-paul-lalovich.jpg";
import sasaCimbal from "@/assets/images/team-sasa-cimbal.jpg";

export interface TeamMember {
  name: string;
  role: string;
  photo: StaticImageData;
  summary: string;
  fullBio: ReactNode;
}

export const teamMembers: readonly TeamMember[] = [
  {
    name: "Paul Lalovich, PhD",
    role: "Founding Director & Principal Architect, ANDRA Method",
    photo: paulLalovich,
    summary:
      "Paul Lalovich is Managing Partner at Agile Dynamics, where he leads the Organizational Effectiveness and Strategy Execution practice, and Founding Director of the AXION Technology Foundation, where he is principal architect of ANDRA, the AI-Native Dual-Running Architecture — a licensed method for running blockchain and trusted AI safely inside regulated institutions across the GCC, Asia-Pacific, and Latin America. He advises boards and sovereign entities on AI-era operating models, and his research now extends into robotics and human-machine systems as co-architect of the ExoStride T-1000 hip exoskeleton's enterprise operating model.",
    fullBio: (
      <>
        His published work maps directly onto the physical-AI and robotics agenda: he has set out the true cost and
        budget architecture of government AI — showing that 80–85% of implementation cost sits in data,
        integration, and governance rather than the model itself; argued that AI-native organizations win by
        treating talent architecture and business architecture as shared infrastructure; and traced how tokenized
        synthetic equity is rewiring professional-services compensation as AI compresses the billable hour. In
        3x3 Sports he applied the same lens to robotics-adjacent asset economics, showing how scarce, disaggregable
        rights networks create compounding franchise value — the logic underpinning ExoStride&apos;s Exo OS and
        fleet data model. He holds a PhD in Economic Science/Applied Economics, an MSc in Industrial Economics
        Management, and a Postgraduate Diploma in Digital Business from Columbia Business School, and co-authored{" "}
        <cite>From Cubicle to Tribe</cite> (2024).
      </>
    ),
  },
  {
    name: "Sasa Cimbal",
    role: "Researcher, AI & Robotics Talent Systems",
    photo: sasaCimbal,
    summary:
      "Sasa Cimbal is a Partner in Agile Dynamics' Talent and Culture Practice and Chief Talent Officer, and a researcher at the AXION Technology Foundation, where his work sits at the intersection of AI-enabled talent systems, robotics deployment, and the human factors that decide whether new technology actually sticks inside regulated institutions. He is also founder of HeadHunte.rs, sourcing technology, life-science, and executive talent across emerging markets, Europe, North America, and the Middle East and Africa.",
    fullBio:
      "His research focus is the people layer of physical-AI adoption — the assessment, readiness, and change architecture that determines whether an exoskeleton fleet, an AI agent, or a copilot gets worn, trusted, and used on a real shift. This connects directly to ExoStride's ergonomic-assessment-to-fleet-subscription model and to AXION's ANDRA deployments, where workforce transition is engineered rather than assumed. Drawing on Agile Dynamics' people control-plane framework — capability profiles, readiness indicators, and AI-era role architecture — he studies how organizations build the benches that let robotics and agentic workflows scale without losing the institutional knowledge that makes them work. Based in Serbia, a Western Balkans and Central Europe hub at the centre of ExoStride's target markets, he holds background training in civil engineering/land surveying and sports management, and speaks English, Serbian, and Croatian.",
  },
  {
    name: "Nikola Mandić",
    role: "Researcher, Trusted AI, Blockchain & Robotics Infrastructure",
    photo: nikolaMandic,
    summary:
      "Nikola Mandić is a Technology Architect and Web3 Advisor at Agile Dynamics and a researcher at the AXION Technology Foundation, leading AI, blockchain strategy, and digital-sovereignty initiatives. His research sits on AXION's Trusted AI and Blockchain & Tokenization pillars — explainable AI, model governance, secure automation, real-world asset tokenization, and programmable compliance — the same infrastructure that underpins physical-AI and robotics systems where data integrity, provenance, and autonomous decision authority must be provable to a regulator.",
    fullBio:
      "At AXION he works within the ANDRA framework, where every production AI agent climbs authority bands earned by evidence and carries a signed Agent Authority Card naming its principal, permitted actions, escalation triggers, and kill-switch owner — governance architecture directly applicable to ExoStride's StrideMind™ gait-sensing AI and its fall-aware, millisecond-response safety logic, and to Exo OS's outcome-data and privacy commitments across GDPR, UAE PDPL, and Hong Kong PDPO. At Agile Dynamics he has architected digital-sovereignty and sovereign-banking solutions and designed quantum-resistant blockchain systems for Abu Dhabi's government, experience that supports secure, tamper-evident handling of worker and fleet data at scale. An early investor in the Sui Foundation and a Polkadot Ambassador, he works where traditional finance meets digital assets and where autonomous systems meet institutional trust.",
  },
];
