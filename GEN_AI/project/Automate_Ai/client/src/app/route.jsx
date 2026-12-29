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
import PricingPage from "@/features/pricing/pages/PricingPage.jsx";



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
      { path: "/pricing", element: <PricingPage /> },
    ],
  },
]);
