import React from "react";
import { Link } from "react-router-dom";
import { ArrowRight, CheckCircle2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";

const steps = [
  "Account banayein ya Google se one-click sign in karein",
  "Apna email 6-digit OTP se verify karein",
  "Dashboard mein jaakar apna pehla automation start karein",
];

const HowItWorksSection = () => {
  return (
    <section className="border-t border-border bg-muted/30">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 py-16 sm:py-20">
        <Card className="border-border bg-card">
          <CardHeader className="text-center space-y-2">
            <CardTitle className="text-2xl sm:text-3xl tracking-tight">
              Sirf 3 simple steps mein start karein
            </CardTitle>
            <CardDescription>
              Koi credit card ya heavy configuration ki zaroorat nahi.
            </CardDescription>
          </CardHeader>
          <CardContent className="space-y-6">
            <ul className="space-y-3 max-w-lg mx-auto">
              {steps.map((step) => (
                <li key={step} className="flex items-start gap-3 text-sm">
                  <CheckCircle2 className="h-5 w-5 text-primary shrink-0 mt-0.5" />
                  <span>{step}</span>
                </li>
              ))}
            </ul>

            <div className="flex justify-center pt-2">
              <Button asChild size="lg" className="p-7">
                <Link to="/register">
                  Get Started Now
                </Link>
              </Button>
            </div>
          </CardContent>
        </Card>
      </div>
    </section>
  );
};

export default HowItWorksSection;