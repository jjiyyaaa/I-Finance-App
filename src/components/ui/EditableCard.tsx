import type { ReactNode } from "react";

type Props = {
  title: string;
  editing: boolean;
  onToggleEdit: () => void;
  editLabel?: string;
  doneLabel?: string;
  children: ReactNode;
};

/**
 * Kartu dengan aksi Edit di kanan atas — dipakai di Pembukuan (Open/Closed untuk konten).
 */
export function EditableCard({
  title,
  editing,
  onToggleEdit,
  editLabel = "Edit",
  doneLabel = "Selesai",
  children,
}: Props) {
  return (
    <div className="rounded-xl bg-white p-4 shadow-card">
      <div className="mb-3 flex items-start justify-between gap-3">
        <p className="text-sm font-semibold text-slate-900">{title}</p>
        <button
          type="button"
          onClick={onToggleEdit}
          className="shrink-0 rounded-lg border border-brand/40 bg-white px-3 py-1.5 text-xs font-semibold text-brand hover:bg-brand-light"
        >
          {editing ? doneLabel : editLabel}
        </button>
      </div>
      {children}
    </div>
  );
}
