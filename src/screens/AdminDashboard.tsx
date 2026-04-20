import { Bell, ChevronRight } from "lucide-react";
import { useAuth } from "../context/AuthContext";
import { useAppData } from "../context/AppDataContext";

// Ganti path ini sesuai lokasi lu nyimpen file SVG-nya ya!
import iconDataAwal from "../assets/Data Awal.svg";
import iconDataKonsumen from "../assets/Data Konsumen.svg";
import iconPembukuan from "../assets/Pembukuan.svg";
import iconTotalKredit from "../assets/Total Kredit.svg";
import iconKonsumenAktif from "../assets/Konsumen Aktif.svg";

const screenMapping: Record<string, string> = {
  "Data Awal": "DATA_AWAL",
  "Data Konsumen": "DATA_KONSUMEN",
  "Pembukuan": "PEMBUKUAN",
};

const actions = [
  { iconSrc: iconDataAwal, title: "Data Awal", desc: "Input Kredit", colorClass: "text-[#5474A9]", bgClass: "bg-[#5474A91A]" },
  { iconSrc: iconDataKonsumen, title: "Data Konsumen", desc: "Kelola Pelanggan", colorClass: "text-[#977358]", bgClass: "bg-[#9773581A]" },
  { iconSrc: iconPembukuan, title: "Pembukuan", desc: "Laporan Keuangan", colorClass: "text-[#5474A9]", bgClass: "bg-[#5474A91A]" },
];

export function AdminDashboard({ onNavigate }: { onNavigate: (s: string) => void }) {
  const { logout } = useAuth();
  const { applications } = useAppData();
  const total = applications.length;

  return (
    <div className="fixed inset-0 flex flex-col bg-[#E1DCDE] font-['Inter'] overflow-y-auto pb-10">

      {/* HEADER */}
      <header className="flex h-[76px] items-center justify-between bg-[#5474A9] px-6 shadow-[0px_4px_6px_rgba(0,0,0,0.10),0px_2px_4px_rgba(0,0,0,0.10)] shrink-0">
        <h1 className="text-[24px] font-bold leading-[32px] text-white">Dashboard Admin</h1>
        <button type="button" className="text-white hover:opacity-80 transition-opacity">
          <Bell className="h-[20px] w-[17.5px]" />
        </button>
      </header>

      <div className="flex-1">

        {/* TEXT GREETING */}
        <div className="mt-[26px] px-6">
          <h2 className="text-[20px] font-bold leading-[28px] text-[#0E0E10]">Selamat Datang</h2>
          <p className="mt-[14px] text-[14px] font-medium leading-[14px] text-[#0E0E10]">Kelola Sistem I-Finance dengan Mudah</p>
        </div>

        {/* ACTION CARDS */}
        <div className="mt-[28px] space-y-5 px-6">
          {actions.map(({ iconSrc, title, desc, colorClass, bgClass }) => (
            <button
              key={title}
              type="button"
              onClick={() => onNavigate(screenMapping[title])}
              className="flex h-[120px] w-full items-center rounded-2xl bg-white px-6 shadow-[0px_10px_15px_rgba(0,0,0,0.10),0px_4px_6px_rgba(0,0,0,0.10)] transition-all active:scale-[0.97]"
            >
              <span className={`flex h-16 w-16 shrink-0 items-center justify-center rounded-xl ${bgClass}`}>
                <img src={iconSrc} alt={title} className="h-8 w-8 object-contain" />
              </span>
              <span className="ml-5 flex-1 text-left">
                <span className="block text-[18px] font-semibold leading-[28px] text-[#0E0E10]">{title}</span>
                <span className="block text-[14px] font-normal leading-[20px] text-[#0E0E1099]">{desc}</span>
              </span>
              <ChevronRight className={`h-[18px] w-[11.25px] shrink-0 ${colorClass}`} />
            </button>
          ))}
        </div>

        {/* STATISTIC CARDS */}
        <div className="mt-[26px] grid grid-cols-2 gap-4 px-6">
          <div className="flex h-[128px] flex-col rounded-xl bg-white p-5 shadow-[0px_1px_3px_rgba(0,0,0,0.10),0px_1px_2px_rgba(0,0,0,0.10)]">
            <div className="mb-auto">
              <img src={iconTotalKredit} alt="Total Kredit" className="h-[20px] w-[20px] object-contain" />
            </div>
            <div>
              <p className="text-[12px] font-normal leading-[16px] text-[#0E0E1099]">Total Kredit</p>
              <p className="mt-1 text-[20px] font-bold leading-[28px] text-[#0E0E10]">{total}</p>
            </div>
          </div>
          <div className="flex h-[128px] flex-col rounded-xl bg-white p-5 shadow-[0px_1px_3px_rgba(0,0,0,0.10),0px_1px_2px_rgba(0,0,0,0.10)]">
            <div className="mb-auto">
              <img src={iconKonsumenAktif} alt="Konsumen Aktif" className="h-[20px] w-[20px] object-contain" />
            </div>
            <div>
              <p className="text-[12px] font-normal leading-[16px] text-[#0E0E1099]">Konsumen Aktif</p>
              <p className="mt-1 text-[20px] font-bold leading-[28px] text-[#0E0E10]">{total}</p>
            </div>
          </div>
        </div>

        {/* LOGOUT BUTTON */}
        <div className="mt-6 px-4">
          <button
            type="button"
            onClick={() => logout()}
            className="flex h-[48px] w-full items-center justify-center rounded-xl bg-white text-[16px] font-semibold text-[#DC2626] shadow-[0px_4px_6px_rgba(0,0,0,0.10),0px_2px_4px_rgba(0,0,0,0.10)] transition-all active:scale-[0.98] active:bg-red-50"
          >
            Log Out
          </button>
        </div>

      </div>
    </div>
  );
}