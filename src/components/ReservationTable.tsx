import type { Reservation, ReservationStatus } from "../types";
import { STATUSES } from "../constants";
import { StatusBadge } from "./StatusBadge";

interface ReservationTableProps {
  reservations: Reservation[];
  onStatusChange: (id: string, status: ReservationStatus) => void;
}

function formatDate(iso: string): string {
  return new Date(iso).toLocaleDateString("cs-CZ");
}

export function ReservationTable({
  reservations,
  onStatusChange,
}: ReservationTableProps) {
  if (reservations.length === 0) {
    return <p className="empty-state">Žádné rezervace k zobrazení.</p>;
  }

  return (
    <div className="table-wrapper">
      <table>
        <thead>
          <tr>
            <th>Host</th>
            <th>Příjezd</th>
            <th>Odjezd</th>
            <th>Fakturační subjekt</th>
            <th>Hotel</th>
            <th>Poznámky</th>
            <th>Stav</th>
            <th>Změnit stav</th>
          </tr>
        </thead>
        <tbody>
          {reservations.map((r) => (
            <tr key={r.id}>
              <td>{r.guestName}</td>
              <td>{formatDate(r.arrivalDate)}</td>
              <td>{formatDate(r.departureDate)}</td>
              <td>{r.billingEntity}</td>
              <td>{r.preferredHotel}</td>
              <td>{r.notes || "—"}</td>
              <td>
                <StatusBadge status={r.status} />
              </td>
              <td>
                <select
                  value={r.status}
                  onChange={(e) =>
                    onStatusChange(r.id, e.target.value as ReservationStatus)
                  }
                >
                  {STATUSES.map((s) => (
                    <option key={s} value={s}>
                      {s}
                    </option>
                  ))}
                </select>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
