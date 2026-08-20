import { useMemo, useState } from 'react'
import type { Company, SortDirection, SortKey } from '../types'

interface CompanyTableProps {
  companies: Company[]
}

const statusOrder: Record<Company['status'], number> = {
  Public: 0,
  'SPAC Pending': 1,
  Private: 2,
}

function compareValues(
  a: Company,
  b: Company,
  key: SortKey,
  direction: SortDirection,
): number {
  const factor = direction === 'asc' ? 1 : -1

  if (key === 'name' || key === 'hq') {
    return factor * a[key].localeCompare(b[key])
  }

  if (key === 'status') {
    return factor * (statusOrder[a.status] - statusOrder[b.status])
  }

  const aVal = a[key]
  const bVal = b[key]

  if (aVal == null && bVal == null) return 0
  if (aVal == null) return 1
  if (bVal == null) return -1

  return factor * (aVal - bVal)
}

function SortIndicator({
  active,
  direction,
}: {
  active: boolean
  direction: SortDirection
}) {
  if (!active) return <span className="sort-indicator muted">↕</span>
  return (
    <span className="sort-indicator">{direction === 'asc' ? '↑' : '↓'}</span>
  )
}

export function CompanyTable({ companies }: CompanyTableProps) {
  const [sortKey, setSortKey] = useState<SortKey>('valuationUsdB')
  const [sortDirection, setSortDirection] = useState<SortDirection>('desc')
  const [filter, setFilter] = useState('')

  const sorted = useMemo(() => {
    const filtered = companies.filter((c) => {
      const q = filter.toLowerCase()
      return (
        c.name.toLowerCase().includes(q) ||
        c.platform.toLowerCase().includes(q) ||
        c.partners.some((p) => p.toLowerCase().includes(q)) ||
        c.status.toLowerCase().includes(q)
      )
    })

    return [...filtered].sort((a, b) => compareValues(a, b, sortKey, sortDirection))
  }, [companies, filter, sortDirection, sortKey])

  function handleSort(key: SortKey) {
    if (sortKey === key) {
      setSortDirection((d) => (d === 'asc' ? 'desc' : 'asc'))
      return
    }
    setSortKey(key)
    setSortDirection(key === 'name' || key === 'hq' ? 'asc' : 'desc')
  }

  return (
    <section className="panel company-panel">
      <div className="panel-header">
        <div>
          <h2>Humanoid Robotics Companies</h2>
          <p className="panel-subtitle">
            {sorted.length} companies · click column headers to sort
          </p>
        </div>
        <input
          type="search"
          className="search-input"
          placeholder="Filter by name, platform, partner…"
          value={filter}
          onChange={(e) => setFilter(e.target.value)}
          aria-label="Filter companies"
        />
      </div>

      <div className="table-wrap">
        <table className="company-table">
          <thead>
            <tr>
              <th>
                <button type="button" onClick={() => handleSort('name')}>
                  Company <SortIndicator active={sortKey === 'name'} direction={sortDirection} />
                </button>
              </th>
              <th>
                <button type="button" onClick={() => handleSort('status')}>
                  Status <SortIndicator active={sortKey === 'status'} direction={sortDirection} />
                </button>
              </th>
              <th>
                <button type="button" onClick={() => handleSort('valuationUsdB')}>
                  Valuation / Mkt Cap{' '}
                  <SortIndicator active={sortKey === 'valuationUsdB'} direction={sortDirection} />
                </button>
              </th>
              <th>
                <button type="button" onClick={() => handleSort('units2026Num')}>
                  2026 Unit Targets{' '}
                  <SortIndicator active={sortKey === 'units2026Num'} direction={sortDirection} />
                </button>
              </th>
              <th>Primary Partners</th>
              <th>Platform</th>
            </tr>
          </thead>
          <tbody>
            {sorted.map((company) => (
              <tr key={company.id}>
                <td>
                  <div className="company-cell">
                    <span className="company-name">{company.name}</span>
                    <span className="company-meta">
                      {company.hq}
                      {company.ticker ? ` · ${company.ticker}` : ''}
                    </span>
                  </div>
                </td>
                <td>
                  <span className={`status-badge status-${company.status.replace(/\s+/g, '-').toLowerCase()}`}>
                    {company.status}
                  </span>
                </td>
                <td className="valuation-cell">{company.valuationDisplay}</td>
                <td>{company.units2026}</td>
                <td>
                  <div className="partner-tags">
                    {company.partners.map((partner) => (
                      <span key={partner} className="partner-tag">
                        {partner}
                      </span>
                    ))}
                  </div>
                </td>
                <td>
                  <span className="platform-tag">{company.platform}</span>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </section>
  )
}
