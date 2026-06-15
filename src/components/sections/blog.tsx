"use client";

import { ArrowRight, Clock, Tag } from "lucide-react";
import { blogPosts } from "@/data/portfolio";
import { SectionHeading } from "@/components/shared/section-heading";
import { FadeIn } from "@/components/shared/fade-in";
import { GlassCard } from "@/components/shared/glass-card";
import { Button } from "@/components/ui/button";

export function BlogSection() {
  return (
    <section id="blog" className="section-padding relative bg-card/30">
      <div className="container-custom">
        <SectionHeading
          title="Blog & Insights"
          subtitle="Thoughts on software architecture, DevOps, and building SaaS products"
        />

        <div className="grid gap-8 md:grid-cols-2">
          {blogPosts.map((post, index) => (
            <FadeIn key={post.id} delay={index * 0.1}>
              <GlassCard className="h-full group cursor-pointer">
                <div className="flex items-center gap-3 text-sm text-muted-foreground mb-3">
                  <span className="flex items-center gap-1">
                    <Tag className="h-3.5 w-3.5" />
                    {post.category}
                  </span>
                  <span>•</span>
                  <span>{post.date}</span>
                  <span>•</span>
                  <span className="flex items-center gap-1">
                    <Clock className="h-3.5 w-3.5" />
                    {post.readTime}
                  </span>
                </div>

                <h3 className="text-xl font-semibold mb-3 group-hover:gradient-text transition-all">
                  {post.title}
                </h3>

                <p className="text-sm text-muted-foreground leading-relaxed mb-4">
                  {post.excerpt}
                </p>

                <Button variant="ghost" size="sm" className="gap-2 p-0 h-auto group-hover:text-primary">
                  Read More
                  <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
                </Button>
              </GlassCard>
            </FadeIn>
          ))}
        </div>
      </div>
    </section>
  );
}
