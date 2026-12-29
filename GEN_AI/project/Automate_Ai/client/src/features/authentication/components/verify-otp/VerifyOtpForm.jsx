import React from "react";
import { Loader2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";

const VerifyOtpForm = ({ otp, loading, onOtpChange, onSubmit }) => {
  return (
    <form onSubmit={onSubmit} className="space-y-4">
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
          onChange={onOtpChange}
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
  );
};

export default VerifyOtpForm;