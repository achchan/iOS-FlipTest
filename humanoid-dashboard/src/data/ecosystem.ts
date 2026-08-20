import type { EcosystemSector } from '../types'

export const ecosystemSectors: EcosystemSector[] = [
  {
    id: 'compute',
    title: 'Compute & Simulation',
    subtitle: 'Chips, edge inference, and physics simulation that power training and deployment',
    color: '#22d3ee',
    entities: [
      {
        name: 'NVIDIA',
        role: 'Jetson Thor edge compute, Isaac Sim/Omniverse, CUDA-X runtime',
        note: 'GR00T N1.7 foundation model + reference humanoid chassis (DROID)',
      },
      {
        name: 'Qualcomm',
        role: 'On-robot AI processors for low-power humanoid stacks',
      },
      {
        name: 'Intel / AMD',
        role: 'Data-center training clusters for robot foundation models',
      },
      {
        name: 'Google (Intrinsic)',
        role: 'AI-powered smart factory software with Foxconn deployments',
      },
    ],
  },
  {
    id: 'hardware',
    title: 'Hardware OEM',
    subtitle: 'Humanoid platforms, actuators, and manufacturing at scale',
    color: '#a78bfa',
    entities: [
      {
        name: 'Unitree',
        role: 'Volume leader — G1 from ~$16K, STAR Market IPO Aug 2026',
        note: '5,500+ units shipped in 2025',
      },
      {
        name: 'UBTech',
        role: 'Walker S2 industrial humanoid — HK-listed, 10K+ capacity target',
        note: 'Airbus, TI, Foxconn manufacturing pilots',
      },
      {
        name: 'Figure AI',
        role: 'Western deployment focus — BotQ factory, BMW paid pilots',
        note: '1,000 Figure 03 units manufactured (Jul 2026)',
      },
      {
        name: 'Agility Robotics',
        role: 'Digit warehouse humanoid — RoboFab 10K/yr capacity',
      },
      {
        name: 'AgiBot',
        role: 'Chinese volume leader — 15,000+ cumulative units',
      },
      {
        name: 'Tesla Optimus',
        role: 'Vertically integrated — internal factory trials, Fremont ramp',
      },
      {
        name: 'Foxconn (Hon Hai)',
        role: 'Contract manufacturer deploying humanoids on own assembly lines',
        note: 'Houston GB300 AI server line — fewer than 10 robots (Apr 2026)',
      },
      {
        name: 'Apptronik / 1X / Boston Dynamics',
        role: 'Apollo, NEO, and Electric Atlas platforms for enterprise & research',
      },
    ],
  },
  {
    id: 'model',
    title: 'Model / AI Layer',
    subtitle: 'Foundation models, VLA stacks, and autonomy software',
    color: '#34d399',
    entities: [
      {
        name: 'Physical Intelligence (π)',
        role: 'Universal robot foundation models — π0 through π0.6 with RECAP',
        note: '$5.6B confirmed valuation; $11B round in talks',
      },
      {
        name: 'NVIDIA Isaac GR00T',
        role: 'Open humanoid foundation model + training/simulation stack',
        note: 'Adopted by Foxconn, LG, NEURA, Noble Machines (GTC 2026)',
      },
      {
        name: 'Figure Helix',
        role: 'In-house VLA model powering Figure 03 commercial deployments',
      },
      {
        name: 'OpenAI',
        role: 'Strategic investor in Figure AI & 1X; model partnerships',
      },
      {
        name: 'Google DeepMind / Skild AI',
        role: 'Competing generalist robot intelligence stacks',
        note: 'Skild AI reported ~$14B valuation (2026)',
      },
      {
        name: 'Microsoft',
        role: 'Azure AI infrastructure partner for Figure and Sanctuary AI',
      },
    ],
  },
]
