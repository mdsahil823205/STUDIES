import React from "react";
import { useNavigate } from "react-router-dom";
import WelcomeNavbar from "@/features/welcome/components/WelcomeNavbar.jsx";
import PricingHeader from "../components/PricingHeader.jsx";
import PricingCard from "../components/PricingCard.jsx";
import PricingFaqNote from "../components/PricingFaqNote.jsx";
import { pricingPlans } from "../data/pricingPlans.js";

const PricingPage = () => {
    const navigate = useNavigate();

    const handleSelectPlan = (plan) => {
        if (plan.id === "starter") {
            navigate("/dashboard");
            return;
        }

        // Yahan baad mein Razorpay / Stripe checkout API call connect hoga
        console.log("Selected plan:", plan.id, plan.price);
    };

    return (
        <div className="min-h-screen bg-background text-foreground flex flex-col">
            <WelcomeNavbar />

            <main className="flex-1">
                <PricingHeader />

                <section className="max-w-6xl mx-auto px-4 sm:px-6 py-12 sm:py-16 space-y-10">
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-6 items-stretch">
                        {pricingPlans.map((plan) => (
                            <PricingCard
                                key={plan.id}
                                plan={plan}
                                onSelectPlan={handleSelectPlan}
                            />
                        ))}
                    </div>

                    <PricingFaqNote />
                </section>
            </main>
        </div>
    );
};

export default PricingPage;