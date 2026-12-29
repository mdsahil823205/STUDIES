import React from "react";
import { ShieldCheck } from "lucide-react";

const PricingFaqNote = () => {
    return (
        <div className="rounded-xl border border-border bg-muted/30 p-5 sm:p-6 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
            <div className="flex items-start gap-3">
                <div className="h-9 w-9 rounded-lg border border-border bg-card flex items-center justify-center shrink-0 mt-0.5">
                    <ShieldCheck className="h-4 w-4 text-primary" />
                </div>
                <div className="space-y-1">
                    <p className="text-sm font-medium text-foreground">
                        One-time credit packs — no auto-renewal
                    </p>
                    <p className="text-xs sm:text-sm text-muted-foreground">
                        Credits aapke account mein safe rehte hain aur sirf tab katenge jab
                        aapka AI agent koi task ya MCP tool execute karega.
                    </p>
                </div>
            </div>

            <span className="text-xs font-medium text-muted-foreground whitespace-nowrap">
                Secure INR checkout (UPI / Card)
            </span>
        </div>
    );
};

export default PricingFaqNote;