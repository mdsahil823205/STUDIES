import { createBrowserRouter, Navigate } from "react-router-dom";
import { LogOut, Sparkles } from "lucide-react";
import { Button } from "@/components/ui/button";
import HomePage from "@/home/page/HomePage.jsx";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import ThemeToggle from "@/components/theme/ThemeToggle.jsx";
import LoginPage from "../features/authentication/pages/LoginPage.jsx";
import RegisterPage from "../features/authentication/pages/RegisterPage.jsx";
import VerifyOtpPage from "../features/authentication/pages/VerifyOtpPage.jsx";
import ProtectedRoute from "../features/authentication/components/ProtectedRoute.jsx";
import { useAuth } from "../features/authentication/hooks/useAuth.js";
import PublicRoute from "@/features/authentication/components/PublicRoute.jsx";
import DashboardPage from "@/features/dashboard/page/DashboardPage.jsx";
import WelcomePage from "@/features/welcome/page/WelcomePage.jsx";

// Temporary Dashboard with matching shadcn layout
const DashboardTemp = () => {
  const { user, logout } = useAuth();

  return (
    <div className="min-h-screen bg-background text-foreground flex flex-col">
      {/* Navbar */}
      <header className="h-16 border-b border-border bg-card/80 backdrop-blur-sm px-4 sm:px-6 flex items-center justify-between sticky top-0 z-10">
        <div className="flex items-center gap-2.5">
          <div className="h-8 w-8 rounded-lg bg-primary text-primary-foreground flex items-center justify-center shadow-sm">
            <Sparkles className="h-4 w-4" />
          </div>
          <span className="font-semibold tracking-tight">AutomateAi</span>
        </div>

        <div className="flex items-center gap-2 sm:gap-3">
          <ThemeToggle />
          <Button
            variant="outline"
            size="sm"
            onClick={logout}
            className="gap-2 cursor-pointer"
          >
            <LogOut className="h-4 w-4" />
            <span className="hidden sm:inline">Logout</span>
          </Button>
        </div>
      </header>

      {/* Main Content */}
      <main className="flex-1 p-4 sm:p-6 max-w-6xl w-full mx-auto space-y-6">
        <div className="space-y-1">
          <h1 className="text-2xl sm:text-3xl font-semibold tracking-tight">
            Welcome, {user?.name || "User"}
          </h1>
          <p className="text-sm text-muted-foreground">{user?.email}</p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          <Card>
            <CardHeader className="pb-2">
              <CardDescription>Session Status</CardDescription>
              <CardTitle className="text-xl">Active</CardTitle>
            </CardHeader>
            <CardContent className="text-xs text-muted-foreground">
              Authenticated with automatic token refresh.
            </CardContent>
          </Card>

          <Card>
            <CardHeader className="pb-2">
              <CardDescription>Theme Mode</CardDescription>
              <CardTitle className="text-xl">Synced</CardTitle>
            </CardHeader>
            <CardContent className="text-xs text-muted-foreground">
              Preference saved in localStorage without flicker.
            </CardContent>
          </Card>

          <Card className="sm:col-span-2 lg:col-span-1">
            <CardHeader className="pb-2">
              <CardDescription>Workspace</CardDescription>
              <CardTitle className="text-xl">Ready</CardTitle>
            </CardHeader>
            <CardContent className="text-xs text-muted-foreground">
              Dashboard features connect karne ke liye ready.
            </CardContent>
          </Card>
        </div>
      </main>
    </div>
  );
};

export const router = createBrowserRouter([
  {
    element: <PublicRoute />,
    children: [
      { path: "/", element: <HomePage /> },
      { path: "/login", element: <LoginPage /> },
      { path: "/register", element: <RegisterPage /> },
      { path: "/verify-otp", element: <VerifyOtpPage /> },
    ],
  },
  {
    element: <ProtectedRoute />,
    children: [
      { path: "/welcome", element: <WelcomePage /> },
      { path: "/dashboard", element: <DashboardPage /> },
    ],
  },
]);
