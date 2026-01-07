'use client';

import { useState, useEffect, useCallback } from 'react';
import { Plus, StickyNote } from 'lucide-react';
import Modal from '@/components/Modal';
import NoteCard from '@/components/NoteCard';
import NoteForm from '@/components/NoteForm';
import LoadingSpinner from '@/components/LoadingSpinner';
import EmptyState from '@/components/EmptyState';
import ConfirmDialog from '@/components/ConfirmDialog';
import { ToastContainer } from '@/components/Toast';

export default function Home() {
    const [notes, setNotes] = useState([]);
    const [isLoading, setIsLoading] = useState(true);
    const [isSaving, setIsSaving] = useState(false);
    const [isModalOpen, setIsModalOpen] = useState(false);
    const [editingNote, setEditingNote] = useState(null);
    const [deleteId, setDeleteId] = useState(null);
    const [toasts, setToasts] = useState([]);

    // Toast helper functions
    const addToast = useCallback((message, type = 'info') => {
        const id = Date.now();
        setToasts((prev) => [...prev, { id, message, type }]);
        setTimeout(() => {
            setToasts((prev) => prev.filter((t) => t.id !== id));
        }, 4000);
    }, []);

    const removeToast = useCallback((id) => {
        setToasts((prev) => prev.filter((t) => t.id !== id));
    }, []);

    // Fetch all notes
    const fetchNotes = useCallback(async () => {
        try {
            setIsLoading(true);
            const res = await fetch('/api/notes');
            const data = await res.json();

            if (data.success) {
                setNotes(data.data);
            } else {
                addToast('Failed to load notes', 'error');
            }
        } catch (error) {
            addToast('Failed to connect to server', 'error');
        } finally {
            setIsLoading(false);
        }
    }, [addToast]);

    useEffect(() => {
        fetchNotes();
    }, [fetchNotes]);

    // Create or Update note
    const handleSubmit = async (formData) => {
        setIsSaving(true);

        try {
            const url = editingNote ? `/api/notes/${editingNote._id}` : '/api/notes';
            const method = editingNote ? 'PUT' : 'POST';

            const res = await fetch(url, {
                method,
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify(formData),
            });

            const data = await res.json();

            if (data.success) {
                addToast(
                    editingNote ? 'Note updated successfully!' : 'Note created successfully!',
                    'success'
                );
                closeModal();
                fetchNotes();
            } else {
                addToast(data.error || 'Failed to save note', 'error');
            }
        } catch (error) {
            addToast('Failed to save note', 'error');
        } finally {
            setIsSaving(false);
        }
    };

    // Delete note
    const handleDelete = async () => {
        if (!deleteId) return;

        try {
            const res = await fetch(`/api/notes/${deleteId}`, {
                method: 'DELETE',
            });

            const data = await res.json();

            if (data.success) {
                addToast('Note deleted successfully!', 'success');
                setDeleteId(null);
                fetchNotes();
            } else {
                addToast(data.error || 'Failed to delete note', 'error');
            }
        } catch (error) {
            addToast('Failed to delete note', 'error');
        }
    };

    // Modal helpers
    const openCreateModal = () => {
        setEditingNote(null);
        setIsModalOpen(true);
    };

    const openEditModal = (note) => {
        setEditingNote(note);
        setIsModalOpen(true);
    };

    const closeModal = () => {
        setIsModalOpen(false);
        setEditingNote(null);
    };

    return (
        <div className="min-h-screen bg-slate-50">
            {/* Header */}
            <header className="bg-white border-b border-slate-200 sticky top-0 z-40">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    <div className="flex items-center justify-between h-16">
                        {/* Logo */}
                        <div className="flex items-center gap-3">
                            <div className="w-10 h-10 bg-gradient-to-br from-indigo-500 to-indigo-600 rounded-xl flex items-center justify-center shadow-sm shadow-indigo-200">
                                <StickyNote className="w-5 h-5 text-white" />
                            </div>
                            <div>
                                <h1 className="text-xl font-bold text-slate-800">My Notes</h1>
                                <p className="text-xs text-slate-500">Capture your thoughts</p>
                            </div>
                        </div>

                        {/* Create Button */}
                        <button
                            onClick={openCreateModal}
                            className="inline-flex items-center gap-2 px-4 py-2.5 bg-indigo-600 hover:bg-indigo-700 text-white text-sm font-medium rounded-lg transition-colors shadow-sm shadow-indigo-200"
                        >
                            <Plus className="w-4 h-4" />
                            <span className="hidden sm:inline">Create Note</span>
                            <span className="sm:hidden">New</span>
                        </button>
                    </div>
                </div>
            </header>

            {/* Main Content */}
            <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
                {isLoading ? (
                    <LoadingSpinner />
                ) : notes.length === 0 ? (
                    <EmptyState onCreateClick={openCreateModal} />
                ) : (
                    <>
                        {/* Notes Count */}
                        <div className="mb-6">
                            <p className="text-sm text-slate-500">
                                {notes.length} {notes.length === 1 ? 'note' : 'notes'}
                            </p>
                        </div>

                        {/* Notes Grid */}
                        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                            {notes.map((note) => (
                                <NoteCard
                                    key={note._id}
                                    note={note}
                                    onEdit={openEditModal}
                                    onDelete={(id) => setDeleteId(id)}
                                />
                            ))}
                        </div>
                    </>
                )}
            </main>

            {/* Create/Edit Modal */}
            <Modal
                isOpen={isModalOpen}
                onClose={closeModal}
                title={editingNote ? 'Edit Note' : 'Create Note'}
            >
                <NoteForm
                    note={editingNote}
                    onSubmit={handleSubmit}
                    onCancel={closeModal}
                    isLoading={isSaving}
                />
            </Modal>

            {/* Delete Confirmation Dialog */}
            <ConfirmDialog
                isOpen={!!deleteId}
                onConfirm={handleDelete}
                onCancel={() => setDeleteId(null)}
                title="Delete Note"
                message="Are you sure you want to delete this note? This action cannot be undone."
            />

            {/* Toast Notifications */}
            <ToastContainer toasts={toasts} removeToast={removeToast} />
        </div>
    );
}
