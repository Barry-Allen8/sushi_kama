import { z } from "zod";

export type OrderType = "delivery" | "pickup";
export type PaymentMethod = "cash" | "card" | "online";

export interface CartItem {
    menuItemId: string;
    name: string;
    price: number;
    quantity: number;
    pieces?: number;
}

export interface DeliveryAddress {
    street: string;
    buildingNumber: string;
    flatNumber?: string;
    floor?: string;
    city: string;
    postalCode: string;
}

export interface OrderData {
    orderType: OrderType;
    items: CartItem[];
    customerName: string;
    customerPhone: string;
    customerEmail: string;
    deliveryAddress?: DeliveryAddress;
    paymentMethod: PaymentMethod;
    comment?: string;
    subtotal: number;
    deliveryFee: number;
    total: number;
}

export const deliveryAddressSchema = z.object({
    street: z.string().min(2, "Wymagane"),
    buildingNumber: z.string().min(1, "Wymagane"),
    flatNumber: z.string().optional(),
    floor: z.string().optional(),
    city: z.string().min(2, "Wymagane"),
    postalCode: z
        .string()
        .regex(/^\d{2}-\d{3}$/, "Format: XX-XXX"),
});

export const orderSchema = z
    .object({
        orderType: z.enum(["delivery", "pickup"]),
        items: z
            .array(
                z.object({
                    menuItemId: z.string(),
                    name: z.string(),
                    price: z.number(),
                    quantity: z.number().int().positive(),
                    pieces: z.number().optional(),
                })
            )
            .min(1, "Koszyk jest pusty"),
        customerName: z.string().min(2, "Wymagane"),
        customerPhone: z
            .string()
            .regex(/^[+]?\d[\d\s-]{7,}$/, "Nieprawidłowy numer telefonu"),
        customerEmail: z.string().email("Nieprawidłowy email"),
        deliveryAddress: deliveryAddressSchema.optional(),
        paymentMethod: z.enum(["cash", "card", "online"]),
        comment: z.string().optional(),
        subtotal: z.number().positive(),
        deliveryFee: z.number().min(0),
        total: z.number().positive(),
    })
    .refine(
        (data) => {
            if (data.orderType === "delivery") {
                return data.deliveryAddress !== undefined;
            }
            return true;
        },
        { message: "Adres dostawy jest wymagany", path: ["deliveryAddress"] }
    );
