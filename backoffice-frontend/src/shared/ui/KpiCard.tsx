type KpiCardProps = {
  label: string
  value: string
}

export function KpiCard({ label, value }: KpiCardProps) {
  return (
    <article className="kpi-card">
      <p className="kpi-label">{label}</p>
      <strong>{value}</strong>
    </article>
  )
}
