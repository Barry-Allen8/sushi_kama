import { createClient, type SupabaseClient } from "@supabase/supabase-js";

let client: SupabaseClient | null = null;

function isPlaceholder(value: string): boolean {
    return (
        value.includes("your-supabase-url-here") ||
        value.includes("your-supabase-anon-key-here") ||
        value.includes("your-supabase-service-role-key-here")
    );
}

export function getSupabase(): SupabaseClient {
    if (client) return client;

    if (typeof window !== "undefined") {
        throw new Error(
            "SUPABASE_SERVER_ONLY: getSupabase() can only be used on the server."
        );
    }

    const url = process.env.SUPABASE_URL ?? process.env.NEXT_PUBLIC_SUPABASE_URL;
    const key =
        process.env.SUPABASE_SERVICE_ROLE_KEY ??
        process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY;

    if (!url || !key || isPlaceholder(url) || isPlaceholder(key)) {
        throw new Error(
            "ORDERING_NOT_CONFIGURED: Missing or placeholder Supabase environment variables."
        );
    }

    client = createClient(url, key);
    return client;
}
