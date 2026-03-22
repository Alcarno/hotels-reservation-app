import { STATUSES } from "../constants";
import type { ReservationStatus } from "../types";

interface FilterBarProps {
  statusFilter: ReservationStatus | "";
  onStatusFilterChange: (status: ReservationStatus | "") => void;
  searchText: string;
  onSearchTextChange: (text: string) => void;
}

export function FilterBar({
  statusFilter,
  onStatusFilterChange,
  searchText,
  onSearchTextChange,
}: FilterBarProps) {
  return (
    <div className="filter-bar">
      <label>
        Stav:
        <select
          value={statusFilter}
          onChange={(e) =>
            onStatusFilterChange(e.target.value as ReservationStatus | "")
          }
        >
          <option value="">Vše</option>
          {STATUSES.map((s) => (
            <option key={s} value={s}>
              {s}
            </option>
          ))}
        </select>
      </label>
      <label>
        Hledat:
        <input
          type="text"
          value={searchText}
          onChange={(e) => onSearchTextChange(e.target.value)}
          placeholder="Jméno hosta…"
        />
      </label>
    </div>
  );
}
