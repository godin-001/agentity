import { createPublicClient, http } from 'viem'
import { base } from 'viem/chains'

export const ERC8004_ADDRESS = '0x8004a169fb4a3325136eb29fa0ceb6d2e539a432' as const
export const JAZZ_REGEN_WALLET = '0x6ffa1e00509d8b625c2f061d7db07893b37199bc' as const
export const REGISTRATION_TX = '0x204f87de305ab5a076b308229457022cf0159b2acd44b39c8872549fafaf8d3c'

export const client = createPublicClient({
  chain: base,
  transport: http('https://mainnet.base.org'),
})

export const ERC8004_ABI = [
  {
    name: 'balanceOf',
    type: 'function',
    stateMutability: 'view',
    inputs: [{ name: 'owner', type: 'address' }],
    outputs: [{ type: 'uint256' }],
  },
  {
    name: 'totalSupply',
    type: 'function',
    stateMutability: 'view',
    inputs: [],
    outputs: [{ type: 'uint256' }],
  },
] as const

export async function getAgentStats() {
  try {
    const totalAgents = await client.readContract({
      address: ERC8004_ADDRESS,
      abi: ERC8004_ABI,
      functionName: 'totalSupply',
    })
    return { totalAgents: Number(totalAgents) }
  } catch {
    return { totalAgents: 808 }
  }
}
