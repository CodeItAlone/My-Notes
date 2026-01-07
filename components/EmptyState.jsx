import { FileText, Plus } from 'lucide-react';

export default function EmptyState({ onCreateClick }) {
    return (
        <div className="flex flex-col items-center justify-center py-16 px-4">
            {/* Illustration */}
            <div className="relative mb-6">
                <div className="w-24 h-24 bg-indigo-100 rounded-full flex items-center justify-center">
                    <FileText className="w-12 h-12 text-indigo-500" />
                </div>
                <div className="absolute -bottom-1 -right-1 w-10 h-10 bg-slate-100 rounded-full flex items-center justify-center shadow-sm">
                    <Plus className="w-5 h-5 text-slate-400" />
                </div>
            </div>

            {/* Text */}
            <h3 className="text-xl font-semibold text-slate-800 mb-2">
                No notes yet
            </h3>
            <p className="text-slate-500 text-center max-w-sm mb-6">
                Create your first note to get started. Your thoughts and ideas are
                waiting to be captured!
            </p>

            {/* CTA Button */}
            <button
                onClick={onCreateClick}
                className="inline-flex items-center gap-2 px-5 py-2.5 text-sm font-medium text-white bg-indigo-600 hover:bg-indigo-700 rounded-lg transition-colors shadow-sm shadow-indigo-200"
            >
                <Plus className="w-4 h-4" />
                Create Your First Note
            </button>
        </div>
    );
}
