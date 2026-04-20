import { LogOut, User } from "lucide-react";
import { useSyariahCreditForm } from "../hooks/useSyariahCreditForm";
import { useAuth } from "../context/AuthContext";
import { formatIdrLabel } from "../lib/money";

export function DashboardKonsumen() {
  const { email, logout } = useAuth();
  
  const credit = useSyariahCreditForm({
    role: "consumer",
    initial: {
      hargaBeli: "",
      biayaLainLain: "",
      dp: "",
      tenor: "",
    },
  });

  let firstName = "";
  if (email && email.includes("@")) {
    const raw = email.split('@')[0];
    firstName = raw.charAt(0).toUpperCase() + raw.slice(1);
  } else {
    firstName = "Ghaziya";
  }

  return (
    <div className="fixed inset-0 flex flex-col bg-[#E1DCDE] font-['Inter'] overflow-hidden">
      <header className="sticky top-0 z-20 flex h-[76px] items-center bg-[#5474A9] px-4 shadow-[0px_1px_2px_rgba(0,0,0,0.05)] shrink-0 justify-between">
        <h1 className="ml-2 text-[24px] font-bold leading-[32px] text-white">Dashboard Konsumen</h1>
        <button onClick={logout} className="p-2 text-white active:opacity-70 transition-opacity">
          <LogOut size={24} />
        </button>
      </header>

      <div className="flex-1 overflow-y-auto px-4 py-4 pb-12 space-y-4">
        {/* Greeting Card */}
        <div className="bg-white rounded-[16px] shadow-[0px_1px_2px_rgba(0,0,0,0.05)] p-6 flex items-center h-[100px]">
           <div className="h-12 w-12 rounded-full bg-[#5474A9] flex items-center justify-center text-white shrink-0">
              <User size={24} />
           </div>
           <div className="ml-4 flex flex-col">
              <span className="text-[20px] font-semibold text-[#0E0E10] leading-[28px]">Selamat Datang,</span>
              <span className="text-[16px] font-medium text-[#4B5563] leading-[24px]">{firstName} ;)</span>
           </div>
        </div>

        {/* Rincian Harga Card */}
        <div className="bg-white rounded-[16px] shadow-[0px_1px_2px_rgba(0,0,0,0.05)] p-6">
           <h2 className="text-[18px] font-semibold text-[#0E0E10] leading-[28px] mb-5">Rincian Harga</h2>
           
           <div className="space-y-4">
              <div>
                <label className="text-[14px] font-medium text-[#0E0E10] leading-[14px] block mb-2">Harga Beli</label>
                <div className="relative">
                   <input 
                      type="text" 
                      inputMode="numeric"
                      value={credit.hargaBeliInput}
                      onChange={(e) => credit.setHargaBeliInput(e.target.value)}
                      className="w-full h-[50px] border border-[#E5E7EB] rounded-2xl pl-10 pr-4 text-[16px] text-[#0E0E10] focus:border-[#5474A9] focus:outline-none focus:ring-1 focus:ring-[#5474A9]"
                      placeholder="0"
                   />
                   <span className="absolute left-4 top-1/2 -translate-y-1/2 text-[#6B7280] text-[16px]">Rp</span>
                </div>
              </div>

              <div>
                <label className="text-[14px] font-medium text-[#0E0E10] leading-[14px] block mb-2">DP (Down Payment)</label>
                <div className="relative">
                   <input 
                      type="text" 
                      inputMode="numeric"
                      value={credit.dpInput}
                      onChange={(e) => credit.setDpInput(e.target.value)}
                      className="w-full h-[50px] border border-[#E5E7EB] rounded-2xl pl-10 pr-4 text-[16px] text-[#0E0E10] focus:border-[#5474A9] focus:outline-none focus:ring-1 focus:ring-[#5474A9]"
                      placeholder="0"
                   />
                   <span className="absolute left-4 top-1/2 -translate-y-1/2 text-[#6B7280] text-[16px]">Rp</span>
                </div>
              </div>

              <div>
                <label className="text-[14px] font-medium text-[#0E0E10] leading-[14px] block mb-2">Biaya Lain-Lain (Opsional)</label>
                <div className="relative">
                   <input 
                      type="text" 
                      inputMode="numeric"
                      value={credit.biayaLainLainInput}
                      onChange={(e) => credit.setBiayaLainLainInput(e.target.value)}
                      className="w-full h-[50px] border border-[#E5E7EB] rounded-2xl pl-10 pr-4 text-[16px] text-[#0E0E10] focus:border-[#5474A9] focus:outline-none focus:ring-1 focus:ring-[#5474A9]"
                      placeholder="0"
                   />
                   <span className="absolute left-4 top-1/2 -translate-y-1/2 text-[#6B7280] text-[16px]">Rp</span>
                </div>
              </div>

              <div>
                <label className="text-[14px] font-medium text-[#0E0E10] leading-[14px] block mb-2">Jumlah Cicilan (Kali)</label>
                <div className="relative">
                   <input 
                      type="text" 
                      inputMode="numeric"
                      value={credit.tenorInput}
                      onChange={(e) => credit.setTenorInput(e.target.value)}
                      className="w-full h-[50px] border border-[#E5E7EB] rounded-2xl pl-4 pr-16 text-[16px] text-[#0E0E10] focus:border-[#5474A9] focus:outline-none focus:ring-1 focus:ring-[#5474A9]"
                      placeholder="0"
                   />
                   <span className="absolute right-4 top-1/2 -translate-y-1/2 text-[#6B7280] text-[16px]">Bulan</span>
                </div>
              </div>

              <button type="button" className="w-full h-[48px] bg-[#5474A9] text-white rounded-xl font-medium text-[16px] mt-2 active:scale-[0.98] transition-all">
                 Hitung Cicilan
              </button>
              
              {credit.computation.errors.length > 0 && (
                 <div className="mt-4 rounded-lg bg-red-50 p-4 border border-red-200">
                    <ul className="list-disc pl-5 text-[14px] font-medium text-red-600">
                       {credit.computation.errors.map((err: string, i: number) => (
                          <li key={i}>{err}</li>
                       ))}
                    </ul>
                 </div>
              )}
           </div>
        </div>

        {/* Ringkasan Kredit Card */}
        <div className="bg-[#5474A9] rounded-[16px] shadow-[0px_1px_2px_rgba(0,0,0,0.05)] p-6 text-white my-[20px]">
           <h2 className="text-[18px] font-semibold leading-[28px] mb-5">Ringkasan Kredit</h2>
           <div className="space-y-4">
              <div className="flex justify-between items-center text-[16px] leading-[24px]">
                 <span className="text-[#DBEAFE] font-normal">Harga Beli</span>
                 <span className="font-medium">{formatIdrLabel(credit.hargaBeli)}</span>
              </div>
              <div className="flex justify-between items-center text-[16px] leading-[24px]">
                 <span className="text-[#DBEAFE] font-normal">Harga Jual</span>
                 <span className="font-medium">{formatIdrLabel(credit.summary.hargaJual)}</span>
              </div>
              <div className="flex justify-between items-center text-[16px] leading-[24px]">
                 <span className="text-[#DBEAFE] font-normal">DP</span>
                 <span className="font-medium">{formatIdrLabel(credit.dp)}</span>
              </div>
              <div className="flex justify-between items-center text-[16px] leading-[24px]">
                 <span className="text-[#DBEAFE] font-normal">Jumlah Cicilan</span>
                 <span className="font-medium">{credit.tenorBulan || 0} Bulan</span>
              </div>
              
              <div className="border-t border-[#60A5FA] pt-4 flex justify-between items-center">
                 <span className="text-[#DBEAFE] text-[16px] font-normal leading-[24px]">Cicilan/bulan</span>
                 <span className="font-semibold text-[18px] leading-[28px]">{formatIdrLabel(credit.summary.cicilanPerBulan)}</span>
              </div>
           </div>
        </div>
      </div>
    </div>
  );
}
