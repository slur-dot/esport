"use client"

import Link from "next/link"
import { usePathname } from "next/navigation"
import { cn } from "@/lib/utils"
import { Button } from "@/components/ui/button"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu"
import {
  Home,
  Trophy,
  Users,
  ShoppingCart,
  HelpCircle,
  Settings,
  LogOut,
  ChevronDown,
  Menu,
  Zap,
  Gamepad2,
  Flame,
  LogIn,
  UserPlus,
  X,
} from "lucide-react"
import Image from "next/image"
import { Sheet, SheetContent, SheetTrigger } from "@/components/ui/sheet"
import { useState, useEffect } from "react"
import { useSession, signOut } from "next-auth/react"
import { useTranslation } from "@/lib/i18n"
import { LanguageSwitcher } from "@/components/language-switcher"

export function MainNavbar() {
  const pathname = usePathname()
  const [scrolled, setScrolled] = useState(false)
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false)
  const [isLoggedIn, setIsLoggedIn] = useState(false)
  const [userInfo, setUserInfo] = useState<{ id: string, username: string, email: string } | null>(null)
  const { data: session, status } = useSession()
  const { t } = useTranslation()

  // Check authentication status
  useEffect(() => {
    // If user logged in via NextAuth social, mirror the backend JWT into localStorage
    try {
      const accessToken = (session as any)?.accessToken as string | undefined
      if (accessToken) {
        const existing = localStorage.getItem("token")
        if (existing !== accessToken) {
          localStorage.setItem("token", accessToken)
          if (session?.user) {
            localStorage.setItem(
              "userInfo",
              JSON.stringify({
                id: session.user.id || "",
                username: session.user.username || session.user.name || "",
                email: session.user.email || "",
              })
            )
          }
          // Notify listeners (e.g., registration modal)
          window.dispatchEvent(new Event("authStateChange"))
        }
      }
    } catch { }

    const token = localStorage.getItem("token")
    const userInfoStr = localStorage.getItem("userInfo")

    // Check both localStorage and NextAuth session
    const isAuthenticated = !!token || !!session
    setIsLoggedIn(isAuthenticated)

    // Set user info from localStorage or NextAuth session
    if (userInfoStr) {
      try {
        const parsedUserInfo = JSON.parse(userInfoStr)
        setUserInfo(parsedUserInfo)
      } catch (error) {
        console.error("Error parsing user info:", error)
        setUserInfo(null)
      }
    } else if (session?.user) {
      // Use NextAuth session data
      setUserInfo({
        id: session.user.id || '',
        username: session.user.username || session.user.name || '',
        email: session.user.email || ''
      })
    } else {
      setUserInfo(null)
    }

    // Listen for storage changes (when user logs in/out in another tab)
    const handleStorageChange = (e: StorageEvent) => {
      if (e.key === "token") {
        setIsLoggedIn(!!e.newValue)
      }
      if (e.key === "userInfo") {
        if (e.newValue) {
          try {
            setUserInfo(JSON.parse(e.newValue))
          } catch (error) {
            setUserInfo(null)
          }
        } else {
          setUserInfo(null)
        }
      }
    }

    // Listen for custom auth state changes (for same-tab updates)
    const handleAuthChange = () => {
      const token = localStorage.getItem("token")
      const userInfoStr = localStorage.getItem("userInfo")

      setIsLoggedIn(!!token)

      if (userInfoStr) {
        try {
          setUserInfo(JSON.parse(userInfoStr))
        } catch (error) {
          setUserInfo(null)
        }
      } else {
        setUserInfo(null)
      }
    }

    window.addEventListener("storage", handleStorageChange)
    window.addEventListener("authStateChange", handleAuthChange)

    return () => {
      window.removeEventListener("storage", handleStorageChange)
      window.removeEventListener("authStateChange", handleAuthChange)
    }
  }, [session])

  // Handle logout
  const handleLogout = async () => {
    // Clear localStorage
    localStorage.removeItem("token")
    localStorage.removeItem("userInfo")
    localStorage.removeItem("rememberMe")

    // Sign out from NextAuth if session exists
    if (session) {
      await signOut({ redirect: false })
    }

    setIsLoggedIn(false)
    setUserInfo(null)
    setMobileMenuOpen(false)
    window.location.href = "/"
  }

  // Handle scroll effect for navbar
  useEffect(() => {
    const handleScroll = () => {
      const isScrolled = window.scrollY > 10
      if (isScrolled !== scrolled) {
        setScrolled(isScrolled)
      }
    }

    window.addEventListener("scroll", handleScroll)
    return () => {
      window.removeEventListener("scroll", handleScroll)
    }
  }, [scrolled])

  const navItems = [
    {
      titleKey: "nav.home",
      href: "/",
      icon: Home,
    },
    {
      titleKey: "nav.tournaments",
      href: "/tournaments",
      icon: Trophy,
    },
    {
      titleKey: "nav.community",
      href: "/community",
      icon: Users,
    },
    {
      titleKey: "nav.live",
      href: "/live",
      icon: Zap,
      badge: "12",
      isLive: true,
    },
    {
      titleKey: "nav.store",
      href: "/store",
      icon: ShoppingCart,
    },
  ]

  const sidebarItems = [
    {
      titleKey: "nav.support",
      href: "/support",
      icon: HelpCircle,
    },
    {
      titleKey: "nav.profile",
      href: "/profile",
      icon: Settings,
    },
    {
      titleKey: "nav.games",
      href: "/games",
      icon: Gamepad2,
    },
    {
      titleKey: "nav.trending",
      href: "/trending",
      icon: Flame,
    },
  ]

  // Authentication state is now managed above with useState and localStorage

  return (
    <>
      <header
        className={cn(
          "fixed top-0 left-0 right-0 z-50 h-20 transition-all duration-500 ease-out",
          scrolled
            ? "bg-gradient-to-r from-[#0B0A11]/98 via-[#1A0F2B]/98 to-[#0B0A11]/98 backdrop-blur-xl shadow-2xl border-b border-[#8A2BE2]/20"
            : "bg-gradient-to-r from-[#0B0A11]/80 via-[#1A0F2B]/60 to-[#0B0A11]/80 backdrop-blur-sm",
        )}
      >
        {/* Animated background elements */}
        <div className="absolute inset-0 overflow-hidden pointer-events-none">
          <div className="absolute -top-4 -left-4 w-24 h-24 bg-gradient-to-br from-[#8A2BE2]/10 to-[#F72585]/10 rounded-full blur-xl animate-pulse"></div>
          <div className="absolute -top-2 right-1/4 w-16 h-16 bg-gradient-to-br from-[#7209B7]/10 to-[#3A0CA3]/10 rounded-full blur-lg animate-pulse delay-1000"></div>
          <div className="absolute -top-6 right-8 w-20 h-20 bg-gradient-to-br from-[#F72585]/10 to-[#B5179E]/10 rounded-full blur-xl animate-pulse delay-500"></div>
        </div>

        <div className="container mx-auto px-6 relative">
          <div className="flex h-20 items-center justify-between">
            {/* Enhanced Logo */}
            <div className="flex items-center group">
              <Link href="/" className="flex items-center transition-all duration-300 hover:scale-105">
                <div className="relative">
                  <div className="absolute inset-0 bg-gradient-to-r from-[#8A2BE2] to-[#F72585] rounded-full blur-md opacity-75 group-hover:opacity-100 transition-opacity duration-300"></div>
                  <div className="relative h-14 w-14 overflow-hidden rounded-full border-2 border-transparent bg-gradient-to-r from-[#8A2BE2] to-[#F72585] p-0.5">
                    <div className="h-full w-full rounded-full overflow-hidden bg-[#0B0A11]">
                      <Image
                        src="/esports-logo.png"
                        alt="EsportGate"
                        width={56}
                        height={56}
                        className="object-cover p-1"
                      />
                    </div>
                  </div>
                </div>
                <div className="ml-4 hidden md:block">
                  <span className="text-3xl font-black bg-gradient-to-r from-[#F72585] via-[#B5179E] to-[#7209B7] bg-clip-text text-transparent">
                    EsportGate
                  </span>
                  <div className="h-0.5 w-full bg-gradient-to-r from-[#F72585] to-[#7209B7] transform scale-x-0 group-hover:scale-x-100 transition-transform duration-300"></div>
                </div>
              </Link>
            </div>

            {/* Enhanced Desktop Navigation */}
            <nav className="hidden lg:flex lg:items-center lg:space-x-2">
              {navItems.map((item) => (
                <Link
                  key={item.titleKey}
                  href={item.href}
                  className={cn(
                    "group relative flex items-center px-4 py-3 text-sm font-semibold transition-all duration-300 rounded-xl",
                    item.isLive
                      ? "bg-gradient-to-r from-red-600 to-red-500 text-white shadow-lg shadow-red-500/25 hover:shadow-red-500/40 hover:scale-105"
                      : pathname === item.href
                        ? "bg-gradient-to-r from-[#8A2BE2]/20 to-[#F72585]/20 text-[#F0C14B] border border-[#8A2BE2]/30 shadow-lg shadow-[#8A2BE2]/10"
                        : "text-white/90 hover:text-white hover:bg-gradient-to-r hover:from-[#8A2BE2]/10 hover:to-[#F72585]/10 hover:scale-105",
                  )}
                >
                  <item.icon className="mr-2 h-5 w-5" />
                  <span className="relative">
                    {t(item.titleKey)}
                    {pathname === item.href && !item.isLive && (
                      <span className="absolute -bottom-1 left-0 right-0 h-0.5 bg-gradient-to-r from-[#F72585] to-[#7209B7] rounded-full"></span>
                    )}
                  </span>
                  {item.badge && (
                    <span className="ml-2 px-2 py-1 text-xs font-bold bg-white text-red-600 rounded-full animate-pulse">
                      {item.badge}
                    </span>
                  )}
                  {!item.isLive && (
                    <div className="absolute inset-0 rounded-xl bg-gradient-to-r from-[#8A2BE2]/0 to-[#F72585]/0 group-hover:from-[#8A2BE2]/5 group-hover:to-[#F72585]/5 transition-all duration-300"></div>
                  )}
                </Link>
              ))}

              {/* Enhanced More Dropdown */}
              <DropdownMenu>
                <DropdownMenuTrigger asChild>
                  <Button
                    variant="ghost"
                    className="flex items-center px-4 py-3 text-sm font-semibold text-white/90 hover:text-white hover:bg-gradient-to-r hover:from-[#8A2BE2]/10 hover:to-[#F72585]/10 rounded-xl transition-all duration-300 hover:scale-105 data-[state=open]:bg-gradient-to-r data-[state=open]:from-[#8A2BE2]/10 data-[state=open]:to-[#F72585]/10"
                  >
                    {t('nav.more')}
                    <ChevronDown className="ml-1 h-4 w-4 transition-transform duration-200 data-[state=open]:rotate-180" />
                  </Button>
                </DropdownMenuTrigger>
                <DropdownMenuContent
                  align="end"
                  sideOffset={8}
                  className="w-64 bg-gradient-to-br from-[#1A0F2B] to-[#0B0A11] border border-[#8A2BE2]/30 shadow-2xl shadow-[#8A2BE2]/20 backdrop-blur-xl"
                  style={{ position: "fixed" }}
                >
                  <DropdownMenuLabel className="text-[#F0C14B] font-semibold">{t('nav.additionalOptions')}</DropdownMenuLabel>
                  <DropdownMenuSeparator className="bg-gradient-to-r from-transparent via-[#8A2BE2]/50 to-transparent" />
                  {sidebarItems.map((item) => (
                    <DropdownMenuItem key={item.titleKey} asChild>
                      <Link
                        href={item.href}
                        className="flex cursor-pointer items-center px-3 py-2 text-white/90 hover:text-white hover:bg-gradient-to-r hover:from-[#8A2BE2]/20 hover:to-[#F72585]/20 rounded-lg transition-all duration-200"
                      >
                        <item.icon className="mr-3 h-4 w-4" />
                        <span>{t(item.titleKey)}</span>
                      </Link>
                    </DropdownMenuItem>
                  ))}
                </DropdownMenuContent>
              </DropdownMenu>

              {/* Language Switcher */}
              <LanguageSwitcher className="ml-2" />

              {/* Enhanced Auth Buttons or Profile */}
              {isLoggedIn ? (
                <DropdownMenu>
                  <DropdownMenuTrigger asChild>
                    <button className="ml-4 group focus:outline-none">
                      <div className="relative">
                        <div className="absolute inset-0 bg-gradient-to-r from-[#8A2BE2] to-[#F72585] rounded-full blur-md opacity-0 group-hover:opacity-75 transition-opacity duration-300"></div>
                        <Avatar className="relative h-10 w-10 cursor-pointer border-2 border-[#8A2BE2] transition-all duration-300 group-hover:border-[#F0C14B] group-hover:scale-110">
                          <AvatarImage src="/team-victory.png" />
                          <AvatarFallback className="bg-gradient-to-br from-[#8A2BE2] to-[#F72585] text-white font-bold">
                            {userInfo?.username ? userInfo.username.slice(0, 2).toUpperCase() : "US"}
                          </AvatarFallback>
                        </Avatar>
                      </div>
                    </button>
                  </DropdownMenuTrigger>
                  <DropdownMenuContent
                    align="end"
                    sideOffset={8}
                    className="w-48 bg-gradient-to-br from-[#1A0F2B] to-[#0B0A11] border border-[#8A2BE2]/30 shadow-2xl shadow-[#8A2BE2]/20 backdrop-blur-xl"
                  >
                    <DropdownMenuLabel className="text-[#F0C14B] font-semibold">
                      {userInfo?.username || "User"}
                    </DropdownMenuLabel>
                    <DropdownMenuSeparator className="bg-gradient-to-r from-transparent via-[#8A2BE2]/50 to-transparent" />
                    <DropdownMenuItem asChild>
                      <Link
                        href="/profile"
                        className="flex cursor-pointer items-center px-3 py-2 text-white/90 hover:text-white hover:bg-gradient-to-r hover:from-[#8A2BE2]/20 hover:to-[#F72585]/20 rounded-lg transition-all duration-200"
                      >
                        <Settings className="mr-3 h-4 w-4" />
                        <span>{t('nav.profile')}</span>
                      </Link>
                    </DropdownMenuItem>
                    <DropdownMenuItem asChild>
                      <Link
                        href="/dashboard"
                        className="flex cursor-pointer items-center px-3 py-2 text-white/90 hover:text-white hover:bg-gradient-to-r hover:from-[#8A2BE2]/20 hover:to-[#F72585]/20 rounded-lg transition-all duration-200"
                      >
                        <Trophy className="mr-3 h-4 w-4" />
                        <span>{t('nav.dashboard')}</span>
                      </Link>
                    </DropdownMenuItem>
                    <DropdownMenuSeparator className="bg-gradient-to-r from-transparent via-[#8A2BE2]/50 to-transparent" />
                    <DropdownMenuItem asChild>
                      <button
                        onClick={handleLogout}
                        className="flex w-full cursor-pointer items-center px-3 py-2 text-red-400 hover:text-red-300 hover:bg-red-500/10 rounded-lg transition-all duration-200"
                      >
                        <LogOut className="mr-3 h-4 w-4" />
                        <span>{t('nav.logout')}</span>
                      </button>
                    </DropdownMenuItem>
                  </DropdownMenuContent>
                </DropdownMenu>
              ) : (
                <div className="ml-4 flex items-center space-x-3">
                  <Link href="/login">
                    <Button
                      variant="ghost"
                      className="flex items-center px-6 py-2 text-white/90 hover:text-white font-semibold border border-white/20 hover:border-[#8A2BE2]/50 hover:bg-gradient-to-r hover:from-[#8A2BE2]/10 hover:to-[#F72585]/10 rounded-xl transition-all duration-300 hover:scale-105"
                    >
                      <LogIn className="mr-2 h-4 w-4" />
                      {t('nav.login')}
                    </Button>
                  </Link>
                  <Link href="/signup">
                    <Button className="relative overflow-hidden px-6 py-2 font-semibold text-white border-none rounded-xl transition-all duration-300 hover:scale-105 shadow-lg shadow-[#8A2BE2]/25 hover:shadow-[#8A2BE2]/40">
                      <div className="absolute inset-0 bg-gradient-to-r from-[#F72585] via-[#B5179E] to-[#7209B7] transition-all duration-300"></div>
                      <div className="absolute inset-0 bg-gradient-to-r from-[#7209B7] via-[#B5179E] to-[#F72585] opacity-0 hover:opacity-100 transition-opacity duration-300"></div>
                      <span className="relative flex items-center">
                        <UserPlus className="mr-2 h-4 w-4" />
                        {t('nav.signup')}
                      </span>
                    </Button>
                  </Link>
                </div>
              )}
            </nav>

            {/* Enhanced Mobile Navigation */}
            <div className="flex items-center lg:hidden">
              {isLoggedIn ? (
                <Link href="/profile" className="mr-4 group">
                  <div className="relative">
                    <div className="absolute inset-0 bg-gradient-to-r from-[#8A2BE2] to-[#F72585] rounded-full blur-md opacity-0 group-hover:opacity-75 transition-opacity duration-300"></div>
                    <Avatar className="relative h-9 w-9 cursor-pointer border-2 border-[#8A2BE2] transition-all duration-300 group-hover:border-[#F0C14B]">
                      <AvatarImage src="/team-victory.png" />
                      <AvatarFallback className="bg-gradient-to-br from-[#8A2BE2] to-[#F72585] text-white font-bold text-sm">
                        {userInfo?.username ? userInfo.username.slice(0, 2).toUpperCase() : "US"}
                      </AvatarFallback>
                    </Avatar>
                  </div>
                </Link>
              ) : (
                <Link href="/login" className="mr-4">
                  <Button
                    size="sm"
                    variant="ghost"
                    className="text-white/90 hover:text-white border border-white/20 hover:border-[#8A2BE2]/50 hover:bg-gradient-to-r hover:from-[#8A2BE2]/10 hover:to-[#F72585]/10 rounded-lg transition-all duration-300"
                  >
                    <LogIn className="h-4 w-4" />
                  </Button>
                </Link>
              )}
              <Sheet open={mobileMenuOpen} onOpenChange={setMobileMenuOpen}>
                <SheetTrigger asChild>
                  <Button
                    variant="ghost"
                    size="icon"
                    className="text-white hover:bg-gradient-to-r hover:from-[#8A2BE2]/20 hover:to-[#F72585]/20 rounded-xl transition-all duration-300"
                  >
                    <Menu className="h-6 w-6" />
                    <span className="sr-only">Toggle menu</span>
                  </Button>
                </SheetTrigger>
                <SheetContent
                  side="right"
                  className="w-80 border-l border-[#8A2BE2]/30 bg-gradient-to-br from-[#1A0F2B] to-[#0B0A11] p-0 backdrop-blur-xl"
                >
                  <div className="flex h-full flex-col">
                    {/* Mobile Header */}
                    <div className="p-6 border-b border-[#8A2BE2]/20">
                      <div className="flex items-center justify-between">
                        <Link href="/" className="flex items-center group" onClick={() => setMobileMenuOpen(false)}>
                          <div className="relative">
                            <div className="absolute inset-0 bg-gradient-to-r from-[#8A2BE2] to-[#F72585] rounded-full blur-md opacity-75"></div>
                            <div className="relative h-12 w-12 overflow-hidden rounded-full border-2 border-transparent bg-gradient-to-r from-[#8A2BE2] to-[#F72585] p-0.5">
                              <div className="h-full w-full rounded-full overflow-hidden bg-[#0B0A11]">
                                <Image
                                  src="/esports-logo.png"
                                  alt="EsportGate"
                                  width={48}
                                  height={48}
                                  className="object-cover p-1"
                                />
                              </div>
                            </div>
                          </div>
                          <span className="ml-3 text-xl font-black bg-gradient-to-r from-[#F72585] via-[#B5179E] to-[#7209B7] bg-clip-text text-transparent">
                            EsportGate
                          </span>
                        </Link>
                        <Button
                          variant="ghost"
                          size="icon"
                          onClick={() => setMobileMenuOpen(false)}
                          className="text-white/70 hover:text-white hover:bg-[#8A2BE2]/20 rounded-lg"
                        >
                          <X className="h-5 w-5" />
                        </Button>
                      </div>
                    </div>

                    {/* Mobile Navigation */}
                    <div className="flex-1 overflow-auto p-6">
                      <nav className="flex flex-col space-y-2">
                        {navItems.map((item) => (
                          <Link
                            key={item.titleKey}
                            href={item.href}
                            onClick={() => setMobileMenuOpen(false)}
                            className={cn(
                              "flex items-center rounded-xl px-4 py-3 text-sm font-semibold transition-all duration-300",
                              item.isLive
                                ? "bg-gradient-to-r from-red-600 to-red-500 text-white shadow-lg shadow-red-500/25"
                                : pathname === item.href
                                  ? "bg-gradient-to-r from-[#8A2BE2]/20 to-[#F72585]/20 text-[#F0C14B] border border-[#8A2BE2]/30"
                                  : "text-white/90 hover:text-white hover:bg-gradient-to-r hover:from-[#8A2BE2]/10 hover:to-[#F72585]/10",
                            )}
                          >
                            <item.icon className="mr-3 h-5 w-5" />
                            <span className="flex-1">{t(item.titleKey)}</span>
                            {item.badge && (
                              <span className="px-2 py-1 text-xs font-bold bg-white text-red-600 rounded-full">
                                {item.badge}
                              </span>
                            )}
                          </Link>
                        ))}

                        <div className="my-4 h-px bg-gradient-to-r from-transparent via-[#8A2BE2]/50 to-transparent" />

                        {sidebarItems.map((item) => (
                          <Link
                            key={item.titleKey}
                            href={item.href}
                            onClick={() => setMobileMenuOpen(false)}
                            className={cn(
                              "flex items-center rounded-xl px-4 py-3 text-sm font-semibold transition-all duration-300",
                              pathname === item.href
                                ? "bg-gradient-to-r from-[#8A2BE2]/20 to-[#F72585]/20 text-[#F0C14B] border border-[#8A2BE2]/30"
                                : "text-white/90 hover:text-white hover:bg-gradient-to-r hover:from-[#8A2BE2]/10 hover:to-[#F72585]/10",
                            )}
                          >
                            <item.icon className="mr-3 h-5 w-5" />
                            <span>{t(item.titleKey)}</span>
                          </Link>
                        ))}

                        {!isLoggedIn && (
                          <>
                            <div className="my-4 h-px bg-gradient-to-r from-transparent via-[#8A2BE2]/50 to-transparent" />
                            <Link
                              href="/login"
                              onClick={() => setMobileMenuOpen(false)}
                              className="flex items-center rounded-xl px-4 py-3 text-sm font-semibold text-white/90 hover:text-white hover:bg-gradient-to-r hover:from-[#8A2BE2]/10 hover:to-[#F72585]/10 transition-all duration-300"
                            >
                              <LogIn className="mr-3 h-5 w-5" />
                              <span>{t('nav.login')}</span>
                            </Link>
                            <Link
                              href="/signup"
                              onClick={() => setMobileMenuOpen(false)}
                              className="flex items-center rounded-xl px-4 py-3 text-sm font-semibold bg-gradient-to-r from-[#F72585] via-[#B5179E] to-[#7209B7] text-white shadow-lg shadow-[#8A2BE2]/25 transition-all duration-300 hover:scale-105"
                            >
                              <UserPlus className="mr-3 h-5 w-5" />
                              <span>{t('nav.signup')}</span>
                            </Link>
                          </>
                        )}

                        {isLoggedIn && (
                          <button
                            onClick={handleLogout}
                            className="mt-4 flex w-full items-center rounded-xl px-4 py-3 text-sm font-semibold text-red-400 transition-all duration-300 hover:text-red-300 hover:bg-red-500/10"
                          >
                            <LogOut className="mr-3 h-5 w-5" />
                            <span>{t('nav.logout')}</span>
                          </button>
                        )}

                        {/* Mobile Language Switcher */}
                        <div className="my-4 h-px bg-gradient-to-r from-transparent via-[#8A2BE2]/50 to-transparent" />
                        <LanguageSwitcher variant="mobile" />
                      </nav>
                    </div>

                    {/* Mobile User Profile */}
                    {isLoggedIn && (
                      <div className="border-t border-[#8A2BE2]/20 p-6">
                        <div className="flex items-center gap-4">
                          <div className="relative group cursor-pointer">
                            <div className="absolute inset-0 bg-gradient-to-r from-[#8A2BE2] to-[#F72585] rounded-full blur-md opacity-75"></div>
                            <Avatar className="relative">
                              <AvatarImage src="/team-victory.png" />
                              <AvatarFallback className="bg-gradient-to-br from-[#8A2BE2] to-[#F72585] text-white font-bold">
                                {userInfo?.username ? userInfo.username.slice(0, 2).toUpperCase() : "US"}
                              </AvatarFallback>
                            </Avatar>
                          </div>
                          <div className="flex flex-1 flex-col">
                            <Link
                              href="/profile"
                              className="text-sm font-semibold text-white hover:text-[#F0C14B] transition-colors duration-200"
                              onClick={() => setMobileMenuOpen(false)}
                            >
                              {userInfo?.username || "User"}
                            </Link>
                            <span className="text-xs text-white/60">{userInfo?.email || "Elite Player"}</span>
                          </div>
                        </div>
                      </div>
                    )}
                  </div>
                </SheetContent>
              </Sheet>
            </div>
          </div>
        </div>
      </header>

      {/* Spacer to prevent content from hiding behind fixed navbar */}
      <div className="h-20"></div>
    </>
  )
}
