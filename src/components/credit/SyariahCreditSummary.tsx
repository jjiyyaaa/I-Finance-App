import type { CreditComputationResult, SyariahCreditSummary as Summary } from "../../lib/creditCalculations";
import { formatIdrLabel } from "../../lib/money";

type Props = {
  summary: Summary;
  computation?: CreditComputationResult;
  hargaBeli: number;
  dp: number;
  tenorBulan: number;
  audience: "admin" | "consumer";
  variant?: "brand" | "white";
  title?: string;
  className?: string;
};

export function SyariahCreditSummary({
  summary,
  computation,
  hargaBeli,
  dp,
  tenorBulan,
  audience,
  variant = "brand",
  title = "Ringkasan Kredit",
  className = "",
}: Props) {
  const { hargaJual, cicilanPerBulan } = summary;
  const isBrand = variant === "brand";

  const dt = isBrand ? "text-white/85" : "text-slate-600";
  const dd = isBrand ? "font-medium text-white" : "font-medium text-slate-900";
  const border = isBrand ? "border-white/20" : "border-slate-100";

  const errors = computation?.errors ?? [];

  return (
    <div
      className={
        isBrand
          ? `rounded-xl bg-brand p-4 text-white ${className}`
          : `rounded-xl border border-slate-100 bg-slate-50 p-4 ${className}`
      }
    >
      <p className={`mb-3 text-sm font-semibold ${isBrand ? "" : "text-slate-900"}`}>{title}</p>

      {errors.length > 0 ? (
        <ul
          className={`mb-3 list-inside list-disc space-y-1 rounded-lg border px-3 py-2 text-xs ${
            isBrand ? "border-white/40 bg-white/10" : "border-amber-200 bg-amber-50 text-amber-900"
          }`}
          role="alert"
        >
          {errors.map((e) => (
            <li key={e}>{e}</li>
          ))}
        </ul>
      ) : null}

      <dl className="space-y-2 text-sm">
        {audience === "admin" && computation ? (
          <>
            <div className="flex justify-between gap-2">
              <dt className={dt}>Harga Beli</dt>
              <dd className={dd}>{formatIdrLabel(hargaBeli)}</dd>
            </div>
            <div className="flex justify-between gap-2 text-xs opacity-90">
              <dt className={dt}>Akumulasi margin (tenor)</dt>
              <dd className={dd}>× {computation.akumulasiMarginMultiplier}</dd>
            </div>
            <div className="flex justify-between gap-2 text-xs opacity-90">
              <dt className={dt}>Subtotal (× margin)</dt>
              <dd className={dd}>{formatIdrLabel(computation.hargaJualDariRumus)}</dd>
            </div>
            {computation.biayaLainLainDipakai > 0 ? (
              <div className="flex justify-between gap-2 text-xs opacity-90">
                <dt className={dt}>Biaya lain-lain</dt>
                <dd className={dd}>{formatIdrLabel(computation.biayaLainLainDipakai)}</dd>
              </div>
            ) : null}
          </>
        ) : null}

        <div className="flex justify-between gap-2">
          <dt className={dt}>Harga Jual</dt>
          <dd className={`${dd} font-semibold`}>{formatIdrLabel(hargaJual)}</dd>
        </div>

        <div className={`flex justify-between gap-2 border-t pt-2 ${border}`}>
          <dt className={dt}>DP (Uang Muka)</dt>
          <dd className={dd}>{formatIdrLabel(dp)}</dd>
        </div>
        <div className="flex justify-between gap-2">
          <dt className={dt}>Lama cicilan (tenor)</dt>
          <dd className={dd}>{tenorBulan > 0 ? `${tenorBulan} bulan` : "—"}</dd>
        </div>
        <div className={`flex justify-between gap-2 border-t pt-2 ${border}`}>
          <dt className={dt}>Cicilan per bulan</dt>
          <dd className={`${dd} font-bold`}>
            {tenorBulan > 0 && errors.length === 0 ? formatIdrLabel(Math.round(cicilanPerBulan)) : "—"}
          </dd>
        </div>
      </dl>
    </div>
  );
}
