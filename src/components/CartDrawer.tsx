"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
    ShoppingCart,
    X,
    Plus,
    Minus,
    Trash2,
    ArrowRight,
} from "lucide-react";
import { useCart, MIN_DELIVERY_ORDER, DELIVERY_FEE } from "@/lib/CartContext";
import { useLanguage } from "@/lib/language";

interface CartDrawerProps {
    onCheckout: () => void;
}

export default function CartDrawer({ onCheckout }: CartDrawerProps) {
    const [isOpen, setIsOpen] = useState(false);
    const { language } = useLanguage();
    const isPl = language === "pl";
    const {
        items,
        orderType,
        setOrderType,
        totalItems,
        totalPrice,
        deliveryFee,
        grandTotal,
        updateQuantity,
        removeItem,
    } = useCart();

    if (totalItems === 0) return null;

    const meetsMinimum =
        orderType === "pickup" || totalPrice >= MIN_DELIVERY_ORDER;

    return (
        <>
            {/* Floating bar */}
            <motion.button
                initial={{ y: 100, opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                exit={{ y: 100, opacity: 0 }}
                onClick={() => setIsOpen(true)}
                className="fixed bottom-6 left-1/2 z-50 flex -translate-x-1/2 items-center gap-3 rounded-full bg-amber-600 px-6 py-3.5 font-semibold text-white shadow-2xl shadow-amber-600/30 transition-all hover:bg-amber-500 hover:shadow-amber-500/40"
            >
                <span className="flex h-7 w-7 items-center justify-center rounded-full bg-white/20 text-sm font-bold">
                    {totalItems}
                </span>
                <span className="uppercase tracking-wider">
                    {isPl ? "Koszyk" : "Cart"}
                </span>
                <span className="font-bold">{totalPrice.toFixed(2)} zł</span>
            </motion.button>

            {/* Drawer backdrop */}
            <AnimatePresence>
                {isOpen && (
                    <>
                        <motion.div
                            initial={{ opacity: 0 }}
                            animate={{ opacity: 1 }}
                            exit={{ opacity: 0 }}
                            onClick={() => setIsOpen(false)}
                            className="fixed inset-0 z-50 bg-black/60 backdrop-blur-sm"
                        />
                        {/* Drawer panel */}
                        <motion.div
                            initial={{ x: "100%" }}
                            animate={{ x: 0 }}
                            exit={{ x: "100%" }}
                            transition={{ type: "spring", damping: 30, stiffness: 300 }}
                            className="fixed right-0 top-0 z-50 flex h-full w-full max-w-md flex-col bg-neutral-950 shadow-2xl"
                        >
                            {/* Header */}
                            <div className="flex items-center justify-between border-b border-neutral-800 p-4">
                                <div className="flex items-center gap-2">
                                    <ShoppingCart size={20} className="text-amber-500" />
                                    <h2 className="font-heading text-lg font-bold text-white">
                                        {isPl ? "Twój koszyk" : "Your cart"}
                                    </h2>
                                    <span className="rounded-full bg-amber-600/20 px-2 py-0.5 text-xs font-bold text-amber-400">
                                        {totalItems}
                                    </span>
                                </div>
                                <button
                                    onClick={() => setIsOpen(false)}
                                    className="rounded-full p-2 text-neutral-400 transition-colors hover:bg-neutral-800 hover:text-white"
                                    aria-label={isPl ? "Zamknij koszyk" : "Close cart"}
                                >
                                    <X size={20} />
                                </button>
                            </div>

                            {/* Order type toggle */}
                            <div className="border-b border-neutral-800 p-4">
                                <div className="flex overflow-hidden rounded-lg border border-neutral-800">
                                    <button
                                        onClick={() => setOrderType("delivery")}
                                        className={`flex-1 py-2.5 text-center text-sm font-medium transition-colors ${orderType === "delivery"
                                                ? "bg-amber-600 text-white"
                                                : "text-neutral-400 hover:text-white"
                                            }`}
                                    >
                                        {isPl ? "Dostawa" : "Delivery"}
                                    </button>
                                    <button
                                        onClick={() => setOrderType("pickup")}
                                        className={`flex-1 py-2.5 text-center text-sm font-medium transition-colors ${orderType === "pickup"
                                                ? "bg-amber-600 text-white"
                                                : "text-neutral-400 hover:text-white"
                                            }`}
                                    >
                                        {isPl ? "Odbiór osobisty" : "Pickup"}
                                    </button>
                                </div>
                            </div>

                            {/* Items */}
                            <div className="flex-1 overflow-y-auto p-4">
                                <div className="space-y-3">
                                    {items.map((item) => (
                                        <div
                                            key={item.menuItemId}
                                            className="flex items-start gap-3 rounded-lg border border-neutral-800 bg-neutral-900/50 p-3"
                                        >
                                            <div className="min-w-0 flex-1">
                                                <h4 className="text-sm font-semibold text-white">
                                                    {item.name}
                                                </h4>
                                                {item.pieces && (
                                                    <span className="text-xs text-neutral-500">
                                                        {item.pieces} {isPl ? "szt." : "pcs"}
                                                    </span>
                                                )}
                                                <p className="mt-1 text-sm font-bold text-amber-400">
                                                    {(item.price * item.quantity).toFixed(2)} zł
                                                </p>
                                            </div>
                                            <div className="flex items-center gap-1">
                                                <button
                                                    onClick={() =>
                                                        updateQuantity(
                                                            item.menuItemId,
                                                            item.quantity - 1
                                                        )
                                                    }
                                                    className="flex h-8 w-8 items-center justify-center rounded-lg border border-neutral-700 text-neutral-400 transition-colors hover:border-amber-600 hover:text-amber-400"
                                                    aria-label={isPl ? "Mniej" : "Less"}
                                                >
                                                    <Minus size={14} />
                                                </button>
                                                <span className="w-8 text-center text-sm font-bold text-white">
                                                    {item.quantity}
                                                </span>
                                                <button
                                                    onClick={() =>
                                                        updateQuantity(
                                                            item.menuItemId,
                                                            item.quantity + 1
                                                        )
                                                    }
                                                    className="flex h-8 w-8 items-center justify-center rounded-lg border border-neutral-700 text-neutral-400 transition-colors hover:border-amber-600 hover:text-amber-400"
                                                    aria-label={isPl ? "Więcej" : "More"}
                                                >
                                                    <Plus size={14} />
                                                </button>
                                                <button
                                                    onClick={() => removeItem(item.menuItemId)}
                                                    className="ml-1 flex h-8 w-8 items-center justify-center rounded-lg text-neutral-500 transition-colors hover:bg-red-600/10 hover:text-red-400"
                                                    aria-label={isPl ? "Usuń" : "Remove"}
                                                >
                                                    <Trash2 size={14} />
                                                </button>
                                            </div>
                                        </div>
                                    ))}
                                </div>
                            </div>

                            {/* Footer */}
                            <div className="border-t border-neutral-800 p-4">
                                <div className="mb-3 space-y-1">
                                    <div className="flex justify-between text-sm text-neutral-400">
                                        <span>{isPl ? "Suma" : "Subtotal"}</span>
                                        <span>{totalPrice.toFixed(2)} zł</span>
                                    </div>
                                    {orderType === "delivery" && (
                                        <div className="flex justify-between text-sm text-neutral-400">
                                            <span>{isPl ? "Dostawa" : "Delivery"}</span>
                                            <span>
                                                {totalPrice >= MIN_DELIVERY_ORDER
                                                    ? `${DELIVERY_FEE.toFixed(2)} zł`
                                                    : isPl
                                                        ? `Min. ${MIN_DELIVERY_ORDER} zł`
                                                        : `Min. ${MIN_DELIVERY_ORDER} zł`}
                                            </span>
                                        </div>
                                    )}
                                    <div className="flex justify-between border-t border-neutral-800 pt-2 text-base font-bold text-white">
                                        <span>{isPl ? "Razem" : "Total"}</span>
                                        <span className="text-amber-400">
                                            {grandTotal.toFixed(2)} zł
                                        </span>
                                    </div>
                                </div>

                                {!meetsMinimum && (
                                    <p className="mb-3 text-center text-xs text-red-400">
                                        {isPl
                                            ? `Minimalna wartość zamówienia z dostawą: ${MIN_DELIVERY_ORDER} zł. Brakuje ${(
                                                MIN_DELIVERY_ORDER - totalPrice
                                            ).toFixed(2)} zł.`
                                            : `Min. delivery order: ${MIN_DELIVERY_ORDER} zł. Missing ${(
                                                MIN_DELIVERY_ORDER - totalPrice
                                            ).toFixed(2)} zł.`}
                                    </p>
                                )}

                                <button
                                    onClick={() => {
                                        setIsOpen(false);
                                        onCheckout();
                                    }}
                                    disabled={!meetsMinimum}
                                    className="flex w-full items-center justify-center gap-2 rounded-lg bg-amber-600 py-3.5 font-semibold uppercase tracking-wider text-white transition-all hover:bg-amber-500 disabled:cursor-not-allowed disabled:opacity-50 disabled:hover:bg-amber-600"
                                >
                                    {isPl ? "Przejdź do zamówienia" : "Proceed to checkout"}
                                    <ArrowRight size={18} />
                                </button>
                            </div>
                        </motion.div>
                    </>
                )}
            </AnimatePresence>
        </>
    );
}
