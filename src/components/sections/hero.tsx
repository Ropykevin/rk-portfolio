"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowDown, Download, Mail, Github, Linkedin, Twitter } from "lucide-react";
import { typingRoles } from "@/data/portfolio";
import { siteConfig } from "@/lib/constants";
import { useTypingAnimation } from "@/hooks/use-portfolio";
import { ParticlesBackground } from "@/components/shared/particles-background";
import { Button } from "@/components/ui/button";

const socialLinks = [
  { href: siteConfig.github, icon: Github, label: "GitHub" },
  { href: siteConfig.linkedin, icon: Linkedin, label: "LinkedIn" },
  { href: siteConfig.twitter, icon: Twitter, label: "X" },
  { href: `mailto:${siteConfig.email}`, icon: Mail, label: "Email" },
];

export function HeroSection() {
  const typedText = useTypingAnimation(typingRoles);

  return (
    <section id="home" className="relative min-h-screen flex items-center overflow-hidden">
      <ParticlesBackground count={60} />

      {/* Gradient orbs */}
      <div className="absolute top-1/4 -left-32 h-96 w-96 rounded-full bg-primary/20 blur-[120px]" aria-hidden="true" />
      <div className="absolute bottom-1/4 -right-32 h-96 w-96 rounded-full bg-secondary/20 blur-[120px]" aria-hidden="true" />
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 h-[500px] w-[500px] rounded-full bg-accent/10 blur-[150px]" aria-hidden="true" />

      <div className="container-custom relative z-10 section-padding pt-32">
        <div className="grid items-center gap-12 lg:grid-cols-2 lg:gap-16">
          {/* Content */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
            className="space-y-6"
          >
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2 }}
              className="inline-flex items-center gap-2 rounded-full glass px-4 py-2 text-sm"
            >
              <span className="relative flex h-2 w-2">
                <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-green-400 opacity-75" />
                <span className="relative inline-flex h-2 w-2 rounded-full bg-green-500" />
              </span>
              Available for new projects
            </motion.div>

            <h1 className="text-5xl font-bold tracking-tight sm:text-6xl lg:text-7xl">
              <span className="gradient-text">ROPY KEVIN</span>
            </h1>

            <p className="text-lg text-muted-foreground sm:text-xl">
              Full Stack Software Engineer | SaaS Architect | Cloud & DevOps Engineer
            </p>

            <div className="flex items-center gap-2 text-xl font-medium sm:text-2xl">
              <span className="text-muted-foreground">I&apos;m a</span>
              <span className="gradient-text min-w-[200px]">
                {typedText}
                <span className="animate-pulse">|</span>
              </span>
            </div>

            <p className="max-w-xl text-muted-foreground leading-relaxed">
              I build scalable software systems, SaaS platforms, cloud infrastructure, and digital products that help businesses grow.
            </p>

            <div className="flex flex-wrap gap-4">
              <Button variant="gradient" size="lg" asChild>
                <Link href="#projects">View My Work</Link>
              </Button>
              <Button variant="outline" size="lg" asChild>
                <a href={siteConfig.resumeUrl} download>
                  <Download className="h-4 w-4" />
                  Download Resume
                </a>
              </Button>
              <Button variant="glass" size="lg" asChild>
                <Link href="#contact">
                  <Mail className="h-4 w-4" />
                  Contact Me
                </Link>
              </Button>
            </div>

            <div className="flex items-center gap-4 pt-4">
              {socialLinks.map(({ href, icon: Icon, label }) => (
                <motion.a
                  key={label}
                  href={href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={label}
                  whileHover={{ scale: 1.1, y: -2 }}
                  whileTap={{ scale: 0.95 }}
                  className="flex h-11 w-11 items-center justify-center rounded-lg glass transition-colors hover:border-primary/50"
                >
                  <Icon className="h-5 w-5" />
                </motion.a>
              ))}
            </div>
          </motion.div>

          {/* Avatar & Coding Illustration */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, delay: 0.3 }}
            className="relative mx-auto w-full max-w-md lg:max-w-none"
          >
            <div className="relative">
              {/* Glow ring */}
              <div className="absolute inset-0 rounded-full bg-gradient-to-br from-primary via-secondary to-accent opacity-30 blur-2xl animate-pulse" />

              {/* Avatar container */}
              <div className="relative mx-auto aspect-square w-72 sm:w-80 lg:w-96">
                <div className="gradient-border absolute inset-0 rounded-full">
                  <div className="flex h-full w-full items-center justify-center rounded-full glass overflow-hidden">
                    <div className="flex h-[95%] w-[95%] items-center justify-center rounded-full bg-gradient-to-br from-primary/20 to-secondary/20">
                      <span className="text-8xl font-bold gradient-text select-none">RK</span>
                    </div>
                  </div>
                </div>

                {/* Floating code cards */}
                <motion.div
                  animate={{ y: [0, -10, 0] }}
                  transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
                  className="absolute -left-4 top-8 glass-card rounded-lg p-3 text-xs font-mono sm:-left-8"
                >
                  <span className="text-primary">const</span> dev = {"{"}
                  <br />
                  &nbsp;&nbsp;name: <span className="text-accent">&quot;Ropy&quot;</span>,
                  <br />
                  &nbsp;&nbsp;stack: <span className="text-secondary">&quot;Full&quot;</span>
                  <br />
                  {"}"};
                </motion.div>

                <motion.div
                  animate={{ y: [0, 10, 0] }}
                  transition={{ duration: 3.5, repeat: Infinity, ease: "easeInOut", delay: 0.5 }}
                  className="absolute -right-4 bottom-16 glass-card rounded-lg p-3 text-xs font-mono sm:-right-8"
                >
                  <span className="text-muted-foreground">// Building the future</span>
                  <br />
                  <span className="text-primary">deploy</span>(
                  <span className="text-accent">&quot;production&quot;</span>)
                </motion.div>

                <motion.div
                  animate={{ y: [0, -8, 0] }}
                  transition={{ duration: 3, repeat: Infinity, ease: "easeInOut", delay: 1 }}
                  className="absolute -bottom-2 left-1/2 -translate-x-1/2 glass-card rounded-lg px-4 py-2 text-sm font-medium whitespace-nowrap"
                >
                  <span className="text-green-400">●</span> Systems Online
                </motion.div>
              </div>
            </div>
          </motion.div>
        </div>

        {/* Scroll indicator */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1.5 }}
          className="absolute bottom-8 left-1/2 -translate-x-1/2"
        >
          <motion.div
            animate={{ y: [0, 8, 0] }}
            transition={{ duration: 2, repeat: Infinity }}
          >
            <Link href="#about" aria-label="Scroll to about section">
              <ArrowDown className="h-6 w-6 text-muted-foreground" />
            </Link>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}
