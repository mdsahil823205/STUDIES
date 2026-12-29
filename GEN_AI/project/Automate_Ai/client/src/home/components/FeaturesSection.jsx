import React from "react";
import { Bot, ShieldCheck, Workflow, Zap } from "lucide-react";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";

const features = [
  {
    icon: Workflow,
    title: "Smart Workflows",
    description:
      "Repetitive tasks ko kuch hi clicks mein automate karein aur apna manual kaam kam karein.",
  },
  {
    icon: Bot,
    title: "AI-Powered Assistance",
    description:
      "Modern AI models ke saath fast, accurate aur context-aware automation pipeline chalayein.",
  },
  {
    icon: ShieldCheck,
    title: "Secure Authentication",
    description:
      "Email OTP verification, Google OAuth, aur automatic token refresh ke saath safe sessions.",
  },
  {
    icon: Zap,
    title: "Fast & Responsive",
    description:
      "Mobile se desktop tak har screen par smooth experience, bina kisi heavy reload ke.",
  },
];

const FeaturesSection = () => {
  return (
    <section className="max-w-6xl mx-auto px-4 sm:px-6 py-16 sm:py-20 space-y-10">
      <div className="text-center max-w-2xl mx-auto space-y-2">
        <h2 className="text-2xl sm:text-3xl font-semibold tracking-tight">
          AutomateAi kyun choose karein?
        </h2>
        <p className="text-sm sm:text-base text-muted-foreground">
          Har feature speed, security aur clean user experience ko dhyan mein
          rakh kar design kiya gaya hai.
        </p>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-5">
        {features.map((item) => {
          const Icon = item.icon;
          return (
            <Card
              key={item.title}
              className="border-border bg-card transition-colors hover:border-primary/40"
            >
              <CardHeader className="space-y-3">
                <div className="h-10 w-10 rounded-lg border border-border bg-muted flex items-center justify-center">
                  <Icon className="h-5 w-5 text-primary" />
                </div>
                <CardTitle className="text-lg">{item.title}</CardTitle>
              </CardHeader>
              <CardContent>
                <CardDescription className="text-sm leading-relaxed">
                  {item.description}
                </CardDescription>
              </CardContent>
            </Card>
          );
        })}
      </div>
    </section>
  );
};

export default FeaturesSection;