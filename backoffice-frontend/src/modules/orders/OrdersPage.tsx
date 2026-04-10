import { useQuery } from '@tanstack/react-query'
import { useState } from 'react'
import { apiGet } from '../../shared/api/client'
import type { PaginationMeta } from '../../shared/api/types'
import { DataTable } from '../../shared/ui/DataTable'
import { FilterBar } from '../../shared/ui/FilterBar'
import { useAuth } from '../auth/AuthContext'

type PaymentTransaction = {
  id: string
  method: string
  status: string
  amount: number
  transactionRef?: string | null
  createdAt: string
  order: {
    id: string
    orderNumber: number
    status: string
    total: number
  }
}

export function OrdersPage() {
  const { role } = useAuth()
  const [page, setPage] = useState(1)
  const [status, setStatus] = useState('ALL')

  const { data, isLoading, error } = useQuery({
    queryKey: ['payments', page],
    queryFn: () =>
      apiGet<PaymentTransaction[]>('/payments', {
        page,
        limit: 10,
      }),
    enabled: role === 'ADMIN' || role === 'MANAGER',
  })

  const meta = data?.meta as PaginationMeta | undefined
  const transactions = (data?.data ?? []).filter((item) =>
    status === 'ALL' ? true : item.order.status === status,
  )

  return (
    <section className="page">
      <h2>Commandes (via transactions)</h2>
      {/* <p className="page-note">
        Ton backend n'expose pas `GET /orders` global. Cette vue exploite `GET /payments` pour afficher les
        commandes reliees.
      </p> */}
      <FilterBar
        hideSearch
        search=""
        onSearchChange={() => undefined}
        status={status}
        statusOptions={[
          'ALL',
          'PENDING',
          'CONFIRMED',
          'PREPARING',
          'READY',
          'BILLED',
          'COMPLETED',
          'CANCELLED',
        ]}
        onStatusChange={setStatus}
        onReset={() => {
          setStatus('ALL')
          setPage(1)
        }}
      />
      {role === 'EMPLOYEE' ? (
        <p className="error-banner">Le listing global des paiements est reserve aux roles ADMIN/MANAGER.</p>
      ) : null}
      {isLoading ? <p>Chargement des commandes...</p> : null}
      {error ? <p className="error-banner">Erreur de chargement.</p> : null}
      <DataTable
        columns={[
          { header: 'Commande', key: 'orderNumber', render: (row) => `#${row.order.orderNumber}` },
          { header: 'Statut commande', key: 'orderStatus', render: (row) => row.order.status },
          { header: 'Total commande', key: 'orderTotal', render: (row) => `${Number(row.order.total)} MAD` },
          { header: 'Paiement', key: 'method', render: (row) => row.method },
          { header: 'Montant paye', key: 'amount', render: (row) => `${row.amount} MAD` },
          { header: 'Reference', key: 'transactionRef', render: (row) => row.transactionRef ?? '-' },
          {
            header: 'Date',
            key: 'createdAt',
            render: (row) => new Date(row.createdAt).toLocaleString('fr-FR'),
          },
        ]}
        rows={transactions}
        meta={meta}
        page={page}
        onPageChange={setPage}
      />
    </section>
  )
}
