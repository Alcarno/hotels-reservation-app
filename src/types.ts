export type ReservationStatus = "Nová" | "Potvrzená" | "Zamítnutá" | "Stornovaná";

export interface Reservation {
  id: string;
  guestName: string;
  arrivalDate: string;
  departureDate: string;
  billingEntity: string;
  preferredHotel: string;
  notes: string;
  status: ReservationStatus;
  createdAt: string;
}
