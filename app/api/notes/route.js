import { NextResponse } from 'next/server';
import dbConnect from '@/lib/db';
import Note from '@/lib/models/Note';

// GET all notes
export async function GET() {
    try {
        await dbConnect();
        const notes = await Note.find({}).sort({ createdAt: -1 });
        return NextResponse.json({ success: true, data: notes }, { status: 200 });
    } catch (error) {
        return NextResponse.json(
            { success: false, error: error.message },
            { status: 500 }
        );
    }
}

// POST create a new note
export async function POST(request) {
    try {
        await dbConnect();
        const body = await request.json();

        // Validation
        if (!body.title || !body.title.trim()) {
            return NextResponse.json(
                { success: false, error: 'Title is required' },
                { status: 400 }
            );
        }

        if (!body.content || !body.content.trim()) {
            return NextResponse.json(
                { success: false, error: 'Content is required' },
                { status: 400 }
            );
        }

        const note = await Note.create({
            title: body.title.trim(),
            content: body.content.trim(),
        });

        return NextResponse.json({ success: true, data: note }, { status: 201 });
    } catch (error) {
        return NextResponse.json(
            { success: false, error: error.message },
            { status: 500 }
        );
    }
}
