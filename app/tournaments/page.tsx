"use client";

import { Metadata } from "next"
import {
  Trophy,
  Calendar,
  Medal,
  Filter,
  Search,
  ChevronRight,
  Award,
  Flame,
  Target,
  Gamepad2,
  ChevronDown,
  ShoppingCart,
  HelpCircle,
  Eye,
} from "lucide-react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Badge } from "@/components/ui/badge"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Card, CardContent, CardFooter } from "@/components/ui/card"
import { Progress } from "@/components/ui/progress"
import { AppSidebar } from "@/components/app-sidebar"
import { SidebarProvider, SidebarTrigger, SidebarInset } from "@/components/ui/sidebar"
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuTrigger } from "@/components/ui/dropdown-menu"
import { TournamentRegistrationModal } from "@/components/tournament-registration-modal"
import { TournamentDetailsModal } from "@/components/tournament-details-modal"
import { AlertDialog, AlertDialogAction, AlertDialogCancel, AlertDialogContent, AlertDialogDescription, AlertDialogFooter, AlertDialogHeader, AlertDialogTitle } from "@/components/ui/alert-dialog"
import Link from "next/link"
import { useEffect, useState } from "react"

interface Tournament {
  _id: string;
  name: string;
  game: string;
  gameTitle?: string;  // Add for backend compatibility
  teamType?: string;   // Add for form handling
  date: string;
  prize: string;
  teams: string;
  placement?: string;
  format?: string;
  status?: string;
  registrationDeadline?: string;
  registrationFee?: number;
}

interface TournamentData {
  _id: string;
  tournamentName: string;
  gameTitle: string;
  startDate?: string;
  totalPrizePool?: number;
  maxParticipants?: number;
  teamType?: string;
  bracketType?: string;
  status?: string;
  registrationDeadline?: string;
  registrationFee?: number;
}

