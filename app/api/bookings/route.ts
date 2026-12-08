/**
 * Author: Sanjana Dhaka
 * Date: December 8, 2026
 * Manages customer appointment bookings.
 */

import { requestClient } from "@/lib/supabase";
import { NextResponse } from "next/server";

// Check that the customer is logged in
async function getAuthenticatedClient(request: Request) {
    const supabase = requestClient(request);

    const token = request.headers
        .get("Authorization")
        ?.replace(/^Bearer /i, "");

    if (!token) {
        return {
            response: NextResponse.json(
                { error: "Please log in" },
                { status: 401 }
            )
        };
    }

    const {
        data: { user },
        error
    } = await supabase.auth.getUser(token);

    if (error || !user) {
        return {
            response: NextResponse.json(
                { error: "Invalid session" },
                { status: 401 }
            )
        };
    }

    return { supabase, user };
}

// GET - Retrieve the logged-in customer's bookings
export async function GET(request: Request) {
    const auth = await getAuthenticatedClient(request);

    if ("response" in auth) {
        return auth.response;
    }

    const { data, error } = await auth.supabase
        .from("bookings")
        .select("*")
        .eq("user_id", auth.user.id);

    if (error) {
        return NextResponse.json(
            { error: error.message },
            { status: 400 }
        );
    }

    return NextResponse.json(data);
}

// POST - Create a new booking
export async function POST(request: Request) {
    const auth = await getAuthenticatedClient(request);

    if ("response" in auth) {
        return auth.response;
    }

    try {
        const { service_id, time_slot_id } = await request.json();

        if (!service_id || !time_slot_id) {
            return NextResponse.json(
                { error: "Select a service and time slot" },
                { status: 400 }
            );
        }

        const { data, error } = await auth.supabase
            .from("bookings")
            .insert({
                service_id,
                time_slot_id,
                user_id: auth.user.id
            })
            .select()
            .single();

        if (error) {
            return NextResponse.json(
                {
                    error: error.code === "23505"
                        ? "This time slot is already booked"
                        : error.message
                },
                { status: error.code === "23505" ? 409 : 400 }
            );
        }

        return NextResponse.json(data, { status: 201 });
    } catch {
        return NextResponse.json(
            { error: "Invalid request data" },
            { status: 400 }
        );
    }
}

// PUT - Update a booking's status
export async function PUT(request: Request) {
    const auth = await getAuthenticatedClient(request);

    if ("response" in auth) {
        return auth.response;
    }

    try {
        const { id, status } = await request.json();

        if (!id || !["confirmed", "cancelled"].includes(status)) {
            return NextResponse.json(
                { error: "A valid booking ID and status are required" },
                { status: 400 }
            );
        }

        const { data, error } = await auth.supabase
            .from("bookings")
            .update({ status })
            .eq("id", id)
            .eq("user_id", auth.user.id)
            .select()
            .single();

        if (error) {
            return NextResponse.json(
                { error: error.message },
                { status: 400 }
            );
        }

        return NextResponse.json(data);
    } catch {
        return NextResponse.json(
            { error: "Invalid request data" },
            { status: 400 }
        );
    }
}

// DELETE - Delete the logged-in customer's booking
export async function DELETE(request: Request) {
    const auth = await getAuthenticatedClient(request);

    if ("response" in auth) {
        return auth.response;
    }

    try {
        const { id } = await request.json();

        if (!id) {
            return NextResponse.json(
                { error: "Booking ID is required" },
                { status: 400 }
            );
        }

        const { data, error } = await auth.supabase
            .from("bookings")
            .delete()
            .eq("id", id)
            .eq("user_id", auth.user.id)
            .select()
            .single();

        if (error) {
            return NextResponse.json(
                { error: error.message },
                { status: 400 }
            );
        }

        return NextResponse.json({
            message: "Booking deleted successfully",
            booking: data
        });
    } catch {
        return NextResponse.json(
            { error: "Invalid request data" },
            { status: 400 }
        );
    }
}
