"use client";

import { motion } from "framer-motion";
import { Briefcase } from "lucide-react";
import { experience } from "@/data/portfolio";
import { SectionHeading } from "@/components/shared/section-heading";
import { FadeIn } from "@/components/shared/fade-in";

export function ExperienceSection() {
  return (
    <section id="experience" className="section-padding relative">
      <div className="container-custom">
        <SectionHeading
          title="Experience"
          subtitle="My professional journey and career milestones"
        />

        <div className="relative mx-auto max-w-3xl">
          {/* Timeline line */}
          <div className="absolute left-8 top-0 bottom-0 w-px bg-gradient-to-b from-primary via-secondary to-accent md:left-1/2 md:-translate-x-px" />

          {experience.map((item, index) => (
            <FadeIn key={index} delay={index * 0.1}>
              <div
                className={`relative mb-12 flex flex-col md:flex-row ${
                  index % 2 === 0 ? "md:flex-row-reverse" : ""
                }`}
              >
                {/* Timeline dot */}
                <motion.div
                  initial={{ scale: 0 }}
                  whileInView={{ scale: 1 }}
                  viewport={{ once: true }}
                  transition={{ delay: index * 0.1 + 0.2, type: "spring" }}
                  className="absolute left-8 z-10 flex h-4 w-4 -translate-x-1/2 items-center justify-center rounded-full bg-gradient-to-r from-primary to-secondary md:left-1/2"
                >
                  <div className="h-2 w-2 rounded-full bg-white" />
                </motion.div>

                {/* Content */}
                <div className={`ml-16 md:ml-0 md:w-1/2 ${index % 2 === 0 ? "md:pl-12" : "md:pr-12 md:text-right"}`}>
                  <div className="glass-card rounded-xl p-6">
                    <span className="text-sm font-medium text-primary">{item.year}</span>
                    <h3 className="mt-1 text-lg font-semibold">{item.title}</h3>
                    <div className="mt-1 flex items-center gap-2 text-sm text-muted-foreground md:justify-end">
                      {index % 2 !== 0 && <Briefcase className="h-4 w-4" />}
                      <span>{item.company}</span>
                      {index % 2 === 0 && <Briefcase className="h-4 w-4" />}
                    </div>
                    <p className="mt-3 text-sm text-muted-foreground leading-relaxed">
                      {item.description}
                    </p>
                    <div className={`mt-4 flex flex-wrap gap-2 ${index % 2 === 0 ? "" : "md:justify-end"}`}>
                      {item.technologies.map((tech) => (
                        <span
                          key={tech}
                          className="rounded-md bg-muted px-2 py-0.5 text-xs font-medium"
                        >
                          {tech}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>

                {/* Spacer for alternating layout */}
                <div className="hidden md:block md:w-1/2" />
              </div>
            </FadeIn>
          ))}
        </div>
      </div>
    </section>
  );
}
