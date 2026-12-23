export const contactEmail = "contact@seaforthstrategies.com";
export const instagramUrl = "https://www.instagram.com/SaltXSerendipity";

export const navLinks = [
  { label: "Events", href: "/events" },
  { label: "About", href: "/about" },
  { label: "Partner", href: "/partner" },
];

export function mailto(subject: string, body = "") {
  return `mailto:${contactEmail}?subject=${encodeURIComponent(subject)}${body ? `&body=${encodeURIComponent(body)}` : ""}`;
}
