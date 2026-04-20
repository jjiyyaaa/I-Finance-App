import { useCallback, useMemo, useState } from "react";
import {
  computeCreditResult,
  type CreditComputationResult,
  type SyariahCreditSummary,
} from "../lib/creditCalculations";
import type { UserRole } from "../lib/roles";
import { formatIdr, parseIdrInput } from "../lib/money";

export type SyariahCreditFormState = {
  hargaBeliInput: string;
  biayaLainLainInput: string;
  dpInput: string;
  tenorInput: string;
  setHargaBeliInput: (v: string) => void;
  setBiayaLainLainInput: (v: string) => void;
  setDpInput: (v: string) => void;
  setTenorInput: (v: string) => void;
  summary: SyariahCreditSummary;
  computation: CreditComputationResult;
  hargaBeli: number;
  biayaLainLain: number;
  dp: number;
  tenorBulan: number;
  role: UserRole;
};

function digitsOnlyTenor(raw: string): string {
  const d = raw.replace(/\D/g, "");
  if (d === "") return "";
  const n = Number.parseInt(d, 10);
  if (!Number.isFinite(n)) return "";
  return String(Math.min(36, Math.max(0, n)));
}

type Options = {
  role: UserRole;
  initial?: {
    hargaBeli?: string;
    biayaLainLain?: string;
    dp?: string;
    tenor?: string;
  };
};

/**
 * State input kredit + hasil perhitungan & validasi (memoized).
 */
export function useSyariahCreditForm({ role, initial }: Options): SyariahCreditFormState {
  const [hargaBeliInput, setHargaBeliRaw] = useState(initial?.hargaBeli ?? "");
  const [biayaLainLainInput, setBiayaLainLainRaw] = useState(initial?.biayaLainLain ?? "");
  const [dpInput, setDpRaw] = useState(initial?.dp ?? "");
  const [tenorInput, setTenorRaw] = useState(initial?.tenor ?? "12");

  const setHargaBeliInput = useCallback((v: string) => {
    setHargaBeliRaw(formatIdr(parseIdrInput(v)));
  }, []);
  const setBiayaLainLainInput = useCallback((v: string) => {
    setBiayaLainLainRaw(formatIdr(parseIdrInput(v)));
  }, []);
  const setDpInput = useCallback((v: string) => {
    setDpRaw(formatIdr(parseIdrInput(v)));
  }, []);
  const setTenorInput = useCallback((v: string) => {
    setTenorRaw(digitsOnlyTenor(v));
  }, []);

  const hargaBeli = useMemo(() => parseIdrInput(hargaBeliInput), [hargaBeliInput]);
  const biayaLainLain = useMemo(() => parseIdrInput(biayaLainLainInput), [biayaLainLainInput]);
  const dp = useMemo(() => parseIdrInput(dpInput), [dpInput]);
  const tenorBulan = useMemo(() => {
    const t = Number.parseInt(tenorInput || "0", 10);
    return Number.isFinite(t) ? t : 0;
  }, [tenorInput]);

  const computation = useMemo(
    () =>
      computeCreditResult({
        hargaBeli,
        dp,
        tenorBulan,
        biayaLainLainAdmin: biayaLainLain,
        role,
      }),
    [hargaBeli, dp, tenorBulan, biayaLainLain, role]
  );

  const { summary } = computation;

  return {
    hargaBeliInput,
    biayaLainLainInput,
    dpInput,
    tenorInput,
    setHargaBeliInput,
    setBiayaLainLainInput,
    setDpInput,
    setTenorInput,
    summary,
    computation,
    hargaBeli,
    biayaLainLain,
    dp,
    tenorBulan,
    role,
  };
}
