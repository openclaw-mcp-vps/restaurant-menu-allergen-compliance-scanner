import type { Metadata } from 'next'
import './globals.css'

export const metadata: Metadata = {
  title: 'MenuGuard – Allergen Compliance Scanner',
  description: 'Scan restaurant menus for allergen compliance violations. AI-powered reports for food safety regulations.',
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <head>
        <script defer src="https://umami.microtool.dev/script.js" data-website-id="ee7d7668-0e6a-43b7-927b-9df052f28332"></script>
      </head>
      <body className="bg-[#0d1117] text-[#c9d1d9] min-h-screen font-sans antialiased">
        {children}
      </body>
    </html>
  )
}