export default function TournamentsPage() {
  // State for upcoming tournaments
  const [upcomingTournaments, setUpcomingTournaments] = useState<Tournament[]>([])
  const [loadingUpcoming, setLoadingUpcoming] = useState(true)
  const [errorUpcoming, setErrorUpcoming] = useState("")

  // Check authentication status
  const isUserAuthenticated = () => {
    if (typeof window === 'undefined') return false
    const token = localStorage.getItem("token")
    return !!token
  }

  useEffect(() => {
    async function fetchTournaments() {
      setLoadingUpcoming(true)
      setErrorUpcoming("")
      try {
        console.log("Fetching tournaments...")
        // Use relative path so it works in any environment behind Nginx
        const res = await fetch("/api/tournaments?limit=100")
        const data = await res.json()
        console.log("Tournament API response:", data)
        if (data.success) {
          console.log("Setting tournaments:", data.data)
          // Map the API data to our Tournament interface
          const mappedTournaments: Tournament[] = data.data.map((tournament: TournamentData) => ({
            _id: tournament._id,
            name: tournament.tournamentName,
            game: tournament.gameTitle,
            gameTitle: tournament.gameTitle, // Keep original gameTitle for backend compatibility
            teamType: tournament.teamType,   // Add teamType for proper form handling
            date: tournament.startDate || "TBD",
            prize: tournament.totalPrizePool?.toString() || "0",
            teams: tournament.maxParticipants?.toString() || "0",
            format: tournament.bracketType,
            status: tournament.status,
            registrationDeadline: tournament.registrationDeadline,
            registrationFee: tournament.registrationFee,
          }))
          setUpcomingTournaments(mappedTournaments)
        } else {
          console.error("API returned error:", data.error)
          setErrorUpcoming(data.error || "Failed to load tournaments.")
        }
      } catch (err) {
        console.error("Error fetching tournaments:", err)
        setErrorUpcoming("Failed to load tournaments.")
      } finally {
        setLoadingUpcoming(false)
      }
    }
    fetchTournaments()
  }, [])

  return (
    <SidebarProvider defaultOpen={false}>
      <AppSidebar />
      <SidebarInset className="w-full min-h-screen bg-[#1A0F2B]">
          {/* Top Navigation Bar */}
          <header className="sticky top-0 z-10 flex h-16 items-center justify-between border-b border-[#4F3580] bg-[#1A0F2B]/95 px-4 backdrop-blur">
            <div className="flex items-center gap-4">
              <SidebarTrigger className="text-[#F0C14B]" />
              <h1 className="text-xl font-bold text-white">TOURNAMENTS</h1>
            </div>
            <div className="flex items-center gap-4">
              <div className="relative hidden md:block">
                <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-gray-400" />
                <Input
                  placeholder="Search tournaments..."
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
              {!isUserAuthenticated() && (
                <Link href="/login">
                  <Button className="bg-[#F0C14B] text-[#1A0F2B] hover:bg-[#FFD166]">
                    Sign In
                  </Button>
                </Link>
              )}
              <Button
                variant="outline"
                className="border-[#4F3580] bg-[#2D1B4A] text-white hover:bg-[#3F2869] hover:text-[#F0C14B]"
              >
                <Filter className="mr-2 h-4 w-4" />
                Filter
              </Button>
            </div>
          </header>

          {/* Tournament Hero Section */}
          <section className="relative bg-gradient-to-br from-[#1A0F2B] via-[#2D1B4A] to-[#3F2869] py-12">
            <div className="absolute inset-0 z-0 overflow-hidden">
              <div className="absolute -left-20 top-20 h-40 w-40 rounded-full bg-[#F0C14B]/10 blur-3xl"></div>
              <div className="absolute right-20 top-10 h-60 w-60 rounded-full bg-[#F0C14B]/5 blur-3xl"></div>
              <div className="absolute bottom-10 right-40 h-40 w-40 rounded-full bg-[#F0C14B]/10 blur-3xl"></div>
            </div>
            <div className="relative z-10 w-full px-4">
              <div className="flex flex-col items-center justify-center text-center">
                <div className="mb-4 flex h-20 w-20 items-center justify-center rounded-full bg-[#3F2869]">
                  <Trophy className="h-10 w-10 text-[#F0C14B]" />
                </div>
                <h1 className="mb-4 text-4xl font-extrabold tracking-tight text-white md:text-5xl">
                  YOUR TOURNAMENT <span className="text-[#F0C14B]">JOURNEY</span>
                </h1>
                <p className="mb-8 max-w-2xl text-lg text-gray-300">
                  {isUserAuthenticated() 
                    ? "Track your progress, view past tournaments, and discover new competitions to join."
                    : "Discover exciting esports competitions. Sign in to register and compete in tournaments."
                  }
                </p>
                <div className="flex flex-wrap justify-center gap-4">
                  <a href="#upcoming">
                    <Button className="bg-[#F0C14B] text-[#1A0F2B] hover:bg-[#FFD166]">
                      Find Tournaments
                      <ChevronRight className="ml-2 h-4 w-4" />
                    </Button>
                  </a>
                  <Button
                    onClick={() => {
                      if (isUserAuthenticated()) {
                        window.location.href = "/profile/create-tournament"
                      } else {
                        window.location.href = "/login"
                      }
                    }}
                    variant="outline"
                    className="border-[#4F3580] bg-transparent text-white hover:border-[#F0C14B] hover:bg-[#3F2869] hover:text-[#F0C14B]"
                  >
                    Create Tournament
                  </Button>
                </div>
              </div>
            </div>
          </section>

          {/* Tournament Stats Overview */}
          <section className="border-b border-[#4F3580] bg-[#2D1B4A] py-6">
            <div className="w-full px-4">
              <div className="grid grid-cols-2 gap-4 md:grid-cols-4">
                <div className="rounded-lg bg-[#1A0F2B] p-4">
                  <div className="mb-2 text-sm text-gray-400">Tournaments Played</div>
                  <div className="text-2xl font-bold text-white">24</div>
                </div>
                <div className="rounded-lg bg-[#1A0F2B] p-4">
                  <div className="mb-2 text-sm text-gray-400">Wins</div>
                  <div className="text-2xl font-bold text-[#F0C14B]">7</div>
                </div>
                <div className="rounded-lg bg-[#1A0F2B] p-4">
                  <div className="mb-2 text-sm text-gray-400">Win Rate</div>
                  <div className="text-2xl font-bold text-white">29%</div>
                </div>
                <div className="rounded-lg bg-[#1A0F2B] p-4">
                  <div className="mb-2 text-sm text-gray-400">Total Earnings</div>
                  <div className="text-2xl font-bold text-[#F0C14B]">$1,250</div>
                </div>
              </div>
            </div>
          </section>

          {/* Main Content Tabs */}
          <section className="py-8">
            <div className="w-full px-4">
              <Tabs defaultValue="upcoming" className="w-full">
                <TabsList className="mb-8 grid w-full grid-cols-2 bg-[#2D1B4A]">
                  <TabsTrigger
                    value="history"
                    className="data-[state=active]:bg-[#3F2869] data-[state=active]:text-[#F0C14B] data-[state=active]:shadow-none"
                  >
                    Tournament History
                  </TabsTrigger>
                  <TabsTrigger
                    value="upcoming"
                    className="data-[state=active]:bg-[#3F2869] data-[state=active]:text-[#F0C14B] data-[state=active]:shadow-none"
                  >
                    Upcoming
                  </TabsTrigger>
                </TabsList>

                {/* Set fixed height container for all tab content */}
                <div className="h-[800px] w-full">
                  {/* Tournament History Tab */}
                  <TabsContent value="history" className="mt-0 h-full w-full">
                    <div className="h-full w-full flex flex-col">
                      <div className="mb-6 flex items-center justify-between">
                        <h2 className="text-2xl font-bold text-white">Tournament History</h2>
                      </div>
                      <div className="flex-1 w-full flex flex-col items-center justify-center rounded-xl border border-dashed border-[#4F3580] bg-[#2D1B4A]/50 p-12 text-center">
                        <Trophy className="h-8 w-8 text-[#F0C14B]/50 mb-4" />
                        <h3 className="mb-2 text-xl font-bold text-white">No tournaments have taken place yet.</h3>
                      </div>
                    </div>
                  </TabsContent>



                  {/* Upcoming Tournaments Tab */}
                  <TabsContent id="upcoming" value="upcoming" className="mt-0 h-full w-full">
                    <div className="h-full w-full flex flex-col">
                      <div className="mb-6 flex items-center justify-between">
                        <div>
                          <h2 className="text-2xl font-bold text-white">Upcoming Tournaments</h2>
                          <p className="text-gray-300">Discover and register for upcoming competitions.</p>
                        </div>
                        <Button className="bg-[#F0C14B] text-[#1A0F2B] hover:bg-[#FFD166]">
                          <Calendar className="mr-2 h-4 w-4" />
                          View Calendar
                        </Button>
                      </div>
                      {/* Upcoming Tournament Grid */}
                      <div className="flex-1 w-full">
                        {loadingUpcoming ? (
                          <div className="flex items-center justify-center p-12 h-full w-full">
                            <div className="text-center">
                              <div className="mb-4 h-12 w-12 animate-spin rounded-full border-4 border-[#F0C14B] border-t-transparent"></div>
                              <p className="text-white">Loading tournaments...</p>
                            </div>
                          </div>
                        ) : errorUpcoming ? (
                          <div className="flex items-center justify-center p-12 h-full">
                            <div className="text-center text-red-400">
                              <p>{errorUpcoming}</p>
                              <Button 
                                className="mt-4 bg-[#3F2869] text-white hover:bg-[#4F3580]"
                                onClick={() => window.location.reload()}
                              >
                                Try Again
                              </Button>
                            </div>
                          </div>
                        ) : upcomingTournaments.length > 0 ? (
                          <div className="grid gap-6 sm:grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-3">
                            {upcomingTournaments.map((tournament, index) => (
                              <TournamentCard
                                key={tournament._id || index}
                                tournament={tournament}
                                isPast={false}
                              />
                            ))}
                          </div>
                        ) : (
                          <div className="flex flex-col items-center justify-center rounded-xl border border-dashed border-[#4F3580] bg-[#2D1B4A]/50 p-12 text-center h-full w-full">
                            <Calendar className="h-8 w-8 text-[#F0C14B]/50 mb-4" />
                            <h3 className="mb-2 text-xl font-bold text-white">No upcoming tournaments.</h3>
                            <p className="text-gray-400 mb-4">Check back later for new tournaments or create your own.</p>
                            <Button
                              onClick={() => {
                                if (isUserAuthenticated()) {
                                  window.location.href = "/profile/create-tournament"
                                } else {
                                  window.location.href = "/login"
                                }
                              }}
                              className="bg-[#3F2869] text-[#F0C14B] hover:bg-[#4F3580]"
                            >
                              Create Tournament
                            </Button>
                          </div>
                        )}
                      </div>
                    </div>
                  </TabsContent>


                </div>
              </Tabs>
            </div>
          </section>
        </SidebarInset>
    </SidebarProvider>
  )
}

