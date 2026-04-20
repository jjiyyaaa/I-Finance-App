import { ArrowLeft, CheckCircle2 } from "lucide-react";
import { useMemo, useState } from "react";
import { DatePickerField } from "../components/ui/DatePickerField";
import { useAuth } from "../context/AuthContext";
import { useAppData } from "../context/AppDataContext";
import { useSyariahCreditForm } from "../hooks/useSyariahCreditForm";

interface ScreenProps {
  onBack: () => void;
  onNavigate?: (screen: string) => void;
}

// COMPONENT MODAL
interface SuccessModalProps {
  onClose: () => void;
  onGoToData: () => void;
}

function SaveSuccessModal({ onClose, onGoToData }: SuccessModalProps) {
  return (
    <div className="fixed inset-0 z-[999] flex items-center justify-center p-6 bg-black/60 backdrop-blur-sm">
      <div className="w-full max-w-sm rounded-[32px] bg-white p-8 shadow-2xl space-y-6 text-center animate-pop">
        <div className="mx-auto flex h-20 w-20 items-center justify-center rounded-full bg-[#5474A9] text-white shadow-xl shadow-[#5474A9]/20">
          <CheckCircle2 className="h-10 w-10" />
        </div>

        <div className="space-y-2">
          <h2 className="text-xl font-bold text-slate-950 tracking-tight">Berhasil Disimpan</h2>
          <p className="text-sm text-slate-600">Data nasabah baru telah berhasil disimpan ke dalam sistem kelolaan.</p>
        </div>

        <div className="space-y-3 pt-2">
          <button
            type="button"
            onClick={onGoToData}
            className="w-full rounded-xl bg-[#5474A9] py-4 text-center font-bold text-white shadow-lg shadow-[#5474A9]/30 transition-all active:scale-[0.98]"
          >
            Lihat Data Konsumen
          </button>
          <button
            type="button"
            onClick={onClose}
            className="w-full rounded-xl border border-[#D1D5DB] py-3 text-center font-semibold text-slate-500 transition-all active:bg-slate-50"
          >
            Tutup
          </button>
        </div>
      </div>
    </div>
  );
}

