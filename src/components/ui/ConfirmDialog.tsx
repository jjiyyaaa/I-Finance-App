export function ConfirmDialog({ open, onClose, onConfirm, title, message, confirmLabel }: any) {
    if (!open) return null;
    return (
      <div className="fixed inset-0 z-[9999] flex items-center justify-center bg-black/60 p-5 backdrop-blur-sm animate-in fade-in">
        <div className="bg-white rounded-[24px] p-6 max-w-sm w-full space-y-4 shadow-2xl">
          <h3 className="font-black text-xl text-slate-900">{title}</h3>
          <p className="text-slate-500 font-medium leading-relaxed">{message}</p>
          <div className="flex gap-3 pt-4">
            <button onClick={onClose} className="flex-1 py-3.5 bg-slate-100 rounded-xl font-bold text-slate-600 active:bg-slate-200">Batal</button>
            <button onClick={onConfirm} className="flex-1 py-3.5 bg-red-500 rounded-xl font-bold text-white shadow-lg shadow-red-500/30 active:scale-95 transition-all">{confirmLabel}</button>
          </div>
        </div>
      </div>
    );
  }