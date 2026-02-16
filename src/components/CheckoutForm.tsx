"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import {
    ArrowLeft,
    CheckCircle2,
    Truck,
    MapPin,
    AlertCircle,
    Loader2,
} from "lucide-react";
import { useCart, DELIVERY_FEE, MIN_DELIVERY_ORDER } from "@/lib/CartContext";
import { useLanguage } from "@/lib/language";
import { orderSchema } from "@/types/order";
import type { OrderType, PaymentMethod, DeliveryAddress } from "@/types/order";

interface CheckoutFormProps {
    onBack: () => void;
}

type FieldErrors = Record<string, string>;

export default function CheckoutForm({ onBack }: CheckoutFormProps) {
    const { language } = useLanguage();
    const isPl = language === "pl";
    const {
        items,
        orderType,
        setOrderType,
        totalPrice,
        deliveryFee,
        grandTotal,
        clearCart,
    } = useCart();

    const [name, setName] = useState("");
    const [phone, setPhone] = useState("");
    const [email, setEmail] = useState("");
    const [street, setStreet] = useState("");
    const [buildingNumber, setBuildingNumber] = useState("");
    const [flatNumber, setFlatNumber] = useState("");
    const [floor, setFloor] = useState("");
    const [city, setCity] = useState("Bydgoszcz");
    const [postalCode, setPostalCode] = useState("");
    const [paymentMethod, setPaymentMethod] = useState<PaymentMethod>("cash");
    const [comment, setComment] = useState("");
    const [errors, setErrors] = useState<FieldErrors>({});
    const [isSubmitting, setIsSubmitting] = useState(false);
    const [isSuccess, setIsSuccess] = useState(false);
    const [submitError, setSubmitError] = useState("");

    const getApiErrorMessage = (code?: string, fallback?: string) => {
        switch (code) {
            case "ORDERING_NOT_CONFIGURED":
                return isPl
                    ? "System zamówień nie jest jeszcze skonfigurowany. Skontaktuj się z restauracją."
                    : "Ordering backend is not configured yet. Please contact the restaurant.";
            case "ORDERS_TABLE_MISSING":
                return isPl
                    ? "Baza danych zamówień nie jest skonfigurowana."
                    : "Orders database table is not configured.";
            case "ORDERS_PERMISSIONS_MISSING":
                return isPl
                    ? "Brak uprawnień do zapisu zamówień w bazie."
                    : "Database permissions for creating orders are missing.";
            case "ONLINE_PAYMENT_NOT_ENABLED":
                return isPl
                    ? "Płatności online nie są jeszcze aktywne. Wybierz gotówkę lub kartę."
                    : "Online payments are not enabled yet. Choose cash or card.";
            default:
                return (
                    fallback ||
                    (isPl ? "Błąd podczas składania zamówienia" : "Order submission failed")
                );
        }
    };

    const handleSubmit = async () => {
        setErrors({});
        setSubmitError("");

        const deliveryAddress: DeliveryAddress | undefined =
            orderType === "delivery"
                ? { street, buildingNumber, flatNumber, floor, city, postalCode }
                : undefined;

        const orderData = {
            orderType,
            items: items.map((i) => ({
                menuItemId: i.menuItemId,
                name: i.name,
                price: i.price,
                quantity: i.quantity,
                pieces: i.pieces,
            })),
            customerName: name,
            customerPhone: phone,
            customerEmail: email,
            deliveryAddress,
            paymentMethod,
            comment: comment || undefined,
            subtotal: totalPrice,
            deliveryFee,
            total: grandTotal,
        };

        const result = orderSchema.safeParse(orderData);
        if (!result.success) {
            const fieldErrors: FieldErrors = {};
            for (const issue of result.error.issues) {
                const key = issue.path.join(".");
                if (!fieldErrors[key]) {
                    fieldErrors[key] = issue.message;
                }
            }
            setErrors(fieldErrors);
            return;
        }

        setIsSubmitting(true);

        try {
            const res = await fetch("/api/orders", {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify(result.data),
            });

            if (!res.ok) {
                const data = await res.json().catch(() => ({}));
                throw new Error(getApiErrorMessage(data.code, data.error));
            }

            setIsSuccess(true);
            clearCart();
        } catch (err) {
            setSubmitError(
                err instanceof Error
                    ? err.message
                    : isPl
                        ? "Nieoczekiwany błąd"
                        : "Unexpected error"
            );
        } finally {
            setIsSubmitting(false);
        }
    };

    if (isSuccess) {
        return (
            <div className="flex min-h-[60vh] items-center justify-center">
                <motion.div
                    initial={{ scale: 0.9, opacity: 0 }}
                    animate={{ scale: 1, opacity: 1 }}
                    className="mx-auto max-w-md rounded-xl border border-neutral-800 bg-neutral-900 p-8 text-center"
                >
                    <CheckCircle2 className="mx-auto mb-4 h-16 w-16 text-emerald-400" />
                    <h2 className="font-heading mb-2 text-2xl font-bold text-white">
                        {isPl ? "Zamówienie przyjęte!" : "Order confirmed!"}
                    </h2>
                    <p className="mb-6 text-neutral-400">
                        {isPl
                            ? "Dziękujemy! Wkrótce skontaktujemy się z Tobą, aby potwierdzić zamówienie."
                            : "Thank you! We will contact you shortly to confirm your order."}
                    </p>
                    <button
                        onClick={onBack}
                        className="rounded-lg bg-amber-600 px-6 py-3 font-semibold uppercase tracking-wider text-white transition-all hover:bg-amber-500"
                    >
                        {isPl ? "Powrót do menu" : "Back to menu"}
                    </button>
                </motion.div>
            </div>
        );
    }

    const inputClass =
        "w-full rounded-lg border border-neutral-700 bg-neutral-900 px-4 py-2.5 text-sm text-white placeholder:text-neutral-500 focus:border-amber-600 focus:outline-none focus:ring-1 focus:ring-amber-600 transition-colors";

    const labelClass = "mb-1.5 block text-sm font-medium text-neutral-300";

    const getError = (field: string) => errors[field];

    const renderError = (field: string) => {
        const err = getError(field);
        if (!err) return null;
        return (
            <p className="mt-1 flex items-center gap-1 text-xs text-red-400">
                <AlertCircle size={12} /> {err}
            </p>
        );
    };

    return (
        <div className="mx-auto max-w-4xl px-4 py-6 sm:px-6">
            {/* Back button */}
            <button
                onClick={onBack}
                className="mb-6 flex items-center gap-2 text-sm text-neutral-400 transition-colors hover:text-amber-400"
            >
                <ArrowLeft size={16} />
                {isPl ? "Powrót do menu" : "Back to menu"}
            </button>

            <h1 className="font-heading mb-8 text-2xl font-bold text-white sm:text-3xl">
                {isPl ? "Zamówienie" : "Checkout"}
            </h1>

            <div className="grid gap-8 lg:grid-cols-5">
                {/* Form */}
                <div className="space-y-6 lg:col-span-3">
                    {/* Order type */}
                    <section className="rounded-xl border border-neutral-800 bg-neutral-900/50 p-5">
                        <h3 className="mb-4 text-base font-semibold text-white">
                            {isPl ? "Sposób odbioru" : "Order type"}
                        </h3>
                        <div className="grid grid-cols-2 gap-3">
                            <button
                                type="button"
                                onClick={() => setOrderType("delivery")}
                                className={`flex flex-col items-center gap-2 rounded-lg border p-4 text-sm transition-all ${orderType === "delivery"
                                        ? "border-amber-600 bg-amber-600/10 text-amber-400"
                                        : "border-neutral-700 text-neutral-400 hover:border-neutral-600"
                                    }`}
                            >
                                <Truck size={24} />
                                {isPl ? "Dostawa" : "Delivery"}
                            </button>
                            <button
                                type="button"
                                onClick={() => setOrderType("pickup")}
                                className={`flex flex-col items-center gap-2 rounded-lg border p-4 text-sm transition-all ${orderType === "pickup"
                                        ? "border-amber-600 bg-amber-600/10 text-amber-400"
                                        : "border-neutral-700 text-neutral-400 hover:border-neutral-600"
                                    }`}
                            >
                                <MapPin size={24} />
                                {isPl ? "Odbiór osobisty" : "Pickup"}
                            </button>
                        </div>
                    </section>

                    {/* Delivery address */}
                    {orderType === "delivery" && (
                        <motion.section
                            initial={{ height: 0, opacity: 0 }}
                            animate={{ height: "auto", opacity: 1 }}
                            exit={{ height: 0, opacity: 0 }}
                            className="overflow-hidden rounded-xl border border-neutral-800 bg-neutral-900/50 p-5"
                        >
                            <h3 className="mb-4 text-base font-semibold text-white">
                                {isPl ? "Adres dostawy" : "Delivery address"}
                            </h3>
                            <div className="grid grid-cols-2 gap-4">
                                <div className="col-span-2 sm:col-span-1">
                                    <label className={labelClass}>
                                        {isPl ? "Ulica" : "Street"} *
                                    </label>
                                    <input
                                        type="text"
                                        value={street}
                                        onChange={(e) => setStreet(e.target.value)}
                                        placeholder={isPl ? "np. Gdańska" : "e.g. Main Street"}
                                        className={inputClass}
                                    />
                                    {renderError("deliveryAddress.street")}
                                </div>
                                <div>
                                    <label className={labelClass}>
                                        {isPl ? "Nr budynku" : "Building"} *
                                    </label>
                                    <input
                                        type="text"
                                        value={buildingNumber}
                                        onChange={(e) => setBuildingNumber(e.target.value)}
                                        placeholder="12A"
                                        className={inputClass}
                                    />
                                    {renderError("deliveryAddress.buildingNumber")}
                                </div>
                                <div>
                                    <label className={labelClass}>
                                        {isPl ? "Nr mieszkania" : "Flat"}
                                    </label>
                                    <input
                                        type="text"
                                        value={flatNumber}
                                        onChange={(e) => setFlatNumber(e.target.value)}
                                        placeholder="5"
                                        className={inputClass}
                                    />
                                </div>
                                <div>
                                    <label className={labelClass}>
                                        {isPl ? "Piętro" : "Floor"}
                                    </label>
                                    <input
                                        type="text"
                                        value={floor}
                                        onChange={(e) => setFloor(e.target.value)}
                                        placeholder="3"
                                        className={inputClass}
                                    />
                                </div>
                                <div>
                                    <label className={labelClass}>
                                        {isPl ? "Miasto" : "City"} *
                                    </label>
                                    <input
                                        type="text"
                                        value={city}
                                        onChange={(e) => setCity(e.target.value)}
                                        className={inputClass}
                                    />
                                    {renderError("deliveryAddress.city")}
                                </div>
                                <div>
                                    <label className={labelClass}>
                                        {isPl ? "Kod pocztowy" : "Postal code"} *
                                    </label>
                                    <input
                                        type="text"
                                        value={postalCode}
                                        onChange={(e) => setPostalCode(e.target.value)}
                                        placeholder="85-001"
                                        className={inputClass}
                                    />
                                    {renderError("deliveryAddress.postalCode")}
                                </div>
                            </div>
                        </motion.section>
                    )}

                    {/* Customer info */}
                    <section className="rounded-xl border border-neutral-800 bg-neutral-900/50 p-5">
                        <h3 className="mb-4 text-base font-semibold text-white">
                            {isPl ? "Dane kontaktowe" : "Contact information"}
                        </h3>
                        <div className="space-y-4">
                            <div>
                                <label className={labelClass}>
                                    {isPl ? "Imię i nazwisko" : "Full name"} *
                                </label>
                                <input
                                    type="text"
                                    value={name}
                                    onChange={(e) => setName(e.target.value)}
                                    placeholder={isPl ? "Jan Kowalski" : "John Smith"}
                                    className={inputClass}
                                />
                                {renderError("customerName")}
                            </div>
                            <div className="grid grid-cols-2 gap-4">
                                <div>
                                    <label className={labelClass}>
                                        {isPl ? "Telefon" : "Phone"} *
                                    </label>
                                    <input
                                        type="tel"
                                        value={phone}
                                        onChange={(e) => setPhone(e.target.value)}
                                        placeholder="577 578 222"
                                        className={inputClass}
                                    />
                                    {renderError("customerPhone")}
                                </div>
                                <div>
                                    <label className={labelClass}>Email *</label>
                                    <input
                                        type="email"
                                        value={email}
                                        onChange={(e) => setEmail(e.target.value)}
                                        placeholder="jan@example.com"
                                        className={inputClass}
                                    />
                                    {renderError("customerEmail")}
                                </div>
                            </div>
                        </div>
                    </section>

                    {/* Payment method */}
                    <section className="rounded-xl border border-neutral-800 bg-neutral-900/50 p-5">
                        <h3 className="mb-4 text-base font-semibold text-white">
                            {isPl ? "Metoda płatności" : "Payment method"}
                        </h3>
                        <div className="grid grid-cols-3 gap-3">
                            {(
                                [
                                    {
                                        value: "cash",
                                        label: isPl ? "Gotówka" : "Cash",
                                    },
                                    {
                                        value: "card",
                                        label: isPl ? "Karta" : "Card",
                                    },
                                    {
                                        value: "online",
                                        label: "Online",
                                    },
                                ] as const
                            ).map((opt) => (
                                <button
                                    key={opt.value}
                                    type="button"
                                    onClick={() => setPaymentMethod(opt.value)}
                                    className={`rounded-lg border py-3 text-center text-sm font-medium transition-all ${paymentMethod === opt.value
                                            ? "border-amber-600 bg-amber-600/10 text-amber-400"
                                            : "border-neutral-700 text-neutral-400 hover:border-neutral-600"
                                        }`}
                                >
                                    {opt.label}
                                </button>
                            ))}
                        </div>
                    </section>

                    {/* Comment */}
                    <section className="rounded-xl border border-neutral-800 bg-neutral-900/50 p-5">
                        <h3 className="mb-4 text-base font-semibold text-white">
                            {isPl ? "Komentarz" : "Comment"}
                        </h3>
                        <textarea
                            rows={3}
                            value={comment}
                            onChange={(e) => setComment(e.target.value)}
                            placeholder={
                                isPl
                                    ? "Dodatkowe uwagi do zamówienia..."
                                    : "Additional notes for your order..."
                            }
                            className={inputClass + " resize-none"}
                        />
                    </section>
                </div>

                {/* Order summary sidebar */}
                <div className="lg:col-span-2">
                    <div className="sticky top-24 rounded-xl border border-neutral-800 bg-neutral-900/50 p-5">
                        <h3 className="mb-4 text-base font-semibold text-white">
                            {isPl ? "Podsumowanie" : "Order summary"}
                        </h3>
                        <div className="mb-4 max-h-64 space-y-2 overflow-y-auto">
                            {items.map((item) => (
                                <div
                                    key={item.menuItemId}
                                    className="flex justify-between text-sm"
                                >
                                    <span className="text-neutral-300">
                                        {item.quantity}× {item.name}
                                    </span>
                                    <span className="text-neutral-400">
                                        {(item.price * item.quantity).toFixed(2)} zł
                                    </span>
                                </div>
                            ))}
                        </div>
                        <div className="space-y-2 border-t border-neutral-800 pt-3">
                            <div className="flex justify-between text-sm text-neutral-400">
                                <span>{isPl ? "Suma" : "Subtotal"}</span>
                                <span>{totalPrice.toFixed(2)} zł</span>
                            </div>
                            {orderType === "delivery" && (
                                <div className="flex justify-between text-sm text-neutral-400">
                                    <span>{isPl ? "Dostawa" : "Delivery"}</span>
                                    <span>{deliveryFee.toFixed(2)} zł</span>
                                </div>
                            )}
                            <div className="flex justify-between border-t border-neutral-800 pt-2 text-lg font-bold text-white">
                                <span>{isPl ? "Razem" : "Total"}</span>
                                <span className="text-amber-400">
                                    {grandTotal.toFixed(2)} zł
                                </span>
                            </div>
                        </div>

                        {submitError && (
                            <p className="mt-3 flex items-center gap-1 text-sm text-red-400">
                                <AlertCircle size={14} /> {submitError}
                            </p>
                        )}

                        <button
                            onClick={handleSubmit}
                            disabled={isSubmitting || items.length === 0}
                            className="mt-4 flex w-full items-center justify-center gap-2 rounded-lg bg-amber-600 py-3.5 font-semibold uppercase tracking-wider text-white transition-all hover:bg-amber-500 disabled:cursor-not-allowed disabled:opacity-50"
                        >
                            {isSubmitting ? (
                                <>
                                    <Loader2 size={18} className="animate-spin" />
                                    {isPl ? "Wysyłanie..." : "Submitting..."}
                                </>
                            ) : (
                                <>{isPl ? "Złóż zamówienie" : "Place order"}</>
                            )}
                        </button>
                    </div>
                </div>
            </div>
        </div>
    );
}
