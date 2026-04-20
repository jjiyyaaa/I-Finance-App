export function StatusBadge({ status }: { status: "aktif" | "lunas" }) {
    return status === "lunas" ? (
      <span className="bg-emerald-500 text-white text-xs font-black px-3 py-1 rounded-full shadow-sm tracking-wider">LUNAS</span>
    ) : (
      <span className="bg-orange-500 text-white text-xs font-black px-3 py-1 rounded-full shadow-sm tracking-wider">AKTIF</span>
    );
  }