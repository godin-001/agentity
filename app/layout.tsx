import type { Metadata } from 'next'
import './globals.css'

export const metadata: Metadata = {
  title: 'Agentity — On-chain Passport for AI Agents',
  description: 'Visual, verifiable identity for AI agents. Built on ERC-8004, Base Mainnet. The Synthesis 2026.',
  openGraph: {
    title: 'Agentity',
    description: 'On-chain passport for AI agents. ERC-8004 · Base Mainnet',
    type: 'website',
  },
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  )
}
