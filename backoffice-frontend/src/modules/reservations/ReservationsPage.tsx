import { useQuery } from '@tanstack/react-query'
import { useState } from 'react'
import { apiGet } from '../../shared/api/client'
import type { PaginationMeta } from '../../shared/api/types'
import { DataTable } from '../../shared/ui/DataTable'
import { FilterBar } from '../../shared/ui/FilterBar'

type Reservation = {
  id: string
  status: string
  startAt: string
  endAt: string
  guestCount: number
}

export function ReservationsPage() {
  const [page, setPage] = useState(1)
  const [search, setSearch] = useState('')
  const [status, setStatus] = useState('ALL')

  const { data, isLoading, error } = useQuery({
    queryKey: ['reservations', page, search, status],
    queryFn: () =>
      apiGet<Reservation[]>('/reservations', {
        page,
        limit: 10,
        status: status === 'ALL' ? '' : status,
      }),
  })

  const meta = data?.meta as PaginationMeta | undefined
  const reservations = (data?.data ?? []).filter((row) =>
    search.trim().length === 0 ? true : row.id.toLowerCase().includes(search.toLowerCase()),
  )

  return (
    <section className="page">
      <h2>Reservations</h2>
      <FilterBar
        search={search}
        onSearchChange={setSearch}
        status={status}
        statusOptions={['ALL', 'PENDING', 'CONFIRMED', 'SEATED', 'CANCELLED']}
        onStatusChange={setStatus}
        onReset={() => {
          setSearch('')
          setStatus('ALL')
          setPage(1)
        }}
      />
      {isLoading ? <p>Chargement des reservations...</p> : null}
      {error ? <p className="error-banner">Erreur de chargement.</p> : null}
      <DataTable
        columns={[
          { header: 'ID', key: 'id', render: (row) => row.id },
          { header: 'Statut', key: 'status', render: (row) => row.status },
          { header: 'Debut', key: 'startAt', render: (row) => new Date(row.startAt).toLocaleString('fr-FR') },
          { header: 'Fin', key: 'endAt', render: (row) => new Date(row.endAt).toLocaleString('fr-FR') },
          { header: 'Convives', key: 'guestCount', render: (row) => row.guestCount },
        ]}
        rows={reservations}
        meta={meta}
        page={page}
        onPageChange={setPage}
      />
    </section>
  )
}
