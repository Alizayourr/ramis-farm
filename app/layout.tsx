import type { Metadata } from 'next'
import './globals.css'
import Navbar from '@/components/Navbar'
import Footer from '@/components/Footer'
import { Toaster } from 'react-hot-toast'

export const metadata: Metadata = {
  title: "Rami's Farm — Pure Lebanese Dairy & Mouneh",
  description: 'Fresh organic dairy products from our farm in Lebanon — laban, labne, milk, cheese, and traditional mouneh. Book your pickup appointment online.',
  keywords: ['Lebanese farm', 'organic dairy', 'laban', 'labne', 'halloumi', 'mouneh', 'Lebanon'],
  openGraph: {
    title: "Rami's Farm",
    description: 'Pure organic dairy from the heart of Lebanon',
    type: 'website',
  },
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body>
        <Toaster
          position="top-center"
          toastOptions={{
            duration: 4000,
            style: { background: '#166534', color: '#fff', borderRadius: '0.75rem' },
            error: { style: { background: '#991b1b', color: '#fff' } },
          }}
        />
        <Navbar />
        <main>{children}</main>
        <Footer />
      </body>
    </html>
  )
}
