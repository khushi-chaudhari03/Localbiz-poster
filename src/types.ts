export interface PosterRequest {
  businessName: string;
  businessType: string; // "salon" | "food" | "retail" | "fitness" | "service" | "other"
  rawServices: string;
  language: string; // "English" | "Spanish" | "French" | "Bilingual (EN/ES)" | etc.
  themeVibe: string; // "minimalist" | "cozy" | "neon" | "luxury" | "retro"
  customObjective?: string;
}

export interface ServiceItem {
  category?: string;
  name: string;
  price: string;
  description: string;
}

export interface PosterResponse {
  headline: string;
  subheadline: string;
  servicesCard: ServiceItem[];
  cta: string;
  contactInfoPlaceholder: string;
  marketingNotes: string;
  visualDesignProfile: {
    vibeName: string;
    primaryColor: string; // Tailwind tint (e.g., "emerald", "amber", "rose")
    backgroundColor: string; // Tailwind background (e.g., "bg-zinc-950", "bg-stone-50")
    textColor: string; // Tailwind text color (e.g., "text-zinc-100", "text-stone-900")
    accentColor: string; // Tailwind accent (e.g., "indigo", "rose", "emerald")
    fontFamily: "sans" | "serif" | "mono";
    layoutPattern: "centered" | "split" | "bento";
  };
}
