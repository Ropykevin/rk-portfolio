"use client";

import {
  Globe,
  Layers,
  Server,
  Plug,
  Cloud,
  Box,
  Database,
  MessageSquare,
  GraduationCap,
  type LucideIcon,
} from "lucide-react";
import { services } from "@/data/portfolio";
import { SectionHeading } from "@/components/shared/section-heading";
import { FadeIn } from "@/components/shared/fade-in";
import { GlassCard } from "@/components/shared/glass-card";

const iconMap: Record<string, LucideIcon> = {
  Globe,
  Layers,
  Server,
  Plug,
  Cloud,
  Box,
  Database,
  MessageSquare,
  GraduationCap,
};

export function ServicesSection() {
  return (
    <section id="services" className="section-padding relative bg-card/30">
      <div className="container-custom">
        <SectionHeading
          title="Services"
          subtitle="Comprehensive software development services tailored to your needs"
        />

        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {services.map((service, index) => {
            const Icon = iconMap[service.icon] || Globe;
            return (
              <FadeIn key={service.title} delay={index * 0.05}>
                <GlassCard className="h-full group">
                  <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-lg bg-gradient-to-br from-primary/20 to-secondary/20 transition-transform group-hover:scale-110">
                    <Icon className="h-6 w-6 text-primary" />
                  </div>
                  <h3 className="mb-2 text-lg font-semibold">{service.title}</h3>
                  <p className="text-sm text-muted-foreground leading-relaxed">
                    {service.description}
                  </p>
                </GlassCard>
              </FadeIn>
            );
          })}
        </div>
      </div>
    </section>
  );
}
