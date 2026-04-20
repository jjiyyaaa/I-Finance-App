import type { SyariahCreditFormState } from "../../hooks/useSyariahCreditForm";

type Props = {
  form: Pick<
    SyariahCreditFormState,
    | "hargaBeliInput"
    | "biayaLainLainInput"
    | "dpInput"
    | "tenorInput"
    | "setHargaBeliInput"
    | "setBiayaLainLainInput"
    | "setDpInput"
    | "setTenorInput"
  >;
  variant: "admin" | "consumer";
  title?: string;
  className?: string;
};

const inputClass =
  "w-full rounded-lg border border-slate-200 px-3 py-2 text-sm outline-none ring-brand/20 focus:ring-2";

export function SyariahCreditInputs({ form, variant, title = "Input Kredit", className = "" }: Props) {
  const {
    hargaBeliInput,
    biayaLainLainInput,
    dpInput,
    tenorInput,
    setHargaBeliInput,
    setBiayaLainLainInput,
    setDpInput,
    setTenorInput,
  } = form;

  const labelHarga = "Harga Beli";

  return (
    <div className={`space-y-3 ${className}`}>
      {title ? <p className="text-sm font-semibold text-slate-900">{title}</p> : null}

      <div>
        <label className="mb-1 block text-xs font-medium text-slate-600">{labelHarga}</label>
        <div className="relative">
          <span className="absolute left-3 top-1/2 -translate-y-1/2 text-xs text-slate-400">Rp</span>
          <input
            type="text"
            inputMode="numeric"
            value={hargaBeliInput}
            onChange={(e) => setHargaBeliInput(e.target.value)}
            className={`${inputClass} pl-10`}
            placeholder="0"
            autoComplete="off"
          />
        </div>
      </div>

      {variant === "admin" ? (
        <div>
          <label className="mb-1 block text-xs font-medium text-slate-600">
            Biaya Lain-lain (Opsional)
          </label>
          <div className="relative">
            <span className="absolute left-3 top-1/2 -translate-y-1/2 text-xs text-slate-400">Rp</span>
            <input
              type="text"
              inputMode="numeric"
              value={biayaLainLainInput}
              onChange={(e) => setBiayaLainLainInput(e.target.value)}
              className={`${inputClass} pl-10`}
              placeholder="0"
              autoComplete="off"
            />
          </div>
          <p className="mt-1 text-[11px] text-slate-500">
            Harga Jual = (Harga Beli × akumulasi margin tenor) + biaya ini.
          </p>
        </div>
      ) : null}

      <div>
        <label className="mb-1 block text-xs font-medium text-slate-600">DP (Uang Muka)</label>
        <div className="relative">
          <span className="absolute left-3 top-1/2 -translate-y-1/2 text-xs text-slate-400">Rp</span>
          <input
            type="text"
            inputMode="numeric"
            value={dpInput}
            onChange={(e) => setDpInput(e.target.value)}
            className={`${inputClass} pl-10`}
            placeholder="0"
            autoComplete="off"
          />
        </div>
      </div>

      <div>
        <label className="mb-1 block text-xs font-medium text-slate-600">
          Jumlah cicilan (tenor, 1–36 bulan)
        </label>
        <input
          type="text"
          inputMode="numeric"
          value={tenorInput}
          onChange={(e) => setTenorInput(e.target.value)}
          className={inputClass}
          placeholder="12"
          autoComplete="off"
        />
      </div>
    </div>
  );
}
