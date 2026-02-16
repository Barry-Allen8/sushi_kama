import { NextRequest, NextResponse } from "next/server";
import { orderSchema } from "@/types/order";
import { getSupabase } from "@/lib/supabase";

export async function POST(request: NextRequest) {
    try {
        const body = await request.json();

        const result = orderSchema.safeParse(body);
        if (!result.success) {
            return NextResponse.json(
                { error: "Validation failed", details: result.error.flatten() },
                { status: 400 }
            );
        }

        const data = result.data;

        if (data.paymentMethod === "online") {
            return NextResponse.json(
                {
                    error: "Online payments are not configured yet",
                    code: "ONLINE_PAYMENT_NOT_ENABLED",
                },
                { status: 501 }
            );
        }

        const { data: order, error } = await getSupabase()
            .from("orders")
            .insert({
                order_type: data.orderType,
                items: data.items,
                customer_name: data.customerName,
                customer_phone: data.customerPhone,
                customer_email: data.customerEmail,
                delivery_address: data.deliveryAddress ?? null,
                payment_method: data.paymentMethod,
                comment: data.comment ?? null,
                subtotal: data.subtotal,
                delivery_fee: data.deliveryFee,
                total: data.total,
                status: "pending",
            })
            .select("id")
            .single();

        if (error) {
            console.error("Supabase insert error:", error);

            if (error.code === "42P01") {
                return NextResponse.json(
                    {
                        error: "Orders table is missing in the database",
                        code: "ORDERS_TABLE_MISSING",
                    },
                    { status: 500 }
                );
            }

            if (error.code === "42501") {
                return NextResponse.json(
                    {
                        error: "Database permissions for orders are not configured",
                        code: "ORDERS_PERMISSIONS_MISSING",
                    },
                    { status: 500 }
                );
            }

            return NextResponse.json(
                { error: "Failed to create order", code: "ORDER_CREATE_FAILED" },
                { status: 500 }
            );
        }

        return NextResponse.json(
            { success: true, orderId: order.id },
            { status: 201 }
        );
    } catch (err) {
        console.error("Order API error:", err);

        if (
            err instanceof Error &&
            err.message.includes("ORDERING_NOT_CONFIGURED")
        ) {
            return NextResponse.json(
                {
                    error:
                        "Ordering backend is not configured. Set valid Supabase credentials.",
                    code: "ORDERING_NOT_CONFIGURED",
                },
                { status: 503 }
            );
        }

        return NextResponse.json(
            { error: "Internal server error", code: "INTERNAL_SERVER_ERROR" },
            { status: 500 }
        );
    }
}
