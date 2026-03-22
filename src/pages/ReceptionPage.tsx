import { useState, useCallback } from "react";
import type { ReservationStatus } from "../types";
import { getReservations, updateReservation } from "../storage";
import { FilterBar } from "../components/FilterBar";
import type { Filters } from "../components/FilterBar";
import { ReservationTable } from "../components/ReservationTable";
import { exportToExcel } from "../exportExcel";

const defaultFilters: Filters = {
  status: "",
  searchText: "",
  billingEntity: "",
  hotel: "",
  dateFrom: "",
  dateTo: "",
};

export function ReceptionPage() {
  const [filters, setFilters] = useState<Filters>(defaultFilters);
  const [revision, setRevision] = useState(0);

  const allReservations = getReservations().sort(
    (a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime()
  );

  const filtered = allReservations.filter((r) => {
    if (filters.status && r.status !== filters.status) return false;
    if (filters.billingEntity && r.billingEntity !== filters.billingEntity) return false;
    if (filters.hotel && r.preferredHotel !== filters.hotel) return false;
    if (filters.dateFrom && r.arrivalDate < filters.dateFrom) return false;
    if (filters.dateTo && r.departureDate > filters.dateTo) return false;
    if (
      filters.searchText &&
      !r.guestName.toLowerCase().includes(filters.searchText.toLowerCase())
    )
      return false;
    return true;
  });

  const handleStatusChange = useCallback(
    (id: string, status: ReservationStatus) => {
      updateReservation(id, { status });
      setRevision((r) => r + 1);
    },
    []
  );

  // revision is used to trigger re-render after status change
  void revision;

  return (
    <main className="page">
      <h2>Přehled rezervací</h2>
      <div className="toolbar">
        <FilterBar filters={filters} onChange={setFilters} />
        <button
          className="btn-export"
          onClick={() => exportToExcel(filtered)}
          disabled={filtered.length === 0}
        >
          Export do Excelu
        </button>
      </div>
      <ReservationTable
        reservations={filtered}
        onStatusChange={handleStatusChange}
      />
    </main>
  );
}
