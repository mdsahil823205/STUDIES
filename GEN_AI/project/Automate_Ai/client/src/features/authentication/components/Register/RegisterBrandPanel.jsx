import React from "react";
import { ShieldCheck, Sparkles, Zap } from "lucide-react";

const RegisterBrandPanel = () => {
  return (
    <div className="hidden lg:flex flex-col justify-between p-12 border-r border-border bg-muted/40 relative">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_20%_20%,hsl(var(--primary)/0.12),transparent_55%)]"
      />

      <div className="relative z-10 flex items-center gap-2.5">
        <div className="h-9 w-9 rounded-lg bg-primary text-primary-foreground flex items-center justify-center shadow-sm">
          <Sparkles className="h-5 w-5" />
        </div>
        <span className="text-xl font-semibold tracking-tight">
          AutomateAi
        </span>
      </div>

      <div className="relative z-10 space-y-6 max-w-md">
        <h2 className="text-3xl font-semibold tracking-tight leading-tight">
          Apna account banayein aur seconds mein shuru karein.
        </h2>
        <p className="text-muted-foreground text-sm leading-relaxed">
          Email OTP verification aur Google sign-in ke saath aapka workspace
          turant secure aur ready ho jaata hai.
        </p>

        <div className="space-y-3 pt-2">
          <div className="flex items-start gap-3">
            <div className="mt-0.5 h-8 w-8 rounded-md border border-border bg-card flex items-center justify-center shrink-0">
              <ShieldCheck className="h-4 w-4 text-primary" />
            </div>
            <div>
              <p className="text-sm font-medium">Verified email onboarding</p>
              <p className="text-xs text-muted-foreground">
                Account activate karne ke liye quick 6-digit OTP verification.
              </p>
            </div>
          </div>

          <div className="flex items-start gap-3">
            <div className="mt-0.5 h-8 w-8 rounded-md border border-border bg-card flex items-center justify-center shrink-0">
              <Zap className="h-4 w-4 text-primary" />
            </div>
            <div>
              <p className="text-sm font-medium">One-click Google signup</p>
              <p className="text-xs text-muted-foreground">
                Password yaad rakhne ki zaroorat nahi — seedha Google se join
                karein.
              </p>
            </div>
          </div>
        </div>
      </div>

      <p className="relative z-10 text-xs text-muted-foreground">
        © {new Date().getFullYear()} AutomateAi. All rights reserved.
      </p>
    </div>
  );
};

export default RegisterBrandPanel;