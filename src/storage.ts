import type { Reservation } from "./types";

const STORAGE_KEY = "reservations";

export function getReservations(): Reservation[] {
  const raw = localStorage.getItem(STORAGE_KEY);
  return raw ? JSON.parse(raw) : [];
}

export function saveReservation(reservation: Reservation): void {
  const all = getReservations();
  all.push(reservation);
  localStorage.setItem(STORAGE_KEY, JSON.stringify(all));
}

export function updateReservation(
  id: string,
  patch: Partial<Reservation>
): void {
  const all = getReservations();
  const idx = all.findIndex((r) => r.id === id);
  if (idx !== -1) {
    all[idx] = { ...all[idx], ...patch };
    localStorage.setItem(STORAGE_KEY, JSON.stringify(all));
  }
}