export function DataAwalForm({ onBack, onNavigate }: ScreenProps) {
  const { role } = useAuth();
  const { addApplication } = useAppData();

  const [tanggal, setTanggal] = useState<Date | undefined>(() => new Date());
  const [nama, setNama] = useState("");
  const [alamat, setAlamat] = useState("");
  const [telepon, setTelepon] = useState("");
  const [unit, setUnit] = useState("");
  const [saveModalOpen, setSaveModalOpen] = useState(false);

  const credit = useSyariahCreditForm({
    role,
    initial: {
      hargaBeli: "",
      biayaLainLain: "",
      dp: "",
      tenor: "12",
    },
  });

  const canSave = useMemo(() => {
    if (!tanggal) return false;
    if (!nama.trim() || !alamat.trim() || !telepon.trim() || !unit.trim()) return false;
    if (credit.hargaBeli <= 0) return false;
    if (credit.tenorBulan < 1) return false;
    if (credit.computation.errors.length > 0) return false;
    return true;
  }, [tanggal, nama, alamat, telepon, unit, credit.hargaBeli, credit.tenorBulan, credit.computation.errors]);

  function handleReset() {
    setTanggal(new Date());
    setNama("");
    setAlamat("");
    setTelepon("");
    setUnit("");
    credit.setHargaBeliInput("");
    credit.setBiayaLainLainInput("");
    credit.setDpInput("");
    credit.setTenorInput("12");
  }

  const handleSave = async () => {
    if (!canSave || !tanggal) return;
    const biaya = role === "admin" ? credit.biayaLainLain : 0;

    await addApplication({
      tanggalIso: tanggal.toISOString(),
      nama: nama.trim(),
      alamat: alamat.trim(),
      lat: null,
      lng: null,
      telepon: telepon.trim(),
      unit: unit.trim(),
      hargaBeli: credit.hargaBeli,
      dp: credit.dp,
      tenorBulan: credit.tenorBulan,
      biayaLainLain: biaya,
      hargaJual: credit.summary.hargaJual,
      cicilanPerBulan: credit.summary.cicilanPerBulan,
    });

    setSaveModalOpen(true);
  };

  const handleAfterSaveNavigate = () => {
    setSaveModalOpen(false);
    handleReset();
    if (onNavigate) onNavigate("DATA_KONSUMEN");
  };

  const labelClass = "mb-[8px] block text-[14px] font-medium leading-[14px] text-[#0E0E10]";
  const inputClass = "h-[48px] w-full rounded-xl bg-white px-4 text-[14px] font-normal text-[#0E0E10] border border-[#D1D5DB] transition-all focus:border-[#5474A9] focus:ring-1 focus:ring-[#5474A9] outline-none";

  return (
    <div className="fixed inset-0 flex flex-col bg-[#E1DCDE] font-['Inter'] overflow-y-auto">

      {/* HEADER */}
      <header className="sticky top-0 z-20 flex h-[76px] items-center bg-[#5474A9] px-4 shadow-[0px_1px_2px_rgba(0,0,0,0.05)] shrink-0">
        <button type="button" onClick={onBack} className="flex h-10 w-10 items-center justify-center text-white transition-opacity active:opacity-70">
          <ArrowLeft className="h-6 w-6" />
        </button>
        <h1 className="ml-2 text-[24px] font-bold leading-[32px] text-white">Data Awal</h1>
      </header>

      <div className="flex-1 px-4 py-[26px] pb-24">

        {/* DATA NASABAH */}
        <div>
          <h2 className="mb-5 text-[20px] font-bold leading-[28px] text-[#0E0E10]">Data Nasabah</h2>

          <div className="space-y-[16px]">
            <div>
              <label className={labelClass}>Tanggal Transaksi</label>
              <DatePickerField value={tanggal} onChange={setTanggal} />
            </div>

            <div>
              <label className={labelClass}>Nama Nasabah</label>
              <input type="text" value={nama} onChange={(e) => setNama(e.target.value)} className={inputClass} placeholder="Masukkan nama nasabah" />
            </div>

            <div>
              <label className={labelClass}>Alamat</label>
              <textarea
                value={alamat}
                onChange={(e) => setAlamat(e.target.value)}
                className="h-[86px] w-full resize-none rounded-xl bg-white px-4 py-3 text-[14px] font-normal text-[#0E0E10] border border-[#D1D5DB] transition-all focus:border-[#5474A9] focus:ring-1 focus:ring-[#5474A9] outline-none"
                placeholder="Masukkan alamat lengkap"
              />
            </div>

            <div>
              <label className={labelClass}>No. Telepon</label>
              <input type="tel" value={telepon} onChange={(e) => setTelepon(e.target.value)} className={inputClass} placeholder="08xxxxxxxxxx" />
            </div>

            <div>
              <label className={labelClass}>Unit Barang</label>
              <input type="text" value={unit} onChange={(e) => setUnit(e.target.value)} className={inputClass} placeholder="Masukkan unit barang" />
            </div>
          </div>
        </div>

        {/* RINCIAN HARGA */}
        <div className="mt-[40px]">
          <h2 className="mb-[16px] text-[16px] font-semibold leading-[24px] text-[#0E0E10]">Rincian Harga</h2>

          <div className="space-y-[16px]">
            <div>
              <label className={labelClass}>Harga Beli</label>
              <div className="relative">
                <span className="absolute left-4 top-1/2 -translate-y-1/2 text-[14px] font-medium text-[#977358]">Rp</span>
                <input
                  type="text"
                  inputMode="numeric"
                  value={credit.hargaBeliInput}
                  onChange={(e) => credit.setHargaBeliInput(e.target.value)}
                  className={`${inputClass} pl-[42px]`}
                  placeholder="0"
                />
              </div>
            </div>

            <div>
              <label className={labelClass}>Biaya Lain-Lain (Opsional)</label>
              <div className="relative">
                <span className="absolute left-4 top-1/2 -translate-y-1/2 text-[14px] font-medium text-[#977358]">Rp</span>
                <input
                  type="text"
                  inputMode="numeric"
                  value={credit.biayaLainLainInput}
                  onChange={(e) => credit.setBiayaLainLainInput(e.target.value)}
                  className={`${inputClass} pl-[42px]`}
                  placeholder="0"
                />
              </div>
            </div>

            <div>
              <label className={labelClass}>DP</label>
              <div className="relative">
                <span className="absolute left-4 top-1/2 -translate-y-1/2 text-[14px] font-medium text-[#977358]">Rp</span>
                <input
                  type="text"
                  inputMode="numeric"
                  value={credit.dpInput}
                  onChange={(e) => credit.setDpInput(e.target.value)}
                  className={`${inputClass} pl-[42px]`}
                  placeholder="0"
                />
              </div>
            </div>

            <div>
              <label className={labelClass}>Jumlah Cicilan</label>
              <div className="relative">
                <input
                  type="text"
                  inputMode="numeric"
                  value={credit.tenorInput}
                  onChange={(e) => credit.setTenorInput(e.target.value)}
                  className={`${inputClass} pr-[60px]`}
                  placeholder="0"
                />
                <span className="absolute right-4 top-1/2 -translate-y-1/2 text-[14px] font-normal text-[#977358]">Bulan</span>
              </div>
            </div>
          </div>
        </div>

        {/* RINGKASAN */}
        <div className="mt-[40px]">
          <h2 className="mb-[16px] text-[16px] font-semibold leading-[24px] text-[#0E0E10]">Ringkasan</h2>

          <div className="rounded-[16px] bg-gradient-to-br from-[#5474A9] to-[#6B8AC4] p-5 shadow-[0px_10px_15px_rgba(0,0,0,0.10),0px_4px_6px_rgba(0,0,0,0.10)]">
            <div className="space-y-[12px]">
              <div className="flex justify-between">
                <span className="text-[14px] font-normal leading-[20px] text-white/90">Harga Beli</span>
                <span className="text-[14px] font-semibold leading-[20px] text-white">Rp {(credit.hargaBeli || 0).toLocaleString('id-ID')}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-[14px] font-normal leading-[20px] text-white/90">Harga Jual</span>
                <span className="text-[14px] font-semibold leading-[20px] text-white">Rp {(credit.summary.hargaJual || 0).toLocaleString('id-ID')}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-[14px] font-normal leading-[20px] text-white/90">DP</span>
                <span className="text-[14px] font-semibold leading-[20px] text-white">Rp {(credit.dp || 0).toLocaleString('id-ID')}</span>
              </div>

              <div className="h-[1px] w-full bg-white/20 my-[8px]" />

              <div className="flex justify-between">
                <span className="text-[14px] font-normal leading-[20px] text-white/90">Jumlah Cicilan</span>
                <span className="text-[14px] font-semibold leading-[20px] text-white">{credit.tenorBulan || 0} Bulan</span>
              </div>

              <div className="mt-[12px] flex items-center justify-between rounded-xl bg-white/15 p-3">
                <span className="text-[14px] font-medium leading-[20px] text-white">Cicilan per Bulan</span>
                <span className="text-[16px] font-bold leading-[24px] text-white">Rp {(credit.summary.cicilanPerBulan || 0).toLocaleString('id-ID')}</span>
              </div>
            </div>
          </div>
        </div>

        {/* ERROR WARNING */}
        {credit.computation.errors.length > 0 && (
          <div className="mt-6 rounded-lg bg-red-50 p-4 border border-red-200">
            <ul className="list-disc pl-5 text-sm font-medium text-red-600">
              {credit.computation.errors.map((err: string, i: number) => (
                <li key={i}>{err}</li>
              ))}
            </ul>
          </div>
        )}

        {/* ACTIONS BUTTON */}
        <div className="mt-[32px] grid grid-cols-1 gap-[12px]">
          <button
            type="button"
            disabled={!canSave}
            onClick={handleSave}
            className="flex h-[48px] w-full items-center justify-center rounded-xl bg-[#5474A9] text-[16px] font-semibold text-white shadow-[0px_4px_6px_rgba(0,0,0,0.10),0px_2px_4px_rgba(0,0,0,0.10)] transition-all active:scale-[0.98] disabled:opacity-50"
          >
            Simpan Data
          </button>
          <button
            type="button"
            onClick={handleReset}
            className="flex h-[48px] w-full items-center justify-center rounded-xl bg-white text-[16px] font-semibold text-[#0E0E10] border border-[#D1D5DB] transition-all active:bg-slate-50"
          >
            Reset
          </button>
        </div>
      </div>

      {/* RENDER MODAL */}
      {saveModalOpen && (
        <SaveSuccessModal
          onClose={() => { setSaveModalOpen(false); handleReset(); }}
          onGoToData={handleAfterSaveNavigate}
        />
      )}
    </div>
  );
}