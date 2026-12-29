import React from "react";

const LoginModeToggle = ({ mode, onSwitch }) => {
  return (
    <div className="grid grid-cols-2 gap-1 rounded-lg bg-muted p-1">
      <button
        type="button"
        onClick={() => onSwitch("password")}
        className={`rounded-md py-1.5 text-sm font-medium transition-all cursor-pointer ${
          mode === "password"
            ? "bg-background text-foreground shadow-sm"
            : "text-muted-foreground hover:text-foreground"
        }`}
      >
        Password
      </button>
      <button
        type="button"
        onClick={() => onSwitch("otp")}
        className={`rounded-md py-1.5 text-sm font-medium transition-all cursor-pointer ${
          mode === "otp"
            ? "bg-background text-foreground shadow-sm"
            : "text-muted-foreground hover:text-foreground"
        }`}
      >
        Email OTP
      </button>
    </div>
  );
};

export default LoginModeToggle;