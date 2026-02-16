"use client";

import { useState } from "react";
import OrderMenu from "@/components/OrderMenu";
import CartDrawer from "@/components/CartDrawer";
import CheckoutForm from "@/components/CheckoutForm";

type OrderStep = "menu" | "checkout";

export default function OrderingFlow() {
    const [step, setStep] = useState<OrderStep>("menu");

    return (
        <>
            {step === "menu" && (
                <>
                    <OrderMenu />
                    <CartDrawer onCheckout={() => setStep("checkout")} />
                </>
            )}

            {step === "checkout" && (
                <div className="min-h-screen bg-neutral-950 pt-4 pb-20">
                    <CheckoutForm onBack={() => setStep("menu")} />
                </div>
            )}
        </>
    );
}
