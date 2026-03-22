import { useState, useCallback } from "react";
import type { ReservationStatus } from "../types";
import { getReservations, updateReservation } from "../storage";
import { FilterBar } from "../components/FilterBar";
import { ReservationTable } from "../components/ReservationTable";

export function ReceptionPage() {
  const [statusFilter, setStatusFilter] = useState<ReservationStatus | "">("");
  const [searchText, setSearchText] = useState("");
  const [revision, setRevision] = useState(0);

  const allReservations = getReservations().sort(
    (a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime()
  );

  const filtered = allReservations.filter((r) => {
    if (statusFilter && r.status !== statusFilter) return false;
    if (
      searchText &&
      !r.guestName.toLowerCase().includes(searchText.toLowerCase())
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
      <FilterBar
        statusFilter={statusFilter}
        onStatusFilterChange={setStatusFilter}
        searchText={searchText}
        onSearchTextChange={setSearchText}
      />
      <ReservationTable
        reservations={filtered}
        onStatusChange={handleStatusChange}
      />
    </main>
  );
}
