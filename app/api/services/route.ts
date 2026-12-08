/**
 * Author: [Your Name]
 * Date: December 8, 2026
 * Manages eyelash extension services.
 * Receives service information through HTTP requests.
 * Performs database operations using Supabase.
 * Returns JSON results to the frontend.
 */

import { requestClient } from "@/lib/supabase";
import { NextResponse } from "next/server";

// GET - Retrieve services
export async function GET(request: Request) {
    const supabase = requestClient(request);

    const { data, error } = await supabase
        .from("services")
        .select("*")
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
    const supabase = requestClient(request);
    const { name, description } = await request.json();

    if (!name || !description) {
        return NextResponse.json(
            { error: "All fields are required" },
            { status: 400 }
        );
    }

    const { data, error } = await supabase
        .from("services")
        .insert({ name, description })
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

// PUT - Update a service
export async function PUT(request: Request) {
    const supabase = requestClient(request);
    const { id, name, description } = await request.json();

    const { data, error } = await supabase
        .from("services")
        .update({ name, description })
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

// DELETE - Delete a service
export async function DELETE(request: Request) {
    const supabase = requestClient(request);
    const { id } = await request.json();

    const { error } = await supabase
        .from("services")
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
        message: "Service deleted successfully"
    });
}