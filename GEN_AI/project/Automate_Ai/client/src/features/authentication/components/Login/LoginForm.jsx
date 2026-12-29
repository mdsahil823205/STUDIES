import React, { useState } from "react";
import { Eye, EyeOff, Loader2, Lock, Mail } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input.jsx";
import { Label } from "@/components/ui/label.jsx";

const LoginForm = ({
  mode,
  form,
  loading,
  onChange,
  onSubmit,
  onSwitchToOtp,
}) => {
  const [showPassword, setShowPassword] = useState(false);

  return (
    <form onSubmit={onSubmit} className="space-y-4">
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
            onChange={onChange}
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
              onClick={onSwitchToOtp}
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
              onChange={onChange}
              required
              className="pl-9 pr-10 h-10"
            />
            <button
              type="button"
              onClick={() => setShowPassword((prev) => !prev)}
              aria-label={showPassword ? "Hide password" : "Show password"}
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
  );
};

export default LoginForm;