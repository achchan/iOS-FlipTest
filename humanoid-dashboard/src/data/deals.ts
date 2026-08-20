import type { MilestoneDeal } from '../types'

export const milestoneDeals: MilestoneDeal[] = [
  {
    id: 'ubtech-airbus',
    date: 'Jan 2026',
    title: 'UBTech × Airbus — Aviation Manufacturing',
    parties: ['UBTech', 'Airbus'],
    summary:
      'Airbus purchased UBTech Walker S2 industrial humanoids for early-stage concept testing at aircraft plants. The deal marks the first entry of humanoid robots into a top-tier global aviation OEM production ecosystem, with joint exploration of aerospace assembly and factory logistics.',
    impact: 'high',
    tags: ['Aviation', 'Industrial OEM', 'Global expansion'],
  },
  {
    id: 'foxconn-houston',
    date: 'Apr 2026',
    title: 'Foxconn × NVIDIA — Houston Assembly Line Deployment',
    parties: ['Foxconn (Hon Hai)', 'NVIDIA'],
    summary:
      'Foxconn deployed fewer than 10 humanoid robots on its Houston, Texas production line assembling NVIDIA GB300 AI servers — among the first real factory lines using Isaac GR00T N-powered humanoids for screw fastening, part transfer, and materials handling.',
    impact: 'high',
    tags: ['Electronics mfg', 'Isaac GR00T', 'Physical AI'],
  },
  {
    id: 'figure-bmw',
    date: 'Jun 2026',
    title: 'Figure AI × BMW — Spartanburg Plant Deployment',
    parties: ['Figure AI', 'BMW Group'],
    summary:
      'Figure 03 humanoids entered paid commercial operation at BMW\'s Spartanburg, SC assembly plant — billed at ~$25/robot-hour. Figure crossed 1,000 units manufactured at BotQ with ~1 robot/hour throughput.',
    impact: 'high',
    tags: ['Automotive', 'Paid deployment', 'Western industrial'],
  },
  {
    id: 'ubtech-ti',
    date: 'Dec 2025',
    title: 'UBTech × Texas Instruments — Semiconductor Lines',
    parties: ['UBTech', 'Texas Instruments'],
    summary:
      'UBTech Walker S2 robots deployed and tested on TI semiconductor production lines, extending industrial humanoid use beyond China into US chip manufacturing — precursor to the Airbus aviation deal.',
    impact: 'medium',
    tags: ['Semiconductors', 'US manufacturing'],
  },
  {
    id: 'agility-spac-foxconn',
    date: 'Jun 2026',
    title: 'Agility Robotics SPAC — Foxconn $200M PIPE',
    parties: ['Agility Robotics', 'Foxconn', 'Churchill Capital XI'],
    summary:
      'Agility announced a $2.5B SPAC merger (ticker AGLT) with $620M+ in proceeds including a $200M PIPE led by Foxconn. RoboFab targets 10,000 Digit v5 units/year with $300M+ in multi-year contracted orders.',
    impact: 'high',
    tags: ['IPO', 'Warehouse automation', 'Foxconn'],
  },
  {
    id: 'unitree-ipo',
    date: 'Aug 2026',
    title: 'Unitree — First Humanoid Pure-Play IPO (STAR Market)',
    parties: ['Unitree Robotics', 'Shanghai STAR Market'],
    summary:
      'Unitree priced its STAR Market IPO at ~$9B valuation (~$904M raised), becoming the first humanoid robotics company with a transparent public-market price tag. Backed by 5,500+ units shipped in 2025 and $235M revenue.',
    impact: 'high',
    tags: ['IPO', 'Volume leader', 'Public markets'],
  },
  {
    id: 'nvidia-lg',
    date: 'Aug 2026',
    title: 'NVIDIA × LG — Bipedal Humanoid (2027 Target)',
    parties: ['NVIDIA', 'LG Electronics'],
    summary:
      'LG announced plans to launch an advanced bipedal humanoid powered by Isaac GR00T and Jetson Thor, targeting early 2027 — expanding NVIDIA\'s physical-AI stack beyond data centers into consumer/industrial robots.',
    impact: 'medium',
    tags: ['Consumer electronics', 'GR00T ecosystem'],
  },
]
