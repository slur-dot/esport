import Link from "next/link"
import {
  Play,
  ChevronRight,
  Clock,
  Eye,
  Heart,
  Search,
  Filter,
  ShoppingCart,
  Bookmark,
  Share2,
  ThumbsUp,
  MessageSquare,
  Gamepad2,
  Trophy,
  HelpCircle,
} from "lucide-react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Badge } from "@/components/ui/badge"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Card, CardContent, CardFooter } from "@/components/ui/card"
import { AppSidebar } from "@/components/app-sidebar"
import { SidebarProvider, SidebarTrigger } from "@/components/ui/sidebar"
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuTrigger } from "@/components/ui/dropdown-menu"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"

export default function StreamingPage() {
  return (
    <SidebarProvider>
      <div className="relative flex min-h-screen bg-[#1A0F2B]">
        {/* Blur overlay and Coming Soon banner */}
        <div className="pointer-events-none absolute inset-0 z-20 flex items-center justify-center">
          <div className="text-center">
            <div className="mx-auto w-full max-w-5xl px-6">
              <div className="text-5xl md:text-7xl font-extrabold tracking-widest text-white drop-shadow-[0_0_20px_rgba(240,193,75,0.35)]">
                COMING SOON
              </div>
              <p className="mt-4 text-lg md:text-2xl text-[#F0C14B] opacity-90">Live streaming is launching shortly. Stay tuned!</p>
            </div>
          </div>
        </div>

        <AppSidebar />
        <main className="flex-1 overflow-auto blur-sm select-none pointer-events-none">
          {/* Top Navigation Bar */}
          <header className="sticky top-0 z-10 flex h-16 items-center justify-between border-b border-[#4F3580] bg-[#1A0F2B]/95 px-4 backdrop-blur">
            <div className="flex items-center gap-4">
              <SidebarTrigger className="text-[#F0C14B]" />
              <h1 className="text-xl font-bold text-white">STREAMING</h1>
            </div>
            <div className="flex items-center gap-4">
              <div className="relative hidden md:block">
                <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-gray-400" />
                <Input
                  placeholder="Search streams and content..."
                  className="w-64 rounded-full border-[#4F3580] bg-[#2D1B4A] pl-10 text-white placeholder:text-gray-400 focus:border-[#F0C14B] focus:ring-[#F0C14B]"
                />
              </div>
              <Link href="/support">
                <Button
                  variant="outline"
                  className="border-[#4F3580] bg-[#2D1B4A] text-white hover:bg-[#3F2869] hover:text-[#F0C14B]"
                >
                  <HelpCircle className="mr-2 h-4 w-4" />
                  Support
                </Button>
              </Link>
              <Link href="/store">
                <Button
                  variant="outline"
                  className="border-[#4F3580] bg-[#2D1B4A] text-white hover:bg-[#3F2869] hover:text-[#F0C14B]"
                >
                  <ShoppingCart className="mr-2 h-4 w-4" />
                  Store
                </Button>
              </Link>
              <Button
                variant="outline"
                className="border-[#4F3580] bg-[#2D1B4A] text-white hover:bg-[#3F2869] hover:text-[#F0C14B]"
              >
                <Filter className="mr-2 h-4 w-4" />
                Filter
              </Button>
            </div>
          </header>

          {/* Hero Section - Featured Stream */}
          <section className="relative bg-gradient-to-br from-[#1A0F2B] via-[#2D1B4A] to-[#3F2869]">
            <div className="absolute inset-0 z-0 overflow-hidden">
              <div className="absolute -left-20 top-20 h-40 w-40 rounded-full bg-[#F0C14B]/10 blur-3xl"></div>
              <div className="absolute right-20 top-10 h-60 w-60 rounded-full bg-[#F0C14B]/5 blur-3xl"></div>
              <div className="absolute bottom-10 right-40 h-40 w-40 rounded-full bg-[#F0C14B]/10 blur-3xl"></div>
            </div>

            <div className="container relative z-10 mx-auto px-4 py-8">
              <div className="mb-6 flex items-center justify-between">
                <h2 className="text-2xl font-bold text-white">Featured Stream</h2>
                <Button
                  variant="outline"
                  className="border-[#4F3580] bg-transparent text-white hover:border-[#F0C14B] hover:bg-[#3F2869] hover:text-[#F0C14B]"
                >
                  View All
                  <ChevronRight className="ml-2 h-4 w-4" />
                </Button>
              </div>

              <div className="overflow-hidden rounded-xl border border-[#4F3580] bg-[#1A0F2B] shadow-lg transition-all duration-300 hover:border-[#F0C14B] hover:shadow-[0_0_20px_rgba(240,193,75,0.2)]">
                <div className="relative aspect-video w-full bg-[#0A0514]">
                  {/* Placeholder for stream thumbnail */}
                  <div className="absolute inset-0 flex items-center justify-center">
                    <div className="flex h-20 w-20 items-center justify-center rounded-full bg-[#F0C14B]/20 backdrop-blur-sm transition-transform hover:scale-110">
                      <Play className="h-10 w-10 text-[#F0C14B]" />
                    </div>
                  </div>
                  <div className="absolute bottom-4 left-4 flex items-center gap-2">
                    <Badge className="bg-red-600 text-white">LIVE</Badge>
                    <Badge className="bg-[#1A0F2B]/80 text-white backdrop-blur-sm">12.4K viewers</Badge>
                  </div>
                  <div className="absolute right-4 top-4">
                    <Badge className="bg-[#1A0F2B]/80 text-white backdrop-blur-sm">Featured</Badge>
                  </div>
                </div>

                <div className="p-4">
                  <div className="flex items-start justify-between">
                    <div className="flex items-start gap-3">
                      <Avatar className="h-12 w-12 border-2 border-[#F0C14B]">
                        <AvatarImage src="/placeholder.svg?height=40&width=40" />
                        <AvatarFallback className="bg-[#3F2869] text-[#F0C14B]">TS</AvatarFallback>
                      </Avatar>
                      <div>
                        <h3 className="text-xl font-bold text-white">Pro League Finals - Team Alpha vs Team Omega</h3>
                        <div className="flex items-center gap-2 text-sm text-gray-300">
                          <span className="font-medium text-[#F0C14B]">TopStreamer</span>
                          <span>•</span>
                          <span>League of Legends</span>
                          <span>•</span>
                          <div className="flex items-center gap-1">
                            <Eye className="h-3 w-3" />
                            <span>12,432</span>
                          </div>
                        </div>
                      </div>
                    </div>
                    <div className="flex gap-2">
                      <Button
                        variant="outline"
                        size="sm"
                        className="border-[#4F3580] bg-[#2D1B4A] text-white hover:bg-[#3F2869] hover:text-[#F0C14B]"
                      >
                        <Bookmark className="h-4 w-4" />
                      </Button>
                      <Button className="bg-[#F0C14B] text-[#1A0F2B] hover:bg-[#FFD166]">
                        <Heart className="mr-2 h-4 w-4" />
                        Follow
                      </Button>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </section>

          {/* Main Content Tabs */}
          <section className="py-8">
            <div className="container mx-auto px-4">
              <Tabs defaultValue="highlights" className="w-full">
                <TabsList className="mb-8 grid w-full grid-cols-4 bg-[#2D1B4A]">
                  <TabsTrigger
                    value="highlights"
                    className="data-[state=active]:bg-[#3F2869] data-[state=active]:text-[#F0C14B] data-[state=active]:shadow-none"
                  >
                    Highlights
                  </TabsTrigger>
                  <TabsTrigger
                    value="streams"
                    className="data-[state=active]:bg-[#3F2869] data-[state=active]:text-[#F0C14B] data-[state=active]:shadow-none"
                  >
                    Live Streams
                  </TabsTrigger>
                  <TabsTrigger
                    value="clips"
                    className="data-[state=active]:bg-[#3F2869] data-[state=active]:text-[#F0C14B] data-[state=active]:shadow-none"
                  >
                    Clips
                  </TabsTrigger>
                  <TabsTrigger
                    value="channels"
                    className="data-[state=active]:bg-[#3F2869] data-[state=active]:text-[#F0C14B] data-[state=active]:shadow-none"
                  >
                    Channels
                  </TabsTrigger>
                </TabsList>

                {/* Highlights Tab */}
                <TabsContent value="highlights" className="mt-0">
                  <div className="mb-6 flex items-center justify-between">
                    <h2 className="text-2xl font-bold text-white">
                      Top Highlights
                      <div className="mt-1 h-1 w-16 bg-[#F0C14B]"></div>
                    </h2>
                    <div className="flex items-center gap-2">
                      <DropdownMenu>
                        <DropdownMenuTrigger asChild>
                          <Button
                            variant="outline"
                            className="border-[#4F3580] bg-[#2D1B4A] text-white hover:bg-[#3F2869] hover:text-[#F0C14B]"
                          >
                            All Games
                            <ChevronRight className="ml-2 h-4 w-4" />
                          </Button>
                        </DropdownMenuTrigger>
                        <DropdownMenuContent>
                          <DropdownMenuItem>All Games</DropdownMenuItem>
                          <DropdownMenuItem>League of Legends</DropdownMenuItem>
                          <DropdownMenuItem>Fortnite</DropdownMenuItem>
                          <DropdownMenuItem>Apex Legends</DropdownMenuItem>
                          <DropdownMenuItem>Counter-Strike</DropdownMenuItem>
                        </DropdownMenuContent>
                      </DropdownMenu>
                    </div>
                  </div>

                  {/* Highlights Grid */}
                  <div className="grid gap-6 sm:grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-3">
                    {highlights.map((highlight, index) => (
                      <HighlightCard key={index} highlight={highlight} />
                    ))}
                  </div>

                  {/* Tournament Highlights */}
                  <div className="mt-12">
                    <h3 className="mb-6 text-xl font-bold text-white">
                      Tournament Highlights
                      <div className="mt-1 h-1 w-16 bg-[#F0C14B]"></div>
                    </h3>

                    <div className="grid gap-6 md:grid-cols-2">
                      {tournamentHighlights.map((highlight, index) => (
                        <div
                          key={index}
                          className="group overflow-hidden rounded-xl border border-[#4F3580] bg-[#2D1B4A] transition-all duration-300 hover:border-[#F0C14B] hover:shadow-[0_0_20px_rgba(240,193,75,0.2)]"
                        >
                          <div className="relative aspect-video w-full bg-[#0A0514]">
                            {/* Placeholder for highlight thumbnail */}
                            <div className="absolute inset-0 flex items-center justify-center">
                              <div className="flex h-16 w-16 items-center justify-center rounded-full bg-[#F0C14B]/20 backdrop-blur-sm transition-transform group-hover:scale-110">
                                <Play className="h-8 w-8 text-[#F0C14B]" />
                              </div>
                            </div>
                            <div className="absolute bottom-4 left-4 flex items-center gap-2">
                              <Badge className="bg-[#1A0F2B]/80 text-white backdrop-blur-sm">
                                {highlight.duration}
                              </Badge>
                            </div>
                            <div className="absolute right-4 top-4 flex items-center gap-2">
                              <Badge className="bg-[#F0C14B] text-[#1A0F2B]">Tournament</Badge>
                            </div>
                          </div>

                          <div className="p-4">
                            <div className="flex items-start gap-3">
                              <div className="flex h-10 w-10 items-center justify-center rounded-full bg-[#3F2869]">
                                <Trophy className="h-5 w-5 text-[#F0C14B]" />
                              </div>
                              <div>
                                <h3 className="text-lg font-bold text-white group-hover:text-[#F0C14B]">
                                  {highlight.title}
                                </h3>
                                <div className="flex items-center gap-2 text-sm text-gray-300">
                                  <span>{highlight.tournament}</span>
                                  <span>•</span>
                                  <span>{highlight.game}</span>
                                </div>
                              </div>
                            </div>

                            <div className="mt-4 flex items-center justify-between">
                              <div className="flex items-center gap-4">
                                <div className="flex items-center gap-1 text-sm text-gray-300">
                                  <Eye className="h-4 w-4 text-[#F0C14B]" />
                                  <span>{highlight.views}</span>
                                </div>
                                <div className="flex items-center gap-1 text-sm text-gray-300">
                                  <ThumbsUp className="h-4 w-4 text-[#F0C14B]" />
                                  <span>{highlight.likes}</span>
                                </div>
                              </div>
                              <div className="text-sm text-gray-400">{highlight.date}</div>
                            </div>
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                </TabsContent>

                {/* Live Streams Tab */}
                <TabsContent value="streams" className="mt-0">
                  <div className="mb-6 flex items-center justify-between">
                    <h2 className="text-2xl font-bold text-white">
                      Live Now
                      <div className="mt-1 h-1 w-16 bg-[#F0C14B]"></div>
                    </h2>
                    <div className="flex items-center gap-2">
                      <DropdownMenu>
                        <DropdownMenuTrigger asChild>
                          <Button
                            variant="outline"
                            className="border-[#4F3580] bg-[#2D1B4A] text-white hover:bg-[#3F2869] hover:text-[#F0C14B]"
                          >
                            All Games
                            <ChevronRight className="ml-2 h-4 w-4" />
                          </Button>
                        </DropdownMenuTrigger>
                        <DropdownMenuContent>
                          <DropdownMenuItem>All Games</DropdownMenuItem>
                          <DropdownMenuItem>League of Legends</DropdownMenuItem>
                          <DropdownMenuItem>Fortnite</DropdownMenuItem>
                          <DropdownMenuItem>Apex Legends</DropdownMenuItem>
                          <DropdownMenuItem>Counter-Strike</DropdownMenuItem>
                        </DropdownMenuContent>
                      </DropdownMenu>
                      <DropdownMenu>
                        <DropdownMenuTrigger asChild>
                          <Button
                            variant="outline"
                            className="border-[#4F3580] bg-[#2D1B4A] text-white hover:bg-[#3F2869] hover:text-[#F0C14B]"
                          >
                            Most Viewers
                            <ChevronRight className="ml-2 h-4 w-4" />
                          </Button>
                        </DropdownMenuTrigger>
                        <DropdownMenuContent>
                          <DropdownMenuItem>Most Viewers</DropdownMenuItem>
                          <DropdownMenuItem>Recently Started</DropdownMenuItem>
                          <DropdownMenuItem>Trending</DropdownMenuItem>
                          <DropdownMenuItem>Followed Channels</DropdownMenuItem>
                        </DropdownMenuContent>
                      </DropdownMenu>
                    </div>
                  </div>

                  {/* Live Streams Grid */}
                  <div className="grid gap-6 sm:grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-3">
                    {liveStreams.map((stream, index) => (
                      <StreamCard key={index} stream={stream} />
                    ))}
                  </div>

                  {/* Categories Section */}
                  <div className="mt-12">
                    <h3 className="mb-6 text-xl font-bold text-white">
                      Popular Categories
                      <div className="mt-1 h-1 w-16 bg-[#F0C14B]"></div>
                    </h3>

                    <div className="grid gap-4 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-6">
                      {categories.map((category, index) => (
                        <div
                          key={index}
                          className="group overflow-hidden rounded-lg border border-[#4F3580] bg-[#2D1B4A] transition-all duration-300 hover:border-[#F0C14B] hover:shadow-[0_0_15px_rgba(240,193,75,0.2)]"
                        >
                          <div
                            className="relative aspect-square w-full bg-cover bg-center"
                            style={{
                              backgroundImage: `linear-gradient(to bottom, rgba(26, 15, 43, 0.3), rgba(26, 15, 43, 0.8)), ${getCategoryGradient(
                                category.name,
                              )}`,
                            }}
                          >
                            <div className="absolute inset-0 flex flex-col items-center justify-center p-2 text-center">
                              <div className="mb-2 flex h-12 w-12 items-center justify-center rounded-full bg-[#3F2869]/80 backdrop-blur-sm">
                                {getCategoryIcon(category.name)}
                              </div>
                              <h4 className="text-sm font-bold text-white">{category.name}</h4>
                              <p className="mt-1 text-xs text-gray-300">{category.viewers} viewers</p>
                            </div>
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                </TabsContent>

                {/* Clips Tab */}
                <TabsContent value="clips" className="mt-0">
                  <div className="mb-6 flex items-center justify-between">
                    <h2 className="text-2xl font-bold text-white">
                      Popular Clips
                      <div className="mt-1 h-1 w-16 bg-[#F0C14B]"></div>
                    </h2>
                    <div className="flex items-center gap-2">
                      <DropdownMenu>
                        <DropdownMenuTrigger asChild>
                          <Button
                            variant="outline"
                            className="border-[#4F3580] bg-[#2D1B4A] text-white hover:bg-[#3F2869] hover:text-[#F0C14B]"
                          >
                            Today
                            <ChevronRight className="ml-2 h-4 w-4" />
                          </Button>
                        </DropdownMenuTrigger>
                        <DropdownMenuContent>
                          <DropdownMenuItem>Today</DropdownMenuItem>
                          <DropdownMenuItem>This Week</DropdownMenuItem>
                          <DropdownMenuItem>This Month</DropdownMenuItem>
                          <DropdownMenuItem>All Time</DropdownMenuItem>
                        </DropdownMenuContent>
                      </DropdownMenu>
                    </div>
                  </div>

                  {/* Clips Grid */}
                  <div className="grid gap-4 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4">
                    {clips.map((clip, index) => (
                      <div
                        key={index}
                        className="group overflow-hidden rounded-lg border border-[#4F3580] bg-[#2D1B4A] transition-all duration-300 hover:border-[#F0C14B] hover:shadow-[0_0_15px_rgba(240,193,75,0.2)]"
                      >
                        <div className="relative aspect-video w-full bg-[#0A0514]">
                          {/* Placeholder for clip thumbnail */}
                          <div className="absolute inset-0 flex items-center justify-center">
                            <div className="flex h-12 w-12 items-center justify-center rounded-full bg-[#F0C14B]/20 backdrop-blur-sm transition-transform group-hover:scale-110">
                              <Play className="h-6 w-6 text-[#F0C14B]" />
                            </div>
                          </div>
                          <div className="absolute bottom-2 right-2">
                            <Badge className="bg-[#1A0F2B]/80 text-white backdrop-blur-sm">{clip.duration}</Badge>
                          </div>
                        </div>

                        <div className="p-3">
                          <h4 className="mb-1 line-clamp-1 text-sm font-medium text-white group-hover:text-[#F0C14B]">
                            {clip.title}
                          </h4>
                          <div className="flex items-center justify-between">
                            <div className="flex items-center gap-1">
                              <Avatar className="h-5 w-5">
                                <AvatarFallback className="bg-[#3F2869] text-[#F0C14B] text-xs">
                                  {clip.creator.charAt(0)}
                                </AvatarFallback>
                              </Avatar>
                              <span className="text-xs text-gray-400">{clip.creator}</span>
                            </div>
                            <div className="flex items-center gap-1 text-xs text-gray-400">
                              <Eye className="h-3 w-3" />
                              <span>{clip.views}</span>
                            </div>
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>

                  {/* Game-specific Clips */}
                  <div className="mt-12">
                    <h3 className="mb-6 text-xl font-bold text-white">
                      Game-specific Clips
                      <div className="mt-1 h-1 w-16 bg-[#F0C14B]"></div>
                    </h3>

                    <Tabs defaultValue="lol" className="w-full">
                      <TabsList className="mb-6 bg-[#1A0F2B]">
                        <TabsTrigger
                          value="lol"
                          className="data-[state=active]:bg-[#3F2869] data-[state=active]:text-[#F0C14B] data-[state=active]:shadow-none"
                        >
                          League of Legends
                        </TabsTrigger>
                        <TabsTrigger
                          value="fortnite"
                          className="data-[state=active]:bg-[#3F2869] data-[state=active]:text-[#F0C14B] data-[state=active]:shadow-none"
                        >
                          Fortnite
                        </TabsTrigger>
                        <TabsTrigger
                          value="apex"
                          className="data-[state=active]:bg-[#3F2869] data-[state=active]:text-[#F0C14B] data-[state=active]:shadow-none"
                        >
                          Apex Legends
                        </TabsTrigger>
                        <TabsTrigger
                          value="cs"
                          className="data-[state=active]:bg-[#3F2869] data-[state=active]:text-[#F0C14B] data-[state=active]:shadow-none"
                        >
                          Counter-Strike
                        </TabsTrigger>
                      </TabsList>

                      <TabsContent value="lol" className="mt-0">
                        <div className="grid gap-4 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4">
                          {gameClips
                            .filter((clip) => clip.game === "League of Legends")
                            .map((clip, index) => (
                              <div
                                key={index}
                                className="group overflow-hidden rounded-lg border border-[#4F3580] bg-[#2D1B4A] transition-all duration-300 hover:border-[#F0C14B] hover:shadow-[0_0_15px_rgba(240,193,75,0.2)]"
                              >
                                <div className="relative aspect-video w-full bg-[#0A0514]">
                                  <div className="absolute inset-0 flex items-center justify-center">
                                    <div className="flex h-12 w-12 items-center justify-center rounded-full bg-[#F0C14B]/20 backdrop-blur-sm transition-transform group-hover:scale-110">
                                      <Play className="h-6 w-6 text-[#F0C14B]" />
                                    </div>
                                  </div>
                                  <div className="absolute bottom-2 right-2">
                                    <Badge className="bg-[#1A0F2B]/80 text-white backdrop-blur-sm">
                                      {clip.duration}
                                    </Badge>
                                  </div>
                                </div>

                                <div className="p-3">
                                  <h4 className="mb-1 line-clamp-1 text-sm font-medium text-white group-hover:text-[#F0C14B]">
                                    {clip.title}
                                  </h4>
                                  <div className="flex items-center justify-between">
                                    <div className="flex items-center gap-1">
                                      <Avatar className="h-5 w-5">
                                        <AvatarFallback className="bg-[#3F2869] text-[#F0C14B] text-xs">
                                          {clip.creator.charAt(0)}
                                        </AvatarFallback>
                                      </Avatar>
                                      <span className="text-xs text-gray-400">{clip.creator}</span>
                                    </div>
                                    <div className="flex items-center gap-1 text-xs text-gray-400">
                                      <Eye className="h-3 w-3" />
                                      <span>{clip.views}</span>
                                    </div>
                                  </div>
                                </div>
                              </div>
                            ))}
                        </div>
                      </TabsContent>

                      <TabsContent value="fortnite" className="mt-0">
                        <div className="grid gap-4 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4">
                          {gameClips
                            .filter((clip) => clip.game === "Fortnite")
                            .map((clip, index) => (
                              <div
                                key={index}
                                className="group overflow-hidden rounded-lg border border-[#4F3580] bg-[#2D1B4A] transition-all duration-300 hover:border-[#F0C14B] hover:shadow-[0_0_15px_rgba(240,193,75,0.2)]"
                              >
                                <div className="relative aspect-video w-full bg-[#0A0514]">
                                  <div className="absolute inset-0 flex items-center justify-center">
                                    <div className="flex h-12 w-12 items-center justify-center rounded-full bg-[#F0C14B]/20 backdrop-blur-sm transition-transform group-hover:scale-110">
                                      <Play className="h-6 w-6 text-[#F0C14B]" />
                                    </div>
                                  </div>
                                  <div className="absolute bottom-2 right-2">
                                    <Badge className="bg-[#1A0F2B]/80 text-white backdrop-blur-sm">
                                      {clip.duration}
                                    </Badge>
                                  </div>
                                </div>

                                <div className="p-3">
                                  <h4 className="mb-1 line-clamp-1 text-sm font-medium text-white group-hover:text-[#F0C14B]">
                                    {clip.title}
                                  </h4>
                                  <div className="flex items-center justify-between">
                                    <div className="flex items-center gap-1">
                                      <Avatar className="h-5 w-5">
                                        <AvatarFallback className="bg-[#3F2869] text-[#F0C14B] text-xs">
                                          {clip.creator.charAt(0)}
                                        </AvatarFallback>
                                      </Avatar>
                                      <span className="text-xs text-gray-400">{clip.creator}</span>
                                    </div>
                                    <div className="flex items-center gap-1 text-xs text-gray-400">
                                      <Eye className="h-3 w-3" />
                                      <span>{clip.views}</span>
                                    </div>
                                  </div>
                                </div>
                              </div>
                            ))}
                        </div>
                      </TabsContent>

                      <TabsContent value="apex" className="mt-0">
                        <div className="grid gap-4 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4">
                          {gameClips
                            .filter((clip) => clip.game === "Apex Legends")
                            .map((clip, index) => (
                              <div
                                key={index}
                                className="group overflow-hidden rounded-lg border border-[#4F3580] bg-[#2D1B4A] transition-all duration-300 hover:border-[#F0C14B] hover:shadow-[0_0_15px_rgba(240,193,75,0.2)]"
                              >
                                <div className="relative aspect-video w-full bg-[#0A0514]">
                                  <div className="absolute inset-0 flex items-center justify-center">
                                    <div className="flex h-12 w-12 items-center justify-center rounded-full bg-[#F0C14B]/20 backdrop-blur-sm transition-transform group-hover:scale-110">
                                      <Play className="h-6 w-6 text-[#F0C14B]" />
                                    </div>
                                  </div>
                                  <div className="absolute bottom-2 right-2">
                                    <Badge className="bg-[#1A0F2B]/80 text-white backdrop-blur-sm">
                                      {clip.duration}
                                    </Badge>
                                  </div>
                                </div>

                                <div className="p-3">
                                  <h4 className="mb-1 line-clamp-1 text-sm font-medium text-white group-hover:text-[#F0C14B]">
                                    {clip.title}
                                  </h4>
                                  <div className="flex items-center justify-between">
                                    <div className="flex items-center gap-1">
                                      <Avatar className="h-5 w-5">
                                        <AvatarFallback className="bg-[#3F2869] text-[#F0C14B] text-xs">
                                          {clip.creator.charAt(0)}
                                        </AvatarFallback>
                                      </Avatar>
                                      <span className="text-xs text-gray-400">{clip.creator}</span>
                                    </div>
                                    <div className="flex items-center gap-1 text-xs text-gray-400">
                                      <Eye className="h-3 w-3" />
                                      <span>{clip.views}</span>
                                    </div>
                                  </div>
                                </div>
                              </div>
                            ))}
                        </div>
                      </TabsContent>

                      <TabsContent value="cs" className="mt-0">
                        <div className="grid gap-4 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4">
                          {gameClips
                            .filter((clip) => clip.game === "Counter-Strike")
                            .map((clip, index) => (
                              <div
                                key={index}
                                className="group overflow-hidden rounded-lg border border-[#4F3580] bg-[#2D1B4A] transition-all duration-300 hover:border-[#F0C14B] hover:shadow-[0_0_15px_rgba(240,193,75,0.2)]"
                              >
                                <div className="relative aspect-video w-full bg-[#0A0514]">
                                  <div className="absolute inset-0 flex items-center justify-center">
                                    <div className="flex h-12 w-12 items-center justify-center rounded-full bg-[#F0C14B]/20 backdrop-blur-sm transition-transform group-hover:scale-110">
                                      <Play className="h-6 w-6 text-[#F0C14B]" />
                                    </div>
                                  </div>
                                  <div className="absolute bottom-2 right-2">
                                    <Badge className="bg-[#1A0F2B]/80 text-white backdrop-blur-sm">
                                      {clip.duration}
                                    </Badge>
                                  </div>
                                </div>

                                <div className="p-3">
                                  <h4 className="mb-1 line-clamp-1 text-sm font-medium text-white group-hover:text-[#F0C14B]">
                                    {clip.title}
                                  </h4>
                                  <div className="flex items-center justify-between">
                                    <div className="flex items-center gap-1">
                                      <Avatar className="h-5 w-5">
                                        <AvatarFallback className="bg-[#3F2869] text-[#F0C14B] text-xs">
                                          {clip.creator.charAt(0)}
                                        </AvatarFallback>
                                      </Avatar>
                                      <span className="text-xs text-gray-400">{clip.creator}</span>
                                    </div>
                                    <div className="flex items-center gap-1 text-xs text-gray-400">
                                      <Eye className="h-3 w-3" />
                                      <span>{clip.views}</span>
                                    </div>
                                  </div>
                                </div>
                              </div>
                            ))}
                        </div>
                      </TabsContent>
                    </Tabs>
                  </div>
                </TabsContent>

                {/* Channels Tab */}
                <TabsContent value="channels" className="mt-0">
                  <div className="mb-6 flex items-center justify-between">
                    <h2 className="text-2xl font-bold text-white">
                      Recommended Channels
                      <div className="mt-1 h-1 w-16 bg-[#F0C14B]"></div>
                    </h2>
                    <Button className="bg-[#F0C14B] text-[#1A0F2B] hover:bg-[#FFD166]">
                      <Heart className="mr-2 h-4 w-4" />
                      Following
                    </Button>
                  </div>

                  {/* Channels Grid */}
                  <div className="grid gap-4 md:grid-cols-2">
                    {channels.map((channel, index) => (
                      <div
                        key={index}
                        className="group flex items-center justify-between rounded-xl border border-[#4F3580] bg-[#2D1B4A] p-4 transition-all duration-300 hover:border-[#F0C14B] hover:shadow-[0_0_15px_rgba(240,193,75,0.2)]"
                      >
                        <div className="flex items-center gap-4">
                          <Avatar className="h-14 w-14 border-2 border-[#4F3580] group-hover:border-[#F0C14B]">
                            <AvatarFallback className="bg-[#3F2869] text-[#F0C14B]">
                              {channel.name.charAt(0)}
                            </AvatarFallback>
                          </Avatar>
                          <div>
                            <h3 className="text-lg font-bold text-white group-hover:text-[#F0C14B]">{channel.name}</h3>
                            <div className="flex items-center gap-2 text-sm text-gray-300">
                              <span>{channel.game}</span>
                              <span>•</span>
                              <div className="flex items-center gap-1">
                                <Heart className="h-3 w-3 fill-[#F0C14B] text-[#F0C14B]" />
                                <span>{channel.followers}</span>
                              </div>
                            </div>
                          </div>
                        </div>
                        <div className="flex items-center gap-3">
                          {channel.isLive && (
                            <Badge className="bg-red-600 text-white">
                              <div className="mr-1 h-2 w-2 animate-pulse rounded-full bg-white"></div>
                              LIVE
                            </Badge>
                          )}
                          <Button
                            variant="outline"
                            size="sm"
                            className="border-[#4F3580] bg-[#1A0F2B] text-white hover:border-[#F0C14B] hover:bg-[#3F2869] hover:text-[#F0C14B]"
                          >
                            Follow
                          </Button>
                        </div>
                      </div>
                    ))}
                  </div>

                  {/* Official Channels */}
                  <div className="mt-12">
                    <h3 className="mb-6 text-xl font-bold text-white">
                      Official Game Channels
                      <div className="mt-1 h-1 w-16 bg-[#F0C14B]"></div>
                    </h3>

                    <div className="grid gap-4 md:grid-cols-2">
                      {officialChannels.map((channel, index) => (
                        <div
                          key={index}
                          className="group flex items-center justify-between rounded-xl border border-[#4F3580] bg-[#2D1B4A] p-4 transition-all duration-300 hover:border-[#F0C14B] hover:shadow-[0_0_15px_rgba(240,193,75,0.2)]"
                        >
                          <div className="flex items-center gap-4">
                            <div className="relative">
                              <Avatar className="h-14 w-14 border-2 border-[#4F3580] group-hover:border-[#F0C14B]">
                                <AvatarFallback className="bg-[#3F2869] text-[#F0C14B]">
                                  {channel.name.charAt(0)}
                                </AvatarFallback>
                              </Avatar>
                              <div className="absolute -right-1 -top-1 flex h-5 w-5 items-center justify-center rounded-full bg-[#F0C14B] text-[#1A0F2B]">
                                <svg
                                  xmlns="http://www.w3.org/2000/svg"
                                  viewBox="0 0 24 24"
                                  fill="none"
                                  stroke="currentColor"
                                  strokeWidth="3"
                                  strokeLinecap="round"
                                  strokeLinejoin="round"
                                  className="h-3 w-3"
                                >
                                  <polyline points="20 6 9 17 4 12"></polyline>
                                </svg>
                              </div>
                            </div>
                            <div>
                              <h3 className="text-lg font-bold text-white group-hover:text-[#F0C14B]">
                                {channel.name}
                              </h3>
                              <div className="flex items-center gap-2 text-sm text-gray-300">
                                <span>{channel.game}</span>
                                <span>•</span>
                                <Badge className="bg-[#3F2869] text-white">Official</Badge>
                              </div>
                            </div>
                          </div>
                          <div className="flex items-center gap-3">
                            {channel.isLive && (
                              <Badge className="bg-red-600 text-white">
                                <div className="mr-1 h-2 w-2 animate-pulse rounded-full bg-white"></div>
                                LIVE
                              </Badge>
                            )}
                            <Button
                              variant="outline"
                              size="sm"
                              className="border-[#4F3580] bg-[#1A0F2B] text-white hover:border-[#F0C14B] hover:bg-[#3F2869] hover:text-[#F0C14B]"
                            >
                              Follow
                            </Button>
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                </TabsContent>
              </Tabs>
            </div>
          </section>
        </main>
      </div>
    </SidebarProvider>
  )
}

// Highlight Card Component
function HighlightCard({ highlight }) {
  // Get game-specific styling
  const getGameStyle = (game) => {
    switch (game) {
      case "League of Legends":
        return {
          gradient: "linear-gradient(135deg, #0A323C 0%, #091428 100%)",
          accent: "#0AC8B9",
        }
      case "Fortnite":
        return {
          gradient: "linear-gradient(135deg, #5B4534 0%, #2A2A2A 100%)",
          accent: "#E98D4B",
        }
      case "Apex Legends":
        return {
          gradient: "linear-gradient(135deg, #A31C1C 0%, #3A0808 100%)",
          accent: "#DA292A",
        }
      case "Counter-Strike":
        return {
          gradient: "linear-gradient(135deg, #1E2B3A 0%, #0D1117 100%)",
          accent: "#F5D563",
        }
      case "Valorant":
        return {
          gradient: "linear-gradient(135deg, #BD3944 0%, #53212B 100%)",
          accent: "#FF4655",
        }
      case "Rocket League":
        return {
          gradient: "linear-gradient(135deg, #006AB5 0%, #002A4A 100%)",
          accent: "#0095DE",
        }
      default:
        return {
          gradient: "linear-gradient(135deg, #3F2869 0%, #1A0F2B 100%)",
          accent: "#F0C14B",
        }
    }
  }

  const gameStyle = getGameStyle(highlight.game)

  return (
    <Card className="group overflow-hidden border-[#4F3580] bg-[#2D1B4A] transition-all duration-300 hover:border-[#F0C14B] hover:shadow-[0_0_20px_rgba(240,193,75,0.3)]">
      <div
        className="relative aspect-video w-full bg-cover bg-center"
        style={{
          backgroundImage: gameStyle.gradient,
        }}
      >
        {/* Play button overlay */}
        <div className="absolute inset-0 flex items-center justify-center">
          <div className="flex h-16 w-16 items-center justify-center rounded-full bg-[#F0C14B]/20 backdrop-blur-sm transition-transform group-hover:scale-110">
            <Play className="h-8 w-8 text-[#F0C14B]" />
          </div>
        </div>

        {/* Duration badge */}
        <div className="absolute bottom-4 right-4">
          <Badge className="bg-[#1A0F2B]/80 text-white backdrop-blur-sm">{highlight.duration}</Badge>
        </div>

        {/* Game badge */}
        <div className="absolute left-4 top-4">
          <Badge
            className="border border-white/10 bg-[#1A0F2B]/80 text-white backdrop-blur-sm"
            style={{ color: gameStyle.accent }}
          >
            {highlight.game}
          </Badge>
        </div>
      </div>

      <CardContent className="p-4">
        <h3 className="mb-2 text-lg font-bold text-white group-hover:text-[#F0C14B] transition-colors">
          {highlight.title}
        </h3>
        <div className="mb-3 flex items-center gap-2">
          <Avatar className="h-6 w-6">
            <AvatarFallback className="bg-[#3F2869] text-[#F0C14B] text-xs">
              {highlight.creator.charAt(0)}
            </AvatarFallback>
          </Avatar>
          <span className="text-sm text-gray-300">{highlight.creator}</span>
        </div>

        <div className="flex items-center justify-between text-sm text-gray-400">
          <div className="flex items-center gap-4">
            <div className="flex items-center gap-1">
              <Eye className="h-4 w-4" />
              <span>{highlight.views}</span>
            </div>
            <div className="flex items-center gap-1">
              <ThumbsUp className="h-4 w-4" />
              <span>{highlight.likes}</span>
            </div>
          </div>
          <div className="flex items-center gap-1">
            <Clock className="h-4 w-4" />
            <span>{highlight.date}</span>
          </div>
        </div>
      </CardContent>

      <CardFooter className="border-t border-[#4F3580] p-4">
        <div className="flex w-full items-center justify-between">
          <Button
            variant="outline"
            size="sm"
            className="border-[#4F3580] bg-transparent text-white hover:border-[#F0C14B] hover:bg-[#3F2869] hover:text-[#F0C14B]"
          >
            <Share2 className="mr-2 h-4 w-4" />
            Share
          </Button>
          <div className="flex gap-2">
            <Button
              variant="outline"
              size="sm"
              className="border-[#4F3580] bg-transparent text-white hover:border-[#F0C14B] hover:bg-[#3F2869] hover:text-[#F0C14B]"
            >
              <MessageSquare className="h-4 w-4" />
            </Button>
            <Button
              variant="outline"
              size="sm"
              className="border-[#4F3580] bg-transparent text-white hover:border-[#F0C14B] hover:bg-[#3F2869] hover:text-[#F0C14B]"
            >
              <Bookmark className="h-4 w-4" />
            </Button>
          </div>
        </div>
      </CardFooter>
    </Card>
  )
}

// Stream Card Component
function StreamCard({ stream }) {
  return (
    <Card className="group overflow-hidden border-[#4F3580] bg-[#2D1B4A] transition-all duration-300 hover:border-[#F0C14B] hover:shadow-[0_0_20px_rgba(240,193,75,0.3)]">
      <div className="relative aspect-video w-full bg-[#0A0514]">
        {/* Placeholder for stream thumbnail */}
        <div className="absolute inset-0 flex items-center justify-center">
          <div className="flex h-16 w-16 items-center justify-center rounded-full bg-[#F0C14B]/20 backdrop-blur-sm transition-transform group-hover:scale-110">
            <Play className="h-8 w-8 text-[#F0C14B]" />
          </div>
        </div>

        {/* Live badge */}
        <div className="absolute bottom-4 left-4 flex items-center gap-2">
          <Badge className="bg-red-600 text-white">
            <div className="mr-1 h-2 w-2 animate-pulse rounded-full bg-white"></div>
            LIVE
          </Badge>
          <Badge className="bg-[#1A0F2B]/80 text-white backdrop-blur-sm">{stream.viewers} viewers</Badge>
        </div>
      </div>

      <CardContent className="p-4">
        <div className="flex items-start gap-3">
          <Avatar className="h-10 w-10 border-2 border-[#4F3580] group-hover:border-[#F0C14B]">
            <AvatarFallback className="bg-[#3F2869] text-[#F0C14B]">{stream.streamer.charAt(0)}</AvatarFallback>
          </Avatar>
          <div>
            <h3 className="text-lg font-bold text-white group-hover:text-[#F0C14B] transition-colors">
              {stream.title}
            </h3>
            <div className="flex items-center gap-2 text-sm text-gray-300">
              <span>{stream.streamer}</span>
              <span>•</span>
              <span>{stream.game}</span>
            </div>
          </div>
        </div>

        <div className="mt-3 flex flex-wrap gap-2">
          {stream.tags.map((tag, i) => (
            <Badge key={i} className="bg-[#3F2869] text-white hover:bg-[#4F3580]" variant="secondary">
              {tag}
            </Badge>
          ))}
        </div>
      </CardContent>

      <CardFooter className="border-t border-[#4F3580] p-4">
        <div className="flex w-full items-center justify-between">
          <div className="text-sm text-gray-400">Started {stream.startedAt}</div>
          <Button size="sm" className="bg-[#3F2869] text-[#F0C14B] hover:bg-[#4F3580]">
            Watch Now
          </Button>
        </div>
      </CardFooter>
    </Card>
  )
}

// Helper function to get category icon
function getCategoryIcon(category) {
  switch (category) {
    case "League of Legends":
      return (
        <svg
          xmlns="http://www.w3.org/2000/svg"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
          className="h-6 w-6 text-[#0AC8B9]"
        >
          <path d="M12 2L2 7l10 5 10-5-10-5zM2 17l10 5 10-5M2 12l10 5 10-5"></path>
        </svg>
      )
    case "Fortnite":
      return (
        <svg
          xmlns="http://www.w3.org/2000/svg"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
          className="h-6 w-6 text-[#E98D4B]"
        >
          <polygon points="13 2 3 14 12 14 11 22 21 10 12 10 13 2"></polygon>
        </svg>
      )
    case "Apex Legends":
      return (
        <svg
          xmlns="http://www.w3.org/2000/svg"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
          className="h-6 w-6 text-[#DA292A]"
        >
          <polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2"></polygon>
        </svg>
      )
    case "Counter-Strike":
      return (
        <svg
          xmlns="http://www.w3.org/2000/svg"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
          className="h-6 w-6 text-[#F5D563]"
        >
          <path d="M18 8a6 6 0 0 1-7.743 5.743L10 14l-1 1v2l-2 1 1-2v-2l-1-1H6a6 6 0 1 1 12-4Z"></path>
          <path d="M18 2v6"></path>
          <path d="M22 4h-8"></path>
        </svg>
      )
    case "Valorant":
      return (
        <svg
          xmlns="http://www.w3.org/2000/svg"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
          className="h-6 w-6 text-[#FF4655]"
        >
          <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10"></path>
        </svg>
      )
    case "Just Chatting":
      return <MessageSquare className="h-6 w-6 text-[#F0C14B]" />
    default:
      return <Gamepad2 className="h-6 w-6 text-[#F0C14B]" />
  }
}

// Helper function to get category gradient
function getCategoryGradient(category) {
  switch (category) {
    case "League of Legends":
      return "linear-gradient(135deg, #0A323C 0%, #091428 100%)"
    case "Fortnite":
      return "linear-gradient(135deg, #5B4534 0%, #2A2A2A 100%)"
    case "Apex Legends":
      return "linear-gradient(135deg, #A31C1C 0%, #3A0808 100%)"
    case "Counter-Strike":
      return "linear-gradient(135deg, #1E2B3A 0%, #0D1117 100%)"
    case "Valorant":
      return "linear-gradient(135deg, #BD3944 0%, #53212B 100%)"
    case "Just Chatting":
      return "linear-gradient(135deg, #6441A4 0%, #392E5C 100%)"
    default:
      return "linear-gradient(135deg, #3F2869 0%, #1A0F2B 100%)"
  }
}

// Sample data for highlights
const highlights = [
  {
    title: "Insane 1v5 Clutch in Pro Finals",
    creator: "ProGamer123",
    game: "Counter-Strike",
    views: "245K",
    likes: "18.2K",
    date: "2 days ago",
    duration: "3:24",
  },
  {
    title: "Pentakill in Worlds Championship",
    creator: "LeaguePlayer",
    game: "League of Legends",
    views: "1.2M",
    likes: "87K",
    date: "1 week ago",
    duration: "2:45",
  },
  {
    title: "Impossible No-Scope Victory",
    creator: "FortnitePro",
    game: "Fortnite",
    views: "567K",
    likes: "42K",
    date: "3 days ago",
    duration: "1:58",
  },
  {
    title: "Squad Wipe with Kraber",
    creator: "ApexPredator",
    game: "Apex Legends",
    views: "189K",
    likes: "15.3K",
    date: "5 days ago",
    duration: "2:12",
  },
  {
    title: "Ace with Sheriff Only",
    creator: "ValorantMaster",
    game: "Valorant",
    views: "320K",
    likes: "28.7K",
    date: "1 day ago",
    duration: "1:47",
  },
  {
    title: "Freestyle Aerial Goal Montage",
    creator: "RocketLeagueGod",
    game: "Rocket League",
    views: "98K",
    likes: "8.5K",
    date: "4 days ago",
    duration: "4:32",
  },
]

// Sample data for tournament highlights
const tournamentHighlights = [
  {
    title: "Team Alpha's Comeback Victory",
    tournament: "Summer Championship 2024",
    game: "League of Legends",
    views: "1.5M",
    likes: "124K",
    date: "2 weeks ago",
    duration: "8:45",
  },
  {
    title: "Final Round Clutch Moments",
    tournament: "Pro League Season 12",
    game: "Counter-Strike",
    views: "876K",
    likes: "67K",
    date: "1 month ago",
    duration: "6:23",
  },
  {
    title: "Tournament Winning Play",
    tournament: "Fortnite World Cup",
    game: "Fortnite",
    views: "2.3M",
    likes: "198K",
    date: "3 weeks ago",
    duration: "4:12",
  },
  {
    title: "Best Plays from Grand Finals",
    tournament: "Apex Global Series",
    game: "Apex Legends",
    views: "654K",
    likes: "52K",
    date: "5 days ago",
    duration: "7:19",
  },
]

// Sample data for live streams
const liveStreams = [
  {
    title: "Pro League Finals - Team Alpha vs Team Omega",
    streamer: "TopStreamer",
    game: "League of Legends",
    viewers: "12,432",
    tags: ["Esports", "Tournament", "Finals"],
    startedAt: "2 hours ago",
  },
  {
    title: "Ranked Grind to Radiant",
    streamer: "ValorantPro",
    game: "Valorant",
    viewers: "8,765",
    tags: ["Competitive", "FPS", "Ranked"],
    startedAt: "3 hours ago",
  },
  {
    title: "Battle Royale Solos - Road to Champion",
    streamer: "FortniteKing",
    game: "Fortnite",
    viewers: "5,432",
    tags: ["Battle Royale", "Competitive", "Solos"],
    startedAt: "1 hour ago",
  },
  {
    title: "CSGO Major Qualifiers Watch Party",
    streamer: "CSAnalyst",
    game: "Counter-Strike",
    viewers: "9,876",
    tags: ["Esports", "Watch Party", "Major"],
    startedAt: "4 hours ago",
  },
  {
    title: "Apex Predator Ranked with Squad",
    streamer: "ApexLegend",
    game: "Apex Legends",
    viewers: "7,654",
    tags: ["Ranked", "Squad", "FPS"],
    startedAt: "2 hours ago",
  },
  {
    title: "Casual Friday Game Night",
    streamer: "GamingWithFriends",
    game: "Just Chatting",
    viewers: "3,210",
    tags: ["Casual", "Variety", "Community"],
    startedAt: "5 hours ago",
  },
]

// Sample data for clips
const clips = [
  {
    title: "Perfect Headshot Through Smoke",
    creator: "CSPro",
    views: "124K",
    duration: "0:32",
  },
  {
    title: "Insane Baron Steal",
    creator: "LeagueMaster",
    views: "87K",
    duration: "0:45",
  },
  {
    title: "360 No-Scope Victory",
    creator: "SniperKing",
    views: "156K",
    duration: "0:28",
  },
  {
    title: "Clutch 1v3 in Tournament",
    creator: "ValorantAce",
    views: "92K",
    duration: "0:38",
  },
  {
    title: "Impossible Rocket Shot",
    creator: "RocketPro",
    views: "45K",
    duration: "0:22",
  },
  {
    title: "Squad Wipe with Kraber",
    creator: "ApexSniper",
    views: "78K",
    duration: "0:35",
  },
  {
    title: "Funny Stream Fail Moment",
    creator: "StreamerLOL",
    views: "203K",
    duration: "0:42",
  },
  {
    title: "Epic Endgame Build Battle",
    creator: "FortniteGod",
    views: "112K",
    duration: "0:55",
  },
]

// Sample data for game-specific clips
const gameClips = [
  {
    title: "Pentakill in Pro Match",
    creator: "LeaguePro",
    game: "League of Legends",
    views: "245K",
    duration: "0:48",
  },
  {
    title: "Baron Steal into Ace",
    creator: "JungleMain",
    game: "League of Legends",
    views: "178K",
    duration: "0:52",
  },
  {
    title: "Perfect Yasuo Outplay",
    creator: "MidLaner",
    game: "League of Legends",
    views: "132K",
    duration: "0:38",
  },
  {
    title: "Build Battle Victory",
    creator: "FortniteKing",
    game: "Fortnite",
    views: "189K",
    duration: "0:45",
  },
  {
    title: "Sniper Montage Highlights",
    creator: "SniperGod",
    game: "Fortnite",
    views: "156K",
    duration: "1:05",
  },
  {
    title: "Victory Royale Solo vs Squad",
    creator: "FortniteChamp",
    game: "Fortnite",
    views: "210K",
    duration: "0:58",
  },
  {
    title: "Kraber Squad Wipe",
    creator: "ApexPredator",
    game: "Apex Legends",
    views: "167K",
    duration: "0:32",
  },
  {
    title: "Pathfinder Grapple Play",
    creator: "MovementKing",
    game: "Apex Legends",
    views: "98K",
    duration: "0:28",
  },
  {
    title: "Final Circle 1v3 Clutch",
    creator: "ApexChampion",
    game: "Apex Legends",
    views: "145K",
    duration: "0:42",
  },
  {
    title: "AWP Ace in Pro Match",
    creator: "CSSniper",
    game: "Counter-Strike",
    views: "278K",
    duration: "0:35",
  },
  {
    title: "Pistol Round Clutch",
    creator: "CSVeteran",
    game: "Counter-Strike",
    views: "134K",
    duration: "0:48",
  },
  {
    title: "Smoke Defuse in Major",
    creator: "NinjaDef",
    game: "Counter-Strike",
    views: "198K",
    duration: "0:40",
  },
]

// Sample data for categories
const categories = [
  {
    name: "League of Legends",
    viewers: "245K",
  },
  {
    name: "Fortnite",
    viewers: "189K",
  },
  {
    name: "Apex Legends",
    viewers: "156K",
  },
  {
    name: "Counter-Strike",
    viewers: "178K",
  },
  {
    name: "Valorant",
    viewers: "132K",
  },
  {
    name: "Just Chatting",
    viewers: "320K",
  },
]

// Sample data for channels
const channels = [
  {
    name: "ProGamer123",
    game: "League of Legends",
    followers: "1.2M",
    isLive: true,
  },
  {
    name: "FPSMaster",
    game: "Valorant",
    followers: "876K",
    isLive: true,
  },
  {
    name: "StreamQueen",
    game: "Just Chatting",
    followers: "945K",
    isLive: false,
  },
  {
    name: "ApexPredator",
    game: "Apex Legends",
    followers: "654K",
    isLive: true,
  },
  {
    name: "FortniteKing",
    game: "Fortnite",
    followers: "1.5M",
    isLive: false,
  },
  {
    name: "CSVeteran",
    game: "Counter-Strike",
    followers: "789K",
    isLive: true,
  },
]

// Sample data for official channels
const officialChannels = [
  {
    name: "Riot Games",
    game: "League of Legends",
    followers: "8.5M",
    isLive: true,
  },
  {
    name: "Fortnite Official",
    game: "Fortnite",
    followers: "12.3M",
    isLive: false,
  },
  {
    name: "Apex Legends",
    game: "Apex Legends",
    followers: "5.7M",
    isLive: true,
  },
  {
    name: "CS:GO Official",
    game: "Counter-Strike",
    followers: "4.9M",
    isLive: false,
  },
]
