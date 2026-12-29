import React from "react";
import { Link } from "react-router-dom";
import { ArrowRight, Cpu } from "lucide-react";
import { Button } from "@/components/ui/button";

const HeroSection = () => {
  return (
    <section className="relative overflow-hidden border-b border-border">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_50%_0%,hsl(var(--primary)/0.14),transparent_60%)]"
      />

      <div className="relative max-w-4xl mx-auto px-4 sm:px-6 py-20 sm:py-28 text-center space-y-6">
        <div className="inline-flex items-center gap-2 rounded-full border border-border bg-muted/60 px-3.5 py-1 text-xs font-medium text-muted-foreground">
          <Cpu className="h-3.5 w-3.5 text-primary" />
          Built for fast &amp; reliable AI automation
        </div>

        <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold tracking-tight leading-[1.1]">
          Apne roz ke workflows ko automate karein{" "}
          <span className="text-primary">AutomateAi</span> ke saath
        </h1>

        <p className="max-w-2xl mx-auto text-sm sm:text-base text-muted-foreground leading-relaxed">
          Ek clean, secure aur smart workspace jahan aap AI workflows build,
          manage aur run kar sakte hain  bina kisi complex setup ke.
        </p>

        <div className="pt-2 flex flex-col sm:flex-row items-center justify-center gap-3">
          <Button asChild size="lg" className="w-full sm:w-auto p-6">
            <Link to="/register">
              Get Started
            </Link>
          </Button>
          <Button
            asChild
            variant="outline"
            size="lg"
            className="w-full sm:w-auto p-6"
          >
            <Link to="/login">Sign in to account</Link>
          </Button>
        </div>
      </div>
    </section>
  );
};

export default HeroSection;