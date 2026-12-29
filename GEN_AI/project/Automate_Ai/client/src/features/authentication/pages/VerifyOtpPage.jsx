import React from "react";
import { Navigate, useLocation } from "react-router-dom";
import { Sparkles } from "lucide-react";
import ThemeToggle from "@/components/theme/ThemeToggle";
import VerifyOtpBrandPanel from "../components/verify-otp/VerifyOtpBrandPanel.jsx";
import VerifyOtpCard from "../components/verify-otp/VerifyOtpCard.jsx";

const VerifyOtpPage = () => {
  const location = useLocation();
  const email = location.state?.email;
  const purpose = location.state?.purpose || "register";

  if (!email) {
    return <Navigate to="/login" replace />;
  }

  return (
    <div className="min-h-screen w-full bg-background text-foreground grid lg:grid-cols-2 relative overflow-hidden">
      {/* Top-right Theme Toggle */}
      <div className="absolute top-4 right-4 sm:top-6 sm:right-6 z-20">
        <ThemeToggle />
      </div>

      {/* Left Brand Panel (Desktop only) */}
      <VerifyOtpBrandPanel />

      {/* Right Auth Form Panel */}
      <div className="flex items-center justify-center px-4 py-12 sm:px-8">
        <div className="w-full max-w-[420px] space-y-6">
          {/* Mobile Brand Header */}
          <div className="flex lg:hidden items-center justify-center gap-2.5">
            <div className="h-9 w-9 rounded-lg bg-primary text-primary-foreground flex items-center justify-center shadow-sm">
              <Sparkles className="h-5 w-5" />
            </div>
            <span className="text-xl font-semibold tracking-tight">
              AutomateAi
            </span>
          </div>

          <VerifyOtpCard email={email} purpose={purpose} />
        </div>
      </div>
    </div>
  );
};

export default VerifyOtpPage;