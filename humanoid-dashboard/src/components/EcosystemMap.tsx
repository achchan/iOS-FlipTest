import type { CSSProperties } from 'react'
import type { EcosystemSector } from '../types'

interface EcosystemMapProps {
  sectors: EcosystemSector[]
}

export function EcosystemMap({ sectors }: EcosystemMapProps) {
  return (
    <section className="panel ecosystem-panel">
      <div className="panel-header">
        <div>
          <h2>Ecosystem Map by Sector</h2>
          <p className="panel-subtitle">
            Three-layer stack — compute infrastructure, hardware OEMs, and model/AI software
          </p>
        </div>
      </div>

      <div className="ecosystem-grid">
        {sectors.map((sector) => (
          <article
            key={sector.id}
            className="ecosystem-card"
            style={{ '--sector-color': sector.color } as CSSProperties}
          >
            <header className="ecosystem-card-header">
              <span className="sector-dot" aria-hidden />
              <div>
                <h3>{sector.title}</h3>
                <p>{sector.subtitle}</p>
              </div>
            </header>
            <ul className="ecosystem-list">
              {sector.entities.map((entity) => (
                <li key={entity.name}>
                  <div className="entity-name">{entity.name}</div>
                  <div className="entity-role">{entity.role}</div>
                  {entity.note ? <div className="entity-note">{entity.note}</div> : null}
                </li>
              ))}
            </ul>
          </article>
        ))}
      </div>

      <div className="ecosystem-flow" aria-label="Ecosystem data flow">
        <div className="flow-step">
          <span className="flow-label">Training &amp; Sim</span>
          <span className="flow-desc">NVIDIA Omniverse · Isaac Sim · cloud GPU clusters</span>
        </div>
        <span className="flow-arrow" aria-hidden>
          →
        </span>
        <div className="flow-step">
          <span className="flow-label">Foundation Models</span>
          <span className="flow-desc">GR00T · π-series · Helix · VLA stacks</span>
        </div>
        <span className="flow-arrow" aria-hidden>
          →
        </span>
        <div className="flow-step">
          <span className="flow-label">Physical Deployment</span>
          <span className="flow-desc">Factory lines · warehouses · aviation assembly</span>
        </div>
      </div>
    </section>
  )
}
