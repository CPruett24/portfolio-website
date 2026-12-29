import { siteConfig } from "@/config/site";

export const contact = {
  title: "Let's Build Something Great Together",

  description:
    "I'm seeking full-time roles in software engineering, systems engineering, artificial intelligence and machine learning, and cybersecurity.",

  availability: "Open to Full-Time Software, Systems, AI/ML, and Cybersecurity Roles",

  links: [
    {
      title: "Email",
      value: siteConfig.email,
      href: `mailto:${siteConfig.email}`,
    },
    {
      title: "GitHub",
      value: "github.com/CPruett24",
      href: siteConfig.github,
    },
    {
      title: "LinkedIn",
      value: "Connect with me",
      href: siteConfig.linkedin,
    },
    {
      title: "Portfolio",
      value: "chandlerpruett.com",
      href: siteConfig.portfolio,
    },
  ],
};
