"use client";

import Link from "next/link";
import { Code2, Github, Linkedin, Twitter, Mail, ArrowUp } from "lucide-react";
import { navLinks } from "@/data/portfolio";
import { siteConfig } from "@/lib/constants";
import { Button } from "@/components/ui/button";
import { Separator } from "@/components/ui/separator";

const socialLinks = [
  { href: siteConfig.github, icon: Github, label: "GitHub" },
  { href: siteConfig.linkedin, icon: Linkedin, label: "LinkedIn" },
  { href: siteConfig.twitter, icon: Twitter, label: "X (Twitter)" },
  { href: `mailto:${siteConfig.email}`, icon: Mail, label: "Email" },
];

export function Footer() {
  const scrollToTop = () => window.scrollTo({ top: 0, behavior: "smooth" });

  return (
    <footer className="relative border-t border-border bg-card/50">
      <div className="section-padding pb-8">
        <div className="container-custom">
          <div className="grid gap-12 md:grid-cols-2 lg:grid-cols-4">
            {/* Brand */}
            <div className="space-y-4">
              <Link href="#home" className="flex items-center gap-2">
                <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-gradient-to-br from-primary to-secondary">
                  <Code2 className="h-5 w-5 text-white" />
                </div>
                <span className="text-lg font-bold">
                  Ropy<span className="gradient-text">Kevin</span>
                </span>
              </Link>
              <p className="text-sm text-muted-foreground leading-relaxed">
                Full Stack Software Engineer building scalable systems, SaaS platforms, and cloud infrastructure.
              </p>
              <div className="flex gap-2">
                {socialLinks.map(({ href, icon: Icon, label }) => (
                  <Button key={label} variant="ghost" size="icon" asChild>
                    <a href={href} target="_blank" rel="noopener noreferrer" aria-label={label}>
                      <Icon className="h-4 w-4" />
                    </a>
                  </Button>
                ))}
              </div>
            </div>

            {/* Quick Links */}
            <div>
              <h3 className="mb-4 text-sm font-semibold uppercase tracking-wider">Quick Links</h3>
              <ul className="space-y-2">
                {navLinks.map((link) => (
                  <li key={link.href}>
                    <Link
                      href={link.href}
                      className="text-sm text-muted-foreground transition-colors hover:text-primary"
                    >
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

            {/* Services */}
            <div>
              <h3 className="mb-4 text-sm font-semibold uppercase tracking-wider">Services</h3>
              <ul className="space-y-2 text-sm text-muted-foreground">
                <li>Web Development</li>
                <li>SaaS Development</li>
                <li>Cloud Infrastructure</li>
                <li>DevOps & CI/CD</li>
                <li>Technical Consulting</li>
              </ul>
            </div>

            {/* Contact */}
            <div>
              <h3 className="mb-4 text-sm font-semibold uppercase tracking-wider">Contact</h3>
              <ul className="space-y-2 text-sm text-muted-foreground">
                <li>{siteConfig.email}</li>
                <li>{siteConfig.phone}</li>
                <li>{siteConfig.location}</li>
              </ul>
            </div>
          </div>

          <Separator className="my-8" />

          <div className="flex flex-col items-center justify-between gap-4 sm:flex-row">
            <p className="text-sm text-muted-foreground">
              &copy; {new Date().getFullYear()} Ropy Kevin. All rights reserved.
            </p>
            <Button variant="ghost" size="sm" onClick={scrollToTop} className="gap-2">
              Back to top
              <ArrowUp className="h-4 w-4" />
            </Button>
          </div>
        </div>
      </div>
    </footer>
  );
}
