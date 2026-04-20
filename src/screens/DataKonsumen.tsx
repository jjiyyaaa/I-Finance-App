import { useState, useMemo } from "react";
import { ArrowLeft, Search, ChevronRight } from "lucide-react";
import { useAppData } from "../context/AppDataContext";

export function DataKonsumen({ onBack, onNavigate }: { onBack: () => void; onNavigate?: (s: string) => void }) {
  const { applications, getSisaKredit, setSelectedNasabahId } = useAppData();
  const [query, setQuery] = useState("");

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return applications.filter(a => a.nama.toLowerCase().includes(q) || a.unit.toLowerCase().includes(q));
  }, [applications, query]);

  return (
    <div className="fixed inset-0 flex flex-col bg-[#E1DCDE] font-['Inter'] overflow-hidden">

      {/* HEADER */}
      <header className="sticky top-0 z-20 flex h-[76px] items-center bg-[#5474A9] px-4 shadow-[0px_1px_2px_rgba(0,0,0,0.05)] shrink-0">
        <button onClick={onBack} className="flex h-10 w-10 items-center justify-center text-white transition-opacity active:opacity-70">
          <ArrowLeft className="h-6 w-6" />
        </button>
        <h1 className="ml-2 text-[24px] font-bold leading-[32px] text-white">Data Konsumen</h1>
      </header>

      <div className="flex-1 overflow-y-auto">

        {/* TITLE */}
        <div className="px-4 pt-6 pb-2">
          <h2 className="text-[20px] font-bold leading-[28px] text-[#0E0E10]">Daftar Nasabah</h2>
        </div>

        {/* SEARCH BAR */}
        <div className="px-4 py-3 shrink-0">
          <div className="relative">
            <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-[#9CA3AF] w-5 h-5" />
            <input
              type="search"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Cari nama atau barang..."
              className="h-[58px] w-full rounded-xl bg-white pl-[48px] pr-4 text-[16px] text-[#0E0E10] outline outline-1 outline-[#E5E7EB] shadow-[0px_1px_2px_rgba(0,0,0,0.05)] outline-offset-[-1px] transition-all focus:outline-2 focus:outline-[#5474A9] placeholder:text-[#9CA3AF]"
            />
          </div>
        </div>

        {/* LIST NASABAH */}
        <div className="px-4 pt-3 pb-10">
          <ul className="space-y-3">
            {filtered.map((a) => {
              const isLunas = getSisaKredit(a.id) <= 0;
              return (
                <li key={a.id}>
                  <button
                    onClick={() => { setSelectedNasabahId(a.id); onNavigate?.("DETAIL_NASABAH"); }}
                    className="flex h-[82px] w-full items-center justify-between rounded-xl bg-white px-[17px] shadow-[0px_1px_2px_rgba(0,0,0,0.05)] outline outline-1 outline-[#F3F4F6] outline-offset-[-1px] active:bg-slate-50 transition-colors"
                  >
                    <div className="flex flex-col items-start min-w-0">
                      <div className="flex items-center gap-2">
                        <span className="text-[16px] font-bold leading-[24px] text-[#0E0E10] truncate">{a.nama}</span>
                        {isLunas && <span className="bg-emerald-100 text-emerald-600 text-[10px] font-black px-2 py-0.5 rounded-md">LUNAS</span>}
                      </div>
                      <span className="mt-[2px] text-[14px] font-normal leading-[20px] text-[#4B5563] truncate max-w-full">{a.unit}</span>
                    </div>
                    <div className="flex h-8 w-8 items-center justify-center shrink-0">
                      <ChevronRight className="text-[#5474A9] w-5 h-5" strokeWidth={2.5} />
                    </div>
                  </button>
                </li>
              );
            })}
          </ul>
        </div>

      </div>
    </div>
  );
}