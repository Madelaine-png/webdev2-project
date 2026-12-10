/**
 * Author: [Sarah Sheraz]
 * Date: December 8, 2026
 * Connects the application to Supabase.
 * Reads database connection information.
 * Creates a Supabase client for the frontend.
 * Creates authenticated clients for API requests.
 */

import { createClient } from "@supabase/supabase-js";

const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL!;
const supabaseKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!;

// Frontend connection
export const supabase = createClient(
    supabaseUrl,
    supabaseKey
);

// API connection
export function requestClient(request: Request) {
    const authorization = request.headers.get("Authorization");

    return createClient(supabaseUrl, supabaseKey, {
        global: {
            headers: authorization
                ? { Authorization: authorization }
                : {}
        },
        auth: {
            persistSession: false,
            autoRefreshToken: false
        }
    });
}
