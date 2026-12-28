import type { LucideIcon } from "lucide-react";
import {
  Landmark,
  ShoppingBag,
  Store,
  Stethoscope,
} from "lucide-react";

export type ProjectId = "aarogya" | "sahilimit" | "uselo" | "local";

export interface Project {
  id: ProjectId;
  name: string;
  /** Short one-line descriptor under the name */
  tagline: string;
  /** Small pill shown top-right of the card */
  tag: string;
  icon: LucideIcon;
  /** What real business problem the build solved */
  problem: string;
  tech: string[];
  delivery: string;
  /** Optional crisp highlight chips shown in the drawer */
  highlights?: string[];
  /** Optional live demo / panel links, always opened in a new tab */
  links?: Array<{ label: string; href: string }>;
  /** Pre-filled WhatsApp message for the "Want Something Similar?" CTA */
  ctaMessage: string;
}

export const PROJECTS: Project[] = [
  {
    id: "aarogya",
    name: "Aarogya Dental & Implant Studio",
    tagline: "Clinic Web App & Admin Console",
    tag: "Healthcare SaaS Demo · Live",
    icon: Stethoscope,
    problem:
      "A high-conversion spatial clinic platform built for Nagpur dental & specialty clinics featuring a 3-language Maharashtra compliance rate card (English, Marathi, Hindi) with printable QR standee, interactive 0% EMI cost estimator, live queue display, instant WhatsApp booking, and a synced clinic admin console.",
    tech: [
      "Next.js",
      "i18n EN · MR · HI",
      "QR Standee",
      "WhatsApp API",
      "Admin Console",
    ],
    delivery: "Live",
    highlights: [
      "Spatial Dark / Light UI",
      "3-Language Rate Card + QR Standee",
      "0% EMI Simulator & WhatsApp Booking",
      "Live-Synced /admin Console",
    ],
    links: [
      { label: "View Live Demo", href: "https://clinic.softwarepro.online" },
      {
        label: "Explore Admin Panel",
        href: "https://clinic.softwarepro.online/admin",
      },
    ],
    ctaMessage:
      "Hi Software Pro — I want a clinic web app + admin console like Aarogya Dental & Implant Studio.",
  },
  {
    id: "sahilimit",
    name: "SahiLimit",
    tagline: "Fintech Advisory Platform & Partner App",
    tag: "Web + Flutter App",
    icon: Landmark,
    problem:
      "Credit-card applications get lost in a maze of middlemen. SahiLimit points users straight to 8 live bank partners with instant pre-eligibility checks — zero processing fees and no data reselling.",
    tech: ["Next.js", "TypeScript", "Flutter", "FusionCharts", "Firebase Analytics"],
    delivery: "10 days",
    ctaMessage:
      "Hi Software Pro — I want a fintech / advisory platform like SahiLimit (web + Flutter app).",
  },
  {
    id: "uselo",
    name: "UseLo",
    tagline: "Shop & Rental Khata Micro-SaaS",
    tag: "SaaS Product",
    icon: ShoppingBag,
    problem:
      "Local camera, ethnic-wear and audio rental shops still run on paper khata. UseLo digitizes the 24-hour rental cycle: condition photos, auto-masked ID checks, deposits held, and one-tap WhatsApp PDF bills.",
    tech: ["Next.js", "Firebase", "Flutter (Android)", "WhatsApp Business API"],
    delivery: "14 days",
    ctaMessage:
      "Hi Software Pro — I want a shop & rental khata micro-SaaS like UseLo.",
  },
  {
    id: "local",
    name: "Local Business Fast-Track Demos",
    tagline: "Same-day lead-gen sites for clinics, builders & coaches",
    tag: "Lead-Gen Sites",
    icon: Store,
    problem:
      "Dental clinics, real-estate brokers and coaches need a credible presence that turns visitors into booked appointments — not just a brochure page. One proven layout, re-skinned per industry in days.",
    tech: ["Next.js", "WhatsApp CTA", "Google Business API", "SEO Core"],
    delivery: "5 days",
    ctaMessage:
      "Hi Software Pro — I want a fast local lead-gen site like your dental / real-estate / coaching demos.",
  },
];

export const PROJECT_MAP: Record<ProjectId, Project> = Object.fromEntries(
  PROJECTS.map((p) => [p.id, p]),
) as Record<ProjectId, Project>;
