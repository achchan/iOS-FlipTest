import { CompanyTable } from './components/CompanyTable'
import { EcosystemMap } from './components/EcosystemMap'
import { MilestoneDeals } from './components/MilestoneDeals'
import { StatsBar } from './components/StatsBar'
import { companies } from './data/companies'
import { milestoneDeals } from './data/deals'
import { ecosystemSectors } from './data/ecosystem'
import './App.css'

function App() {
  return (
    <div className="app">
      <header className="hero">
        <div className="hero-content">
          <p className="eyebrow">Market Intelligence · Aug 2026</p>
          <h1>Humanoid Robotics Dashboard</h1>
          <p className="hero-lede">
            Monitoring {companies.length} companies across compute, hardware, and AI layers — from
            Unitree&apos;s STAR Market IPO to Foxconn&apos;s Houston assembly line deployments and
            UBTech&apos;s Airbus partnership.
          </p>
        </div>
        <div className="hero-visual" aria-hidden>
          <div className="orbit orbit-1" />
          <div className="orbit orbit-2" />
          <div className="orbit-core">🤖</div>
        </div>
      </header>

      <main>
        <StatsBar />
        <CompanyTable companies={companies} />
        <EcosystemMap sectors={ecosystemSectors} />
        <MilestoneDeals deals={milestoneDeals} />
      </main>

      <footer className="footer">
        <p>
          Data compiled from public filings, IPO pricing, funding announcements, and reported
          deployments as of August 2026. Valuations for private companies reflect last confirmed
          rounds unless noted as in talks.
        </p>
      </footer>
    </div>
  )
}

export default App
