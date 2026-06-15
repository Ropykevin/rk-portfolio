import type { Metadata } from "next";

export const siteConfig = {
  name: "Ropy Kevin",
  title: "Ropy Kevin | Full Stack Software Engineer",
  description:
    "Full Stack Software Engineer, SaaS Architect, Cloud & DevOps Engineer. I build scalable software systems, SaaS platforms, cloud infrastructure, and digital products.",
  url: "https://ropykevin.dev",
  ogImage: "/og-image.png",
  email: "ropykevin@gmail.com",
  phone: "+254 742 670 714",
  location: "Nairobi, Kenya",
  github: "https://github.com/ropykevin",
  linkedin: "https://linkedin.com/in/ropykevin",
  twitter: "https://x.com/ropykevin",
  resumeUrl: "/resume.pdf",
};

export const metadata: Metadata = {
  metadataBase: new URL(siteConfig.url),
  title: {
    default: siteConfig.title,
    template: `%s | ${siteConfig.name}`,
  },
  description: siteConfig.description,
  keywords: [
    "Ropy Kevin",
    "Full Stack Developer",
    "Software Engineer",
    "SaaS Architect",
    "Cloud Engineer",
    "DevOps",
    "Backend Developer",
    "Nairobi",
    "Kenya",
  ],
  authors: [{ name: siteConfig.name }],
  creator: siteConfig.name,
  openGraph: {
    type: "website",
    locale: "en_US",
    url: siteConfig.url,
    title: siteConfig.title,
    description: siteConfig.description,
    siteName: siteConfig.name,
  },
  twitter: {
    card: "summary_large_image",
    title: siteConfig.title,
    description: siteConfig.description,
    creator: "@ropykevin",
  },
  icons: {
    icon: "/favicon.svg",
  },
  robots: {
    index: true,
    follow: true,
  },
};

export const structuredData = {
  "@context": "https://schema.org",
  "@type": "Person",
  name: "Ropy Kevin",
  jobTitle: "Full Stack Software Engineer",
  url: siteConfig.url,
  email: siteConfig.email,
  address: {
    "@type": "PostalAddress",
    addressLocality: "Nairobi",
    addressCountry: "Kenya",
  },
  sameAs: [siteConfig.github, siteConfig.linkedin, siteConfig.twitter],
  knowsAbout: [
    "Software Engineering",
    "SaaS Development",
    "Cloud Computing",
    "DevOps",
    "Backend Architecture",
  ],
};
