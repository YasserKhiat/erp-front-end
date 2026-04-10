import { useQuery } from '@tanstack/react-query'
import { useState } from 'react'
import { apiGet } from '../../shared/api/client'
import { FilterBar } from '../../shared/ui/FilterBar'

type DiningTable = {
  id: string
  code: string
  seats: number
  status: string
  assignedWaiter?: {
    fullName?: string
    email?: string
  } | null
}

export function TablesPage() {
  const [search, setSearch] = useState('')
  const [status, setStatus] = useState('ALL')

  const { data, isLoading, error } = useQuery({
    queryKey: ['tables'],
    queryFn: () => apiGet<DiningTable[]>('/tables'),
  })

  const rows = (data?.data ?? []).filter((table) => {
    const byStatus = status === 'ALL' ? true : table.status === status
    const bySearch =
      search.trim().length === 0
        ? true
        : table.code.toLowerCase().includes(search.toLowerCase())
    return byStatus && bySearch
  })

  return (
    <section className="page">
      <h2>Tables</h2>
      <FilterBar
        search={search}
        onSearchChange={setSearch}
        status={status}
        statusOptions={['ALL', 'AVAILABLE', 'OCCUPIED', 'RESERVED', 'CLEANING']}
        onStatusChange={setStatus}
        onReset={() => {
          setSearch('')
          setStatus('ALL')
        }}
      />
      {isLoading ? <p>Chargement des tables...</p> : null}
      {error ? <p className="error-banner">Erreur de chargement.</p> : null}
      <div className="table-cards">
        {rows.map((table) => (
          <article key={table.id} className="table-card">
            <header>
              <strong>{table.code}</strong>
              <span className={`status status-${table.status.toLowerCase()}`}>{table.status}</span>
            </header>
            <p>{table.seats} places</p>
            <p>Serveur: {table.assignedWaiter?.fullName ?? '-'}</p>
          </article>
        ))}
      </div>
    </section>
  )
}
