'use client';

import { X, CheckCircle, AlertCircle, Info } from 'lucide-react';

export function ToastContainer({ toasts, removeToast }) {
    return (
        <div className="fixed bottom-4 right-4 z-[100] flex flex-col gap-2">
            {toasts.map((toast) => (
                <Toast key={toast.id} toast={toast} onClose={() => removeToast(toast.id)} />
            ))}
        </div>
    );
}

function Toast({ toast, onClose }) {
    const icons = {
        success: <CheckCircle className="w-5 h-5 text-green-500" />,
        error: <AlertCircle className="w-5 h-5 text-red-500" />,
        info: <Info className="w-5 h-5 text-blue-500" />,
    };

    const bgColors = {
        success: 'bg-green-50 border-green-200',
        error: 'bg-red-50 border-red-200',
        info: 'bg-blue-50 border-blue-200',
    };

    return (
        <div
            className={`flex items-center gap-3 px-4 py-3 rounded-lg border shadow-lg ${bgColors[toast.type] || bgColors.info
                } animate-slide-in`}
        >
            {icons[toast.type] || icons.info}
            <p className="text-sm font-medium text-slate-700">{toast.message}</p>
            <button
                onClick={onClose}
                className="ml-2 text-slate-400 hover:text-slate-600 transition-colors"
            >
                <X className="w-4 h-4" />
            </button>
        </div>
    );
}

// Custom hook for toast management
export function useToast() {
    const addToast = (toasts, setToasts) => (message, type = 'info') => {
        const id = Date.now();
        setToasts([...toasts, { id, message, type }]);

        // Auto remove after 4 seconds
        setTimeout(() => {
            setToasts((prev) => prev.filter((t) => t.id !== id));
        }, 4000);
    };

    const removeToast = (setToasts) => (id) => {
        setToasts((prev) => prev.filter((t) => t.id !== id));
    };

    return { addToast, removeToast };
}
