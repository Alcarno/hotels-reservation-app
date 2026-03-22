import { STATUSES, BILLING_ENTITIES, HOTELS } from "../constants";
import type { ReservationStatus } from "../types";

export interface Filters {
  status: ReservationStatus | "";
  searchText: string;
  billingEntity: string;
  hotel: string;
  dateFrom: string;
  dateTo: string;
}

interface FilterBarProps {
  filters: Filters;
  onChange: (filters: Filters) => void;
}

export function FilterBar({ filters, onChange }: FilterBarProps) {
  function set<K extends keyof Filters>(key: K, value: Filters[K]) {
    onChange({ ...filters, [key]: value });
  }

  return (
    <div className="filter-bar">
      <label>
        Stav:
        <select
          value={filters.status}
          onChange={(e) => set("status", e.target.value as ReservationStatus | "")}
        >
          <option value="">Vše</option>
          {STATUSES.map((s) => (
            <option key={s} value={s}>{s}</option>
          ))}
        </select>
      </label>

      <label>
        Subjekt:
        <select
          value={filters.billingEntity}
          onChange={(e) => set("billingEntity", e.target.value)}
        >
          <option value="">Vše</option>
          {BILLING_ENTITIES.map((e) => (
            <option key={e} value={e}>{e}</option>
          ))}
        </select>
      </label>

      <label>
        Hotel:
        <select
          value={filters.hotel}
          onChange={(e) => set("hotel", e.target.value)}
        >
          <option value="">Vše</option>
          {HOTELS.map((h) => (
            <option key={h} value={h}>{h}</option>
          ))}
        </select>
      </label>

      <label>
        Od:
        <input
          type="date"
          value={filters.dateFrom}
          onChange={(e) => set("dateFrom", e.target.value)}
        />
      </label>

      <label>
        Do:
        <input
          type="date"
          value={filters.dateTo}
          onChange={(e) => set("dateTo", e.target.value)}
        />
      </label>

      <label>
        Host:
        <input
          type="text"
          value={filters.searchText}
          onChange={(e) => set("searchText", e.target.value)}
          placeholder="Jméno hosta…"
        />
      </label>
    </div>
  );
}
