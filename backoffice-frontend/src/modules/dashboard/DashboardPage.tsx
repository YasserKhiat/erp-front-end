import { useQuery } from '@tanstack/react-query'
import { apiGet } from '../../shared/api/client'
import { KpiCard } from '../../shared/ui/KpiCard'

type DashboardData = {
  revenue?: number
  numberOfOrders?: number
  monthlyProfitEstimate?: number
  stockAlerts?: Array<{ ingredientId: string; name: string }>
}

export function DashboardPage() {
  const { data, isLoading, error } = useQuery({
    queryKey: ['dashboard'],
    queryFn: () => apiGet<DashboardData>('/dashboard/overview'),
  })

  if (isLoading) {
    return <p>Chargement du dashboard...</p>
  }

  if (error) {
    return <p className="error-banner">Erreur de chargement du dashboard.</p>
  }

  const dashboard = data?.data ?? {}

  return (
    <section className="page">
      <h2>Dashboard</h2>
      <div className="kpi-grid">
        <KpiCard label="Chiffre d'affaires" value={`${dashboard.revenue ?? 0} MAD`} />
        <KpiCard label="Nombre de commandes" value={`${dashboard.numberOfOrders ?? 0}`} />
        <KpiCard label="Estimation profit" value={`${dashboard.monthlyProfitEstimate ?? 0} MAD`} />
        <KpiCard label="Alertes stock" value={`${dashboard.stockAlerts?.length ?? 0}`} />
      </div>
    </section>
  )
}
