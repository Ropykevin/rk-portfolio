"use client";

import { stats } from "@/data/portfolio";
import { SectionHeading } from "@/components/shared/section-heading";
import { FadeIn } from "@/components/shared/fade-in";
import { GlassCard } from "@/components/shared/glass-card";
import { AnimatedCounter } from "@/components/shared/animated-counter";

export function AboutSection() {
  return (
    <section id="about" className="section-padding relative">
      <div className="container-custom">
        <SectionHeading title="About Me" subtitle="Passionate about building technology that makes a difference" />

        <div className="grid gap-12 lg:grid-cols-2 lg:gap-16 items-center">
          <FadeIn direction="left">
            <div className="space-y-6">
              <h3 className="text-2xl font-semibold">Who I Am</h3>
              <p className="text-muted-foreground leading-relaxed text-lg">
                I am a passionate software engineer focused on designing and building scalable systems. My interests include SaaS development, cloud computing, backend architecture, DevOps automation, and creating technology solutions that solve real business problems.
              </p>
              <p className="text-muted-foreground leading-relaxed">
                With expertise spanning the full software development lifecycle, I help businesses transform their ideas into robust, production-ready applications. From architecting multi-tenant SaaS platforms to automating cloud deployments, I bring a holistic approach to every project.
              </p>
              <div className="flex flex-wrap gap-3">
                {["Problem Solver", "Team Player", "Fast Learner", "Detail Oriented"].map((trait) => (
                  <span
                    key={trait}
                    className="rounded-full glass px-4 py-1.5 text-sm font-medium"
                  >
                    {trait}
                  </span>
                ))}
              </div>
            </div>
          </FadeIn>

          <FadeIn direction="right" delay={0.2}>
            <div className="grid grid-cols-2 gap-4">
              {stats.map((stat) => (
                <GlassCard key={stat.label} className="text-center">
                  <div className="text-4xl font-bold gradient-text">
                    <AnimatedCounter value={stat.value} suffix={stat.suffix} />
                  </div>
                  <p className="mt-2 text-sm text-muted-foreground">{stat.label}</p>
                </GlassCard>
              ))}
            </div>
          </FadeIn>
        </div>
      </div>
    </section>
  );
}
