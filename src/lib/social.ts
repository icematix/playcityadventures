/** Official City Adventures profiles, used in the footer and Organization.sameAs. */
export const SOCIAL_PROFILES = [
  { id: "instagram", href: "https://www.instagram.com/playcityadventures.eu/", label: "Instagram" },
  { id: "substack", href: "https://playcityadventures.substack.com", label: "Substack" },
] as const;

export const ORGANIZATION_SAME_AS = [
  "https://www.pinterest.com/smartformkit/",
  "https://www.etsy.com/shop/SmartFormKit",
  "https://smartformkit.wordpress.com",
  "https://www.quora.com/profile/SmartFormKit",
  ...SOCIAL_PROFILES.map((profile) => profile.href),
] as const;
