'use client';

import { Pencil, Trash2, Calendar } from 'lucide-react';

export default function NoteCard({ note, onEdit, onDelete }) {
    const formatDate = (dateString) => {
        const date = new Date(dateString);
        return date.toLocaleDateString('en-US', {
            month: 'short',
            day: 'numeric',
            year: 'numeric',
        });
    };

    const truncateContent = (content, maxLength = 150) => {
        if (content.length <= maxLength) return content;
        return content.substring(0, maxLength).trim() + '...';
    };

    return (
        <div className="group bg-white rounded-xl border border-slate-200 shadow-sm hover:shadow-md hover:border-indigo-200 transition-all duration-200 overflow-hidden">
            {/* Card Content */}
            <div className="p-5">
                <h3 className="text-lg font-semibold text-slate-800 mb-2 line-clamp-2">
                    {note.title}
                </h3>
                <p className="text-slate-600 text-sm leading-relaxed mb-4">
                    {truncateContent(note.content)}
                </p>

                {/* Date */}
                <div className="flex items-center text-slate-400 text-xs">
                    <Calendar className="w-3.5 h-3.5 mr-1.5" />
                    <span>{formatDate(note.createdAt)}</span>
                </div>
            </div>

            {/* Card Actions */}
            <div className="px-5 py-3 bg-slate-50 border-t border-slate-100 flex justify-end gap-2">
                <button
                    onClick={() => onEdit(note)}
                    className="inline-flex items-center gap-1.5 px-3 py-1.5 text-sm font-medium text-indigo-600 hover:text-indigo-700 hover:bg-indigo-50 rounded-lg transition-colors"
                >
                    <Pencil className="w-4 h-4" />
                    Edit
                </button>
                <button
                    onClick={() => onDelete(note._id)}
                    className="inline-flex items-center gap-1.5 px-3 py-1.5 text-sm font-medium text-red-600 hover:text-red-700 hover:bg-red-50 rounded-lg transition-colors"
                >
                    <Trash2 className="w-4 h-4" />
                    Delete
                </button>
            </div>
        </div>
    );
}
