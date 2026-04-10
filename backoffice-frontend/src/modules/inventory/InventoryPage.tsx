import { useQuery } from '@tanstack/react-query'
import { useState } from 'react'
import { apiGet } from '../../shared/api/client'
import type { PaginationMeta } from '../../shared/api/types'
import { DataTable } from '../../shared/ui/DataTable'
import { FilterBar } from '../../shared/ui/FilterBar'

type Ingredient = {
  id: string
  name: string
  unit: string
  minStockLevel: number
  inventory?: {
    currentStock: number
  } | null
}

export function InventoryPage() {
  const [page, setPage] = useState(1)
  const [search, setSearch] = useState('')

  const { data, isLoading, error } = useQuery({
    queryKey: ['inventory', page, search],
    queryFn: () =>
      apiGet<Ingredient[]>('/inventory', {
        page,
        limit: 10,
      }),
  })

  const meta = data?.meta as PaginationMeta | undefined
  const ingredients = (data?.data ?? []).filter((row) =>
    search.trim().length === 0 ? true : row.name.toLowerCase().includes(search.toLowerCase()),
  )

  return (
    <section className="page">
      <h2>Inventaire</h2>
      <FilterBar
        search={search}
        onSearchChange={setSearch}
        onReset={() => {
          setSearch('')
          setPage(1)
        }}
      />
      {isLoading ? <p>Chargement de l'inventaire...</p> : null}
      {error ? <p className="error-banner">Erreur de chargement.</p> : null}
      <DataTable
        columns={[
          { header: 'Ingredient', key: 'name', render: (row) => row.name },
          { header: 'Stock actuel', key: 'currentStock', render: (row) => row.inventory?.currentStock ?? 0 },
          { header: 'Seuil minimum', key: 'minimumStock', render: (row) => row.minStockLevel },
          { header: 'Unite', key: 'unit', render: (row) => row.unit },
          {
            header: 'Alerte',
            key: 'alert',
            render: (row) => ((row.inventory?.currentStock ?? 0) <= row.minStockLevel ? 'Stock bas' : 'OK'),
          },
        ]}
        rows={ingredients}
        meta={meta}
        page={page}
        onPageChange={setPage}
      />
    </section>
  )
}
