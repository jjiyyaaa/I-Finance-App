import { useState } from "react";
import { useAppData } from "../../context/AppDataContext";

export function AddPaymentModal({ nasabahId, onClose }: any) {
  const { addPayment } = useAppData();
  const [nominal, setNominal] = useState("");

  return (
    <div className="fixed inset-0 z-[9999] flex items-end justify-center bg-black/60 backdrop-blur-sm p-0">
      <div className="bg-white p-6 pb-12 rounded-t-[32px] w-full max-w-md shadow-2xl space-y-5">
        <h2 className="font-black text-xl tracking-tight text-slate-900">BAYAR CICILAN</h2>
        <div className="relative">
          <span className="absolute left-5 top-1/2 -translate-y-1/2 font-black text-slate-300">Rp</span>
          <input 
            type="number" 
            placeholder="0" 
            value={nominal} 
            onChange={e => setNominal(e.target.value)} 
            className="w-full p-5 pl-14 bg-slate-50 border border-slate-100 rounded-2xl font-black text-2xl text-brand outline-none focus:ring-2 focus:ring-brand/20" 
          />
        </div>
        <button 
          onClick={() => { addPayment(nasabahId, new Date().toISOString(), Number(nominal)); onClose(); }} 
          className="w-full bg-brand text-white py-4 rounded-2xl font-black shadow-xl active:scale-95 transition-all"
        >
          SIMPAN PEMBAYARAN
        </button>
        <button onClick={onClose} className="w-full mt-2 py-4 text-slate-400 font-bold active:bg-slate-50 rounded-2xl">BATAL</button>
      </div>
    </div>
  );
}