import * as XLSX from "xlsx";
import type { Reservation } from "./types";

export function exportToExcel(reservations: Reservation[]) {
  const rows = reservations.map((r) => ({
    Host: r.guestName,
    Příjezd: r.arrivalDate,
    Odjezd: r.departureDate,
    "Fakturační subjekt": r.billingEntity,
    Hotel: r.preferredHotel,
    Poznámky: r.notes || "",
    Stav: r.status,
    Vytvořeno: new Date(r.createdAt).toLocaleString("cs-CZ"),
  }));

  const ws = XLSX.utils.json_to_sheet(rows);

  // Auto-size columns
  const colWidths = Object.keys(rows[0] || {}).map((key) => ({
    wch: Math.max(
      key.length,
      ...rows.map((r) => String(r[key as keyof typeof r]).length)
    ) + 2,
  }));
  ws["!cols"] = colWidths;

  const wb = XLSX.utils.book_new();
  XLSX.utils.book_append_sheet(wb, ws, "Rezervace");

  const today = new Date().toISOString().slice(0, 10);
  XLSX.writeFile(wb, `rezervace-${today}.xlsx`);
}
