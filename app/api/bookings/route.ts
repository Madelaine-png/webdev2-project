/**
 * Author: [Your Name]
 * Date: December 8, 2026
 * Manages customer appointment bookings.
 * Receives service IDs and time slot IDs.
 * Associates bookings with authenticated users.
 * Returns booking confirmations or error messages.
 */

import { requestClient } from "@/lib/supabase";
import { NextResponse } from "next/server";

// GET - Retrieve bookings
export async function GET(request: Request) {
    const supabase = requestClient(request);

    const token = request.headers
        .get("Authorization")
        ?.replace(/^Bearer /i, "");

    if (!token) {
        return NextResponse.json(
            { error: "Please log in" },
            { status: 401 }
        );
    }

    const { data: { user }, error: authError } =
        await supabase.auth.getUser(token);

    if (authError || !user) {
        return NextResponse.json(
            { error: "Invalid session" },
            { status: 401 }
        );
    }

    const { data, error } = await supabase
        .from("bookings")
        .select("*");

    if (error) {
        return NextResponse.json(
            { error: error.message },
            { status: 400 }
        );
    }

    return NextResponse.json(data);
}

// POST - Create a booking
export async function POST(request: Request) {
    const supabase = requestClient(request);
    const { service_id, time_slot_id } = await request.json();

    const token = request.headers
        .get("Authorization")
        ?.replace(/^Bearer /i, "");

    if (!token) {
        return NextResponse.json(
            { error: "Please log in" },
            { status: 401 }
        );
    }

    const { data: { user }, error: authError } =
        await supabase.auth.getUser(token);

    if (authError || !user) {
        return NextResponse.json(
            { error: "Invalid session" },
            { status: 401 }
        );
    }

    if (!service_id || !time_slot_id) {
        return NextResponse.json(
            { error: "Select a service and time slot" },
            { status: 400 }
        );
    }

    const { data, error } = await supabase
        .from("bookings")
        .insert({
            service_id,
            time_slot_id,
            user_id: user.id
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
}

// DELETE - Cancel a booking
export async function DELETE(request: Request) {
    const supabase = requestClient(request);
    const { id } = await request.json();

    const { error } = await supabase
        .from("bookings")
        .delete()
        .eq("id", id)
        .select()
        .single();

    if (error) {
        return NextResponse.json(
            { error: error.message },
            { status: 400 }
        );
    }

    return NextResponse.json({
        message: "Booking cancelled successfully"
    });
}