/**
 * Author: Sanjana Dhaka
 * Date: December 8, 2026
 * Manages appointment time slots.
 */

import { requestClient } from "@/lib/supabase";
import { requireAdmin } from "@/lib/auth";
import { NextResponse } from "next/server";

// GET - Retrieve available time slots
export async function GET(request: Request) {
    const supabase = requestClient(request);

    const { data, error } = await supabase
        .from("time_slots")
        .select("*")
        .order("appointment_date")
        .order("appointment_time");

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
    try {
        const admin = await requireAdmin(request);
        if (!admin.authorized) return admin.response;
        const supabase = admin.supabase;
        const { date, time } = await request.json();

        if (!date || !time) {
            return NextResponse.json(
                { error: "Date and time are required" },
                { status: 400 }
            );
        }

        const { data, error } = await supabase
            .from("time_slots")
            .insert({
                appointment_date: date,
                appointment_time: time,
                is_available: true
            })
            .select()
            .single();

        if (error) {
            return NextResponse.json(
                { error: error.message },
                { status: 400 }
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

// PUT - Update a time slot
export async function PUT(request: Request) {
    try {
        const admin = await requireAdmin(request);
        if (!admin.authorized) return admin.response;
        const supabase = admin.supabase;
        const { id, date, time, is_available } = await request.json();

        if (!id || (!date && !time && is_available === undefined)) {
            return NextResponse.json(
                { error: "A time slot ID and at least one field to update are required" },
                { status: 400 }
            );
        }

        const updates: {
            appointment_date?: string;
            appointment_time?: string;
            is_available?: boolean;
        } = {};

        if (date) updates.appointment_date = date;
        if (time) updates.appointment_time = time;
        if (is_available !== undefined) updates.is_available = is_available;

        const { data, error } = await supabase
            .from("time_slots")
            .update(updates)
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
    } catch {
        return NextResponse.json(
            { error: "Invalid request data" },
            { status: 400 }
        );
    }
}

// DELETE - Delete a time slot
export async function DELETE(request: Request) {
    try {
        const admin = await requireAdmin(request);
        if (!admin.authorized) return admin.response;
        const supabase = admin.supabase;
        const { id } = await request.json();

        if (!id) {
            return NextResponse.json(
                { error: "Time slot ID is required" },
                { status: 400 }
            );
        }

        const { data, error } = await supabase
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
            message: "Time slot deleted successfully",
            timeSlot: data
        });
    } catch {
        return NextResponse.json(
            { error: "Invalid request data" },
            { status: 400 }
        );
    }
}

