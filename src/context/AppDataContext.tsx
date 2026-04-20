import {
  createContext,
  useCallback,
  useContext,
  useMemo,
  useState,
  useEffect,
  type Dispatch,
  type ReactNode,
  type SetStateAction,
} from "react";
import { formatIdr, parseIdrInput } from "../lib/money";
import { db } from "../lib/firebase";
import { 
  collection, 
  addDoc, 
  serverTimestamp, 
  onSnapshot, 
  query, 
  orderBy,
  doc,
  deleteDoc
} from "firebase/firestore";

export type ApplicationRecord = {
  id: string;
  tanggalIso: string;
  nama: string;
  alamat: string;
  lat: number | null;
  lng: number | null;
  telepon: string;
  unit: string;
  hargaBeli: number;
  dp: number;
  tenorBulan: number;
  biayaLainLain: number;
  hargaJual: number;
  cicilanPerBulan: number;
};

export type PaymentRecord = {
  id: string;
  nasabahId: string;
  tanggalIso: string;
  nominal: number;
};

export type LedgerRow = {
  id: string;
  tanggal: Date | undefined;
  keterangan: string;
  kategori: string;
  debet: string;
  kredit: string;
};

type AppDataContextValue = {
  applications: ApplicationRecord[];
  payments: PaymentRecord[];
  selectedNasabahId: string | null;
  setSelectedNasabahId: (id: string | null) => void;
  addApplication: (payload: Omit<ApplicationRecord, "id">) => Promise<string>;
  removeApplication: (id: string) => Promise<void>;
  addPayment: (nasabahId: string, tanggalIso: string, nominal: number) => void;
  getPaymentsForNasabah: (nasabahId: string) => PaymentRecord[];
  getSisaKredit: (nasabahId: string) => number;
  ledgerRows: LedgerRow[];
  ledgerSummary: { kasInput: string; piutangInput: string; utangInput: string; modalInput: string };
  updateLedgerSummary: (newSummary: { kasInput: string; piutangInput: string; utangInput: string; modalInput: string }) => void;
  setLedgerRows: Dispatch<SetStateAction<LedgerRow[]>>;
  addLedgerTransaction: (payload: { tanggal: Date; deskripsi: string; kategori: string; aliran: "debet" | "kredit"; nominal: number }) => void;
  removeLedgerRow: (id: string) => void;
};

const AppDataContext = createContext<AppDataContextValue | null>(null);

