import { phoneDisplay, siteConfig } from "@/config/site";

export interface FaqItem {
  id: string;
  index: string;
  question: string;
  answer: string;
}

export const FAQ_ITEMS: readonly FaqItem[] = [
  {
    id: "advance-rule",
    index: "01",
    question: "How does the 50% advance payment rule work?",
    answer:
      "You pay nothing until you review and approve the free sample demo. Once the scope and estimate are locked, a 50% advance starts the build. The remaining 50% is due only when your finished website or app is verified and ready to go live.",
  },
  {
    id: "ownership",
    index: "02",
    question: "Who owns the domain name and hosting?",
    answer:
      "You do — 100% from day one. We register the domain and set up hosting directly under your name and account, billed at actual provider cost with zero hidden markups and zero vendor lock-in.",
  },
  {
    id: "timeline",
    index: "03",
    question: "How is a 3–5 day delivery timeline realistic?",
    answer:
      "Once the estimate is signed and your basic business details are shared, standard 5-page business websites launch in roughly 3 days and e-commerce or catalog stores in roughly 5 days. Custom billing or SaaS web apps typically take around 10 days, built on clean, proven architecture tuned for Indian mobile networks.",
  },
  {
    id: "nagpur-support",
    index: "04",
    question: "What does Nagpur direct support cover after launch?",
    answer: `You speak directly with our team in ${siteConfig.city} via WhatsApp or phone (${phoneDisplay}) — no ticket queues or call centers. Post-launch guidance, quick text or image adjustments, and priority fixes are handled straight on WhatsApp, with an optional monthly maintenance plan for ongoing backups and uptime monitoring.`,
  },
];
