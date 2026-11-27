import type { StaticImageData } from "next/image";
import type { ReactNode } from "react";
import miroslavVajda from "@/assets/images/team-miroslav-vajda.jpg";
import nikolaMandic from "@/assets/images/team-nikola-mandic.jpg";
import paulLalovich from "@/assets/images/team-paul-lalovich.jpg";
import philippKishkovarov from "@/assets/images/team-philipp-kishkovarov.jpg";
import sasaCimbal from "@/assets/images/team-sasa-cimbal.jpg";
import srdjanVukmirovic from "@/assets/images/team-srdjan-vukmirovic.jpg";

export interface TeamMember {
  name: string;
  role: string;
  photo: StaticImageData;
  summary: string;
  /** Paragraphs shown under "Read full bio". */
  fullBio: readonly ReactNode[];
}

export const teamMembers: readonly TeamMember[] = [
  {
    name: "Paul Lalovich, PhD",
    role: "Founding Director & Principal Architect, ANDRA Method",
    photo: paulLalovich,
    summary:
      "Paul Lalovich is Managing Partner at Agile Dynamics, where he leads the Organizational Effectiveness and Strategy Execution practice, and Founding Director of the AXION Technology Foundation, where he is principal architect of ANDRA, the AI-Native Dual-Running Architecture — a licensed method for running blockchain and trusted AI safely inside regulated institutions across the GCC, Asia-Pacific, and Latin America. He advises boards and sovereign entities on AI-era operating models, and his research now extends into robotics and human-machine systems as co-architect of the ExoStride T-1000 hip exoskeleton's enterprise operating model.",
    fullBio: [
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
      </>,
    ],
  },
  {
    name: "Sasa Cimbal",
    role: "Researcher, AI & Robotics Talent Systems",
    photo: sasaCimbal,
    summary:
      "Sasa Cimbal is a Partner in Agile Dynamics' Talent and Culture Practice and Chief Talent Officer, and a researcher at the AXION Technology Foundation, where his work sits at the intersection of AI-enabled talent systems, robotics deployment, and the human factors that decide whether new technology actually sticks inside regulated institutions. He is also founder of HeadHunte.rs, sourcing technology, life-science, and executive talent across emerging markets, Europe, North America, and the Middle East and Africa.",
    fullBio: [
      "His research focus is the people layer of physical-AI adoption — the assessment, readiness, and change architecture that determines whether an exoskeleton fleet, an AI agent, or a copilot gets worn, trusted, and used on a real shift. This connects directly to ExoStride's ergonomic-assessment-to-fleet-subscription model and to AXION's ANDRA deployments, where workforce transition is engineered rather than assumed. Drawing on Agile Dynamics' people control-plane framework — capability profiles, readiness indicators, and AI-era role architecture — he studies how organizations build the benches that let robotics and agentic workflows scale without losing the institutional knowledge that makes them work. Based in Serbia, a Western Balkans and Central Europe hub at the centre of ExoStride's target markets, he holds background training in civil engineering/land surveying and sports management, and speaks English, Serbian, and Croatian.",
    ],
  },
  {
    name: "Nikola Mandić",
    role: "Researcher, Trusted AI, Blockchain & Robotics Infrastructure",
    photo: nikolaMandic,
    summary:
      "Nikola Mandić is a Technology Architect and Web3 Advisor at Agile Dynamics and a researcher at the AXION Technology Foundation, leading AI, blockchain strategy, and digital-sovereignty initiatives. His research sits on AXION's Trusted AI and Blockchain & Tokenization pillars — explainable AI, model governance, secure automation, real-world asset tokenization, and programmable compliance — the same infrastructure that underpins physical-AI and robotics systems where data integrity, provenance, and autonomous decision authority must be provable to a regulator.",
    fullBio: [
      "At AXION he works within the ANDRA framework, where every production AI agent climbs authority bands earned by evidence and carries a signed Agent Authority Card naming its principal, permitted actions, escalation triggers, and kill-switch owner — governance architecture directly applicable to ExoStride's StrideMind™ gait-sensing AI and its fall-aware, millisecond-response safety logic, and to Exo OS's outcome-data and privacy commitments across GDPR, UAE PDPL, and Hong Kong PDPO. At Agile Dynamics he has architected digital-sovereignty and sovereign-banking solutions and designed quantum-resistant blockchain systems for Abu Dhabi's government, experience that supports secure, tamper-evident handling of worker and fleet data at scale. An early investor in the Sui Foundation and a Polkadot Ambassador, he works where traditional finance meets digital assets and where autonomous systems meet institutional trust.",
    ],
  },
  {
    name: "Professor Srdjan Vukmirovic, PhD",
    role: "AI, Blockchain & Distributed Systems",
    photo: srdjanVukmirovic,
    summary:
      "Professor Srdjan Vukmirovic is a Full Professor at the Faculty of Technical Sciences, University of Novi Sad, where he teaches Cloud Computing, AI, and Blockchain, and a Senior Research Fellow at the AXION Technology Foundation, where his work anchors the AI & Critical Infrastructure research stream. At Agile Dynamics he advises on AI and blockchain architecture, bringing a rare combination of deep academic research and serial venture-building experience to the ecosystem's technology layers.",
    fullBio: [
      "His research spans the exact disciplines the ecosystem depends on: zero-knowledge proofs in blockchain (a 2022 paper that has become a reference point for privacy-preserving verification), neural-network-based forecasting and optimization for critical infrastructure, and distributed systems architecture for smart grids and utility management. He has published extensively on AI applications for energy systems, workflow scheduling, and load forecasting — work that underpins the kind of sovereign-grade, quantum-resistant infrastructure Nikola Mandić architects for Abu Dhabi and that AXION's Blockchain & Tokenization pillar commercializes. Beyond academia, he is a co-founder and CTO of Machine Can See (computer vision) and has held technical leadership roles across multiple AI and cloud ventures, giving him firsthand experience translating research into deployable systems. For ExoStride, his expertise in critical-infrastructure reliability and AI model governance maps directly onto the safety architecture of the T-1000: gait-sensing AI that must perform deterministically, fail safely, and remain auditable across every stride.",
    ],
  },
  {
    name: "Philipp Kishkovarov",
    role: "Principal Solution Architect, Cloud & AI Architecture",
    photo: philippKishkovarov,
    summary:
      "Philipp Kishkovarov is a Principal at Agile Dynamics, leading solution architecture across cloud infrastructure, AI integration, and Web3 platform engineering. He is Co-Founder and CTO of SyntheticEquity.io, the blockchain-powered performance-incentive platform anchoring the ecosystem's alignment layer, and a named technical lead on Agile Dynamics' quantum-resistant blockchain program for Abu Dhabi's government.",
    fullBio: [
      "His work sits at the cloud-and-AI architecture seam connecting the ecosystem's layers. At SyntheticEquity he built the tokenized equity infrastructure that automates vesting, performance gates, and distribution logic on-chain — the mechanism letting AgileBio Tech, AXION, and ExoStride reward contributors without exporting cash or control. For ExoStride, his platform engineering background maps onto Exo OS, the vendor-neutral fleet management, AI ergonomics scoring, and outcome-reporting layer that turns every shift into evidence. His published work with Paul Lalovich on the true cost structure of government AI — showing 80–85% of implementation cost sits in data, integration, and governance rather than the model — is the architecture thesis the ecosystem runs on.",
      "Previously CTO at Eqvista, where he scaled cap-table and shareholder-record systems with blockchain integration, he brings cloud architecture, AI integration, and tokenized-platform delivery together as the ecosystem's principal solution architect — turning ANDRA's method into running, auditable, production-grade systems.",
    ],
  },
  {
    name: "Miroslav Vajda",
    role: "Cybersecurity & Critical Infrastructure",
    photo: miroslavVajda,
    summary:
      "Miroslav Vajda is a cybersecurity executive and the CEO of DARSOC, a Serbia-based managed security services provider he founded in 2025, and advises Agile Dynamics on cybersecurity and risk architecture for AI-era operating models. His work sits at the intersection of AI-driven threat detection, endpoint security, and critical infrastructure protection — the same operational layer that determines whether a robotics fleet, an autonomous agent, or a sovereign blockchain deployment can be trusted in production.",
    fullBio: [
      "At DARSOC, he has built a proactive MSSP practice that scaled managed endpoint devices 15 times in a single month by adopting AI-powered security operations, using machine-driven insights for rapid incident resolution across Serbia and the wider region. That operational experience translates directly into the ecosystem's physical-AI agenda: ExoStride's StrideMind™ gait-sensing AI and fleet data require the same endpoint hardening, anomaly detection, and incident-response discipline that DARSOC delivers to enterprise clients, while AXION's Trusted AI pillar needs real-world security operators who understand how regulated institutions actually defend their systems. His work reinforces the ecosystem's core conviction that AI governance without cybersecurity is architecture on paper.",
    ],
  },
];
