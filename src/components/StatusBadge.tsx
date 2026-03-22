import type { ReservationStatus } from "../types";

const statusClass: Record<ReservationStatus, string> = {
  "Nová": "status-nova",
  "Potvrzená": "status-potvrzena",
  "Zamítnutá": "status-zamitnuta",
  "Stornovaná": "status-stornovana",
};

export function StatusBadge({ status }: { status: ReservationStatus }) {
  return <span className={`status-badge ${statusClass[status]}`}>{status}</span>;
}
