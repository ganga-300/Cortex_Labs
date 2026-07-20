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
    title: "ONLINE STORE",
    description:
      "A beautiful website for your shop where customers can see your parts, graphics cards, and full PC builds in one place.",
    badge: "National Reach",
    badgeSub: "SELL ACROSS INDIA",
  },
  {
    title: "SALES ASSISTANT",
    description:
      "An AI bot that answers customer questions 24/7. It helps them pick the right parts for their gaming or work needs.",
    badge: "24/7 Support",
    badgeSub: "NEVER MISS A CUSTOMER",
  },
  {
    title: "GOOGLE SEARCH",
    description:
      'We make sure your shop shows up when people search for "PC components near me" or specific graphics cards online.',
    badge: "Top Ranking",
    badgeSub: "GET FOUND MADE EASY",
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
    role: "LEAD DEVELOPER",
    bio: "Vikram leads the team that builds your website. He ensures your store is fast, secure, and always open for business.",
    imageSrc: "/images/vikram.jpg",
  },
  {
    name: "ANANYA IYER",
    role: "DESIGN LEAD",
    bio: "Ananya makes sure your website looks premium and is easy for your customers to use on their phones and computers.",
    imageSrc: "/images/ananya.jpg",
  },
];

export const PRICING_FEATURES: PricingFeature[] = [
  {
    label: "WEBSITE SETUP",
    small: "PROFESSIONAL SITE",
    growth: "CUSTOM PREMIUM SITE",
    growthHighlight: true,
  },
  {
    label: "CUSTOMER CHAT BOT",
    small: "BASIC HELPER",
    growth: "ADVANCED SALES BOT",
    growthHighlight: false,
  },
  {
    label: "STOCK UPDATES",
    small: "DAILY SYNC",
    growth: "INSTANT SYNC",
    growthHighlight: false,
  },
];
