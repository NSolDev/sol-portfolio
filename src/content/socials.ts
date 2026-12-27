import type { Locale } from "./types";

export type SocialIcon = "github" | "linkedin" | "email" | "website" | "link";

export interface Social {
  label: string;
  href: string;
  icon: SocialIcon;
  handle?: string;
}

const links = (emailLabel: string, portfolioLabel: string): Social[] => [
  { label: emailLabel, href: "mailto:nsmcurbalan@gmail.com", icon: "email", handle: "nsmcurbalan@gmail.com" },
  { label: "GitHub", href: "https://github.com/NSolDev", icon: "github", handle: "@NSolDev" },
  { label: "LinkedIn", href: "https://www.linkedin.com/in/natashasolange/", icon: "linkedin", handle: "in/natashasolange" },
  { label: portfolioLabel, href: "https://soletion.github.io/Portfolio/", icon: "website", handle: "soletion.github.io/Portfolio" },
];

export const socialsByLocale: Record<Locale, Social[]> = {
  es: links("Email", "Portfolio"),
  en: links("Email", "Portfolio"),
};
