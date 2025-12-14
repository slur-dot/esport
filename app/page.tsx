"use client"

import Link from "next/link"
import Image from "next/image"
import { ChevronDown, Mail, Headphones, ArrowRight } from "lucide-react"
import { Button } from "@/components/ui/button"
import { MajorPlayers } from "@/app/components/major-players"
import TournamentSlider from "@/app/components/tournament-slider"
import { DynamicPrompt } from "@/app/components/dynamic-prompt"
import { EsportsVision } from "@/app/components/esports-vision"
import { InfiniteSlider } from "@/app/components/infinite-slider"
import { useRouter } from "next/navigation"
import { useCallback, useState } from "react"
import { useTranslation } from "@/lib/i18n"

export default function HomePage() {
  const router = useRouter()
  const { t } = useTranslation()
  const [filtersActive, setFiltersActive] = useState({ game: false, region: false, platform: false })

  const handleFilterClick = useCallback((key: "game" | "region" | "platform") => {
    setFiltersActive((prev) => ({ ...prev, [key]: true }))
    router.push("/tournaments#upcoming")
  }, [router])
  return (
    <div className="min-h-screen w-full bg-[#1A0F2B]">
      {/* Infinite Slider */}
      <InfiniteSlider />

      {/* Hero Section - Reverted to original colors */}
      <section className="hero-banner">
        <div className="hero-content">
          <h1>{t('hero.title')}</h1>
          <p className="hero-description">
            {t('hero.description')}
          </p>
          <div className="hero-cta">
            <Link href="/tournaments" className="cta-primary">{t('hero.findTournament')}</Link>
            <Link href="/profile/create-tournament" className="cta-secondary">{t('hero.createTournament')}</Link>
          </div>
        </div>

        {/* Filter/Options Bar at the bottom of the Hero */}
        <div className="hero-filter-bar">
          <button
            type="button"
            onClick={() => handleFilterClick("game")}
            className={`filter-option select-game ${filtersActive.game ? "active" : ""}`}
          >
            <span>{t('hero.selectGame')}</span>
            <ChevronDown className="down-arrow" />
          </button>
          <button
            type="button"
            onClick={() => handleFilterClick("region")}
            className={`filter-option region ${filtersActive.region ? "active" : ""}`}
          >
            <span>{t('hero.global')}</span>
          </button>
          <button
            type="button"
            onClick={() => handleFilterClick("platform")}
            className={`filter-option platform ${filtersActive.platform ? "active" : ""}`}
          >
            <span>{t('hero.anyPlatform')}</span>
          </button>
        </div>
      </section>

      {/* Champion Section - Already updated with vibrant purple colors */}
      <section className="w-full bg-gradient-to-br from-[#3A0CA3] to-[#240046] py-20 relative overflow-hidden">
        {/* Decorative elements */}
        <div className="absolute top-0 left-0 w-full h-full">
          <div className="absolute top-10 left-10 w-32 h-32 rounded-full bg-[#7B2CBF] opacity-20 blur-xl"></div>
          <div className="absolute bottom-10 right-10 w-40 h-40 rounded-full bg-[#9D4EDD] opacity-20 blur-xl"></div>
          <div className="absolute top-1/2 left-1/4 w-24 h-24 rounded-full bg-[#C77DFF] opacity-10 blur-lg"></div>
        </div>

        <div className="container mx-auto px-4 text-center relative z-10">
          <h2 className="text-transparent bg-clip-text bg-gradient-to-r from-[#F72585] via-[#B5179E] to-[#7209B7] text-6xl font-bold mb-4">
            {t('champion.title')}
          </h2>
          <p className="text-white text-2xl mb-10">{t('champion.subtitle')}</p>
          <div className="flex justify-center">
            <Link href="/tournaments">
              <button className="bg-gradient-to-r from-[#F72585] to-[#7209B7] text-white text-xl font-bold py-4 px-12 rounded-full hover:from-[#7209B7] hover:to-[#F72585] transition-all duration-300 transform hover:scale-105 shadow-lg hover:shadow-xl hover:shadow-purple-500/30">
                {t('champion.joinButton')}
              </button>
            </Link>
          </div>
        </div>
      </section>

      {/* Game Selection Section - Enhanced with vibrant background */}
      <section className="border-t w-full border-[#C77DFF] bg-gradient-to-br from-[#240046] to-[#3C096C] py-16 relative overflow-hidden">
        {/* Decorative elements */}
        <div className="absolute top-0 left-0 w-full h-full">
          <div className="absolute top-1/4 right-1/4 w-40 h-40 rounded-full bg-[#5A189A] opacity-10 blur-xl"></div>
          <div className="absolute bottom-1/3 left-1/3 w-32 h-32 rounded-full bg-[#7B2CBF] opacity-10 blur-xl"></div>
        </div>

        <div className="container mx-auto px-4 relative z-10">
          <div className="game-selection-container bg-gradient-to-br from-[#3A0CA3]/50 to-[#5A189A]/50 backdrop-blur-sm">
            <div className="game-images">
              <div className="game-image-wrapper">
                <Image src="/apex-legends.png" alt="Apex Legends" width={300} height={200} className="game-image" />
              </div>
              <div className="game-image-wrapper">
                <Image
                  src="/madden-championship.png"
                  alt="Madden Championship"
                  width={300}
                  height={200}
                  className="game-image"
                />
              </div>
              <div className="game-image-wrapper">
                <Image src="/fc-pro-25.png" alt="FC Pro 25" width={300} height={200} className="game-image" />
              </div>
            </div>
            <div className="game-selector">
              <div className="prompt-container">
                <DynamicPrompt />
                <p className="prompt-subtext">{t('gameSelection.promptSubtext')}</p>
              </div>
              <button className="select-game-btn bg-gradient-to-r from-[#7209B7] to-[#B5179E] hover:from-[#B5179E] hover:to-[#7209B7]">
                {t('gameSelection.selectGame')} <span className="dropdown-icon">▼</span>
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* Tournament Slider Section - Updated with vibrant background */}
      <section className="border-t w-full border-[#C77DFF] bg-gradient-to-br from-[#5A189A] to-[#3A0CA3] py-8 relative">
        {/* Decorative elements */}
        <div className="absolute top-0 left-0 w-full h-full">
          <div className="absolute top-0 right-0 w-64 h-64 rounded-full bg-[#9D4EDD] opacity-10 blur-3xl"></div>
        </div>

        <div className="container mx-auto px-4 relative z-10">
          <TournamentSlider />
        </div>
      </section>

      {/* Esports Vision Section - We'll update this component separately */}
      <div className="bg-gradient-to-br from-[#240046] to-[#10002B]">
        <EsportsVision />
      </div>

      {/* Major Players Section - Updated with vibrant background */}
      <div className="bg-gradient-to-br from-[#3A0CA3] to-[#5A189A] relative overflow-hidden">
        {/* Decorative elements */}
        <div className="absolute top-0 left-0 w-full h-full">
          <div className="absolute bottom-0 left-1/4 w-80 h-80 rounded-full bg-[#7B2CBF] opacity-10 blur-3xl"></div>
          <div className="absolute top-1/3 right-1/4 w-60 h-60 rounded-full bg-[#9D4EDD] opacity-10 blur-2xl"></div>
        </div>

        <div className="relative z-10">
          <MajorPlayers />
        </div>
      </div>

      {/* Enhanced Footer with more information - Updated with vibrant background */}
      <footer className="border-t w-full border-[#C77DFF] bg-gradient-to-br from-[#10002B] to-[#240046] py-16 text-white relative overflow-hidden">
        {/* Decorative elements */}
        <div className="absolute top-0 left-0 w-full h-full">
          <div className="absolute top-1/4 left-1/4 w-40 h-40 rounded-full bg-[#5A189A] opacity-5 blur-2xl"></div>
          <div className="absolute bottom-1/4 right-1/4 w-60 h-60 rounded-full bg-[#3A0CA3] opacity-5 blur-3xl"></div>
        </div>

        <div className="container mx-auto px-4 relative z-10">
          <div className="grid gap-8 md:grid-cols-4">
            {/* Logo and About */}
            <div className="col-span-1 md:col-span-1">
              <div className="flex items-center gap-3 mb-4">
                <div className="relative h-12 w-12 overflow-hidden rounded-full border-2 border-[#C77DFF]">
                  <Image
                    src="/esports-logo.png"
                    alt="EsportGate Logo"
                    width={48}
                    height={48}
                    className="object-cover"
                  />
                </div>
                <div>
                  <h3 className="text-xl font-bold text-white">
                    Esport<span className="text-[#C77DFF]">Gate</span>
                  </h3>
                  <p className="text-xs text-gray-400">{t('footer.tagline')}</p>
                </div>
              </div>
              <p className="text-sm mb-4">
                {t('footer.description')}
              </p>
              <div className="flex space-x-3">
                {["M", "T", "F", "Y"].map((item, i) => (
                  <Link
                    key={item}
                    href="#"
                    className="flex h-8 w-8 items-center justify-center rounded-full bg-[#5A189A] text-white hover:bg-[#7B2CBF] hover:text-white transition-colors"
                  >
                    {item}
                  </Link>
                ))}
              </div>
            </div>

            {/* Quick Links */}
            <div>
              <h3 className="mb-4 text-lg font-bold text-white">{t('footer.quickLinks')}</h3>
              <ul className="space-y-2">
                {[
                  { nameKey: "footer.links.home", href: "/" },
                  { nameKey: "footer.links.tournaments", href: "/tournaments" },
                  { nameKey: "footer.links.streaming", href: "/streaming" },
                  { nameKey: "footer.links.community", href: "/community" },
                  { nameKey: "footer.links.store", href: "/store" },
                  { nameKey: "footer.links.support", href: "/support" },
                ].map((item) => (
                  <li key={item.nameKey}>
                    <Link href={item.href} className="hover:text-[#C77DFF] transition-colors flex items-center">
                      <ArrowRight className="mr-2 h-3 w-3 text-[#9D4EDD]" />
                      {t(item.nameKey)}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

            {/* Company */}
            <div>
              <h3 className="mb-4 text-lg font-bold text-white">{t('footer.company')}</h3>
              <ul className="space-y-2">
                {[
                  { nameKey: "footer.links.aboutUs", href: "/about" },
                  { nameKey: "footer.links.ourTeam", href: "/team" },
                  { nameKey: "footer.links.careers", href: "/careers" },
                  { nameKey: "footer.links.pressKit", href: "/press" },
                  { nameKey: "footer.links.partners", href: "/partners" },
                  { nameKey: "footer.links.contactUs", href: "/contact" },
                ].map((item) => (
                  <li key={item.nameKey}>
                    <Link href={item.href} className="hover:text-[#C77DFF] transition-colors flex items-center">
                      <ArrowRight className="mr-2 h-3 w-3 text-[#9D4EDD]" />
                      {t(item.nameKey)}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

            {/* Contact & Newsletter */}
            <div>
              <h3 className="mb-4 text-lg font-bold text-white">{t('footer.stayUpdated')}</h3>
              <p className="text-sm mb-4">
                {t('footer.newsletterText')}
              </p>
              <div className="flex mb-4">
                <input
                  type="email"
                  placeholder={t('footer.emailPlaceholder')}
                  className="w-full rounded-l-md border border-[#9D4EDD] bg-[#3A0CA3]/30 px-4 py-2 text-white focus:border-[#C77DFF] focus:outline-none"
                />
                <Button className="rounded-l-none bg-gradient-to-r from-[#7209B7] to-[#B5179E] text-white hover:from-[#B5179E] hover:to-[#7209B7]">
                  {t('footer.subscribe')}
                </Button>
              </div>
              <div className="space-y-2">
                <div className="flex items-center">
                  <Mail className="mr-2 h-4 w-4 text-[#9D4EDD]" />
                  <span>{t('footer.email')}</span>
                </div>
                <div className="flex items-center">
                  <Headphones className="mr-2 h-4 w-4 text-[#9D4EDD]" />
                  <span>{t('footer.support')}</span>
                </div>
              </div>
            </div>
          </div>

          <div className="mt-12 border-t border-[#7B2CBF] pt-8">
            <div className="flex flex-col md:flex-row md:items-center md:justify-between">
              <div className="mb-4 md:mb-0">
                <p className="text-sm">{t('footer.copyright')}</p>
              </div>
              <div className="flex flex-wrap gap-4">
                <Link href="/terms" className="hover:text-[#C77DFF] text-sm">
                  {t('footer.termsOfService')}
                </Link>
                <Link href="/privacy" className="hover:text-[#C77DFF] text-sm">
                  {t('footer.privacyPolicy')}
                </Link>
                <Link href="/cookies" className="hover:text-[#C77DFF] text-sm">
                  {t('footer.cookiePolicy')}
                </Link>
                <Link href="/accessibility" className="hover:text-[#C77DFF] text-sm">
                  {t('footer.accessibility')}
                </Link>
                <Link href="/do-not-sell" className="hover:text-[#C77DFF] text-sm">
                  {t('footer.doNotSell')}
                </Link>
              </div>
            </div>
          </div>
        </div>
      </footer>
    </div>
  )
}

// Helper functions for visual elements
function getGameGradient(index: number) {
  const gradients = [
    "from-[#7209B7] to-[#3A0CA3]", // League of Legends - Updated to purple
    "from-[#F72585] to-[#B5179E]", // Hearthstone - Updated to pink
    "from-[#4361EE] to-[#4CC9F0]", // Fortnite - Updated to blue
    "from-[#7B2CBF] to-[#5A189A]", // Counter-Strike - Updated to purple
    "from-[#B5179E] to-[#F72585]", // Madden NFL - Updated to pink
    "from-[#4CC9F0] to-[#4361EE]", // Halo - Updated to blue
  ]

  return gradients[index % gradients.length]
}

function getPatternStyle(pattern: string) {
  switch (pattern) {
    case "hexagon":
      return "bg-[radial-gradient(#9D4EDD_1px,transparent_1px)] bg-[length:16px_16px]"
    case "grid":
      return "bg-[linear-gradient(to_right,#9D4EDD_1px,transparent_1px),linear-gradient(to_bottom,#9D4EDD_1px,transparent_1px)] bg-[size:20px_20px] bg-opacity-20"
    case "dots":
      return "bg-[radial-gradient(#9D4EDD_1px,transparent_1px)] bg-[length:10px_10px]"
    case "lines":
      return "bg-[linear-gradient(45deg,#9D4EDD_1px,transparent_1px)] bg-[size:10px_10px]"
    default:
      return ""
  }
}
