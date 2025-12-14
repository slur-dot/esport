"use client"

import Link from "next/link"
import { usePathname } from "next/navigation"
import { cn } from "@/lib/utils"
import { Button } from "@/components/ui/button"
import { ScrollArea } from "@/components/ui/scroll-area"
import { Sheet, SheetContent, SheetTrigger } from "@/components/ui/sheet"
import { Sidebar } from "@/components/ui/sidebar"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import { Badge } from "@/components/ui/badge"
import { HelpCircle, Menu, Settings, LogOut, Gamepad2, Flame, Zap, type LucideIcon } from "lucide-react"
import Image from "next/image"

interface NavProps {
  isCollapsed: boolean
  links: {
    title: string
    label?: string
    icon: LucideIcon
    variant: "default" | "ghost"
    href: string
  }[]
}

export function Nav({ links, isCollapsed }: NavProps) {
  const pathname = usePathname()

  return (
    <div data-collapsed={isCollapsed} className="group flex flex-col gap-4 py-2 data-[collapsed=true]:py-2">
      {links.map((link, index) =>
        isCollapsed ? (
          <Button
            key={index}
            variant={link.variant}
            size="icon"
            className={cn(
              "h-9 w-9",
              link.variant === "default" &&
                "dark:bg-muted dark:text-muted-foreground dark:hover:bg-muted dark:hover:text-white",
              pathname === link.href
                ? "bg-[#3F2869] text-[#F0C14B]"
                : "text-white hover:bg-[#4F3580] hover:text-[#F0C14B]", // Changed from default to white for visibility
            )}
            asChild
          >
            <Link href={link.href}>
              <link.icon className="h-4 w-4" />
              <span className="sr-only">{link.title}</span>
              {link.label && (
                <span className="absolute right-1 top-1 flex h-3 w-3 items-center justify-center">
                  <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-[#F0C14B] opacity-75"></span>
                  <span className="relative inline-flex h-2 w-2 rounded-full bg-[#F0C14B]"></span>
                </span>
              )}
            </Link>
          </Button>
        ) : (
          <Button
            key={index}
            variant={link.variant}
            size="sm"
            className={cn(
              "justify-start",
              link.variant === "default" &&
                "dark:bg-muted dark:text-muted-foreground dark:hover:bg-muted dark:hover:text-white",
              pathname === link.href ? "bg-[#141414] text-white" : "text-white hover:bg-[#141414] hover:text-white", // Changed from default to white for visibility
            )}
            asChild
          >
            <Link href={link.href}>
              <link.icon className="mr-2 h-4 w-4" />
              {link.title}
              {link.label && (
                <Badge variant="default" className="ml-auto bg-[#F0C14B] text-[#1A0F2B] hover:bg-[#F0C14B]">
                  {link.label}
                </Badge>
              )}
            </Link>
          </Button>
        ),
      )}
    </div>
  )
}

export function AppSidebar() {
  return (
    <Sidebar collapsible="offcanvas" className="border-r border-[#8A2BE2] bg-[#0B0A11]">
      <div className="flex h-full flex-col">
        <div className="p-4">
          <div className="flex h-14 items-center justify-center px-4">
            {/* Logo section - only keep the logo, remove text */}
            <Link href="/" className="flex items-center">
              <div className="relative h-10 w-10 overflow-hidden rounded-full border-2 border-[#8A2BE2]">
                <Image src="/esports-logo.png" alt="EsportGate" width={40} height={40} className="object-cover" />
              </div>
            </Link>
          </div>
        </div>
        <ScrollArea className="flex-1 overflow-auto">
          <div className="px-4 py-2">
            <h2 className="mb-2 px-4 text-xs font-semibold uppercase tracking-tight text-gray-400">Discover</h2>
            <Nav
              isCollapsed={false}
              links={[
                {
                  title: "Support",
                  icon: HelpCircle,
                  variant: "ghost",
                  href: "/support",
                },
              ]}
            />
            <h2 className="mb-2 mt-6 px-4 text-xs font-semibold uppercase tracking-tight text-gray-400">
              Your Activity
            </h2>
            <Nav
              isCollapsed={false}
              links={[
                {
                  title: "Profile",
                  icon: Settings,
                  variant: "ghost",
                  href: "/profile",
                },
                {
                  title: "Games",
                  icon: Gamepad2,
                  variant: "ghost",
                  href: "/games",
                },
                {
                  title: "Trending",
                  icon: Flame,
                  variant: "ghost",
                  href: "/trending",
                },
                {
                  title: "Live Now",
                  icon: Zap,
                  variant: "ghost",
                  href: "/live",
                  label: "12",
                },
              ]}
            />
          </div>
        </ScrollArea>
        <div className="mt-auto border-t border-[#4F3580] p-4">
          <div className="flex items-center gap-4 px-4">
            <div className="cursor-pointer">
              <Avatar>
                <AvatarImage src="/team-victory.png" />
                <AvatarFallback className="bg-[#141414] text-white">NX</AvatarFallback>
              </Avatar>
            </div>
            <div className="flex flex-1 flex-col">
              <Link href="/profile" className="text-sm font-medium text-white hover:underline">
                NexusXtreme
              </Link>
              <span className="text-xs text-gray-400">Elite Player</span>
            </div>
            <Button variant="ghost" size="icon" className="text-white hover:text-[#F0C14B]">
              <LogOut className="h-4 w-4" />
              <span className="sr-only">Log out</span>
            </Button>
          </div>
        </div>
      </div>
    </Sidebar>
  )
}

export function MobileSidebar() {
  return (
    <Sheet>
      <SheetTrigger asChild>
        <Button variant="outline" size="icon" className="md:hidden">
          <Menu className="h-5 w-5" />
          <span className="sr-only">Toggle Menu</span>
        </Button>
      </SheetTrigger>
      <SheetContent side="left" className="border-r border-[#4F3580] bg-[#1A0F2B] p-0">
        <AppSidebar />
      </SheetContent>
    </Sheet>
  )
}
