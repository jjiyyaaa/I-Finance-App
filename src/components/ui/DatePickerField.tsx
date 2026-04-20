import { format } from "date-fns";
import { id as localeId } from "date-fns/locale";
import { Calendar } from "lucide-react";
import { useEffect, useId, useRef, useState } from "react";
import { type Matcher, DayPicker } from "react-day-picker";

type Props = {
  id?: string;
  /** Jika dihilangkan, gunakan `ariaLabel` untuk aksesibilitas. */
  label?: string;
  ariaLabel?: string;
  value: Date | undefined;
  onChange: (date: Date | undefined) => void;
  disabled?: Matcher | Matcher[];
  className?: string;
  /** Kelas tambahan untuk tombol pemicu (mis. lebih ringkas di tabel). */
  triggerClassName?: string;
};

export function DatePickerField({
  id: idProp,
  label,
  ariaLabel,
  value,
  onChange,
  disabled,
  className = "",
  triggerClassName = "",
}: Props) {
  const autoId = useId();
  const id = idProp ?? autoId;
  const a11y = ariaLabel ?? label ?? "Pilih tanggal";
  const [open, setOpen] = useState(false);
  const rootRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    function handleDocMouseDown(e: MouseEvent) {
      if (!rootRef.current?.contains(e.target as Node)) setOpen(false);
    }
    document.addEventListener("mousedown", handleDocMouseDown);
    return () => document.removeEventListener("mousedown", handleDocMouseDown);
  }, []);

  const display = value
    ? format(value, "d MMMM yyyy", { locale: localeId })
    : "Pilih tanggal";

  return (
    <div ref={rootRef} className={`relative ${className}`}>
      {label ? (
        <label htmlFor={id} className="mb-1.5 block text-sm font-medium text-slate-700">
          {label}
        </label>
      ) : null}
      <button
        id={id}
        type="button"
        onClick={() => setOpen((o) => !o)}
        className={`flex w-full items-center gap-2 rounded-xl border border-slate-200 bg-white px-4 py-3 text-left text-sm text-slate-900 outline-none ring-brand/20 focus:ring-2 ${triggerClassName}`}
        aria-expanded={open}
        aria-haspopup="dialog"
        aria-label={a11y}
      >
        <Calendar className="h-5 w-5 shrink-0 text-brand" aria-hidden />
        <span className={value ? "text-slate-900" : "text-slate-400"}>{display}</span>
      </button>

      {open && (
        <div
          className="absolute left-0 top-full z-50 mt-2 rounded-xl border border-slate-200 bg-white p-3 shadow-xl"
          role="dialog"
          aria-label={`Kalender ${a11y}`}
        >
          <DayPicker
            mode="single"
            selected={value}
            onSelect={(d) => {
              onChange(d);
              setOpen(false);
            }}
            disabled={disabled}
            locale={localeId}
            classNames={{
              root: "rdp-root",
              months: "flex flex-col gap-4 sm:flex-row",
              month: "space-y-2",
              month_caption: "flex justify-center pt-1 relative items-center",
              caption_label: "text-sm font-semibold text-slate-800",
              nav: "flex items-center gap-1",
              button_previous:
                "absolute left-1 top-1 inline-flex h-8 w-8 items-center justify-center rounded-lg hover:bg-slate-100",
              button_next:
                "absolute right-1 top-1 inline-flex h-8 w-8 items-center justify-center rounded-lg hover:bg-slate-100",
              month_grid: "border-collapse",
              weekdays: "flex",
              weekday: "w-9 text-center text-xs font-medium text-slate-500",
              week: "mt-1 flex w-full",
              day: "p-0",
              day_button:
                "inline-flex h-9 w-9 items-center justify-center rounded-lg text-sm hover:bg-brand-light aria-selected:bg-brand aria-selected:text-white",
              selected: "rounded-lg",
              today: "font-bold text-brand",
            }}
          />
        </div>
      )}
    </div>
  );
}
