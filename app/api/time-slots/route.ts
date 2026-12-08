/**
 * Author: [Your Name]
 * Date: December 8, 2026
 * Manages appointment time slots.
 * Receives appointment dates, times and IDs.
 * Performs asynchronous database operations.
 * Returns appointment information in JSON format.
 */

import { requestClient } from "@/lib/supabase";
import { NextResponse } from "next/server";

// GET - Retrieve time slots
export async function GET(request: Request) {
    const supabase = requestClient(request);

    const { data, error } = await supabase
        .from("time_slots")
        .select("*")
        .order("date")
        .order("time");

    if (error) {
        return NextResponse.json(
            { error: error.message },
            { status: 400 }
        );
    }

    return NextResponse.json(data);
}

// POST - Add a time slot
export async function POST(request: Request) {
    const supabase = requestClient(request);
    const { date, time } = await request.json();

    if (!date || !time) {
        return NextResponse.json(
            { error: "Date and time are required" },
            { status: 400 }
        );
    }

    const { data, error } = await supabase
        .from("time_slots")
        .insert({ date, time })
        .select()
        .single();

    if (error) {
        return NextResponse.json(
            { error: error.message },
            { status: 400 }
        );
    }

    return NextResponse.json(data, { status: 201 });
}

// PUT - Update a time slot
export async function PUT(request: Request) {
    const supabase = requestClient(request);
    const { id, date, time } = await request.json();

    const { data, error } = await supabase
        .from("time_slots")
        .update({ date, time })
        .eq("id", id)
        .select()
        .single();

    if (error) {
        return NextResponse.json(
            { error: error.message },
            { status: 400 }
        );
    }

    return NextResponse.json(data);
}

// DELETE - Delete a time slot
export async function DELETE(request: Request) {
    const supabase = requestClient(request);
    const { id } = await request.json();

    const { error } = await supabase
        .from("time_slots")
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
        message: "Time slot deleted successfully"
    });
}