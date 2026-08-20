import type { MilestoneDeal } from '../types'

interface MilestoneDealsProps {
  deals: MilestoneDeal[]
}

export function MilestoneDeals({ deals }: MilestoneDealsProps) {
  const featured = deals.filter((d) => d.impact === 'high')
  const other = deals.filter((d) => d.impact !== 'high')

  return (
    <section className="panel deals-panel">
      <div className="panel-header">
        <div>
          <h2>Latest Milestone Deals</h2>
          <p className="panel-subtitle">
            Partnerships and deployments shifting humanoids from demos to production
          </p>
        </div>
      </div>

      <div className="deals-featured">
        {featured.map((deal) => (
          <article key={deal.id} className="deal-card deal-featured">
            <div className="deal-top">
              <time dateTime={deal.date}>{deal.date}</time>
              <div className="deal-tags">
                {deal.tags.map((tag) => (
                  <span key={tag} className="deal-tag">
                    {tag}
                  </span>
                ))}
              </div>
            </div>
            <h3>{deal.title}</h3>
            <p className="deal-parties">{deal.parties.join(' · ')}</p>
            <p className="deal-summary">{deal.summary}</p>
          </article>
        ))}
      </div>

      {other.length > 0 ? (
        <div className="deals-other">
          <h4>Additional milestones</h4>
          <div className="deals-compact-grid">
            {other.map((deal) => (
              <article key={deal.id} className="deal-card deal-compact">
                <time dateTime={deal.date}>{deal.date}</time>
                <h3>{deal.title}</h3>
                <p>{deal.summary}</p>
              </article>
            ))}
          </div>
        </div>
      ) : null}
    </section>
  )
}
