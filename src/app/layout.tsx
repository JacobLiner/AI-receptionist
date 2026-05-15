import type { Metadata, Viewport } from 'next';
import { Inter, Space_Grotesk } from 'next/font/google';
import { Toaster } from 'react-hot-toast';
import './globals.css';

/* ─────────────────────────────────────────────
   Font Configuration
───────────────────────────────────────────── */
const inter = Inter({
  subsets: ['latin'],
  variable: '--font-inter',
  display: 'swap',
  weight: ['300', '400', '500', '600', '700'],
});

const spaceGrotesk = Space_Grotesk({
  subsets: ['latin'],
  variable: '--font-space-grotesk',
  display: 'swap',
  weight: ['300', '400', '500', '600', '700'],
});

/* ─────────────────────────────────────────────
   Metadata
───────────────────────────────────────────── */
export const metadata: Metadata = {
  metadataBase: new URL('https://nexacorp.ai'),

  title: {
    default: 'NEXACORP — AI Receptionist Platform',
    template: '%s | NEXACORP',
  },

  description:
    'NEXACORP is the next-generation AI receptionist platform. Intelligent call handling, live chat, automated appointments, and CRM integration — all powered by advanced AI.',

  keywords: [
    'AI receptionist',
    'virtual receptionist',
    'call center automation',
    'AI customer service',
    'NEXACORP',
    'intelligent answering service',
    'appointment scheduling AI',
    'live chat AI',
    'CRM integration',
    'business AI assistant',
  ],

  authors: [{ name: 'NEXACORP', url: 'https://nexacorp.ai' }],
  creator: 'NEXACORP',
  publisher: 'NEXACORP',

  openGraph: {
    type: 'website',
    locale: 'en_US',
    url: 'https://nexacorp.ai',
    siteName: 'NEXACORP AI Receptionist',
    title: 'NEXACORP — AI Receptionist Platform',
    description:
      'Next-generation AI receptionist platform with intelligent call handling, live chat, and automated appointment scheduling.',
    images: [
      {
        url: '/og-image.png',
        width: 1200,
        height: 630,
        alt: 'NEXACORP AI Receptionist Platform',
      },
    ],
  },

  twitter: {
    card: 'summary_large_image',
    title: 'NEXACORP — AI Receptionist Platform',
    description:
      'Next-generation AI receptionist platform with intelligent call handling, live chat, and automated appointment scheduling.',
    images: ['/og-image.png'],
    creator: '@nexacorp',
    site: '@nexacorp',
  },

  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      'max-video-preview': -1,
      'max-image-preview': 'large',
      'max-snippet': -1,
    },
  },

  icons: {
    icon: [
      { url: '/favicon.ico', sizes: 'any' },
      { url: '/icon.svg', type: 'image/svg+xml' },
    ],
    apple: '/apple-touch-icon.png',
    shortcut: '/favicon-16x16.png',
  },

  manifest: '/site.webmanifest',

  category: 'technology',
};

export const viewport: Viewport = {
  themeColor: '#000000',
  colorScheme: 'dark',
  width: 'device-width',
  initialScale: 1,
  maximumScale: 1,
};

/* ─────────────────────────────────────────────
   Root Layout
───────────────────────────────────────────── */
export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html
      lang="en"
      suppressHydrationWarning
      className={`${inter.variable} ${spaceGrotesk.variable}`}
    >
      <head />
      <body
        className="min-h-screen bg-black text-white antialiased"
        style={{ fontFamily: 'var(--font-inter), system-ui, sans-serif' }}
      >
        {/* Ambient background gradient orbs */}
        <div
          className="pointer-events-none fixed inset-0 z-0 overflow-hidden"
          aria-hidden="true"
        >
          {/* Top-left blue orb */}
          <div
            className="absolute -left-64 -top-64 h-[600px] w-[600px] rounded-full"
            style={{
              background: 'radial-gradient(circle, #0066ff 0%, transparent 70%)',
              filter: 'blur(80px)',
              opacity: 0.10,
            }}
          />
          {/* Centre-right accent orb */}
          <div
            className="absolute right-0 top-1/3 h-[400px] w-[400px] rounded-full"
            style={{
              background: 'radial-gradient(circle, #0066ff 0%, transparent 70%)',
              filter: 'blur(120px)',
              opacity: 0.05,
            }}
          />
          {/* Bottom-right green orb */}
          <div
            className="absolute -bottom-48 -right-48 h-[500px] w-[500px] rounded-full"
            style={{
              background: 'radial-gradient(circle, #00ff88 0%, transparent 70%)',
              filter: 'blur(100px)',
              opacity: 0.06,
            }}
          />
        </div>

        {/* Main content layer */}
        <div className="relative z-10">{children}</div>

        {/* Toast notifications — dark futuristic style */}
        <Toaster
          position="top-right"
          gutter={8}
          toastOptions={{
            duration: 4000,
            style: {
              background: '#0f0f1a',
              color: '#ffffff',
              border: '1px solid #1a1a2e',
              borderRadius: '12px',
              padding: '12px 16px',
              fontSize: '14px',
              fontFamily: 'var(--font-inter), system-ui, sans-serif',
              boxShadow:
                '0 4px 32px rgba(0,0,0,0.6), 0 0 0 1px rgba(255,255,255,0.04)',
            },
            success: {
              iconTheme: {
                primary: '#00ff88',
                secondary: '#0f0f1a',
              },
              style: {
                background: '#0f0f1a',
                color: '#ffffff',
                border: '1px solid rgba(0,255,136,0.25)',
                borderRadius: '12px',
              },
            },
            error: {
              iconTheme: {
                primary: '#ff4466',
                secondary: '#0f0f1a',
              },
              style: {
                background: '#0f0f1a',
                color: '#ffffff',
                border: '1px solid rgba(255,68,102,0.25)',
                borderRadius: '12px',
              },
            },
            loading: {
              iconTheme: {
                primary: '#0066ff',
                secondary: '#0f0f1a',
              },
            },
          }}
        />
      </body>
    </html>
  );
}
