export const SITE = {
  name: "Artes de Ilusión",
  host: "artesdeilusion.com",
  url: "https://artesdeilusion.com",
  email: "info@artesdeilusion.com",
} as const;

export const NAV_HREFS = [
  { key: "about", href: "#about" },
  { key: "investments", href: "#investments" },
  { key: "investors", href: "#investors" },
  { key: "contact", href: "/contact" },
] as const;

export const ALLOCATION_WEIGHTS = [
  { key: "ai", weight: 42 },
  { key: "software", weight: 28 },
  { key: "services", weight: 18 },
  { key: "venture", weight: 12 },
] as const;