// Tournament Card Component
function TournamentCard({ tournament, isPast }: { tournament: Tournament; isPast: boolean }) {
  const [showRegistrationModal, setShowRegistrationModal] = useState(false)
  const [showDetailsModal, setShowDetailsModal] = useState(false)
  const [showLoginPrompt, setShowLoginPrompt] = useState(false)
  
  // Check if user is authenticated
  const isAuthenticated = () => {
    if (typeof window === 'undefined') return false
    const token = localStorage.getItem("token")
    return !!token
  }

  // Handle registration button click
  const handleRegisterClick = () => {
    if (isAuthenticated()) {
      setShowRegistrationModal(true)
    } else {
      setShowLoginPrompt(true)
    }
  }

  // Handle login redirect
  const handleLoginRedirect = () => {
    window.location.href = "/login"
  }
  
  // Game title mapping function
  const getGameDisplayName = (gameTitle: string): string => {
    const gameMap: { [key: string]: string } = {
      'valorant': 'Valorant',
      'csgo': 'Counter-Strike',
      'dota2': 'Dota 2',
      'lol': 'League of Legends',
      'fortnite': 'Fortnite',
      'apex': 'Apex Legends',
      'rocketleague': 'Rocket League',
      'overwatch2': 'Overwatch 2'
    };
    return gameMap[gameTitle] || gameTitle;
  };
  
  // Get the display name for styling (use gameTitle if available, otherwise fallback to game)
  const displayGameName = tournament.gameTitle ? getGameDisplayName(tournament.gameTitle) : tournament.game;
  
  // Get game-specific styling
  const getGameStyle = (game: string) => {
    switch (game) {
      case "League of Legends":
        return {
          gradient: "linear-gradient(135deg, #0A323C 0%, #091428 100%)",
          accent: "#0AC8B9",
          icon: (
            <svg
              xmlns="http://www.w3.org/2000/svg"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
              className="h-5 w-5"
            >
              <path d="M12 2L2 7l10 5 10-5-10-5zM2 17l10 5 10-5M2 12l10 5 10-5"></path>
            </svg>
          ),
        }
      case "Fortnite":
        return {
          gradient: "linear-gradient(135deg, #5B4534 0%, #2A2A2A 100%)",
          accent: "#E98D4B",
          icon: (
            <svg
              xmlns="http://www.w3.org/2000/svg"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
              className="h-5 w-5"
            >
              <polygon points="13 2 3 14 12 14 11 22 21 10 12 10 13 2"></polygon>
            </svg>
          ),
        }
      case "Apex Legends":
        return {
          gradient: "linear-gradient(135deg, #A31C1C 0%, #3A0808 100%)",
          accent: "#DA292A",
          icon: (
            <svg
              xmlns="http://www.w3.org/2000/svg"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
              className="h-5 w-5"
            >
              <polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2"></polygon>
            </svg>
          ),
        }
      case "Counter-Strike":
        return {
          gradient: "linear-gradient(135deg, #1E2B3A 0%, #0D1117 100%)",
          accent: "#F5D563",
          icon: (
            <svg
              xmlns="http://www.w3.org/2000/svg"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
              className="h-5 w-5"
            >
              <path d="M18 8a6 6 0 0 1-7.743 5.743L10 14l-1 1v2l-2 1 1-2v-2l-1-1H6a6 6 0 1 1 12-4Z"></path>
              <path d="M18 2v6"></path>
              <path d="M22 4h-8"></path>
            </svg>
          ),
        }
      case "Valorant":
        return {
          gradient: "linear-gradient(135deg, #BD3944 0%, #53212B 100%)",
          accent: "#FF4655",
          icon: (
            <svg
              xmlns="http://www.w3.org/2000/svg"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
              className="h-5 w-5"
            >
              <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10"></path>
            </svg>
          ),
        }
      case "Rocket League":
        return {
          gradient: "linear-gradient(135deg, #006AB5 0%, #002A4A 100%)",
          accent: "#0095DE",
          icon: (
            <svg
              xmlns="http://www.w3.org/2000/svg"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
              className="h-5 w-5"
            >
              <circle cx="12" cy="12" r="10"></circle>
              <path d="M8 14s1.5 2 4 2 4-2 4-2"></path>
              <line x1="9" y1="9" x2="9.01" y2="9"></line>
              <line x1="15" y1="9" x2="15.01" y2="9"></line>
            </svg>
          ),
        }
      default:
        return {
          gradient: "linear-gradient(135deg, #3F2869 0%, #1A0F2B 100%)",
          accent: "#F0C14B",
          icon: <Gamepad2 className="h-5 w-5" />,
        }
    }
  }

  const gameStyle = getGameStyle(displayGameName)

  return (
    <>
      <Card className="group overflow-hidden border-[#4F3580] bg-[#2D1B4A] transition-all duration-300 hover:border-[#F0C14B] hover:shadow-[0_0_20px_rgba(240,193,75,0.3)]">
        <div
          className="relative h-40 bg-cover bg-center"
          style={{
            backgroundImage: gameStyle.gradient,
            position: "relative",
          }}
        >
          {/* Decorative pattern overlay */}
          <div className="absolute inset-0 opacity-20">
            <div
              className="absolute inset-0"
              style={{
                backgroundImage: `radial-gradient(circle, ${gameStyle.accent}30 1px, transparent 1px)`,
                backgroundSize: "12px 12px",
              }}
            ></div>
          </div>

          {/* Status badge */}
          <div className="absolute left-4 top-4">
            <Badge
              className={
                isPast
                  ? "bg-gray-500 text-white"
                  : "bg-[#F0C14B] text-[#1A0F2B]"
              }
            >
              {isPast ? "Completed" : "Open"}
            </Badge>
          </div>

          {/* Game icon */}
          <div className="absolute right-4 top-4 flex h-10 w-10 items-center justify-center rounded-full bg-[#1A0F2B]/70 text-white backdrop-blur-sm transition-transform group-hover:rotate-12">
            {gameStyle.icon}
          </div>

          {/* Tournament info */}
          <div className="absolute bottom-0 left-0 w-full bg-gradient-to-t from-[#1A0F2B] p-4 pt-8">
            <h3 className="text-xl font-bold text-white group-hover:text-[#F0C14B] transition-colors">
              {tournament.name}
            </h3>
            <div className="flex items-center gap-2 text-sm text-gray-300">
              <span className="inline-block h-2 w-2 rounded-full" style={{ backgroundColor: gameStyle.accent }}></span>
              <span>{displayGameName}</span>
            </div>
          </div>
        </div>

        <CardContent className="p-5 pt-4">
          <div className="mb-4 flex items-center gap-2 text-sm text-gray-300">
            <Calendar className="h-4 w-4" style={{ color: gameStyle.accent }} />
            <span>{tournament.date}</span>
          </div>

          <div className="mb-4 grid grid-cols-3 gap-3">
            <div className="rounded-lg bg-[#1A0F2B] p-3 transition-transform hover:scale-105">
              <div className="text-xs text-gray-400">Prize</div>
              <div className="text-base font-bold" style={{ color: gameStyle.accent }}>
                ${tournament.prize}
              </div>
            </div>
            <div className="rounded-lg bg-[#1A0F2B] p-3 transition-transform hover:scale-105">
              <div className="text-xs text-gray-400">Teams</div>
              <div className="text-base font-bold text-white">{tournament.teams}</div>
            </div>
            <div className="rounded-lg bg-[#1A0F2B] p-3 transition-transform hover:scale-105">
              <div className="text-xs text-gray-400">{isPast ? "Your Place" : "Format"}</div>
              <div className="text-base font-bold text-white">{isPast ? tournament.placement : tournament.format}</div>
            </div>
          </div>
        </CardContent>

        <CardFooter className="p-5 pt-0">
          <div className="flex gap-3 w-full">
            <Button
              onClick={() => setShowDetailsModal(true)}
              variant="outline"
              className="flex-1 border-[#4F3580] bg-transparent text-white hover:border-[#F0C14B] hover:bg-[#3F2869] hover:text-[#F0C14B]"
            >
              <Eye className="mr-2 h-4 w-4" />
              Details
            </Button>
            <Button
              onClick={handleRegisterClick}
              className="flex-1 bg-[#F0C14B] text-[#1A0F2B] hover:bg-[#FFD166]"
            >
              {isAuthenticated() ? "Register" : "Sign In to Register"}
            </Button>
          </div>
        </CardFooter>
      </Card>

      {showRegistrationModal && isAuthenticated() && (
        <TournamentRegistrationModal
          isOpen={showRegistrationModal}
          onClose={() => setShowRegistrationModal(false)}
          tournament={tournament}
        />
      )}

      <TournamentDetailsModal
        isOpen={showDetailsModal}
        onClose={() => setShowDetailsModal(false)}
        tournamentId={tournament._id}
      />

      <AlertDialog open={showLoginPrompt} onOpenChange={setShowLoginPrompt}>
        <AlertDialogContent className="bg-[#1A0F2B] border-[#4F3580] text-white">
          <AlertDialogHeader>
            <AlertDialogTitle className="text-[#F0C14B]">Sign In Required</AlertDialogTitle>
            <AlertDialogDescription className="text-gray-300">
              You need to be signed in to register for tournaments. Please sign in to your account or create a new one to continue.
            </AlertDialogDescription>
          </AlertDialogHeader>
          <AlertDialogFooter>
            <AlertDialogCancel 
              className="border-[#4F3580] text-white hover:bg-[#3F2869]"
              onClick={() => setShowLoginPrompt(false)}
            >
              Cancel
            </AlertDialogCancel>
            <AlertDialogAction 
              className="bg-[#F0C14B] text-[#1A0F2B] hover:bg-[#FFD166]"
              onClick={handleLoginRedirect}
            >
              Sign In
            </AlertDialogAction>
          </AlertDialogFooter>
        </AlertDialogContent>
      </AlertDialog>
    </>
  )
}