import { ArrowLeft, Trash2, Plus } from "lucide-react";
import { formatIdr, formatIdrLabel, parseIdrInput } from "../lib/money";
import { useState, useMemo } from "react";
import { useAppData } from "../context/AppDataContext";
import { ConfirmDialog } from "../components/ui/ConfirmDialog";
import { DatePickerField } from "../components/ui/DatePickerField";

interface Props {
  onBack: () => void;
}

export function DetailNasabah({ onBack }: Props) {
  const { applications, addPayment, getPaymentsForNasabah, getSisaKredit, removeApplication, selectedNasabahId, setSelectedNasabahId } = useAppData();
  const [deleteConfirmOpen, setDeleteConfirmOpen] = useState(false);

  const [tglBayar, setTglBayar] = useState<Date | undefined>(() => new Date());
  const [nominal, setNominal] = useState("");

  const nasabah = applications.find((a) => a.id === selectedNasabahId);
  const payments = getPaymentsForNasabah(selectedNasabahId || "");
  const sisa = getSisaKredit(selectedNasabahId || "");

  if (!nasabah) return (
    <div className="flex h-screen w-full items-center justify-center bg-[#E1DCDE]">
      <p className="font-bold text-[#5474A9] animate-pulse">Memuat Data Nasabah...</p>
    </div>
  );

  const statusLunas = sisa <= 0;

  const tableRows = useMemo(() => {
    let currentSisa = nasabah.hargaJual - nasabah.dp;
    const baseDate = new Date(nasabah.tanggalIso);

    return Array.from({ length: nasabah.tenorBulan }).map((_, i) => {
      const p = payments[i];
      if (p) {
        currentSisa -= p.nominal;
        return {
          no: i + 1,
          tanggal: new Date(p.tanggalIso).toLocaleDateString('id-ID', { day: '2-digit', month: 'short', year: 'numeric' }),
          cicilan: formatIdrLabel(p.nominal),
          sisa: formatIdrLabel(currentSisa),
          isPaid: true
        };
      } else {
        baseDate.setMonth(baseDate.getMonth() + 1);
        return {
          no: i + 1,
          tanggal: baseDate.toLocaleDateString('id-ID', { day: '2-digit', month: 'short', year: 'numeric' }),
          cicilan: "-",
          sisa: "-",
          isPaid: false
        };
      }
    });
  }, [nasabah, payments]);

  const handleLakukanPembayaran = () => {
    const rawNominal = parseIdrInput(nominal);
    if (!tglBayar || rawNominal <= 0) return;
    addPayment(nasabah.id, tglBayar.toISOString(), rawNominal);
    setNominal("");
    setTglBayar(new Date());
  };

  return (
    <div className="fixed inset-0 z-10 flex flex-col bg-[#E1DCDE] font-['Inter'] overflow-y-auto pb-10">

      {/* HEADER */}
      <header className="sticky top-0 z-20 flex h-[76px] items-center bg-[#5474A9] px-4 shadow-[0px_1px_2px_rgba(0,0,0,0.05)] shrink-0">
        <button onClick={onBack} className="flex h-10 w-10 items-center justify-center text-white transition-opacity active:opacity-70">
          <ArrowLeft className="h-6 w-6" />
        </button>
        <h1 className="ml-2 text-[24px] font-bold leading-[32px] text-white">Detail Nasabah</h1>
        <button onClick={() => setDeleteConfirmOpen(true)} className="ml-auto mt-[4px] p-1 text-[#FAA0A0] transition-opacity active:opacity-70">
          <Trash2 size={24} color="#FAA0A0" />
        </button>
      </header>

      <div className="flex-1 px-4">

        {/* INFO CARD */}
        <div className="mt-4 rounded-lg bg-white shadow-[0px_1px_2px_rgba(0,0,0,0.05)] pb-4 px-0">
          <div className="relative border-b border-[#E5E7EB] px-4 pt-4 pb-4">
            <h2 className="pr-24 text-[16px] font-semibold leading-[24px] text-[#0E0E10]">{nasabah.nama}</h2>
            <p className="mt-[2px] text-[14px] font-normal leading-[20px] text-[#4B5563] uppercase">{nasabah.alamat}</p>
            <p className="text-[14px] font-normal leading-[20px] text-[#4B5563]">{nasabah.telepon}</p>
            <span className="absolute right-4 top-5 text-[12px] font-normal text-[#6B7280]">
              {new Date(nasabah.tanggalIso).toLocaleDateString('id-ID', { day: 'numeric', month: 'long', year: 'numeric' })}
            </span>
          </div>

          <div className="px-4 pt-4 space-y-3">
            <div className="flex justify-between text-[14px] leading-[20px]">
              <span className="text-[#4B5563]">Unit</span>
              <span className="font-medium text-[#0E0E10]">{nasabah.unit}</span>
            </div>
            <div className="flex justify-between text-[14px] leading-[20px]">
              <span className="text-[#4B5563]">Total Cicilan</span>
              <span className="font-medium text-[#0E0E10]">{nasabah.tenorBulan} kali</span>
            </div>
            <div className="flex justify-between text-[14px] leading-[20px]">
              <span className="text-[#4B5563]">Cicilan per Bulan</span>
              <span className="font-medium text-[#0E0E10]">{formatIdrLabel(nasabah.cicilanPerBulan)}</span>
            </div>
            <div className="flex justify-between text-[14px] leading-[20px]">
              <span className="text-[#4B5563]">Sudah Dibayar</span>
              <span className="font-medium text-[#0E0E10]">{payments.length} kali</span>
            </div>
            <div className="flex justify-between text-[14px] leading-[20px]">
              <span className="text-[#4B5563]">Harga Jual</span>
              <span className="font-medium text-[#0E0E10]">{formatIdrLabel(nasabah.hargaJual)}</span>
            </div>
            <div className="flex justify-between text-[14px] leading-[20px]">
              <span className="text-[#4B5563]">DP</span>
              <span className="font-medium text-[#0E0E10]">{formatIdrLabel(nasabah.dp)}</span>
            </div>
            <div className="mt-1 flex h-[36px] items-center justify-between rounded bg-[#5474A9]/10 px-2 text-[14px] leading-[20px]">
              <span className="font-medium text-[#5474A9]">Sisa Kredit</span>
              <span className="font-bold text-[#5474A9]">{formatIdrLabel(sisa)}</span>
            </div>
          </div>
        </div>

        {/* CATAT PEMBAYARAN FORM */}
        {!statusLunas && (
          <div className="mt-[24px] rounded-lg bg-white pt-[15px] pb-[16px] px-4 shadow-[0px_1px_2px_rgba(0,0,0,0.05)]">
            <h2 className="mb-[15px] text-[16px] font-semibold leading-[24px] text-[#0E0E10]">Catat Pembayaran</h2>
            <div className="space-y-[16px]">
              <div>
                <label className="mb-2 block text-[14px] font-medium leading-[14px] text-[#374151]">Tgl Bayar</label>
                <DatePickerField value={tglBayar} onChange={setTglBayar} triggerClassName="h-[52px]" />
              </div>
              <div>
                <label className="mb-2 block text-[14px] font-medium leading-[14px] text-[#374151]">Nominal</label>
                <div className="relative">
                  <span className="absolute left-3 top-1/2 -translate-y-1/2 text-[16px] text-[#6B7280]">Rp</span>
                  <input
                    type="text"
                    inputMode="numeric"
                    value={nominal}
                    onChange={e => setNominal(formatIdr(parseIdrInput(e.target.value)))}
                    placeholder="0"
                    className="h-[50px] w-full rounded-lg border border-[#D1D5DB] bg-white pl-10 pr-3 text-[16px] text-[#0E0E10] outline-none transition-all focus:border-[#5474A9] focus:ring-1 focus:ring-[#5474A9]"
                  />
                </div>
              </div>
              <button
                onClick={handleLakukanPembayaran}
                className="mt-2 flex h-[48px] w-full items-center justify-center gap-2 rounded-lg bg-[#5474A9] text-[16px] font-medium text-white transition-all active:scale-[0.98]"
              >
                <Plus size={16} /> Tambah Pembayaran
              </button>
            </div>
          </div>
        )}

        {/* RIWAYAT PEMBAYARAN */}
        <div className="mt-[24px] overflow-hidden rounded-lg bg-white shadow-[0px_1px_2px_rgba(0,0,0,0.05)]">
          <div className="bg-[#5474A9] h-[48px] px-4 pt-[11px] pb-[13px]">
            <h2 className="text-[16px] font-semibold leading-[24px] text-white">Riwayat Pembayaran</h2>
          </div>

          <div className="w-full overflow-x-auto">
            <div className="min-w-[343px]">
              {/* TABLE HEADER */}
              <div className="flex h-[40px] items-center bg-[#5474A9] text-[12px] font-medium text-white px-0">
                <div className="w-[42px] shrink-0 text-center">No</div>
                <div className="w-[94px] shrink-0 text-center">Tanggal</div>
                <div className="w-[99px] shrink-0 text-center">Cicilan</div>
                <div className="flex-1 min-w-[107px] text-center">Sisa Kredit</div>
              </div>

              {/* TABLE BODY */}
              <div className="flex flex-col">
                {tableRows.map((row, idx) => (
                  <div key={idx} className={`flex ${idx === 0 ? '' : 'border-t border-[#E5E7EB]'} items-center text-[14px] ${idx === 0 ? 'h-[64.5px]' : 'h-[65px]'} pb-1`}>
                    <div className={`w-[42px] shrink-0 text-center ${row.isPaid ? 'text-[#0E0E10]' : 'text-[#9CA3AF]'}`}>
                      {row.no}
                    </div>
                    <div className={`w-[94px] shrink-0 text-center ${row.isPaid ? 'text-[#0E0E10]' : 'text-[#9CA3AF]'}`}>
                      {row.tanggal}
                    </div>
                    <div className={`w-[99px] shrink-0 text-center ${row.isPaid ? 'text-[#0E0E10]' : 'text-[#9CA3AF]'}`}>
                      {row.cicilan}
                    </div>
                    <div className={`flex-1 min-w-[107px] text-center ${row.isPaid ? 'text-[#0E0E10]' : 'text-[#9CA3AF]'}`}>
                      {row.sisa}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>

      </div>

      <ConfirmDialog
        open={deleteConfirmOpen}
        onClose={() => setDeleteConfirmOpen(false)}
        onConfirm={() => {
          if (selectedNasabahId) {
            const idToDelete = selectedNasabahId;
            setDeleteConfirmOpen(false);
            onBack();
            setTimeout(() => {
              setSelectedNasabahId(null);
              removeApplication(idToDelete).catch(console.error);
            }, 50);
          } else {
            setDeleteConfirmOpen(false);
            onBack();
          }
        }}
        title="Konfirmasi Hapus Data"
        message={`Apakah Anda yakin ingin menghapus data nasabah atas nama ${nasabah.nama}? Tindakan ini bersifat permanen dan tidak dapat dibatalkan.`}
        confirmLabel="Hapus Data"
      />
    </div>
  );
}