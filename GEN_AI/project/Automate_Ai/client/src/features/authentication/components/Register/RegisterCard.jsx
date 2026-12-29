import React, { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { useAuth } from "../../hooks/useAuth.js";
import GoogleAuthButton from "../GoogleAuthButton.jsx";
import RegisterForm from "./RegisterForm.jsx";

const RegisterCard = () => {
  const { register, loading, error, resetError } = useAuth();
  const navigate = useNavigate();

  const [form, setForm] = useState({ name: "", email: "", password: "" });

  const handleChange = (e) => {
    if (error) resetError();
    setForm((prev) => ({ ...prev, [e.target.name]: e.target.value }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    const result = await register(form);
    if (result.success) {
      navigate("/verify-otp", {
        state: { email: form.email, purpose: "register" },
      });
    }
  };

  return (
    <Card className="border-border bg-card shadow-sm">
      <CardHeader className="space-y-1.5 text-center pb-4">
        <CardTitle className="text-2xl font-semibold tracking-tight">
          Create account
        </CardTitle>
        <CardDescription className="text-sm text-muted-foreground">
          AutomateAi par shuru karne ke liye details bharein
        </CardDescription>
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

        <RegisterForm
          form={form}
          loading={loading}
          onChange={handleChange}
          onSubmit={handleSubmit}
        />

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
          Already have an account?{" "}
          <Link
            to="/login"
            className="font-medium text-foreground underline-offset-4 hover:underline"
          >
            Sign in
          </Link>
        </p>
      </CardFooter>
    </Card>
  );
};

export default RegisterCard;