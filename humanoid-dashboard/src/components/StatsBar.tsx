import { companies } from '../data/companies'

export function StatsBar() {
  const publicCount = companies.filter((c) => c.status === 'Public').length
  const withValuation = companies.filter((c) => c.valuationUsdB != null)
  const totalPrivateValuation = withValuation
    .filter((c) => c.status !== 'Public')
    .reduce((sum, c) => sum + (c.valuationUsdB ?? 0), 0)

  const volumeLeaders = companies
    .filter((c) => c.units2026Num != null)
    .sort((a, b) => (b.units2026Num ?? 0) - (a.units2026Num ?? 0))
    .slice(0, 3)

  return (
    <section className="stats-bar" aria-label="Market summary statistics">
      <article className="stat-card">
        <span className="stat-label">Companies tracked</span>
        <span className="stat-value">{companies.length}</span>
        <span className="stat-detail">{publicCount} publicly traded</span>
      </article>
      <article className="stat-card">
        <span className="stat-label">Top private valuations</span>
        <span className="stat-value">$39B</span>
        <span className="stat-detail">Figure AI leads · ~${totalPrivateValuation.toFixed(0)}B+ combined</span>
      </article>
      <article className="stat-card">
        <span className="stat-label">2026 volume leaders</span>
        <span className="stat-value">
          {volumeLeaders[0]?.units2026Num?.toLocaleString() ?? '—'}+
        </span>
        <span className="stat-detail">
          {volumeLeaders.map((c) => c.name.split(' ')[0]).join(', ')} target scale
        </span>
      </article>
      <article className="stat-card">
        <span className="stat-label">Market shift</span>
        <span className="stat-value">Production</span>
        <span className="stat-detail">Unit counts &amp; paid deployments now the story</span>
      </article>
    </section>
  )
}
