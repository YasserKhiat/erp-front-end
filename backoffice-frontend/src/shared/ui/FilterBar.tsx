type FilterBarProps = {
  search: string
  onSearchChange: (value: string) => void
  hideSearch?: boolean
  status?: string
  statusOptions?: string[]
  onStatusChange?: (value: string) => void
  onReset: () => void
}

export function FilterBar({
  search,
  onSearchChange,
  hideSearch,
  status,
  statusOptions,
  onStatusChange,
  onReset,
}: FilterBarProps) {
  return (
    <div className="filter-bar">
      {!hideSearch ? (
        <input
          className="filter-input"
          type="search"
          placeholder="Rechercher..."
          value={search}
          onChange={(event) => onSearchChange(event.target.value)}
        />
      ) : null}
      {statusOptions && onStatusChange ? (
        <select className="filter-select" value={status} onChange={(event) => onStatusChange(event.target.value)}>
          {statusOptions.map((option) => (
            <option key={option} value={option}>
              {option}
            </option>
          ))}
        </select>
      ) : null}
      <button className="ghost-button" type="button" onClick={onReset}>
        Reinitialiser
      </button>
    </div>
  )
}
