/**
 * Author: Sanjana Dhaka
 * Date: December 8, 2026
 * Manages eyelash extension services.
 */

import { requestClient } from "@/lib/supabase";
import { requireAdmin } from "@/lib/auth";
import { NextResponse } from "next/server";

// GET - Retrieve active services
export async function GET(request: Request) {
    const supabase = requestClient(request);

    const { data, error } = await supabase
        .from("services")
        .select("*")
        .eq("is_active", true)
        .order("id");

    if (error) {
        return NextResponse.json(
            { error: error.message },
            { status: 400 }
        );
    }

    return NextResponse.json(data);
}

// POST - Add a service
export async function POST(request: Request) {
    try {
        const admin = await requireAdmin(request);
        if (!admin.authorized) return admin.response;
        const supabase = admin.supabase;
        const {
            name,
            description,
            price,
            duration_minutes
        } = await request.json();

        if (
            !name ||
            price === undefined ||
            duration_minutes === undefined ||
            Number(price) <= 0 ||
            !Number.isInteger(Number(duration_minutes)) ||
            Number(duration_minutes) <= 0
        ) {
            return NextResponse.json(
                { error: "Valid name, price and duration are required" },
                { status: 400 }
            );
        }

        const { data, error } = await supabase
            .from("services")
            .insert({
                name,
                description: description ?? "",
                price: Number(price),
                duration_minutes: Number(duration_minutes),
                is_active: true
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

// PUT - Update a service
export async function PUT(request: Request) {
    try {
        const admin = await requireAdmin(request);
        if (!admin.authorized) return admin.response;
        const supabase = admin.supabase;
        const {
            id,
            name,
            description,
            price,
            duration_minutes,
            is_active
        } = await request.json();

        if (!id) {
            return NextResponse.json(
                { error: "Service ID is required" },
                { status: 400 }
            );
        }

        const updates: {
            name?: string;
            description?: string;
            price?: number;
            duration_minutes?: number;
            is_active?: boolean;
        } = {};

        if (name !== undefined) updates.name = name;
        if (description !== undefined) updates.description = description;

        if (price !== undefined) {
            if (!Number.isFinite(Number(price)) || Number(price) <= 0) {
                return NextResponse.json(
                    { error: "Price must be greater than zero" },
                    { status: 400 }
                );
            }
            updates.price = Number(price);
        }

        if (duration_minutes !== undefined) {
            if (!Number.isInteger(Number(duration_minutes)) || Number(duration_minutes) <= 0) {
                return NextResponse.json(
                    { error: "Duration must be a positive whole number" },
                    { status: 400 }
                );
            }
            updates.duration_minutes = Number(duration_minutes);
        }

        if (is_active !== undefined) updates.is_active = is_active;

        if (Object.keys(updates).length === 0) {
            return NextResponse.json(
                { error: "At least one field to update is required" },
                { status: 400 }
            );
        }

        const { data, error } = await supabase
            .from("services")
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

// DELETE - Delete a service
export async function DELETE(request: Request) {
    try {
        const admin = await requireAdmin(request);
        if (!admin.authorized) return admin.response;
        const supabase = admin.supabase;
        const { id } = await request.json();

        if (!id) {
            return NextResponse.json(
                { error: "Service ID is required" },
                { status: 400 }
            );
        }

        // Deactivate instead of permanently deleting a service.
        const { data, error } = await supabase
            .from("services")
            .update({ is_active: false })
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
            message: "Service deactivated successfully",
            service: data
        });
    } catch {
        return NextResponse.json(
            { error: "Invalid request data" },
            { status: 400 }
        );
    }
}

