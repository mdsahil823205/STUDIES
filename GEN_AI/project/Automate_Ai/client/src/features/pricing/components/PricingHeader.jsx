import React from "react";
import { Sparkles } from "lucide-react";

const PricingHeader = () => {
  return (
    <section className="relative overflow-hidden border-b border-border">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_50%_-10%,hsl(var(--primary)/0.14),transparent_60%)]"
      />

      <div className="relative max-w-4xl mx-auto px-4 sm:px-6 py-12 sm:py-16 text-center space-y-4">
        <div className="inline-flex items-center gap-2 rounded-full border border-border bg-muted/60 px-3.5 py-1 text-xs font-medium text-muted-foreground">
          <Sparkles className="h-3.5 w-3.5 text-primary" />
          Simple, transparent pricing
        </div>

        <h1 className="text-3xl sm:text-4xl lg:text-5xl font-bold tracking-tight leading-[1.12]">
          Unlock more with{" "}
          <span className="text-primary">AutomateAi</span>
        </h1>

        <p className="text-sm sm:text-base text-muted-foreground max-w-2xl mx-auto leading-relaxed">
          Sirf jitne credits chahiye utne lo — koi hidden subscription nahi.
          Instagram, Gmail, aur Google Calendar ko apne AI agents se smoothly
          automate karein.
        </p>
      </div>
    </section>
  );
};

export default PricingHeader;