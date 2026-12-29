import React, { useState } from "react";
import { useAuth } from "@/features/authentication/hooks/useAuth.js";
import DashboardSidebar from "../components/DashboardSidebar.jsx";
import DashboardTopbar from "../components/DashboardTopbar.jsx";
import DashboardOverview from "../components/DashboardOverview.jsx";

const DashboardPage = () => {
  const { user, logout } = useAuth();
  const [sidebarOpen, setSidebarOpen] = useState(false);

  return (
    <div className="min-h-screen bg-background text-foreground flex">
      <DashboardSidebar
        user={user}
        onLogout={logout}
        isOpen={sidebarOpen}
        onClose={() => setSidebarOpen(false)}
      />

      <div className="flex-1 flex flex-col min-w-0">
        <DashboardTopbar
          title="Overview"
          onMenuClick={() => setSidebarOpen(true)}
        />

        <main className="flex-1 p-4 sm:p-6 max-w-6xl w-full mx-auto">
          <DashboardOverview user={user} />
        </main>
      </div>
    </div>
  );
};

export default DashboardPage;