export interface Filters {
  search: string;
  status: string;
  location: string;
  japanese_level: string;
  salary_min: string;
}

interface ApplicationFiltersProps {
  filters: Filters;
  onChange: (filters: Filters) => void;
  onReset: () => void;
}

const inputStyle =
  "w-full rounded-lg border border-slate-700 " +
  "bg-slate-950 p-3 text-sm text-slate-200 " +
  "focus:border-blue-500 focus:outline-none";

export default function ApplicationFilters({
  filters,
  onChange,
  onReset,
}: ApplicationFiltersProps) {

  function updateFilter(key: keyof Filters, value: string) {
    onChange({
      ...filters,
      [key]: value,
    });
  }

  return (
    <div className="mb-4 rounded-xl border border-slate-800
                    bg-slate-900 p-4">

      <div className="grid grid-cols-1 gap-3
                      sm:grid-cols-2 xl:grid-cols-5">

        <input
          aria-label="Search applications"
          placeholder="Search company or position..."
          value={filters.search}
          onChange={(e) =>
            updateFilter("search", e.target.value)
          }
          className={inputStyle}
        />

        <select
          aria-label="Filter by status"
          value={filters.status}
          onChange={(e) =>
            updateFilter("status", e.target.value)
          }
          className={inputStyle}
        >
          <option value="">All statuses</option>
          <option value="saved">Saved</option>
          <option value="applied">Applied</option>
          <option value="interview">Interview</option>
          <option value="offer">Offer</option>
          <option value="rejected">Rejected</option>
          <option value="withdrawn">Withdrawn</option>
        </select>

        <input
          aria-label="Filter by location"
          placeholder="Location"
          value={filters.location}
          onChange={(e) =>
            updateFilter("location", e.target.value)
          }
          className={inputStyle}
        />

        <select
          aria-label="Filter by JLPT level"
          value={filters.japanese_level}
          onChange={(e) =>
            updateFilter("japanese_level", e.target.value)
          }
          className={inputStyle}
        >
          <option value="">All JLPT levels</option>
          <option value="N1">N1</option>
          <option value="N2">N2</option>
          <option value="N3">N3</option>
          <option value="N4">N4</option>
          <option value="N5">N5</option>
        </select>

        <input
          aria-label="Minimum annual salary"
          type="number"
          min="0"
          placeholder="Min. salary (JPY)"
          value={filters.salary_min}
          onChange={(e) =>
            updateFilter("salary_min", e.target.value)
          }
          className={inputStyle}
        />

      </div>

      <div className="mt-3 flex justify-end">
        <button
          onClick={onReset}
          className="text-sm text-blue-400 hover:text-blue-300"
        >
          Reset filters
        </button>
      </div>

    </div>
  );
}