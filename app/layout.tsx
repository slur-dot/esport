import type { Metadata } from "next"
import { Inter, Roboto, Orbitron } from "next/font/google"
import "./globals.css"
import { MainNavbar } from "@/components/main-navbar"
import BackToTop from "./components/back-to-top"
import { Toaster } from "@/components/ui/toaster"
import { Providers } from "./providers"

const inter = Inter({ subsets: ["latin"] })
const roboto = Roboto({
  weight: ["400", "500", "700"],
  subsets: ["latin"],
  variable: "--font-roboto",
})
const orbitron = Orbitron({
  subsets: ["latin"],
  variable: "--font-orbitron",
})

export const metadata: Metadata = {
  title: "EsportGate - Ultimate Esports Tournament Platform",
  description: "Join competitive gaming tournaments, build teams, and win prizes on the premier esports platform",
  keywords: "esports, gaming tournaments, competitive gaming, esports platform, tournament hosting, gaming competitions",
  authors: [{ name: "EsportGate Team" }],
  creator: "EsportGate",
  publisher: "EsportGate",
  formatDetection: {
    email: false,
    address: false,
    telephone: false,
  },
  metadataBase: new URL('https://esportgate.com'),
  openGraph: {
    title: 'EsportGate - Ultimate Esports Tournament Platform',
    description: 'Join competitive gaming tournaments, build teams, and win prizes on the premier esports platform',
    url: 'https://esportgate.com',
    siteName: 'EsportGate',
    images: [
      {
        url: '/esports-logo.png',
        width: 1200,
        height: 630,
        alt: 'EsportGate - Ultimate Gaming Platform',
      }
    ],
    locale: 'en_US',
    type: 'website',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'EsportGate - Ultimate Esports Tournament Platform',
    description: 'Join competitive gaming tournaments, build teams, and win prizes on the premier esports platform',
    images: ['/esports-logo.png'],
    creator: '@esportgate',
    site: '@esportgate',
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
    icon: '/favicon.ico',
    shortcut: '/favicon.ico',
    apple: '/esports-logo.png',
  },
  manifest: '/manifest.json',
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        <link rel="icon" href="/favicon.ico" sizes="any" />
      </head>
      <body 
        className={`${inter.className} ${roboto.variable} ${orbitron.variable} bg-[#0B0A11] overflow-x-hidden`}
        suppressHydrationWarning
      >
        <Providers>
          <MainNavbar />
          <main>{children}</main>
          <BackToTop />
          <Toaster />
        </Providers>
      </body>
    </html>
  )
}
