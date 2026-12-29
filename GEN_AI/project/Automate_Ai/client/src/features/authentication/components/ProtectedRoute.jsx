import React from "react";
import { Navigate, Outlet } from "react-router-dom";
import { Skeleton } from "@/components/ui/skeleton";
import { useAuth } from "../hooks/useAuth.js";

const ProtectedRoute = () => {
    const { isAuthenticated, authChecked } = useAuth();

    if (!authChecked) {
        return (
            <div className="min-h-screen bg-background text-foreground flex">
                {/* Sidebar Skeleton (desktop) */}
                <aside className="hidden md:flex w-64 flex-col border-r border-border p-5 gap-6">
                    <Skeleton className="h-8 w-36" />
                    <div className="space-y-3">
                        <Skeleton className="h-9 w-full rounded-md" />
                        <Skeleton className="h-9 w-full rounded-md" />
                        <Skeleton className="h-9 w-5/6 rounded-md" />
                        <Skeleton className="h-9 w-4/5 rounded-md" />
                    </div>
                    <div className="mt-auto flex items-center gap-3">
                        <Skeleton className="h-9 w-9 rounded-full" />
                        <div className="space-y-1.5 flex-1">
                            <Skeleton className="h-3.5 w-24" />
                            <Skeleton className="h-3 w-32" />
                        </div>
                    </div>
                </aside>

                {/* Main Content Skeleton */}
                <div className="flex-1 flex flex-col">
                    {/* Topbar */}
                    <header className="h-16 border-b border-border px-6 flex items-center justify-between">
                        <Skeleton className="h-6 w-40" />
                        <div className="flex items-center gap-3">
                            <Skeleton className="h-9 w-9 rounded-full" />
                            <Skeleton className="h-9 w-24 rounded-md" />
                        </div>
                    </header>

                    {/* Content Area */}
                    <main className="p-6 space-y-6">
                        <div className="space-y-2">
                            <Skeleton className="h-7 w-64" />
                            <Skeleton className="h-4 w-96 max-w-full" />
                        </div>
                        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
                            <Skeleton className="h-32 rounded-xl" />
                            <Skeleton className="h-32 rounded-xl" />
                            <Skeleton className="h-32 rounded-xl" />
                        </div>
                        <Skeleton className="h-64 w-full rounded-xl" />
                    </main>
                </div>
            </div>
        );
    }

    return isAuthenticated ? <Outlet /> : <Navigate to="/login" replace />;
};

export default ProtectedRoute;