export const NAV_LINKS = [
  { label: "Home", href: "/" },
  { label: "Possibilities", href: "/possibilities" },
  { label: "Industries", href: "/industries" },
  { label: "The Seer", href: "/the-seer" },
  { label: "About", href: "/about" },
] as const;

export type NavPage = (typeof NAV_LINKS)[number]["label"];
