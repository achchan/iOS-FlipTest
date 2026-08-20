export type CompanyStatus = 'Public' | 'Private' | 'SPAC Pending'

export interface Company {
  id: string
  name: string
  hq: string
  status: CompanyStatus
  ticker?: string
  valuationDisplay: string
  valuationUsdB: number | null
  units2026: string
  units2026Num: number | null
  partners: string[]
  platform: string
  region: 'US' | 'China' | 'Europe' | 'Global'
}

export interface EcosystemEntity {
  name: string
  role: string
  note?: string
}

export interface EcosystemSector {
  id: string
  title: string
  subtitle: string
  color: string
  entities: EcosystemEntity[]
}

export interface MilestoneDeal {
  id: string
  date: string
  title: string
  parties: string[]
  summary: string
  impact: 'high' | 'medium'
  tags: string[]
}

export type SortKey =
  | 'name'
  | 'status'
  | 'valuationUsdB'
  | 'units2026Num'
  | 'hq'

export type SortDirection = 'asc' | 'desc'
