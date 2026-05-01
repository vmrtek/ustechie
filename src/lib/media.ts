import { siteImages } from "@/lib/site-images";

export type MediaItem = {
  src: string;
  alt: string;
  caption?: string;
};

/** Executive / operations imagery — no on-image text, enterprise tone */
export const heroShowcase: MediaItem = {
  src: siteImages.officeAnalytics,
  alt: "Senior leaders reviewing operational data across multiple displays in a secure control environment",
};

/** Editorial gallery: meetings, collaboration, infrastructure abstraction */
export const galleryGrid: MediaItem[] = [
  {
    src: siteImages.officeAnalytics,
    alt: "Executive operations center with analytics displays",
    caption: "Executive & operations leadership",
  },
  {
    src: siteImages.teamCollaboration,
    alt: "Cross-functional team in a conference suite reviewing architecture",
    caption: "Architecture & steering forums",
  },
  {
    src: siteImages.boardroom,
    alt: "Board-level briefing in a modern meeting suite",
    caption: "Board and committee readiness",
  },
  {
    src: siteImages.circuitBoard,
    alt: "Abstract infrastructure hardware representing scale platforms",
    caption: "Mission-critical platforms",
  },
];

/** Split narratives — abstract + collaboration */
export const splitShowcase: { title: string; body: string; image: MediaItem }[] = [
  {
    title: "Architecture built for audit and scale",
    body: "We translate business constraints into reference architectures, control objectives, and delivery roadmaps—so engineering decisions align with risk, finance, and regulatory stakeholders from day one.",
    image: {
      src: siteImages.circuitBoard,
      alt: "High-density infrastructure representing global platform scale",
    },
  },
  {
    title: "Delivery integrated with your leadership cadence",
    body: "Joint steering, transparent metrics, and accountable pods across US and European time zones. No black-box phases—executives see progress the same way engineering does.",
    image: {
      src: siteImages.teamCollaboration,
      alt: "Leadership and engineering teams aligned in a planning session",
    },
  },
];

/** Technologies page — same editorial policy */
export const technologyEditorialImages: MediaItem[] = [
  {
    src: siteImages.officeAnalytics,
    alt: "Operations leadership environment",
    caption: "Command visibility",
  },
  {
    src: siteImages.teamCollaboration,
    alt: "Collaborative architecture session",
    caption: "Integrated delivery",
  },
  {
    src: siteImages.boardroom,
    alt: "Executive briefing room",
    caption: "Governance & investment",
  },
  {
    src: siteImages.circuitBoard,
    alt: "Platform infrastructure abstraction",
    caption: "Engineering depth",
  },
];
