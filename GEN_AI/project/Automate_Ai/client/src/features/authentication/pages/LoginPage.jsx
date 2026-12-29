import React, { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import {
  Eye,
  EyeOff,
  Loader2,
  Lock,
  Mail,
  ShieldCheck,
  Sparkles,
  Zap,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Input } from "@/components/ui/input.jsx";
import { Label } from "@/components/ui/label.jsx";
import ThemeToggle from "@/components/theme/ThemeToggle.jsx";
import { useAuth } from "../hooks/useAuth.js";
import GoogleAuthButton from "../components/GoogleAuthButton.jsx";

const LoginPage = () => {
  const { loginWithPassword, sendLoginOtp, loading, error, resetError } =
    useAuth();
  const navigate = useNavigate();

  const [mode, setMode] = useState("password"); // "password" | "otp"
  const [showPassword, setShowPassword] = useState(false);
  const [form, setForm] = useState({ email: "", password: "" });

  const handleChange = (e) => {
    if (error) resetError();
    setForm((prev) => ({ ...prev, [e.target.name]: e.target.value }));
  };

  const handleModeSwitch = (nextMode) => {
    if (error) resetError();
    setMode(nextMode);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (mode === "password") {
      const result = await loginWithPassword(form);
      if (result.success) {
        navigate("/dashboard", { replace: true });
      }
    } else {
      const result = await sendLoginOtp(form.email);
      if (result.success) {
        navigate("/verify-otp", {
          state: { email: form.email, purpose: "login" },
        });
      }
    }
  };

  return (
    <div className="min-h-screen w-full bg-background text-foreground grid lg:grid-cols-2 relative overflow-hidden">
      {/* Top-right Theme Toggle (visible on all screen sizes) */}
      <div className="absolute top-4 right-4 sm:top-6 sm:right-6 z-20">
        <ThemeToggle />
      </div>

      {/* Left Brand Panel (Desktop only) */}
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
            Secure OTP login, Google OAuth, aur fast token refresh ke saath
            aapka workspace har device par ready rehta hai.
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

          <Card className="border-border bg-card shadow-sm">
            <CardHeader className="space-y-1.5 text-center pb-4">
              <CardTitle className="text-2xl font-semibold tracking-tight">
                Welcome back
              </CardTitle>
              <CardDescription className="text-sm text-muted-foreground">
                Apne account mein sign in karne ke liye method chunein
              </CardDescription>
            </CardHeader>

            <CardContent className="space-y-5">
              {/* Password / Email OTP Segmented Toggle */}
              <div className="grid grid-cols-2 gap-1 rounded-lg bg-muted p-1">
                <button
                  type="button"
                  onClick={() => handleModeSwitch("password")}
                  className={`rounded-md py-1.5 text-sm font-medium transition-all cursor-pointer ${mode === "password"
                    ? "bg-background text-foreground shadow-sm"
                    : "text-muted-foreground hover:text-foreground"
                    }`}
                >
                  Password
                </button>
                <button
                  type="button"
                  onClick={() => handleModeSwitch("otp")}
                  className={`rounded-md py-1.5 text-sm font-medium transition-all cursor-pointer ${mode === "otp"
                    ? "bg-background text-foreground shadow-sm"
                    : "text-muted-foreground hover:text-foreground"
                    }`}
                >
                  Email OTP
                </button>
              </div>

              {/* Error Banner */}
              {error && (
                <div
                  role="alert"
                  className="rounded-lg border border-destructive/30 bg-destructive/10 px-3.5 py-2.5 text-sm text-destructive"
                >
                  {error}
                </div>
              )}

              {/* Form */}
              <form onSubmit={handleSubmit} className="space-y-4">
                <div className="space-y-2">
                  <Label htmlFor="email">Email address</Label>
                  <div className="relative">
                    <Mail className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground pointer-events-none" />
                    <Input
                      id="email"
                      type="email"
                      name="email"
                      placeholder="name@example.com"
                      autoComplete="email"
                      value={form.email}
                      onChange={handleChange}
                      required
                      className="pl-9 h-10"
                    />
                  </div>
                </div>

                {mode === "password" && (
                  <div className="space-y-2">
                    <div className="flex items-center justify-between">
                      <Label htmlFor="password">Password</Label>
                      <button
                        type="button"
                        onClick={() => handleModeSwitch("otp")}
                        className="text-xs text-muted-foreground hover:text-foreground transition-colors cursor-pointer"
                      >
                        Login with OTP?
                      </button>
                    </div>
                    <div className="relative">
                      <Lock className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground pointer-events-none" />
                      <Input
                        id="password"
                        type={showPassword ? "text" : "password"}
                        name="password"
                        placeholder="••••••••"
                        autoComplete="current-password"
                        value={form.password}
                        onChange={handleChange}
                        required
                        className="pl-9 pr-10 h-10"
                      />
                      <button
                        type="button"
                        onClick={() => setShowPassword((prev) => !prev)}
                        aria-label={
                          showPassword ? "Hide password" : "Show password"
                        }
                        className="absolute right-3 top-1/2 -translate-y-1/2 text-muted-foreground hover:text-foreground transition-colors cursor-pointer"
                      >
                        {showPassword ? (
                          <EyeOff className="h-4 w-4" />
                        ) : (
                          <Eye className="h-4 w-4" />
                        )}
                      </button>
                    </div>
                  </div>
                )}

                <Button
                  type="submit"
                  disabled={loading}
                  className="w-full h-10 font-medium cursor-pointer"
                >
                  {loading ? (
                    <>
                      <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                      {mode === "password" ? "Signing in..." : "Sending OTP..."}
                    </>
                  ) : mode === "password" ? (
                    "Sign in"
                  ) : (
                    "Send OTP"
                  )}
                </Button>
              </form>

              {/* Divider */}
              <div className="relative flex items-center py-1">
                <div className="flex-1 border-t border-border" />
                <span className="px-3 text-xs uppercase tracking-wider text-muted-foreground">
                  or continue with
                </span>
                <div className="flex-1 border-t border-border" />
              </div>

              {/* Google OAuth Button */}
              <div className="flex justify-center w-full overflow-hidden">
                <GoogleAuthButton />
              </div>
            </CardContent>

            <CardFooter className="flex justify-center border-t border-border/60 pt-4 pb-5">
              <p className="text-sm text-muted-foreground">
                Account nahi hai?{" "}
                <Link
                  to="/register"
                  className="font-medium text-foreground underline-offset-4 hover:underline"
                >
                  Create account
                </Link>
              </p>
            </CardFooter>
          </Card>
        </div>
      </div>
    </div>
  );
};

export default LoginPage;