export function AppDataProvider({ children }: { children: ReactNode }) {
  const [applications, setApplications] = useState<ApplicationRecord[]>(() => {
    const cached = localStorage.getItem("i_finance_applications");
    return cached ? JSON.parse(cached) : [];
  });
  const [payments, setPayments] = useState<PaymentRecord[]>(() => {
    const cached = localStorage.getItem("i_finance_payments");
    return cached ? JSON.parse(cached) : [];
  });
  const [selectedNasabahId, setSelectedNasabahId] = useState<string | null>(null);
  
  const [ledgerRows, setLedgerRows] = useState<LedgerRow[]>(() => {
    const cached = localStorage.getItem("i_finance_ledgerRows");
    if (cached) {
      return JSON.parse(cached).map((r: any) => ({
        ...r,
        tanggal: r.tanggal ? new Date(r.tanggal) : undefined
      }));
    }
    return [];
  });
  
  const [baseSummary, setBaseSummary] = useState(() => {
    const cached = localStorage.getItem("i_finance_baseSummary");
    return cached ? JSON.parse(cached) : {
      kas: 0,
      piutangManual: 0, 
      utang: 0,
      modal: 0,
    };
  });

  useEffect(() => {
    localStorage.setItem("i_finance_payments", JSON.stringify(payments));
  }, [payments]);

  useEffect(() => {
    localStorage.setItem("i_finance_ledgerRows", JSON.stringify(ledgerRows));
  }, [ledgerRows]);

  useEffect(() => {
    localStorage.setItem("i_finance_baseSummary", JSON.stringify(baseSummary));
  }, [baseSummary]);

  useEffect(() => {
    const q = query(collection(db, "applications"), orderBy("createdAt", "desc"));
    return onSnapshot(q, (snapshot) => {
      const apps = snapshot.docs.map(doc => ({ id: doc.id, ...doc.data() })) as ApplicationRecord[];
      setApplications(apps);
      localStorage.setItem("i_finance_applications", JSON.stringify(apps));
    });
  }, []);

  const addApplication = async (data: Omit<ApplicationRecord, "id">) => {
    const docRef = await addDoc(collection(db, "applications"), { ...data, createdAt: serverTimestamp() });
    
    // OTOMATIS: Tambahin nasabah = Uang keluar (Kredit) masuk tabel Transaksi
    const row: LedgerRow = {
      id: crypto.randomUUID(),
      tanggal: new Date(data.tanggalIso),
      keterangan: `Pencairan Dana: ${data.nama}`,
      kategori: "Pengeluaran",
      debet: "",
      kredit: formatIdr(data.hargaBeli), // Uang kas keluar untuk modalin nasabah
    };
    
    setLedgerRows((prev) => {
      const rows = [...prev, row];
      if (data.dp > 0) {
        rows.push({
          id: crypto.randomUUID(),
          tanggal: new Date(data.tanggalIso),
          keterangan: `Bayar DP: ${data.nama}`,
          kategori: "Pemasukan",
          debet: formatIdr(data.dp), // Uang kas masuk dari DP
          kredit: "",
        });
      }
      return rows;
    });

    return docRef.id;
  };

  const removeApplication = async (id: string) => {
    await deleteDoc(doc(db, "applications", id));
  };

  const addPayment = useCallback((nasabahId: string, tanggalIso: string, nominal: number) => {
    if (nominal <= 0) return;
    const newPay = { id: crypto.randomUUID(), nasabahId, tanggalIso, nominal };
    setPayments((prev) => [...prev, newPay]);

    const nasabah = applications.find(a => a.id === nasabahId);
    const row: LedgerRow = {
      id: crypto.randomUUID(),
      tanggal: new Date(tanggalIso),
      keterangan: `Cicilan: ${nasabah?.nama || 'Nasabah'}`,
      kategori: "Pemasukan",
      debet: formatIdr(nominal),
      kredit: "",
    };
    setLedgerRows((prev) => [...prev, row]);
  }, [applications]);

  const getPaymentsForNasabah = useCallback((id: string) => payments.filter((p) => p.nasabahId === id), [payments]);

  const getSisaKredit = useCallback((id: string) => {
    const app = applications.find((a) => a.id === id);
    if (!app) return 0;
    const totalBayar = payments.filter((p) => p.nasabahId === id).reduce((s, p) => s + p.nominal, 0);
    return Math.max(0, (app.hargaJual - app.dp) - totalBayar);
  }, [applications, payments]);

  const updateLedgerSummary = useCallback((newSummary: { kasInput: string; piutangInput: string; utangInput: string; modalInput: string }) => {
    setBaseSummary({
      kas: parseIdrInput(newSummary.kasInput),
      piutangManual: parseIdrInput(newSummary.piutangInput),
      utang: parseIdrInput(newSummary.utangInput),
      modal: parseIdrInput(newSummary.modalInput),
    });
  }, []);

  const addLedgerTransaction = useCallback((payload: { tanggal: Date; deskripsi: string; kategori: string; aliran: "debet" | "kredit"; nominal: number }) => {
    const row: LedgerRow = {
      id: crypto.randomUUID(),
      tanggal: payload.tanggal,
      keterangan: payload.deskripsi,
      kategori: payload.kategori,
      debet: payload.aliran === "debet" ? formatIdr(payload.nominal) : "",
      kredit: payload.aliran === "kredit" ? formatIdr(payload.nominal) : "",
    };
    setLedgerRows((prev) => [...prev, row]);
  }, []);

  const ledgerSummary = useMemo(() => {
    const totalMutasiKas = ledgerRows.reduce((acc, r) => acc + parseIdrInput(r.debet) - parseIdrInput(r.kredit), 0);
    const totalPiutangAplikasi = applications.reduce((acc, app) => acc + getSisaKredit(app.id), 0);
    
    return {
      kasInput: formatIdr(baseSummary.kas + totalMutasiKas),
      piutangInput: formatIdr(baseSummary.piutangManual + totalPiutangAplikasi),
      utangInput: formatIdr(baseSummary.utang),
      modalInput: formatIdr(baseSummary.modal),
    };
  }, [ledgerRows, applications, getSisaKredit, baseSummary]);

  const removeLedgerRow = (id: string) => setLedgerRows((prev) => prev.filter((r) => r.id !== id));

  return (
    <AppDataContext.Provider value={{ 
      applications, payments, selectedNasabahId, setSelectedNasabahId, 
      addApplication, removeApplication, addPayment, getPaymentsForNasabah, 
      getSisaKredit, ledgerRows, ledgerSummary, updateLedgerSummary, setLedgerRows, addLedgerTransaction, removeLedgerRow 
    }}>
      {children}
    </AppDataContext.Provider>
  );
}

export const useAppData = () => {
  const ctx = useContext(AppDataContext);
  if (!ctx) throw new Error("useAppData must be inside AppDataProvider");
  return ctx;
};