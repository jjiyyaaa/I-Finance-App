/**
 * Aturan bisnis kredit syariah — satu sumber kebenaran.
 * Harga Jual = (Harga Beli × Akumulasi Margin) + Biaya Lain-lain.
 * Akumulasi Margin = multiplier tenor (1,25 atau 1,3).
 */

import type { UserRole } from "./roles";

export const THRESHOLD_HARGA = 1_000_000;
export const MIN_CICILAN_HARGA_RENDAH = 125_000;
export const MIN_CICILAN_TENOR_PANJANG = 1_500_000;
export const MULTIPLIER_TENOR_1_10 = 1.25;
export const MULTIPLIER_TENOR_11_36 = 1.3;
export const TENOR_MAX_PENDEK = 10;
export const TENOR_MAX = 36;

export type SyariahCreditSummary = {
  hargaJual: number;
  pokokSetelahDp: number;
  cicilanPerBulan: number;
};

export type CreditComputationInput = {
  hargaBeli: number;
  dp: number;
  tenorBulan: number;
  /** Opsional; hanya admin. Konsumen dipaksa 0 di computeCreditResult. */
  biayaLainLainAdmin: number;
  role: UserRole;
};

export type CreditComputationResult = {
  summary: SyariahCreditSummary;
  /** Harga dari (Harga Beli × akumulasi margin), sebelum biaya lain-lain. */
  hargaJualDariRumus: number;
  akumulasiMarginMultiplier: number;
  biayaLainLainDipakai: number;
  errors: string[];
};

function clampNonNegative(n: number): number {
  return Number.isFinite(n) && n > 0 ? n : 0;
}

/** Akumulasi margin = faktor per tenor (bukan input terpisah). */
export function getAkumulasiMarginMultiplier(tenor: number): number {
  const t = Math.floor(tenor);
  if (t >= 11 && t <= TENOR_MAX) return MULTIPLIER_TENOR_11_36;
  return MULTIPLIER_TENOR_1_10;
}

export function computeHargaJualDariRumus(hargaBeli: number, tenor: number): number {
  const hb = clampNonNegative(hargaBeli);
  const m = getAkumulasiMarginMultiplier(tenor);
  return Math.round(hb * m);
}

export function validateCreditOffer(input: {
  hargaBeli: number;
  hargaJual: number;
  dp: number;
  tenorBulan: number;
}): string[] {
  const errors: string[] = [];
  const hb = clampNonNegative(input.hargaBeli);
  const hargaJual = clampNonNegative(input.hargaJual);
  const dp = clampNonNegative(input.dp);
  const tenor = Math.floor(input.tenorBulan);

  if (tenor < 1) errors.push("Tenor minimal 1 bulan.");
  if (tenor > TENOR_MAX) errors.push(`Tenor maksimal ${TENOR_MAX} bulan.`);

  if (hb < THRESHOLD_HARGA && tenor > TENOR_MAX_PENDEK) {
    errors.push(
      `Untuk harga di bawah ${THRESHOLD_HARGA.toLocaleString("id-ID")}, tenor maksimal ${TENOR_MAX_PENDEK} bulan.`
    );
  }

  if (dp > hargaJual && hargaJual > 0) {
    errors.push("DP tidak boleh melebihi harga jual.");
  }

  const pokok = Math.max(0, hargaJual - dp);
  const cicilan = tenor > 0 ? pokok / tenor : 0;

  if (hb < THRESHOLD_HARGA && tenor >= 1 && hb > 0 && cicilan < MIN_CICILAN_HARGA_RENDAH) {
    errors.push(
      `Cicilan minimal ${MIN_CICILAN_HARGA_RENDAH.toLocaleString("id-ID")} per bulan untuk harga di bawah 1 juta.`
    );
  }

  if (hb >= THRESHOLD_HARGA && tenor > TENOR_MAX_PENDEK && tenor <= TENOR_MAX) {
    if (cicilan < MIN_CICILAN_TENOR_PANJANG) {
      errors.push(
        `Untuk tenor ${tenor} bulan, cicilan minimal ${MIN_CICILAN_TENOR_PANJANG.toLocaleString("id-ID")} per bulan.`
      );
    }
  }

  return errors;
}

export function computeCreditResult(input: CreditComputationInput): CreditComputationResult {
  const hb = clampNonNegative(input.hargaBeli);
  const dp = clampNonNegative(input.dp);
  const tenor = Math.floor(input.tenorBulan);
  const biayaLainLain =
    input.role === "consumer" ? 0 : Math.max(0, Math.floor(input.biayaLainLainAdmin));

  const akumulasiMarginMultiplier = getAkumulasiMarginMultiplier(tenor);
  const hargaJualDariRumus = computeHargaJualDariRumus(hb, tenor);
  const hargaJual = hargaJualDariRumus + biayaLainLain;

  const pokokSetelahDp = Math.max(0, hargaJual - dp);
  const cicilanPerBulan = tenor > 0 ? pokokSetelahDp / tenor : 0;

  const summary: SyariahCreditSummary = {
    hargaJual,
    pokokSetelahDp,
    cicilanPerBulan,
  };

  const errors = validateCreditOffer({
    hargaBeli: hb,
    hargaJual,
    dp,
    tenorBulan: tenor,
  });

  return {
    summary,
    hargaJualDariRumus,
    akumulasiMarginMultiplier,
    biayaLainLainDipakai: biayaLainLain,
    errors,
  };
}

export function computeCreditResultForConsumer(input: Omit<CreditComputationInput, "role" | "biayaLainLainAdmin">) {
  return computeCreditResult({
    ...input,
    role: "consumer",
    biayaLainLainAdmin: 0,
  });
}
