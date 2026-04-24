const FILTERS = [
  { key: 'all', label: 'Все задания' },
  { key: 'week', label: 'На текущей неделе' },
  { key: 'overdue', label: 'Просроченные' },
];

export default function FilterBar({ currentFilter, onFilterChange }) {
  return (
    <div className="filter-bar">
      {FILTERS.map((f) => (
        <button
          key={f.key}
          onClick={() => onFilterChange(f.key)}
          className={currentFilter === f.key ? 'active' : ''}
        >
          {f.label}
        </button>
      ))}
    </div>
  );
}