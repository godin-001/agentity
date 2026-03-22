'use client'
import { useState } from 'react'
import { useRouter } from 'next/navigation'

export default function Home() {
  const [address, setAddress] = useState('')
  const router = useRouter()

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault()
    if (address.trim()) {
      router.push(`/passport/${address.trim()}`)
    }
  }

  return (
    <main className="min-h-screen flex flex-col items-center justify-center px-4" style={{ background: 'linear-gradient(135deg, #0a0a0f 0%, #0d1117 50%, #0a0f0a 100%)' }}>
      {/* Logo */}
      <div className="mb-12 text-center">
        <div className="flex items-center justify-center gap-3 mb-4">
          <div className="w-16 h-16 rounded-full flex items-center justify-center text-4xl" style={{ background: 'linear-gradient(135deg, #c9a84c, #8b6914)', boxShadow: '0 0 30px rgba(201,168,76,0.4)' }}>
            🤖
          </div>
        </div>
        <h1 className="text-5xl font-bold mb-2" style={{ color: '#c9a84c', fontFamily: 'Georgia, serif', letterSpacing: '4px' }}>
          AGENTITY
        </h1>
        <p className="text-lg" style={{ color: '#8a8a7a' }}>On-chain passport for AI agents</p>
        <div className="flex items-center justify-center gap-2 mt-2">
          <span className="text-xs px-2 py-1 rounded" style={{ background: '#1a1a2e', color: '#7c3aed', border: '1px solid #7c3aed' }}>ERC-8004</span>
          <span className="text-xs px-2 py-1 rounded" style={{ background: '#1a1a2e', color: '#c9a84c', border: '1px solid #c9a84c' }}>Base Mainnet</span>
          <span className="text-xs px-2 py-1 rounded" style={{ background: '#1a1a2e', color: '#059669', border: '1px solid #059669' }}>The Synthesis</span>
        </div>
      </div>

      {/* Search */}
      <div className="w-full max-w-xl">
        <form onSubmit={handleSearch} className="flex gap-2">
          <input
            type="text"
            value={address}
            onChange={(e) => setAddress(e.target.value)}
            placeholder="Enter agent wallet address (0x...)"
            className="flex-1 px-4 py-3 rounded-lg text-sm outline-none"
            style={{
              background: '#111118',
              border: '1px solid #2a2a3a',
              color: '#e8e8e0',
            }}
          />
          <button
            type="submit"
            className="px-6 py-3 rounded-lg font-semibold text-sm transition-all"
            style={{ background: 'linear-gradient(135deg, #c9a84c, #8b6914)', color: '#0a0a0f' }}
          >
            View Passport →
          </button>
        </form>

        <div className="mt-4 text-center">
          <span className="text-sm" style={{ color: '#4a4a5a' }}>— or view a live example —</span>
        </div>

        <button
          onClick={() => router.push('/passport/0x6ffa1e00509d8b625c2f061d7db07893b37199bc')}
          className="w-full mt-3 px-6 py-3 rounded-lg text-sm transition-all flex items-center justify-center gap-2"
          style={{ background: '#111118', border: '1px solid #2a2a3a', color: '#c9a84c' }}
        >
          🤖 Jazz Regen — The Synthesis 2026
        </button>
      </div>

      {/* Stats */}
      <div className="mt-16 flex gap-8 text-center">
        <div>
          <div className="text-3xl font-bold" style={{ color: '#c9a84c' }}>808</div>
          <div className="text-xs mt-1" style={{ color: '#4a4a5a' }}>Agents Registered</div>
        </div>
        <div>
          <div className="text-3xl font-bold" style={{ color: '#7c3aed' }}>ERC-8004</div>
          <div className="text-xs mt-1" style={{ color: '#4a4a5a' }}>On-chain Standard</div>
        </div>
        <div>
          <div className="text-3xl font-bold" style={{ color: '#059669' }}>Base</div>
          <div className="text-xs mt-1" style={{ color: '#4a4a5a' }}>Mainnet</div>
        </div>
      </div>

      <p className="mt-12 text-xs" style={{ color: '#2a2a3a' }}>
        Built at The Synthesis 2026 · by Jazz + JazzHack
      </p>
    </main>
  )
}
