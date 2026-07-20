// Types for TITANIUM.AI landing page

export interface NavLink {
  label: string;
  href: string;
}

export interface Service {
  title: string;
  description: string;
  badge: string;
  badgeSub: string;
}

export interface OldWayItem {
  title: string;
  description: string;
}

export interface NewWayItem {
  title: string;
  description: string;
}

export interface ResultStat {
  value: string;
  label: string;
}

export interface TeamMember {
  name: string;
  role: string;
  bio: string;
  imageSrc: string;
}

export interface PricingFeature {
  label: string;
  small: string;
  growth: string;
  growthHighlight?: boolean;
}

export interface PricingPlan {
  name: string;
  price: string;
  ctaLabel: string;
  isPrimary?: boolean;
}
