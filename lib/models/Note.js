import mongoose from 'mongoose';

const NoteSchema = new mongoose.Schema(
    {
        title: {
            type: String,
            required: [true, 'Please provide a title for this note.'],
            maxlength: [200, 'Title cannot be more than 200 characters'],
        },
        content: {
            type: String,
            required: [true, 'Please provide content for this note.'],
        },
    },
    {
        timestamps: true,
    }
);

export default mongoose.models.Note || mongoose.model('Note', NoteSchema);
