import React from "react";
import { CheckCircle2, Mail, ShieldCheck, User, Zap } from "lucide-react";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";

const DashboardOverview = ({ user }) => {
  const stats = [
    {
      label: "Account Status",
      value: "Active",
      description: "Email verified & session authenticated",
      icon: CheckCircle2,
    },
    {
      label: "Auth Method",
      value: user?.provider === "google" ? "Google OAuth" : "Email & Password",
      description: "Automatic token refresh enabled",
      icon: ShieldCheck,
    },
    {
      label: "Active Workflows",
      value: "0",
      description: "Ready to create your first automation",
      icon: Zap,
    },
  ];

  return (
    <div className="space-y-6">
      {/* Greeting */}
      <div className="space-y-1">
        <h2 className="text-2xl sm:text-3xl font-semibold tracking-tight">
          Welcome back, {user?.name || "User"}
        </h2>
        <p className="text-sm text-muted-foreground">
          Yahan aap apne account ki details aur automation workspace manage kar
          sakte hain.
        </p>
      </div>

      {/* Stats Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
        {stats.map((item) => {
          const Icon = item.icon;
          return (
            <Card key={item.label} className="border-border bg-card">
              <CardHeader className="flex flex-row items-center justify-between pb-2 space-y-0">
                <CardDescription className="text-sm font-medium">
                  {item.label}
                </CardDescription>
                <Icon className="h-4 w-4 text-primary shrink-0" />
              </CardHeader>
              <CardContent className="space-y-1">
                <CardTitle className="text-2xl font-semibold">
                  {item.value}
                </CardTitle>
                <p className="text-xs text-muted-foreground">
                  {item.description}
                </p>
              </CardContent>
            </Card>
          );
        })}
      </div>

      {/* User Info Card */}
      <Card className="border-border bg-card">
        <CardHeader>
          <CardTitle className="text-lg">Account Information</CardTitle>
          <CardDescription>
            Aapke current logged-in profile ki basic details
          </CardDescription>
        </CardHeader>
        <CardContent className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div className="flex items-center gap-3 rounded-lg border border-border bg-muted/40 p-3.5">
            <div className="h-9 w-9 rounded-md border border-border bg-card flex items-center justify-center shrink-0">
              <User className="h-4 w-4 text-primary" />
            </div>
            <div className="min-w-0">
              <p className="text-xs text-muted-foreground">Full Name</p>
              <p className="text-sm font-medium truncate">
                {user?.name || "—"}
              </p>
            </div>
          </div>

          <div className="flex items-center gap-3 rounded-lg border border-border bg-muted/40 p-3.5">
            <div className="h-9 w-9 rounded-md border border-border bg-card flex items-center justify-center shrink-0">
              <Mail className="h-4 w-4 text-primary" />
            </div>
            <div className="min-w-0">
              <p className="text-xs text-muted-foreground">Email Address</p>
              <p className="text-sm font-medium truncate">
                {user?.email || "—"}
              </p>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  );
};

export default DashboardOverview;