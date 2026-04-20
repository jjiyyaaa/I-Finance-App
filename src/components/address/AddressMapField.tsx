import { MapPin, Loader2 } from "lucide-react";
import { useState, useEffect } from "react";

interface Props {
  value: string;
  onChange: (value: string) => void;
  onCoordinatesChange: (coords: { lat: number; lng: number } | null) => void;
}

export function AddressMapField({ value, onChange, onCoordinatesChange }: Props) {
  const [mapLoading, setMapLoading] = useState(false);
  const [searchText, setSearchText] = useState(value);

  useEffect(() => {
    setSearchText(value);
  }, [value]);

  const handleGeocode = async (lat: number, lng: number) => {
    const MAPBOX_TOKEN = "INPUT_YOUR_MAPBOX_TOKEN_HERE"; // Removed for repository security
    try {
      const resp = await fetch(`https://api.mapbox.com/geocoding/v5/mapbox.places/${lng},${lat}.json?access_token=${MAPBOX_TOKEN}`);
      const data = await resp.json();
      if (data.features && data.features.length > 0) {
        onChange(data.features[0].place_name);
      } else {
        onChange(`Lokasi: ${lat.toFixed(6)}, ${lng.toFixed(6)}`);
      }
    } catch (error) {
      onChange(`Lokasi: ${lat.toFixed(6)}, ${lng.toFixed(6)}`);
    }
  };

  const handleCurrentLocation = () => {
    if (!("geolocation" in navigator)) {
      alert("Browser lu kaga support GPS, Bos!");
      return;
    }

    setMapLoading(true);
    navigator.geolocation.getCurrentPosition(
      (pos) => {
        const { latitude: newLat, longitude: newLng } = pos.coords;
        setMapLoading(false);
        onCoordinatesChange({ lat: newLat, lng: newLng });
        handleGeocode(newLat, newLng);
      },
      () => {
        setMapLoading(false);
        alert("Gagal narik lokasi. Pastiin izin GPS aktif yak.");
      },
      { enableHighAccuracy: true, timeout: 10000 }
    );
  };

  return (
    <div className="space-y-3">
      <label className="mb-2 block text-sm font-bold text-slate-700 uppercase tracking-wide">
        Alamat Lengkap
      </label>

      <div className="flex gap-2">
        <textarea
          value={searchText}
          onChange={(e) => {
            setSearchText(e.target.value);
            onChange(e.target.value);
          }}
          rows={3}
          className="w-full rounded-xl border border-slate-200 bg-white p-4 text-sm outline-none ring-brand/20 focus:ring-2 resize-none"
          placeholder="Ketik alamat lengkap nasabah di sini..."
        />
      </div>

      <button
        type="button"
        onClick={handleCurrentLocation}
        disabled={mapLoading}
        className="flex w-full items-center justify-center gap-2 rounded-xl bg-orange-500 py-4 text-sm font-bold text-white shadow-lg active:scale-[0.98] disabled:opacity-50 transition-all"
      >
        {mapLoading ? <Loader2 className="h-5 w-5 animate-spin" /> : <MapPin className="h-5 w-5" />}
        {mapLoading ? "Melacak..." : "Gunakan Lokasi Saat Ini"}
      </button>

      <p className="text-[10px] text-slate-400 italic">
        *Klik tombol di atas untuk mengisi alamat otomatis berdasarkan posisi lu sekarang.
      </p>
    </div>
  );
}