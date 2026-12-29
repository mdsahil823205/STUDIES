import React, { useState } from "react";
import { Link, Navigate, useLocation, useNavigate } from "react-router-dom";
import {
  ArrowLeft,
  Loader2,
  MailCheck,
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
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import  ThemeToggle  from "@/components/theme/ThemeToggle";
import { useAuth } from "../hooks/useAuth.js";

const VerifyOtpPage = () => {
  const { verifyOtp, loading, error, resetError } = useAuth();
  const location = useLocation();
  const navigate = useNavigate();

  const email = location.state?.email;
  const purpose = location.state?.purpose || "register";
  const [otp, setOtp] = useState("");

  if (!email) {
    return <Navigate to="/login" replace />;
  }

  const handleSubmit = async (e) => {
    e.preventDefault();
    const result = await verifyOtp({ email, otp, purpose });
    if (result.success) {
      navigate("/dashboard", { replace: true });
    }
  };

  return (
    <div className="min-h-screen w-full bg-background text-foreground grid lg:grid-cols-2 relative overflow-hidden">
      {/* Top-right Theme Toggle */}
      <div className="absolute top-4 right-4 sm:top-6 sm:right-6 z-20">
        <ThemeToggle />
      </div>

      {/* Left Brand Panel (Desktop only) */}
      <div className="hidden lg:flex flex-col justify-between p-12 border-r border-border bg-muted/40 relative">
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
            Bas ek aakhiri step — apna email verify karein.
          </h2>
          <p className="text-muted-foreground text-sm leading-relaxed">
            Aapke account ko safe rakhne ke liye humne ek one-time verification
            code bheja hai.
          </p>

          <div className="space-y-3 pt-2">
            <div className="flex items-start gap-3">
              <div className="mt-0.5 h-8 w-8 rounded-md border border-border bg-card flex items-center justify-center shrink-0">
                <ShieldCheck className="h-4 w-4 text-primary" />
              </div>
              <div>
                <p className="text-sm font-medium">One-time security code</p>
                <p className="text-xs text-muted-foreground">
                  Ye 6-digit OTP sirf isi session ke liye valid hai.
                </p>
              </div>
            </div>

            <div className="flex items-start gap-3">
              <div className="mt-0.5 h-8 w-8 rounded-md border border-border bg-card flex items-center justify-center shrink-0">
                <Zap className="h-4 w-4 text-primary" />
              </div>
              <div>
                <p className="text-sm font-medium">Instant dashboard access</p>
                <p className="text-xs text-muted-foreground">
                  Verify hote hi aap seedha apne workspace par pahunch jayenge.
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
            <CardHeader className="space-y-3 text-center pb-4">
              <div className="mx-auto h-12 w-12 rounded-full border border-border bg-muted flex items-center justify-center">
                <MailCheck className="h-6 w-6 text-primary" />
              </div>
              <div className="space-y-1.5">
                <CardTitle className="text-2xl font-semibold tracking-tight">
                  Verify OTP
                </CardTitle>
                <CardDescription className="text-sm text-muted-foreground">
                  Humne{" "}
                  <span className="font-medium text-foreground break-all">
                    {email}
                  </span>{" "}
                  par 6-digit code bheja hai.
                </CardDescription>
              </div>
            </CardHeader>

            <CardContent className="space-y-5">
              {/* Error Banner */}
              {error && (
                <div
                  role="alert"
                  className="rounded-lg border border-destructive/30 bg-destructive/10 px-3.5 py-2.5 text-sm text-destructive"
                >
                  {error}
                </div>
              )}

              {/* OTP Form */}
              <form onSubmit={handleSubmit} className="space-y-4">
                <div className="space-y-2">
                  <Label htmlFor="otp" className="sr-only">
                    6-digit OTP
                  </Label>
                  <Input
                    id="otp"
                    type="text"
                    inputMode="numeric"
                    autoComplete="one-time-code"
                    maxLength={6}
                    placeholder="••••••"
                    value={otp}
                    onChange={(e) => {
                      if (error) resetError();
                      setOtp(e.target.value.replace(/\D/g, ""));
                    }}
                    required
                    className="h-12 text-center text-xl font-semibold tracking-[0.5em] pl-[0.5em]"
                  />
                  <p className="text-xs text-center text-muted-foreground">
                    Inbox nahi mila? Spam/Junk folder bhi check kar lein.
                  </p>
                </div>

                <Button
                  type="submit"
                  disabled={loading || otp.length !== 6}
                  className="w-full h-10 font-medium cursor-pointer"
                >
                  {loading ? (
                    <>
                      <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                      Verifying...
                    </>
                  ) : (
                    "Verify & Continue"
                  )}
                </Button>
              </form>
            </CardContent>

            <CardFooter className="flex justify-center border-t border-border/60 pt-4 pb-5">
              <Link
                to={purpose === "register" ? "/register" : "/login"}
                className="inline-flex items-center gap-1.5 text-sm text-muted-foreground hover:text-foreground transition-colors"
              >
                <ArrowLeft className="h-4 w-4" />
                Back to {purpose === "register" ? "Register" : "Login"}
              </Link>
            </CardFooter>
          </Card>
        </div>
      </div>
    </div>
  );
};

export default VerifyOtpPage;