export interface ContactLink {
  id: string;
  label: string;
  value: string;
  href: string;
}

export const EMAIL = "mailtoumet@gmail.com";

export const CONTACT_LINKS: ContactLink[] = [
  { id: "email", label: "Email", value: EMAIL, href: `mailto:${EMAIL}` },
  {
    id: "behance",
    label: "Behance",
    value: "behance.net/iamumetale",
    href: "https://www.behance.net/iamumetale",
  },
  {
    id: "linkedin",
    label: "LinkedIn",
    value: "linkedin.com/in/iamumetale",
    href: "https://linkedin.com/in/iamumetale",
  },
  { id: "medium", label: "Medium", value: "medium.com/@iamumetale", href: "https://medium.com/@iamumetale" },
];
