import type { PaginationMeta } from '../api/types'

type Column<T> = {
  header: string
  key: string
  render: (row: T) => string | number
}

type DataTableProps<T> = {
  columns: Column<T>[]
  rows: T[]
  meta?: PaginationMeta
  page: number
  onPageChange: (nextPage: number) => void
}

export function DataTable<T>({ columns, rows, meta, page, onPageChange }: DataTableProps<T>) {
  const totalPages = meta ? Math.max(1, Math.ceil(meta.total / meta.limit)) : 1

  return (
    <div className="table-wrap">
      <table>
        <thead>
          <tr>
            {columns.map((column) => (
              <th key={column.key}>{column.header}</th>
            ))}
          </tr>
        </thead>
        <tbody>
          {rows.length === 0 ? (
            <tr>
              <td colSpan={columns.length}>Aucune donnee disponible.</td>
            </tr>
          ) : (
            rows.map((row, rowIndex) => (
              <tr key={rowIndex}>
                {columns.map((column) => (
                  <td key={column.key}>{column.render(row)}</td>
                ))}
              </tr>
            ))
          )}
        </tbody>
      </table>
      {meta ? (
        <div className="pagination">
          <p className="pagination-summary">
            {meta.total} element(s) - page {meta.page}/{totalPages}
          </p>
          <button type="button" onClick={() => onPageChange(Math.max(1, page - 1))} disabled={page === 1}>
            Precedent
          </button>
          <button
            type="button"
            onClick={() => onPageChange(page + 1)}
            disabled={meta.page * meta.limit >= meta.total}
          >
            Suivant
          </button>
        </div>
      ) : null}
    </div>
  )
}
