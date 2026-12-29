import React from "react";
import { Link } from "react-router-dom";
import { ArrowRight, Bot, Play, Unplug } from "lucide-react";
import { Button, buttonVariants } from "@/components/ui/button";
import {
    Card,
    CardContent,
    CardDescription,
    CardHeader,
    CardTitle,
} from "@/components/ui/card";

const steps = [
    {
        number: "01",
        icon: Unplug,
        title: "Apne apps connect karein",
        description:
            "Integrations page se Instagram, Gmail, aur Google Calendar ko securely link karein.",
    },
    {
        number: "02",
        icon: Bot,
        title: "Ek AI Agent banayein",
        description:
            "Agent ka role, tone aur allowed MCP tools select karein — bas 1 minute mein ready.",
    },
    {
        number: "03",
        icon: Play,
        title: "Command dein aur relax karein",
        description:
            "Plain language mein task bolein; AI khud decide karke actions execute karega aur History save karega.",
    },
];

const QuickStartSteps = () => {
    return (
        <section className="border-t border-border bg-muted/30">
            <div className="max-w-6xl mx-auto px-4 sm:px-6 py-14 sm:py-16 space-y-8">
                <div className="text-center max-w-2xl mx-auto space-y-2">
                    <h2 className="text-2xl sm:text-3xl font-semibold tracking-tight">
                        Sirf 3 steps mein apna automation chalu karein
                    </h2>
                    <p className="text-sm text-muted-foreground">
                        Pehli baar aaye ho? Ye quick flow follow karein — sab kuch upar ke
                        profile menu se bhi accessible hai.
                    </p>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
                    {steps.map((step) => {
                        const Icon = step.icon;
                        return (
                            <Card key={step.number} className="border-border bg-card">
                                <CardHeader className="space-y-3">
                                    <div className="flex items-center justify-between">
                                        <div className="h-9 w-9 rounded-lg border border-border bg-muted flex items-center justify-center">
                                            <Icon className="h-4 w-4 text-primary" />
                                        </div>
                                        <span className="text-xs font-semibold text-muted-foreground">
                                            STEP {step.number}
                                        </span>
                                    </div>
                                    <CardTitle className="text-lg">{step.title}</CardTitle>
                                </CardHeader>
                                <CardContent>
                                    <CardDescription className="text-sm leading-relaxed">
                                        {step.description}
                                    </CardDescription>
                                </CardContent>
                            </Card>
                        );
                    })}
                </div>

                <div className="flex flex-col sm:flex-row items-center justify-center gap-3 pt-2">
                    <Link
                        to="/agents/create"
                        className={`${buttonVariants({ size: "lg" })} w-full sm:w-auto px-7 gap-2`}
                    >
                        Create Your First Agent
                        <ArrowRight className="h-4 w-4" />
                    </Link>

                    <Link
                        to="/dashboard"
                        className={`${buttonVariants({ variant: "outline", size: "lg" })} w-full sm:w-auto px-7`}
                    >
                        Go to Dashboard
                    </Link>
                </div>
            </div>
        </section>
    );
};

export default QuickStartSteps;