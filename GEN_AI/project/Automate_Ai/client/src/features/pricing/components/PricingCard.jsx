import React from "react";
import { ArrowRight, Check, Coins } from "lucide-react";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";

const PricingCard = ({ plan, onSelectPlan }) => {
  const Icon = plan.icon;

  return (
    <div
      className={`relative flex flex-col pt-3 ${
        plan.popular ? "md:-translate-y-1" : ""
      }`}
    >
      {plan.popular && (
        <div className="absolute top-0 left-1/2 -translate-x-1/2 z-10">
          <span className="inline-flex items-center rounded-full bg-primary text-primary-foreground px-3 py-1 text-[11px] font-semibold shadow-sm whitespace-nowrap">
            Most Popular
          </span>
        </div>
      )}

      <Card
        className={`flex-1 flex flex-col justify-between bg-card transition-all ${
          plan.popular
            ? "border-primary shadow-md ring-1 ring-primary/20"
            : "border-border hover:border-primary/40"
        }`}
      >
        <CardHeader className="space-y-4 pb-4">
          {/* Icon */}
          <div
            className={`h-11 w-11 rounded-xl border flex items-center justify-center ${
              plan.popular
                ? "bg-primary text-primary-foreground border-primary"
                : "bg-muted text-foreground border-border"
            }`}
          >
            <Icon className="h-5 w-5" />
          </div>

          {/* Title & Description */}
          <div className="space-y-1.5">
            <CardTitle className="text-xl font-semibold tracking-tight">
              {plan.name}
            </CardTitle>
            <CardDescription className="text-sm leading-relaxed">
              {plan.description}
            </CardDescription>
          </div>

          {/* Price */}
          <div className="pt-1 flex items-baseline gap-1.5">
            <span className="text-3xl sm:text-4xl font-bold tracking-tight text-foreground">
              {plan.price}
            </span>
            <span className="text-sm text-muted-foreground">
              {plan.billingLabel}
            </span>
          </div>

          {/* Credits Badge Bar */}
          <div className="flex items-center gap-2 rounded-lg border border-border bg-muted/50 px-3 py-2 text-xs sm:text-sm font-medium text-foreground">
            <Coins className="h-4 w-4 text-primary shrink-0" />
            <span>{plan.credits}</span>
          </div>
        </CardHeader>

        <CardContent className="space-y-3 pt-2 flex-1">
          <p className="text-[11px] font-semibold uppercase tracking-wider text-muted-foreground">
            What&apos;s included
          </p>
          <ul className="space-y-2.5 text-sm text-muted-foreground">
            {plan.features.map((feature) => (
              <li key={feature} className="flex items-start gap-2.5">
                <Check className="h-4 w-4 text-primary shrink-0 mt-0.5" />
                <span className="leading-snug text-foreground/90">{feature}</span>
              </li>
            ))}
          </ul>
        </CardContent>

        <CardFooter className="pt-5">
          <Button
            type="button"
            variant={plan.ctaVariant}
            size="lg"
            onClick={() => onSelectPlan(plan)}
            className="w-full h-10 gap-2 font-medium cursor-pointer"
          >
            <span>{plan.ctaLabel}</span>
            {plan.id !== "starter" && <ArrowRight className="h-4 w-4" />}
          </Button>
        </CardFooter>
      </Card>
    </div>
  );
};

export default PricingCard;