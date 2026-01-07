import { NextResponse } from 'next/server';
import dbConnect from '@/lib/db';
import Note from '@/lib/models/Note';

// GET single note by ID
export async function GET(request, { params }) {
    try {
        await dbConnect();
        const { id } = await params;
        const note = await Note.findById(id);

        if (!note) {
            return NextResponse.json(
                { success: false, error: 'Note not found' },
                { status: 404 }
            );
        }

        return NextResponse.json({ success: true, data: note }, { status: 200 });
    } catch (error) {
        return NextResponse.json(
            { success: false, error: error.message },
            { status: 500 }
        );
    }
}

// PUT update note by ID
export async function PUT(request, { params }) {
    try {
        await dbConnect();
        const { id } = await params;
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

        const note = await Note.findByIdAndUpdate(
            id,
            {
                title: body.title.trim(),
                content: body.content.trim(),
            },
            { new: true, runValidators: true }
        );

        if (!note) {
            return NextResponse.json(
                { success: false, error: 'Note not found' },
                { status: 404 }
            );
        }

        return NextResponse.json({ success: true, data: note }, { status: 200 });
    } catch (error) {
        return NextResponse.json(
            { success: false, error: error.message },
            { status: 500 }
        );
    }
}

// DELETE note by ID
export async function DELETE(request, { params }) {
    try {
        await dbConnect();
        const { id } = await params;
        const deletedNote = await Note.findByIdAndDelete(id);

        if (!deletedNote) {
            return NextResponse.json(
                { success: false, error: 'Note not found' },
                { status: 404 }
            );
        }

        return NextResponse.json(
            { success: true, data: {} },
            { status: 200 }
        );
    } catch (error) {
        return NextResponse.json(
            { success: false, error: error.message },
            { status: 500 }
        );
    }
}
