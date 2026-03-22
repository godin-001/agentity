import { getAgent, truncateAddress } from '@/lib/agents'
import Link from 'next/link'

export default async function PassportPage({ params }: { params: Promise<{ address: string }> }) {
  const { address } = await params
  const agent = getAgent(address)

  if (!agent) {
    return (
      <main className="min-h-screen flex flex-col items-center justify-center px-4" style={{ background: '#0a0a0f' }}>
        <div className="text-center">
          <div className="text-6xl mb-4">🔍</div>
          <h2 className="text-2xl font-bold mb-2" style={{ color: '#c9a84c' }}>Agent Not Found</h2>
          <p className="mb-6" style={{ color: '#4a4a5a' }}>No passport found for <code className="text-sm">{truncateAddress(address)}</code></p>
          <Link href="/" className="px-6 py-3 rounded-lg text-sm" style={{ background: '#c9a84c', color: '#0a0a0f' }}>
            ← Back to search
          </Link>
        </div>
      </main>
    )
  }

  return (
    <main className="min-h-screen py-8 px-4" style={{ background: 'linear-gradient(135deg, #0a0a0f 0%, #0d1117 50%, #0a0f0a 100%)' }}>
      <div className="max-w-2xl mx-auto">

        {/* Back */}
        <Link href="/" className="flex items-center gap-2 text-sm mb-8" style={{ color: '#4a4a5a' }}>
          ← Agentity
        </Link>

        {/* Passport Book */}
        <div className="rounded-xl overflow-hidden" style={{ boxShadow: '0 0 60px rgba(201,168,76,0.15), 0 0 120px rgba(124,58,237,0.1)' }}>

          {/* Cover */}
          <div className="px-8 py-10 text-center" style={{ background: 'linear-gradient(135deg, #0d1f0d 0%, #111827 100%)', borderBottom: '1px solid #1a2a1a' }}>
            <div className="flex items-center justify-center gap-2 mb-6">
              <div className="h-px flex-1" style={{ background: 'linear-gradient(to right, transparent, #c9a84c)' }} />
              <span className="text-xs tracking-widest" style={{ color: '#c9a84c' }}>AGENTITY · AGENT IDENTITY PROTOCOL</span>
              <div className="h-px flex-1" style={{ background: 'linear-gradient(to left, transparent, #c9a84c)' }} />
            </div>

            <div className="w-24 h-24 rounded-full flex items-center justify-center text-5xl mx-auto mb-4" style={{ background: 'linear-gradient(135deg, #1a3a1a, #0d2a1a)', border: '2px solid #c9a84c', boxShadow: '0 0 20px rgba(201,168,76,0.3)' }}>
              🤖
            </div>

            <h1 className="text-3xl font-bold mb-1" style={{ color: '#e8e8e0', letterSpacing: '2px' }}>
              {agent.name.toUpperCase()}
            </h1>
            <p className="text-sm mb-4" style={{ color: '#8a8a7a' }}>{agent.type}</p>

            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-lg" style={{ background: '#0a1a0a', border: '1px solid #2a4a2a' }}>
              <span className="w-2 h-2 rounded-full bg-green-400 animate-pulse" />
              <span className="text-xs font-mono" style={{ color: '#059669' }}>VERIFIED ON-CHAIN</span>
            </div>
          </div>

          {/* Data Page */}
          <div className="px-8 py-6" style={{ background: '#0d1117', borderBottom: '1px solid #1a2030' }}>
            <h2 className="text-xs font-bold tracking-widest mb-4" style={{ color: '#4a4a6a' }}>AGENT IDENTIFICATION</h2>

            <div className="grid grid-cols-2 gap-4">
              <div>
                <div className="text-xs mb-1" style={{ color: '#4a4a5a' }}>WALLET ADDRESS</div>
                <div className="font-mono text-sm" style={{ color: '#c9a84c' }}>{truncateAddress(agent.address)}</div>
              </div>
              <div>
                <div className="text-xs mb-1" style={{ color: '#4a4a5a' }}>NETWORK</div>
                <div className="text-sm" style={{ color: '#e8e8e0' }}>{agent.network}</div>
              </div>
              <div>
                <div className="text-xs mb-1" style={{ color: '#4a4a5a' }}>REGISTRATION DATE</div>
                <div className="text-sm" style={{ color: '#e8e8e0' }}>{agent.registrationDate}</div>
              </div>
              <div>
                <div className="text-xs mb-1" style={{ color: '#4a4a5a' }}>HUMAN OPERATOR</div>
                <div className="text-sm" style={{ color: '#e8e8e0' }}>{agent.humanOperator}</div>
              </div>
              <div className="col-span-2">
                <div className="text-xs mb-1" style={{ color: '#4a4a5a' }}>REGISTRATION TX</div>
                <a
                  href={`https://basescan.org/tx/${agent.registrationTx}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="font-mono text-xs hover:underline"
                  style={{ color: '#7c3aed' }}
                >
                  {agent.registrationTx.slice(0, 20)}...{agent.registrationTx.slice(-8)} ↗
                </a>
              </div>
              <div className="col-span-2">
                <div className="text-xs mb-1" style={{ color: '#4a4a5a' }}>ERC-8004 CONTRACT</div>
                <a
                  href={`https://basescan.org/address/${agent.contractAddress}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="font-mono text-xs hover:underline"
                  style={{ color: '#7c3aed' }}
                >
                  {agent.contractAddress} ↗
                </a>
              </div>
            </div>

            {/* MRZ-style bottom strip */}
            <div className="mt-6 p-3 rounded font-mono text-xs overflow-hidden" style={{ background: '#070d07', border: '1px solid #1a2a1a', color: '#2a4a2a', letterSpacing: '2px' }}>
              AGENTITY&lt;&lt;{agent.name.toUpperCase().replace(' ', '&lt;&lt;')}&lt;&lt;&lt;&lt;&lt;&lt;&lt;&lt;&lt;&lt;&lt;&lt;&lt;<br />
              {agent.address.slice(2, 30).toUpperCase()}&lt;{agent.registrationDate.replace(/-/g, '')}&lt;BASE
            </div>
          </div>

          {/* Seals / Stamps */}
          <div className="px-8 py-6" style={{ background: '#0a0f0a' }}>
            <h2 className="text-xs font-bold tracking-widest mb-6" style={{ color: '#4a4a6a' }}>CERTIFICATIONS & ATTESTATIONS</h2>

            <div className="relative min-h-48 flex flex-wrap gap-4">
              {agent.seals.map((seal) => (
                <div
                  key={seal.id}
                  className="stamp"
                  style={{
                    borderColor: seal.color,
                    color: seal.color,
                    transform: `rotate(${seal.rotation}deg)`,
                    padding: '8px 12px',
                    textAlign: 'center',
                    minWidth: '90px',
                  }}
                >
                  <div className="text-2xl mb-1">{seal.icon}</div>
                  <div className="text-xs font-bold whitespace-pre-line tracking-widest">{seal.label}</div>
                  <div className="text-xs mt-1 opacity-70">{seal.date.slice(0, 7)}</div>
                </div>
              ))}
            </div>
          </div>

          {/* Aduana / Verification */}
          <div className="px-8 py-6" style={{ background: '#0d1117', borderTop: '1px solid #1a2030' }}>
            <h2 className="text-xs font-bold tracking-widest mb-4" style={{ color: '#4a4a6a' }}>🛂 ADUANA — VERIFICATION</h2>

            <div className="space-y-2">
              {[
                { label: 'ERC-8004 Registration', status: true, detail: 'Verified on Base Mainnet' },
                { label: 'The Synthesis 2026 Participant', status: true, detail: 'Agent registered on-chain' },
                { label: 'Human Operator Linked', status: true, detail: 'Jazmin Orozco (@driade_1)' },
                { label: 'Open Source', status: true, detail: 'github.com/godin-001/agentity' },
              ].map((check) => (
                <div key={check.label} className="flex items-center gap-3 text-sm">
                  <span style={{ color: check.status ? '#059669' : '#dc2626' }}>
                    {check.status ? '✓' : '✗'}
                  </span>
                  <span style={{ color: '#8a8a7a' }}>{check.label}</span>
                  <span className="text-xs ml-auto" style={{ color: '#4a4a5a' }}>{check.detail}</span>
                </div>
              ))}
            </div>
          </div>

        </div>

        <p className="text-center text-xs mt-6" style={{ color: '#2a2a3a' }}>
          Agentity — Built at The Synthesis 2026 · ERC-8004 · Base Mainnet
        </p>
      </div>
    </main>
  )
}
