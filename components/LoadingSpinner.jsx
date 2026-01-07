export default function LoadingSpinner() {
    return (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {[...Array(6)].map((_, i) => (
                <div
                    key={i}
                    className="bg-white rounded-xl border border-slate-200 overflow-hidden animate-pulse"
                >
                    <div className="p-5 space-y-3">
                        <div className="h-6 bg-slate-200 rounded w-3/4" />
                        <div className="space-y-2">
                            <div className="h-4 bg-slate-100 rounded" />
                            <div className="h-4 bg-slate-100 rounded w-5/6" />
                            <div className="h-4 bg-slate-100 rounded w-2/3" />
                        </div>
                        <div className="h-3 bg-slate-100 rounded w-1/3 mt-4" />
                    </div>
                    <div className="px-5 py-3 bg-slate-50 border-t border-slate-100 flex justify-end gap-2">
                        <div className="h-8 w-16 bg-slate-200 rounded-lg" />
                        <div className="h-8 w-20 bg-slate-200 rounded-lg" />
                    </div>
                </div>
            ))}
        </div>
    );
}
