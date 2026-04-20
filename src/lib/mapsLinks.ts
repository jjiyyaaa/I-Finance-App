/** Tautan Google Maps ke titik koordinat (presisi query lat,lng). */
export function googleMapsCoordinateUrl(lat: number, lng: number, zoom = 17): string {
  return `https://www.google.com/maps?q=${lat},${lng}&z=${zoom}`;
}

export function formatCoordinateLabel(lat: number, lng: number): string {
  return `${lat.toFixed(6)}, ${lng.toFixed(6)}`;
}
