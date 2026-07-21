import type {
  NavLink,
  Service,
  OldWayItem,
  NewWayItem,
  TeamMember,
  PricingFeature,
} from "@/types";

export const NAV_LINKS: NavLink[] = [
  { label: "Services", href: "#services" },
  { label: "Results", href: "#results" },
  { label: "Pricing", href: "#pricing" },
  { label: "Contact", href: "#contact" },
];

export const SERVICES: Service[] = [
  {
    title: "E-COMMERCE",
    description:
      "Real-time component compatibility logic. Matches GPUs to motherboards via hardware-logic API to eliminate return logistics.",
    badge: "0.4s Query",
    badgeSub: "LATENCY METRIC",
  },
  {
    title: "AI BUILDERS",
    description:
      "Natural language chat-to-spec engine. Converts \"I want to play Cyberpunk at 4K\" into a validated bill of materials.",
    badge: "94% Conv.",
    badgeSub: "EFFICIENCY GAIN",
  },
  {
    title: "SEO SYNC",
    description:
      "Automated structured data injection for every SKU. Dynamic SERP results reflecting real-time inventory levels.",
    badge: "+210% Reach",
    badgeSub: "INBOUND TRAFFIC",
  },
];

export const OLD_WAY_ITEMS: OldWayItem[] = [
  {
    title: "MANUAL BOOKKEEPING",
    description: "WRITING STOCK IN BOOKS AND COUNTING MANUALLY",
  },
  {
    title: "WAITING FOR WALK-INS",
    description: "BUSINESS ONLY HAPPENS WHEN PEOPLE VISIT THE SHOP",
  },
  {
    title: "COMPATIBILITY GUESSWORK",
    description: "MANUALLY CHECKING IF A CPU FITS A MOTHERBOARD",
  },
];

export const NEW_WAY_ITEMS: NewWayItem[] = [
  {
    title: "AUTO STOCK SYNC",
    description: "STOCK UPDATES ON YOUR SITE AS SOON AS YOU SELL",
  },
  {
    title: "NATIONAL SHIPPING",
    description: "GET ORDERS FROM ALL OVER INDIA AND SHIP EASILY",
  },
  {
    title: "SMART VALIDATOR",
    description: "SITE AUTOMATICALLY BLOCKS WRONG PART COMBINATIONS",
  },
];

export const TEAM_MEMBERS: TeamMember[] = [
  {
    name: "VIKRAM SINGH",
    role: "SYSTEMS ARCHITECT",
    bio: "Vikram leads the core infrastructure team. He ensures your digital storefront is secure, lightning-fast, and scalable.",
    imageSrc: "/images/vikram.jpg",
  },
  {
    name: "ANANYA IYER",
    role: "DESIGN LEAD",
    bio: "Ananya oversees the visual language of Orbit, ensuring every project meets our premium agency standards.",
    imageSrc: "/images/ananya.jpg",
  },
];

export const PRICING_FEATURES: PricingFeature[] = [
  {
    label: "SYSTEM SETUP",
    small: "CORE BUILD",
    growth: "CUSTOM ENTERPRISE",
    growthHighlight: true,
  },
  {
    label: "AI INTEGRATION",
    small: "BASIC NODE",
    growth: "ADVANCED AGENTS",
    growthHighlight: false,
  },
  {
    label: "SYNC FREQUENCY",
    small: "15 MIN SYNC",
    growth: "INSTANT HEARTBEAT",
    growthHighlight: false,
  },
];
