/** Parse angka dari input teks (hanya digit). */
export function parseIdrInput(value: string): number {
  const digits = value.replace(/\D/g, "");
  if (digits === "") return 0;
  return Number.parseInt(digits, 10);
}

/** Format angka ke tampilan Rupiah ringkas untuk input/display. */
export function formatIdr(value: number): string {
  if (!Number.isFinite(value) || value === 0) return "";
  return value.toLocaleString("id-ID");
}

/** Format angka ke label tetap "Rp …" */
export function formatIdrLabel(value: number): string {
  if (!Number.isFinite(value)) return "Rp —";
  return `Rp ${value.toLocaleString("id-ID")}`;
}
