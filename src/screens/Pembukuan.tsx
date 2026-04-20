import { ArrowLeft, Plus, Check, Edit2, X, Trash2 } from "lucide-react";
import { useState, useEffect } from "react";
import { DatePickerField } from "../components/ui/DatePickerField";
import { ConfirmDialog } from "../components/ui/ConfirmDialog";
import { useAppData } from "../context/AppDataContext";
import { formatIdr, formatIdrLabel, parseIdrInput } from "../lib/money";

interface ScreenProps {
  onBack: () => void;
}

function formatMoneyInput(v: string) {
  return formatIdr(parseIdrInput(v));
}


export function Pembukuan({ onBack }: ScreenProps) {
  const {
    ledgerRows,
    ledgerSummary,
    updateLedgerSummary,
    addLedgerTransaction,
    removeLedgerRow,
  } = useAppData();

  const [editRingkasan, setEditRingkasan] = useState(false);
  const [modalOpen, setModalOpen] = useState(false);
  const [deleteConfirmOpen, setDeleteConfirmOpen] = useState(false);
  const [selectedTxId, setSelectedTxId] = useState<string | null>(null);
  
  const [tempSummary, setTempSummary] = useState(ledgerSummary);

  useEffect(() => {
    setTempSummary(ledgerSummary);
  }, [ledgerSummary]);

  const kas = parseIdrInput(editRingkasan ? tempSummary.kasInput : ledgerSummary.kasInput);
  const piutang = parseIdrInput(editRingkasan ? tempSummary.piutangInput : ledgerSummary.piutangInput);
  const utang = parseIdrInput(editRingkasan ? tempSummary.utangInput : ledgerSummary.utangInput);
  const modal = parseIdrInput(editRingkasan ? tempSummary.modalInput : ledgerSummary.modalInput);
  const harta = kas + piutang - utang;

  const [txTanggal, setTxTanggal] = useState<Date | undefined>(() => new Date());
  const [txDeskripsi, setTxDeskripsi] = useState("");
  const [txNominal, setTxNominal] = useState("");
  const [txAliran, setTxAliran] = useState<"debet" | "kredit">("debet");

  function handleSaveRingkasan() {
    updateLedgerSummary({ ...tempSummary }); // Pakai spread operator biar state detect perubahan
    setEditRingkasan(false);
  }

  function handleBack() {
    // Kalo user klik back pas lagi mode edit, auto-save aja
    if (editRingkasan) {
      updateLedgerSummary({ ...tempSummary });
    }
    onBack();
  }

  function handleSubmitTransaksi(e: React.MouseEvent) {
    e.preventDefault();
    e.stopPropagation();
    
    const nominal = parseIdrInput(txNominal);
    if (!txTanggal || nominal <= 0 || !txDeskripsi.trim()) {
      alert("Isi semua data transaksi dengan benar ya, Bos!");
      return;
    }
    
    addLedgerTransaction({
      tanggal: txTanggal,
      deskripsi: txDeskripsi.trim(),
      kategori: "Umum",
      aliran: txAliran,
      nominal,
    });
    
    setModalOpen(false);
    setTxDeskripsi("");
    setTxNominal("");
  }

  return (
    <div className="fixed inset-0 z-10 flex flex-col bg-[#E1DCDE] font-['Inter'] overflow-hidden">
      
      {/* HEADER */}
      <header className="sticky top-0 z-20 flex h-[76px] items-center bg-[#5474A9] px-4 pt-4 pb-4 shrink-0">
        <button onClick={handleBack} className="flex h-10 w-10 items-center justify-center text-white transition-opacity active:opacity-70">
          <ArrowLeft className="h-6 w-6" />
        </button>
        <h1 className="ml-2 text-[24px] font-bold leading-[32px] text-white">Pembukuan</h1>
      </header>

      <div className="flex-1 overflow-y-auto px-4 py-[22px] space-y-6 pb-32">
        
        {/* RINGKASAN KEUANGAN */}
        <div className="rounded-xl bg-white shadow-[0px_1px_2px_rgba(0,0,0,0.05)] overflow-hidden">
          <div className="flex items-center justify-between px-5 py-4">
            <h2 className="text-[16px] font-semibold leading-[24px] text-[#0E0E10]">Ringkasan Keuangan</h2>
            <button type="button" onClick={() => editRingkasan ? handleSaveRingkasan() : setEditRingkasan(true)} className="flex h-8 w-8 items-center justify-center transition-opacity active:opacity-70">
              {editRingkasan ? <Check className="h-[18px] w-[18px] text-[#5474A9]" strokeWidth={3} /> : <Edit2 className="h-[18px] w-[18px] text-[#5474A9]" />}
            </button>
          </div>
          
          <div className="px-5 pb-5 space-y-4">
            {/* MODAL */}
            <div className="flex items-center justify-between">
              <span className="text-[14px] font-normal leading-[20px] text-[#0E0E10]">Modal</span>
              {editRingkasan ? (
                <input type="text" inputMode="numeric" value={tempSummary.modalInput} onChange={(e) => setTempSummary((s: any) => ({ ...s, modalInput: formatMoneyInput(e.target.value) }))} className="h-7 w-[130px] rounded border border-[#D1D5DB] px-2 text-right text-[14px] font-medium text-[#0E0E10] outline-none focus:border-[#5474A9]" />
              ) : (
                <span className="text-[14px] font-medium leading-[20px] text-[#0E0E10]">{formatIdrLabel(modal)}</span>
              )}
            </div>

            {/* KAS */}
            <div className="flex items-center justify-between">
              <span className="text-[14px] font-normal leading-[20px] text-[#0E0E10]">Kas</span>
              {editRingkasan ? (
                <input type="text" inputMode="numeric" value={tempSummary.kasInput} onChange={(e) => setTempSummary((s: any) => ({ ...s, kasInput: formatMoneyInput(e.target.value) }))} className="h-7 w-[130px] rounded border border-[#D1D5DB] px-2 text-right text-[14px] font-medium text-[#0E0E10] outline-none focus:border-[#5474A9]" />
              ) : (
                <span className="text-[14px] font-medium leading-[20px] text-[#0E0E10]">{formatIdrLabel(kas)}</span>
              )}
            </div>
            
            {/* PIUTANG */}
            <div className="flex items-center justify-between">
              <span className="text-[14px] font-normal leading-[20px] text-[#0E0E10]">Piutang</span>
              {editRingkasan ? (
                <input type="text" inputMode="numeric" value={tempSummary.piutangInput} onChange={(e) => setTempSummary((s: any) => ({ ...s, piutangInput: formatMoneyInput(e.target.value) }))} className="h-7 w-[130px] rounded border border-[#D1D5DB] px-2 text-right text-[14px] font-medium text-[#0E0E10] outline-none focus:border-[#5474A9]" />
              ) : (
                <span className="text-[14px] font-medium leading-[20px] text-[#0E0E10]">{formatIdrLabel(piutang)}</span>
              )}
            </div>

            {/* UTANG */}
            <div className="flex items-center justify-between">
              <span className="text-[14px] font-normal leading-[20px] text-[#0E0E10]">Utang</span>
              {editRingkasan ? (
                <input type="text" inputMode="numeric" value={tempSummary.utangInput} onChange={(e) => setTempSummary((s: any) => ({ ...s, utangInput: formatMoneyInput(e.target.value) }))} className="h-7 w-[130px] rounded border border-[#D1D5DB] px-2 text-right text-[14px] font-medium text-[#0E0E10] outline-none focus:border-[#5474A9]" />
              ) : (
                <span className="text-[14px] font-medium leading-[20px] text-[#0E0E10]">{formatIdrLabel(utang)}</span>
              )}
            </div>

            {/* HARTA */}
            <div className="flex items-center justify-between rounded-lg bg-[#F0FDF4] px-3 py-2">
              <span className="text-[14px] font-medium leading-[20px] text-[#15803D]">Harta</span>
              <span className="text-[14px] font-semibold leading-[20px] text-[#15803D]">{formatIdrLabel(harta)}</span>
            </div>
          </div>
        </div>

        {/* TABEL TRANSAKSI */}
        <div className="rounded-xl bg-white shadow-[0px_1px_2px_rgba(0,0,0,0.05)] overflow-hidden">
          <div className="flex h-[48px] items-center justify-between bg-[#5474A9] px-4">
            <h2 className="text-[16px] font-semibold leading-[24px] text-white">Tabel Transaksi</h2>
            <button type="button" onClick={() => setModalOpen(true)} className="flex h-8 w-8 items-center justify-center text-white transition-opacity active:opacity-70">
              <Plus className="h-[18px] w-[18px]" strokeWidth={3} />
            </button>
          </div>
          
          <div className="w-full overflow-x-auto">
            <div className="min-w-[550px]">
              <div className="flex h-[44px] items-center bg-[#5474A9] px-4 pb-2 text-[13px] font-medium text-white gap-3">
                <div className="w-[80px] shrink-0">Tanggal</div>
                <div className="flex-1 min-w-[120px]">Keterangan</div>
                <div className="w-[80px] shrink-0 text-right">Debet</div>
                <div className="w-[80px] shrink-0 text-right">Kredit</div>
                <div className="w-[85px] shrink-0 text-right">Saldo</div>
                <div className="w-[30px] shrink-0 text-center"></div>
              </div>
              
              <div className="flex flex-col bg-white">
                {(() => {
                  let currentSaldo = 0;
                  const rowsWithSaldo = ledgerRows.map((r: any) => {
                    currentSaldo += parseIdrInput(r.debet) - parseIdrInput(r.kredit);
                    return { ...r, saldoTemp: currentSaldo };
                  });
                  
                  return [...rowsWithSaldo].reverse().map((r: any, idx: number) => {
                    const dateStr = r.tanggal ? r.tanggal.toLocaleDateString('id-ID', { day: '2-digit', month: '2-digit' }) : '';
                    const debetStr = r.debet ? r.debet.toString().replace(/[^0-9]/g, '').replace(/\B(?=(\d{3})+(?!\d))/g, ".") : '-';
                    const kreditStr = r.kredit ? r.kredit.toString().replace(/[^0-9]/g, '').replace(/\B(?=(\d{3})+(?!\d))/g, ".") : '-';
                    const saldoStr = r.saldoTemp.toString().replace(/[^0-9]/g, '').replace(/\B(?=(\d{3})+(?!\d))/g, ".");
                    
                    return (
                      <div key={r.id || idx} className="flex min-h-[44px] items-center border-t border-[#F3F4F6] px-4 py-[13px] text-[13px] gap-3">
                        <div className="w-[80px] shrink-0 text-[#0E0E10]">{dateStr}</div>
                        <div className="flex-1 min-w-[120px] text-[#0E0E10] break-words">{r.keterangan || r.deskripsi}</div>
                        <div className="w-[80px] shrink-0 text-right font-medium text-[#16A34A]">{debetStr}</div>
                        <div className="w-[80px] shrink-0 text-right font-medium text-[#DC2626]">{kreditStr}</div>
                        <div className="w-[85px] shrink-0 text-right font-medium text-[#0E0E10]">{r.saldoTemp < 0 ? `-${saldoStr}` : saldoStr}</div>
                        <div className="w-[30px] shrink-0 flex justify-center">
                          <button onClick={() => { setSelectedTxId(r.id); setDeleteConfirmOpen(true); }} className="text-[#FAA0A0] transition-opacity active:opacity-70 p-1">
                            <Trash2 size={16} />
                          </button>
                        </div>
                      </div>
                    );
                  });
                })()}
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* MODAL TAMBAH TRANSAKSI */}
      {modalOpen && (
        <div className="fixed inset-0 z-[999] flex items-end justify-center bg-black/60 p-0 backdrop-blur-sm">
          <div className="relative z-[1000] w-full max-w-md bg-white rounded-t-[32px] px-6 pt-8 pb-12 shadow-2xl space-y-5 animate-in slide-in-from-bottom duration-300">
            <div className="flex justify-between items-center">
              <h2 className="text-[20px] font-bold text-[#0E0E10]">Transaksi Baru</h2>
              <button onClick={() => setModalOpen(false)} className="p-2 bg-[#E1DCDE] rounded-full active:bg-[#D1D5DB] transition-colors">
                <X size={20} className="text-[#5474A9]"/>
              </button>
            </div>

            <div className="space-y-4">
              <DatePickerField label="Tanggal" value={txTanggal} onChange={setTxTanggal} />
              
              <input 
                type="text" 
                placeholder="Keterangan Transaksi" 
                value={txDeskripsi} 
                onChange={(e) => setTxDeskripsi(e.target.value)} 
                className="w-full h-[52px] px-4 border border-[#D1D5DB] rounded-xl text-[14px] text-[#0E0E10] outline-none focus:ring-2 focus:ring-[#5474A9]/20 focus:border-[#5474A9]" 
              />

              <div className="flex gap-2">
                {["debet", "kredit"].map((t) => (
                  <button 
                    key={t} 
                    type="button"
                    onClick={() => setTxAliran(t as any)} 
                    className={`flex-1 h-[48px] rounded-xl font-semibold text-[14px] transition-all ${txAliran === t ? "bg-[#5474A9] text-white" : "bg-white text-[#4B5563] border border-[#D1D5DB]"}`}
                  >
                    {t === "debet" ? "Uang Masuk" : "Uang Keluar"}
                  </button>
                ))}
              </div>

              <div className="relative">
                <span className="absolute left-4 top-1/2 -translate-y-1/2 font-semibold text-[#6B7280]">Rp</span>
                <input 
                  type="text" 
                  inputMode="numeric" 
                  value={txNominal} 
                  onChange={(e) => setTxNominal(formatMoneyInput(e.target.value))} 
                  className="w-full h-[58px] pl-[42px] pr-4 border border-[#D1D5DB] rounded-xl font-bold text-[18px] text-[#0E0E10] outline-none focus:ring-2 focus:ring-[#5474A9]/20 focus:border-[#5474A9]" 
                  placeholder="0" 
                />
              </div>

            </div>

            <button 
              type="button" 
              onClick={handleSubmitTransaksi} 
              className="w-full h-[52px] bg-[#5474A9] rounded-xl text-white font-semibold text-[16px] transition-all active:scale-[0.98]"
            >
              TAMBAHKAN SEKARANG
            </button>
          </div>
        </div>
      )}

      {/* CONFIRM DELETE DIALOG */}
      <ConfirmDialog
        open={deleteConfirmOpen}
        onClose={() => setDeleteConfirmOpen(false)}
        onConfirm={() => {
          if (selectedTxId) {
            removeLedgerRow(selectedTxId);
          }
          setDeleteConfirmOpen(false);
          setSelectedTxId(null);
        }}
        title="Konfirmasi Hapus"
        message="Apakah Anda yakin ingin menghapus transaksi ini? Saldo akan dihitung ulang secara otomatis."
        confirmLabel="Hapus"
      />
    </div>
  );
}