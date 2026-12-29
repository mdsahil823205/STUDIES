import React from "react";
import { Link } from "react-router-dom";
import {
    ArrowRight,
    Calendar,
    Mail,
    MessageSquareText,
} from "lucide-react";
import { Button, buttonVariants } from "@/components/ui/button";
import {
    Card,
    CardContent,
    CardDescription,
    CardFooter,
    CardHeader,
    CardTitle,
} from "@/components/ui/card";

const InstagramIcon = ({ className = "h-5 w-5" }) => (
    <svg
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
        className={className}
        aria-hidden="true"
    >
        <rect width="20" height="20" x="2" y="2" rx="5" ry="5" />
        <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
        <line x1="17.5" x2="17.51" y1="6.5" y2="6.5" />
    </svg>
);

const integrations = [
    {
        name: "Instagram",
        tag: "MCP Tool",
        icon: InstagramIcon,
        accent: "text-pink-500 bg-pink-500/10 border-pink-500/20",
        description:
            "Photo ya reel upload karein — AI khud aesthetic caption, hashtags aur posting decision le kar publish karega.",
        prompt: "“Yeh photo Instagram par post kar do aur trending caption lagao.”",
        highlights: ["Auto caption & hashtags", "Smart tone matching", "Direct publishing"],
    },
    {
        name: "Gmail",
        tag: "MCP Tool",
        icon: Mail,
        accent: "text-red-500 bg-red-500/10 border-red-500/20",
        description:
            "Inbox summarize karwayein, professional replies draft karein, ya important emails bina manual typing ke bhej dein.",
        prompt: "“Aaj ke unread client emails summarize karo aur follow-up draft karo.”",
        highlights: ["Smart inbox summary", "Context-aware replies", "Auto send & labels"],
    },
    {
        name: "Google Calendar",
        tag: "MCP Tool",
        icon: Calendar,
        accent: "text-blue-500 bg-blue-500/10 border-blue-500/20",
        description:
            "Free slots check karna, meetings schedule karna aur reminders set karna sirf ek line ke command se.",
        prompt: "“Kal shaam 5 baje Rohit ke saath 30 min meeting schedule kar do.”",
        highlights: ["Conflict-free slots", "Instant event creation", "Automated reminders"],
    },
];

const McpIntegrations = () => {
    return (
        <section className="max-w-6xl mx-auto px-4 sm:px-6 py-14 sm:py-18 space-y-8">
            <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
                <div className="space-y-1.5">
                    <h2 className="text-2xl sm:text-3xl font-semibold tracking-tight">
                        Ek workspace, aapke saare apps connected
                    </h2>
                    <p className="text-sm sm:text-base text-muted-foreground max-w-2xl">
                        Model Context Protocol (MCP) ki madad se aapke AI agents directly
                        aapke tools ke saath securely interact karte hain.
                    </p>
                </div>

                <Link
                    to="/integrations"
                    className={`${buttonVariants({ variant: "ghost", size: "sm" })} self-start sm:self-auto gap-1.5`}
                >
                    View all integrations
                    <ArrowRight className="h-4 w-4" />
                </Link>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
                {integrations.map((item) => {
                    const Icon = item.icon;
                    return (
                        <Card
                            key={item.name}
                            className="border-border bg-card flex flex-col justify-between transition-colors hover:border-primary/40"
                        >
                            <CardHeader className="space-y-4">
                                <div className="flex items-center justify-between">
                                    <div
                                        className={`h-11 w-11 rounded-xl border flex items-center justify-center ${item.accent}`}
                                    >
                                        <Icon className="h-5 w-5" />
                                    </div>
                                    <span className="rounded-full border border-border bg-muted px-2.5 py-0.5 text-[11px] font-medium text-muted-foreground">
                                        {item.tag}
                                    </span>
                                </div>
                                <div className="space-y-1.5">
                                    <CardTitle className="text-xl">{item.name}</CardTitle>
                                    <CardDescription className="text-sm leading-relaxed">
                                        {item.description}
                                    </CardDescription>
                                </div>
                            </CardHeader>

                            <CardContent className="space-y-4">
                                <div className="rounded-lg border border-border bg-muted/40 p-3 space-y-1.5">
                                    <div className="flex items-center gap-1.5 text-[11px] font-medium text-muted-foreground">
                                        <MessageSquareText className="h-3.5 w-3.5 text-primary" />
                                        Try saying
                                    </div>
                                    <p className="text-xs leading-relaxed text-foreground">
                                        {item.prompt}
                                    </p>
                                </div>

                                <ul className="space-y-1.5 text-xs text-muted-foreground">
                                    {item.highlights.map((point) => (
                                        <li key={point} className="flex items-center gap-2">
                                            <span className="h-1.5 w-1.5 rounded-full bg-primary shrink-0" />
                                            <span>{point}</span>
                                        </li>
                                    ))}
                                </ul>
                            </CardContent>

                            <CardFooter className="pt-2">
                                <Link
                                    to="/integrations"
                                    className={`${buttonVariants({ variant: "outline", size: "sm" })} w-full gap-2 xl:py-4.5`}
                                >
                                    Connect {item.name}
                                    <ArrowRight className="h-3.5 w-3.5" />
                                </Link>
                            </CardFooter>
                        </Card>
                    );
                })}
            </div>
        </section>
    );
};

export default McpIntegrations;