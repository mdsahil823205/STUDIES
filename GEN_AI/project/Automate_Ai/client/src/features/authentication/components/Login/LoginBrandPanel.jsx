import React from "react";
import { ShieldCheck, Sparkles, Zap } from "lucide-react";

const LoginBrandPanel = () => {
  return (
    <div className="hidden lg:flex flex-col justify-between p-12 border-r border-border bg-muted/40 relative">
      {/* Subtle ambient gradient */}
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
          Apne workflows ko automate karein, bina kisi friction ke.
        </h2>
        <p className="text-muted-foreground text-sm leading-relaxed">
          Secure OTP login, Google OAuth, aur fast token refresh ke saath aapka
          workspace har device par ready rehta hai.
        </p>

        <div className="space-y-3 pt-2">
          <div className="flex items-start gap-3">
            <div className="mt-0.5 h-8 w-8 rounded-md border border-border bg-card flex items-center justify-center shrink-0">
              <ShieldCheck className="h-4 w-4 text-primary" />
            </div>
            <div>
              <p className="text-sm font-medium">Enterprise-grade session</p>
              <p className="text-xs text-muted-foreground">
                Automatic access &amp; refresh token rotation.
              </p>
            </div>
          </div>

          <div className="flex items-start gap-3">
            <div className="mt-0.5 h-8 w-8 rounded-md border border-border bg-card flex items-center justify-center shrink-0">
              <Zap className="h-4 w-4 text-primary" />
            </div>
            <div>
              <p className="text-sm font-medium">Passwordless Email OTP</p>
              <p className="text-xs text-muted-foreground">
                Jab chahein 6-digit OTP se instant sign in karein.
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

export default LoginBrandPanel;