import React from "react";
import { useAuth } from "@/features/authentication/hooks/useAuth.js";
import WelcomeNavbar from "../components/WelcomeNavbar.jsx";
import WelcomeHero from "../components/WelcomeHero.jsx";
import McpIntegrations from "../components/McpIntegrations.jsx";
import QuickStartSteps from "../components/QuickStartSteps.jsx";

const WelcomePage = () => {
  const { user } = useAuth();

  return (
    <div className="min-h-screen bg-background text-foreground flex flex-col">
      <WelcomeNavbar />
      <main className="flex-1">
        <WelcomeHero user={user} />
        <McpIntegrations />
        <QuickStartSteps />
      </main>
    </div>
  );
};

export default WelcomePage;