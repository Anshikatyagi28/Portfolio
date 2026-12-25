import { NavItem, SocialLink, Stat } from "@/types";

export const NAV_ITEMS: NavItem[] = [
  { label: "About", href: "#about" },
  { label: "Skills", href: "#skills" },
  { label: "Projects", href: "#projects" },
  { label: "Experience", href: "#experience" },
  { label: "Services", href: "#services" },
  { label: "Contact", href: "#contact" },
];

export const SOCIAL_LINKS: SocialLink[] = [
  {
    platform: "GitHub",
    url: "https://github.com/anshikatyagi28",
    icon: "github",
  },
  {
    platform: "LinkedIn",
    url: "https://www.linkedin.com/in/anshika-tyagi-727475369/",
    icon: "linkedin",
  },
  {
    platform: "Email",
    url: "mailto:anshikatyagi2803@gmail.com",
    icon: "mail",
  },
];

export const STATS: Stat[] = [
  { value: 1, suffix: "", label: "Projects Built" },
  { value: 1, suffix: "", label: "BCA Degree" },
  { value: 5, suffix: "+", label: "Tech Skills" },
  { value: 100, suffix: "%", label: "Eager to Learn" },
];

export const TYPED_STRINGS = [
  "MERN Stack Developer",
  "Frontend Developer",
  "BCA Graduate",
  "Pursuing MCA",
  "React Enthusiast",
  "Aspiring Full Stack Dev",
];

export const EMAILJS_CONFIG = {
  serviceId: process.env.NEXT_PUBLIC_EMAILJS_SERVICE_ID || "YOUR_SERVICE_ID",
  templateId: process.env.NEXT_PUBLIC_EMAILJS_TEMPLATE_ID || "YOUR_TEMPLATE_ID",
  publicKey: process.env.NEXT_PUBLIC_EMAILJS_PUBLIC_KEY || "YOUR_PUBLIC_KEY",
};
