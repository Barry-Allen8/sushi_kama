"use client";

import {
    createContext,
    useContext,
    useState,
    useEffect,
    useCallback,
    useMemo,
    type ReactNode,
} from "react";
import type { CartItem, OrderType } from "@/types/order";

interface CartContextValue {
    items: CartItem[];
    orderType: OrderType;
    setOrderType: (type: OrderType) => void;
    addItem: (item: Omit<CartItem, "quantity">) => void;
    removeItem: (menuItemId: string) => void;
    updateQuantity: (menuItemId: string, quantity: number) => void;
    clearCart: () => void;
    totalItems: number;
    totalPrice: number;
    deliveryFee: number;
    grandTotal: number;
}

const CartContext = createContext<CartContextValue | null>(null);

const STORAGE_KEY = "sushi-kama-cart";
const DELIVERY_FEE = 10;
const MIN_DELIVERY_ORDER = 80;

function loadCart(): CartItem[] {
    if (typeof window === "undefined") return [];
    try {
        const stored = localStorage.getItem(STORAGE_KEY);
        if (stored) {
            const parsed = JSON.parse(stored);
            if (Array.isArray(parsed)) return parsed;
        }
    } catch {
        /* ignore */
    }
    return [];
}

function saveCart(items: CartItem[]) {
    try {
        localStorage.setItem(STORAGE_KEY, JSON.stringify(items));
    } catch {
        /* ignore */
    }
}

export function CartProvider({ children }: { children: ReactNode }) {
    const [items, setItems] = useState<CartItem[]>([]);
    const [orderType, setOrderType] = useState<OrderType>("delivery");
    const [hydrated, setHydrated] = useState(false);

    useEffect(() => {
        setItems(loadCart());
        setHydrated(true);
    }, []);

    useEffect(() => {
        if (hydrated) saveCart(items);
    }, [items, hydrated]);

    const addItem = useCallback((item: Omit<CartItem, "quantity">) => {
        setItems((prev) => {
            const existing = prev.find((i) => i.menuItemId === item.menuItemId);
            if (existing) {
                return prev.map((i) =>
                    i.menuItemId === item.menuItemId
                        ? { ...i, quantity: i.quantity + 1 }
                        : i
                );
            }
            return [...prev, { ...item, quantity: 1 }];
        });
    }, []);

    const removeItem = useCallback((menuItemId: string) => {
        setItems((prev) => prev.filter((i) => i.menuItemId !== menuItemId));
    }, []);

    const updateQuantity = useCallback(
        (menuItemId: string, quantity: number) => {
            if (quantity <= 0) {
                removeItem(menuItemId);
                return;
            }
            setItems((prev) =>
                prev.map((i) =>
                    i.menuItemId === menuItemId ? { ...i, quantity } : i
                )
            );
        },
        [removeItem]
    );

    const clearCart = useCallback(() => {
        setItems([]);
    }, []);

    const totalItems = useMemo(
        () => items.reduce((acc, i) => acc + i.quantity, 0),
        [items]
    );

    const totalPrice = useMemo(
        () => items.reduce((acc, i) => acc + i.price * i.quantity, 0),
        [items]
    );

    const deliveryFee = useMemo(
        () =>
            orderType === "delivery" && totalPrice >= MIN_DELIVERY_ORDER
                ? DELIVERY_FEE
                : 0,
        [orderType, totalPrice]
    );

    const grandTotal = useMemo(
        () => totalPrice + deliveryFee,
        [totalPrice, deliveryFee]
    );

    const value = useMemo<CartContextValue>(
        () => ({
            items,
            orderType,
            setOrderType,
            addItem,
            removeItem,
            updateQuantity,
            clearCart,
            totalItems,
            totalPrice,
            deliveryFee,
            grandTotal,
        }),
        [
            items,
            orderType,
            addItem,
            removeItem,
            updateQuantity,
            clearCart,
            totalItems,
            totalPrice,
            deliveryFee,
            grandTotal,
        ]
    );

    return <CartContext.Provider value={value}>{children}</CartContext.Provider>;
}

export function useCart(): CartContextValue {
    const context = useContext(CartContext);
    if (!context) {
        throw new Error("useCart must be used within a CartProvider");
    }
    return context;
}

export { MIN_DELIVERY_ORDER, DELIVERY_FEE };
