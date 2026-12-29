import React, { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { ArrowLeft, MailCheck } from "lucide-react";
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { useAuth } from "../../hooks/useAuth.js";
import VerifyOtpForm from "./VerifyOtpForm.jsx";

const VerifyOtpCard = ({ email, purpose }) => {
  const { verifyOtp, loading, error, resetError } = useAuth();
  const navigate = useNavigate();
  const [otp, setOtp] = useState("");

  const handleOtpChange = (e) => {
    if (error) resetError();
    setOtp(e.target.value.replace(/\D/g, ""));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    const result = await verifyOtp({ email, otp, purpose });
    if (result.success) {
      navigate("/welcome", { replace: true });
    }
  };

  return (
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

        <VerifyOtpForm
          otp={otp}
          loading={loading}
          onOtpChange={handleOtpChange}
          onSubmit={handleSubmit}
        />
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
  );
};

export default VerifyOtpCard;