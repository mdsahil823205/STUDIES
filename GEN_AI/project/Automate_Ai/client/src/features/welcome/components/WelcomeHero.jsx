import React from "react";
import { Link } from "react-router-dom";
import { ArrowRight, Bot, Sparkles, Unplug } from "lucide-react";
import { Button, buttonVariants } from "@/components/ui/button";

const WelcomeHero = ({ user }) => {
    const firstName = user?.name?.split(" ")[0] || "there";

    return (
        <section className="relative overflow-hidden border-b border-border">
            <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_50%_-10%,hsl(var(--primary)/0.14),transparent_60%)]"
            />

            <div className="relative max-w-6xl mx-auto px-4 sm:px-6 py-14 sm:py-20 grid lg:grid-cols-12 gap-10 items-center">
                {/* Left Copy */}
                <div className="lg:col-span-7 space-y-5 text-center lg:text-left">
                    <div className="inline-flex items-center gap-2 rounded-full border border-border bg-muted/60 px-3.5 py-1 text-xs font-medium text-muted-foreground">
                        <Sparkles className="h-3.5 w-3.5 text-primary" />
                        Quick Start Guide · Powered by MCP
                    </div>

                    <h1 className="text-3xl sm:text-4xl lg:text-5xl font-bold tracking-tight leading-[1.12]">
                        Welcome, {firstName}. Apne apps ko{" "}
                        <span className="text-primary">AI Agents</span> se chalayein.
                    </h1>

                    <p className="text-sm sm:text-base text-muted-foreground max-w-xl mx-auto lg:mx-0 leading-relaxed">
                        Bas ek baar apna Instagram, Gmail, aur Calendar connect karein.
                        Uske baad sirf normal bhasha mein command dein — captions, replies,
                        scheduling aur execution AI khud handle karega.
                    </p>

                    <div className="pt-2 flex flex-col sm:flex-row items-center justify-center lg:justify-start gap-3">
                        <Link
                            to="/integrations"
                            className={`${buttonVariants({ size: "lg" })} w-full sm:w-auto px-6 gap-2`}
                        >
                            <Unplug className="h-4 w-4" />
                            Connect Apps
                        </Link>

                        <Link
                            to="/agents/create"
                            className={`${buttonVariants({ variant: "outline", size: "lg" })} w-full sm:w-auto px-6 gap-2`}
                        >
                            Create Your First Agent
                            <ArrowRight className="h-4 w-4" />
                        </Link>
                    </div>
                </div>

                {/* Right Live Prompt Preview Card */}
                <div className="lg:col-span-5">
                    <div className="rounded-xl border border-border bg-card shadow-sm overflow-hidden">
                        <div className="px-4 py-3 border-b border-border bg-muted/40 flex items-center justify-between">
                            <div className="flex items-center gap-2">
                                <div className="h-6 w-6 rounded-md bg-primary text-primary-foreground flex items-center justify-center">
                                    <Bot className="h-3.5 w-3.5" />
                                </div>
                                <span className="text-xs font-medium">AutomateAi Agent</span>
                            </div>
                            <span className="inline-flex items-center gap-1.5 text-[11px] text-muted-foreground">
                                <span className="h-2 w-2 rounded-full bg-emerald-500" />
                                MCP Connected
                            </span>
                        </div>

                        <div className="p-4 space-y-3 text-xs sm:text-sm">
                            {/* User message */}
                            <div className="ml-auto max-w-[88%] rounded-xl rounded-tr-sm bg-primary text-primary-foreground px-3.5 py-2.5 leading-relaxed">
                                &ldquo;Mera Instagram par yeh product photo post kar do, acha
                                caption aur hashtags khud bana dena.&rdquo;
                            </div>

                            {/* AI action log */}
                            <div className="mr-auto max-w-[92%] rounded-xl rounded-tl-sm border border-border bg-muted/50 px-3.5 py-3 space-y-2">
                                <p className="font-medium text-foreground">
                                    Samajh gaya! Main ye steps run kar raha hoon:
                                </p>
                                <ul className="space-y-1 text-xs text-muted-foreground">
                                    <li>✓ Image analyze karke engaging caption generate kiya</li>
                                    <li>✓ Reach ke liye 8 relevant hashtags select kiye</li>
                                    <li>✓ Instagram MCP tool se post publish hone ko ready</li>
                                </ul>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
};

export default WelcomeHero;