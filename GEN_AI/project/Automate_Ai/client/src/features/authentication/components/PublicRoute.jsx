import React from "react";
import { Navigate, Outlet } from "react-router-dom";
import { Skeleton } from "@/components/ui/skeleton";
import { useAuth } from "../hooks/useAuth.js";

const PublicRoute = () => {
  const { isAuthenticated, authChecked } = useAuth();

  if (!authChecked) {
    return (
      <div className="min-h-screen bg-background text-foreground flex flex-col">
        <header className="h-16 border-b border-border px-6 flex items-center justify-between">
          <Skeleton className="h-7 w-32" />
          <div className="flex items-center gap-3">
            <Skeleton className="h-9 w-9 rounded-full" />
            <Skeleton className="h-9 w-20 rounded-md" />
          </div>
        </header>
        <main className="flex-1 flex flex-col items-center justify-center p-6 gap-4">
          <Skeleton className="h-10 w-80 max-w-full" />
          <Skeleton className="h-5 w-96 max-w-full" />
          <Skeleton className="h-10 w-36 rounded-md mt-2" />
        </main>
      </div>
    );
  }

  return isAuthenticated ? <Navigate to="/welcome" replace /> : <Outlet />;
};

export default PublicRoute;