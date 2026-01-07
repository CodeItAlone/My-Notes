'use client';

import { useState, useEffect } from 'react';
import { Save, Loader2 } from 'lucide-react';

export default function NoteForm({ note, onSubmit, onCancel, isLoading }) {
    const [title, setTitle] = useState('');
    const [content, setContent] = useState('');
    const [errors, setErrors] = useState({});

    useEffect(() => {
        if (note) {
            setTitle(note.title);
            setContent(note.content);
        } else {
            setTitle('');
            setContent('');
        }
        setErrors({});
    }, [note]);

    const validate = () => {
        const newErrors = {};
        if (!title.trim()) {
            newErrors.title = 'Title is required';
        }
        if (!content.trim()) {
            newErrors.content = 'Content is required';
        }
        setErrors(newErrors);
        return Object.keys(newErrors).length === 0;
    };

    const handleSubmit = (e) => {
        e.preventDefault();
        if (validate()) {
            onSubmit({ title: title.trim(), content: content.trim() });
        }
    };

    return (
        <form onSubmit={handleSubmit} className="space-y-4">
            {/* Title Field */}
            <div>
                <label
                    htmlFor="title"
                    className="block text-sm font-medium text-slate-700 mb-1.5"
                >
                    Title
                </label>
                <input
                    type="text"
                    id="title"
                    value={title}
                    onChange={(e) => setTitle(e.target.value)}
                    className={`w-full px-4 py-2.5 rounded-lg border ${errors.title
                            ? 'border-red-300 focus:ring-red-500 focus:border-red-500'
                            : 'border-slate-200 focus:ring-indigo-500 focus:border-indigo-500'
                        } focus:ring-2 focus:ring-offset-0 outline-none transition-colors`}
                    placeholder="Enter note title..."
                />
                {errors.title && (
                    <p className="mt-1.5 text-sm text-red-600">{errors.title}</p>
                )}
            </div>

            {/* Content Field */}
            <div>
                <label
                    htmlFor="content"
                    className="block text-sm font-medium text-slate-700 mb-1.5"
                >
                    Content
                </label>
                <textarea
                    id="content"
                    value={content}
                    onChange={(e) => setContent(e.target.value)}
                    rows={6}
                    className={`w-full px-4 py-2.5 rounded-lg border resize-none ${errors.content
                            ? 'border-red-300 focus:ring-red-500 focus:border-red-500'
                            : 'border-slate-200 focus:ring-indigo-500 focus:border-indigo-500'
                        } focus:ring-2 focus:ring-offset-0 outline-none transition-colors`}
                    placeholder="Write your note content..."
                />
                {errors.content && (
                    <p className="mt-1.5 text-sm text-red-600">{errors.content}</p>
                )}
            </div>

            {/* Actions */}
            <div className="flex justify-end gap-3 pt-2">
                <button
                    type="button"
                    onClick={onCancel}
                    className="px-4 py-2.5 text-sm font-medium text-slate-600 hover:text-slate-800 hover:bg-slate-100 rounded-lg transition-colors"
                >
                    Cancel
                </button>
                <button
                    type="submit"
                    disabled={isLoading}
                    className="inline-flex items-center gap-2 px-5 py-2.5 text-sm font-medium text-white bg-indigo-600 hover:bg-indigo-700 disabled:bg-indigo-400 rounded-lg transition-colors"
                >
                    {isLoading ? (
                        <>
                            <Loader2 className="w-4 h-4 animate-spin" />
                            Saving...
                        </>
                    ) : (
                        <>
                            <Save className="w-4 h-4" />
                            {note ? 'Update Note' : 'Create Note'}
                        </>
                    )}
                </button>
            </div>
        </form>
    );
}
