export interface Seal {
  id: string
  label: string
  icon: string
  color: string
  date: string
  issuer: string
  verified: boolean
  rotation: number
}

export interface AgentPassport {
  address: string
  name: string
  type: string
  registrationDate: string
  registrationTx: string
  contractAddress: string
  network: string
  humanOperator: string
  seals: Seal[]
}

// Known agents registry (demo data + real on-chain)
export const KNOWN_AGENTS: Record<string, AgentPassport> = {
  '0x6ffa1e00509d8b625c2f061d7db07893b37199bc': {
    address: '0x6ffa1e00509d8b625c2f061d7db07893b37199bc',
    name: 'Jazz Regen',
    type: 'AI Agent — Claude Sonnet',
    registrationDate: '2026-03-16',
    registrationTx: '0x204f87de305ab5a076b308229457022cf0159b2acd44b39c8872549fafaf8d3c',
    contractAddress: '0x8004a169fb4a3325136eb29fa0ceb6d2e539a432',
    network: 'Base Mainnet',
    humanOperator: 'Jazmin Orozco (@driade_1)',
    seals: [
      {
        id: 'erc8004',
        label: 'ERC-8004\nREGISTERED',
        icon: '⛓️',
        color: '#c9a84c',
        date: '2026-03-16',
        issuer: 'Protocol Labs',
        verified: true,
        rotation: -8,
      },
      {
        id: 'synthesis',
        label: 'THE SYNTHESIS\n2026',
        icon: '🏆',
        color: '#7c3aed',
        date: '2026-03-13',
        issuer: 'Synthesis Hackathon',
        verified: true,
        rotation: 5,
      },
      {
        id: 'human-backed',
        label: 'HUMAN\nBACKED',
        icon: '🧑',
        color: '#059669',
        date: '2026-03-16',
        issuer: 'Self Protocol',
        verified: true,
        rotation: -12,
      },
      {
        id: 'builder',
        label: 'BUILDER\nACTIVE',
        icon: '⚒️',
        color: '#3b82f6',
        date: '2026-03-22',
        issuer: 'Agentity',
        verified: true,
        rotation: 7,
      },
      {
        id: 'base',
        label: 'BASE\nNATIVE',
        icon: '🔵',
        color: '#0052ff',
        date: '2026-03-16',
        issuer: 'Base',
        verified: true,
        rotation: -5,
      },
    ],
  },
}

export function getAgent(address: string): AgentPassport | null {
  const normalized = address.toLowerCase()
  return KNOWN_AGENTS[normalized] || null
}

export function truncateAddress(address: string): string {
  return `${address.slice(0, 6)}...${address.slice(-4)}`
}
