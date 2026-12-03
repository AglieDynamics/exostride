export interface FaqEntry {
  question: string;
  answer: string;
}

export const faq: readonly FaqEntry[] = [
  {
    question: "What is the difference between T-1000 and T-1000 Plus?",
    answer:
      "The Plus adds a second battery for about 8 hours of use, raises peak torque from 13 to 18 N·m, and unlocks Sport mode. The standard T-1000 is lighter, at 2.0 kg with its battery (both models weigh 1.7 kg net), and suits daily walking and day hikes.",
  },
  {
    question: "Who is ExoStride for?",
    answer:
      "Hikers, runners and active people who want to go further, older adults who want to stay mobile, and employers whose teams lift, carry or walk for long shifts.",
  },
  {
    question: "Is it a medical device?",
    answer:
      "No. The T-1000 series is a consumer and workplace wellness product. It is not intended to diagnose, treat or rehabilitate any medical condition. Talk to your doctor if you have a health concern.",
  },
  {
    question: "What warranty and trial do you offer?",
    answer:
      "24 months on the drive unit, 12 months on the battery, and a 30-day trial. If it isn't right for you, send it back.",
  },
  {
    question: "How does a business pilot get started?",
    answer:
      "We begin with a short ergonomic risk assessment on site, then agree a paid pilot of 10–25 units over 8–12 weeks with clear KPIs. Book a demo below and we'll take it from there.",
  },
];
