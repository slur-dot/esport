"use client"

import { useState, useEffect } from "react"
import { useParams } from "next/navigation"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Progress } from "@/components/ui/progress"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import { Trophy, Medal, Star, Target, Clock, Users, DollarSign, Zap, Crown } from "lucide-react"
import TournamentBracket from "@/components/TournamentBracket"

interface TournamentStanding {
  participant: {
    _id: string
    teamName: string
    user: {
      username: string
      email: string
    }
    isSoloEntry: boolean
  }
  wins: number
  losses: number
  matchesPlayed: number
  winRate: number
  points: number
  placement: number
}

interface TournamentRewards {
  monetary: Array<{
    place: string
    amount: number
  }>
  points: {
    placement: { [key: number]: number }
    participation: number
    winBonus: number
  }
  achievements: Array<{
    name: string
    condition: string
    points: number
  }>
}

interface TournamentData {
  _id: string
  tournamentName: string
  status: string
  totalPrizePool: number
  prizeDistribution: Array<{
    place: string
    amount: number
  }>
}

export default function TournamentStandingsPage() {
  const params = useParams()
  const tournamentId = params.id as string
  
  const [standings, setStandings] = useState<TournamentStanding[]>([])
  const [tournament, setTournament] = useState<TournamentData | null>(null)
  const [rewards, setRewards] = useState<TournamentRewards | null>(null)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState("")
  const [activeTab, setActiveTab] = useState("standings")
  const [refreshInterval, setRefreshInterval] = useState<NodeJS.Timeout | null>(null)

  useEffect(() => {
    if (tournamentId) {
      fetchStandings()
      fetchRewards()
      
      // Set up real-time updates every 30 seconds
      const interval = setInterval(() => {
        fetchStandings()
      }, 30000)
      
      setRefreshInterval(interval)
      
      return () => {
        if (interval) clearInterval(interval)
      }
    }
  }, [tournamentId])

  const fetchStandings = async () => {
    try {
      const response = await fetch(`/api/tournaments/${tournamentId}/standings`)
      const data = await response.json()
      
      if (data.success) {
        setStandings(data.data.standings)
        setTournament(data.data.tournament)
      } else {
        setError(data.error || "Failed to fetch standings")
      }
    } catch (error) {
      console.error("Error fetching standings:", error)
      setError("Failed to fetch standings")
    } finally {
      setLoading(false)
    }
  }

  const fetchRewards = async () => {
    try {
      const response = await fetch(`/api/tournaments/${tournamentId}/rewards`)
      const data = await response.json()
      
      if (data.success) {
        setRewards(data.data.rewards)
      }
    } catch (error) {
      console.error("Error fetching rewards:", error)
    }
  }

  const getPlacementIcon = (placement: number) => {
    switch (placement) {
      case 1:
        return <Crown className="h-5 w-5 text-yellow-500" />
      case 2:
        return <Medal className="h-5 w-5 text-gray-400" />
      case 3:
        return <Medal className="h-5 w-5 text-amber-600" />
      default:
        return <Target className="h-5 w-5 text-gray-500" />
    }
  }

  const getPlacementColor = (placement: number) => {
    switch (placement) {
      case 1:
        return "bg-gradient-to-r from-yellow-500 to-yellow-600"
      case 2:
        return "bg-gradient-to-r from-gray-400 to-gray-500"
      case 3:
        return "bg-gradient-to-r from-amber-600 to-amber-700"
      default:
        return "bg-gradient-to-r from-purple-500 to-purple-600"
    }
  }

  if (loading) {
    return (
      <div
        className="min-h-screen flex items-center justify-center"
        style={{
          background: "linear-gradient(to bottom, #3A0CA3, #7209B7)",
          backgroundAttachment: "fixed",
        }}
      >
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-white mx-auto mb-4"></div>
          <p className="text-white">Loading tournament standings...</p>
        </div>
      </div>
    )
  }

  if (error) {
    return (
      <div
        className="min-h-screen flex items-center justify-center"
        style={{
          background: "linear-gradient(to bottom, #3A0CA3, #7209B7)",
          backgroundAttachment: "fixed",
        }}
      >
        <Card className="bg-red-500/10 border border-red-500/20">
          <CardContent className="p-6 text-center">
            <p className="text-red-400 text-lg">{error}</p>
          </CardContent>
        </Card>
      </div>
    )
  }

  return (
    <div
      className="min-h-screen py-8 px-4"
      style={{
        background: "linear-gradient(to bottom, #3A0CA3, #7209B7)",
        backgroundAttachment: "fixed",
      }}
    >
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="mb-8">
          <div className="flex items-center justify-between">
            <div>
              <h1 className="text-3xl font-bold text-white mb-2">
                {tournament?.tournamentName} - Live Standings
              </h1>
              <div className="flex items-center space-x-4">
                <Badge 
                  className={`${tournament?.status === 'ongoing' ? 'bg-green-500' : 'bg-blue-500'} text-white`}
                >
                  {tournament?.status?.toUpperCase()}
                </Badge>
                <div className="flex items-center text-gray-300">
                  <DollarSign className="h-4 w-4 mr-1" />
                  <span>${tournament?.totalPrizePool?.toLocaleString()} Prize Pool</span>
                </div>
                <div className="flex items-center text-gray-300">
                  <Users className="h-4 w-4 mr-1" />
                  <span>{standings.length} Participants</span>
                </div>
                <div className="flex items-center text-gray-300">
                  <Clock className="h-4 w-4 mr-1" />
                  <span>Updates every 30s</span>
                </div>
              </div>
            </div>
            <Button
              onClick={fetchStandings}
              className="bg-gradient-to-r from-purple-500 to-pink-500 hover:from-purple-600 hover:to-pink-600"
            >
              <Zap className="h-4 w-4 mr-2" />
              Refresh Now
            </Button>
          </div>
        </div>

        {/* Tabs */}
        <Tabs value={activeTab} onValueChange={setActiveTab} className="w-full">
          <TabsList className="grid grid-cols-4 bg-[#1A0F2B]/80 border border-[#4F3580] mb-6">
            <TabsTrigger
              value="standings"
              className="data-[state=active]:bg-[#3F2869] data-[state=active]:text-[#F0C14B]"
            >
              Live Standings
            </TabsTrigger>
            <TabsTrigger
              value="bracket"
              className="data-[state=active]:bg-[#3F2869] data-[state=active]:text-[#F0C14B]"
            >
              Tournament Bracket
            </TabsTrigger>
            <TabsTrigger
              value="rewards"
              className="data-[state=active]:bg-[#3F2869] data-[state=active]:text-[#F0C14B]"
            >
              Rewards & Points
            </TabsTrigger>
            <TabsTrigger
              value="stats"
              className="data-[state=active]:bg-[#3F2869] data-[state=active]:text-[#F0C14B]"
            >
              Statistics
            </TabsTrigger>
          </TabsList>

          {/* Live Standings Tab */}
          <TabsContent value="standings">
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
              {/* Top 3 Podium */}
              <div className="lg:col-span-1">
                <Card className="bg-[#1A0F2B]/90 border border-[#4F3580] shadow-xl">
                  <CardHeader>
                    <CardTitle className="text-white flex items-center">
                      <Trophy className="h-5 w-5 mr-2 text-[#F0C14B]" />
                      Top Performers
                    </CardTitle>
                  </CardHeader>
                  <CardContent className="space-y-4">
                    {standings.slice(0, 3).map((standing, index) => (
                      <div
                        key={standing.participant._id}
                        className={`p-4 rounded-lg ${getPlacementColor(index + 1)}`}
                      >
                        <div className="flex items-center justify-between">
                          <div className="flex items-center space-x-3">
                            {getPlacementIcon(index + 1)}
                            <div>
                              <p className="text-white font-semibold">
                                {standing.participant.isSoloEntry 
                                  ? standing.participant.user.username 
                                  : standing.participant.teamName}
                              </p>
                              <p className="text-gray-200 text-sm">
                                {standing.wins}W - {standing.losses}L ({standing.winRate}% WR)
                              </p>
                            </div>
                          </div>
                          <div className="text-right">
                            <p className="text-white font-bold">{standing.points} pts</p>
                            <p className="text-gray-200 text-xs">#{index + 1}</p>
                          </div>
                        </div>
                      </div>
                    ))}
                  </CardContent>
                </Card>
              </div>

              {/* Full Standings Table */}
              <div className="lg:col-span-2">
                <Card className="bg-[#1A0F2B]/90 border border-[#4F3580] shadow-xl">
                  <CardHeader>
                    <CardTitle className="text-white">Live Tournament Standings</CardTitle>
                    <CardDescription className="text-gray-400">
                      Real-time participant rankings and performance
                    </CardDescription>
                  </CardHeader>
                  <CardContent>
                    <div className="overflow-x-auto">
                      <table className="w-full">
                        <thead>
                          <tr className="border-b border-[#4F3580]">
                            <th className="text-left py-3 px-2 text-gray-300 font-medium">Rank</th>
                            <th className="text-left py-3 px-2 text-gray-300 font-medium">Participant</th>
                            <th className="text-center py-3 px-2 text-gray-300 font-medium">W-L</th>
                            <th className="text-center py-3 px-2 text-gray-300 font-medium">Win Rate</th>
                            <th className="text-center py-3 px-2 text-gray-300 font-medium">Points</th>
                            <th className="text-center py-3 px-2 text-gray-300 font-medium">Status</th>
                          </tr>
                        </thead>
                        <tbody>
                          {standings.map((standing, index) => (
                            <tr
                              key={standing.participant._id}
                              className="border-b border-[#4F3580]/30 hover:bg-[#2D1B4A]/30"
                            >
                              <td className="py-3 px-2">
                                <div className="flex items-center space-x-2">
                                  <span className="text-white font-semibold">#{index + 1}</span>
                                  {index < 3 && getPlacementIcon(index + 1)}
                                </div>
                              </td>
                              <td className="py-3 px-2">
                                <div className="flex items-center space-x-3">
                                  <Avatar className="h-8 w-8">
                                    <AvatarImage src="/placeholder-user.jpg" />
                                    <AvatarFallback>
                                      {standing.participant.isSoloEntry 
                                        ? standing.participant.user.username.slice(0, 2).toUpperCase()
                                        : standing.participant.teamName.slice(0, 2).toUpperCase()}
                                    </AvatarFallback>
                                  </Avatar>
                                  <div>
                                    <p className="text-white font-medium">
                                      {standing.participant.isSoloEntry 
                                        ? standing.participant.user.username 
                                        : standing.participant.teamName}
                                    </p>
                                    {!standing.participant.isSoloEntry && (
                                      <p className="text-gray-400 text-xs">
                                        Captain: {standing.participant.user.username}
                                      </p>
                                    )}
                                  </div>
                                </div>
                              </td>
                              <td className="py-3 px-2 text-center">
                                <span className="text-white">{standing.wins}-{standing.losses}</span>
                              </td>
                              <td className="py-3 px-2 text-center">
                                <div className="flex flex-col items-center">
                                  <span className="text-white">{standing.winRate}%</span>
                                  <Progress 
                                    value={standing.winRate} 
                                    className="h-1 w-12 mt-1"
                                    indicatorClassName="bg-gradient-to-r from-[#F0C14B] to-[#E9A43F]"
                                  />
                                </div>
                              </td>
                              <td className="py-3 px-2 text-center">
                                <span className="text-[#F0C14B] font-semibold">{standing.points}</span>
                              </td>
                              <td className="py-3 px-2 text-center">
                                {standing.matchesPlayed > 0 ? (
                                  <Badge className="bg-green-500/20 text-green-400 border-green-500/50">
                                    Active
                                  </Badge>
                                ) : (
                                  <Badge className="bg-gray-500/20 text-gray-400 border-gray-500/50">
                                    Waiting
                                  </Badge>
                                )}
                              </td>
                            </tr>
                          ))}
                        </tbody>
                      </table>
                    </div>
                  </CardContent>
                </Card>
              </div>
            </div>
          </TabsContent>

          {/* Tournament Bracket Tab */}
          <TabsContent value="bracket">
            <Card className="bg-[#1A0F2B]/90 border border-[#4F3580] shadow-xl">
              <CardHeader>
                <CardTitle className="text-white">Tournament Bracket</CardTitle>
                <CardDescription className="text-gray-400">
                  Live tournament bracket with real-time match updates
                </CardDescription>
              </CardHeader>
              <CardContent>
                <TournamentBracket 
                  tournamentId={tournamentId}
                  onUpdateScore={async (matchId, teamId, score) => {
                    // Implementation for score updates
                    console.log("Score update:", { matchId, teamId, score })
                  }}
                />
              </CardContent>
            </Card>
          </TabsContent>

          {/* Rewards & Points Tab */}
          <TabsContent value="rewards">
            {rewards && (
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                {/* Prize Pool Distribution */}
                <Card className="bg-[#1A0F2B]/90 border border-[#4F3580] shadow-xl">
                  <CardHeader>
                    <CardTitle className="text-white flex items-center">
                      <DollarSign className="h-5 w-5 mr-2 text-[#F0C14B]" />
                      Prize Pool Distribution
                    </CardTitle>
                  </CardHeader>
                  <CardContent className="space-y-3">
                    {rewards.monetary.map((prize, index) => (
                      <div
                        key={index}
                        className="flex items-center justify-between p-3 bg-[#2D1B4A]/50 rounded-lg border border-[#4F3580]/30"
                      >
                        <div className="flex items-center space-x-2">
                          {getPlacementIcon(index + 1)}
                          <span className="text-white font-medium">{prize.place}</span>
                        </div>
                        <span className="text-[#F0C14B] font-bold">${prize.amount.toLocaleString()}</span>
                      </div>
                    ))}
                  </CardContent>
                </Card>

                {/* Points System */}
                <Card className="bg-[#1A0F2B]/90 border border-[#4F3580] shadow-xl">
                  <CardHeader>
                    <CardTitle className="text-white flex items-center">
                      <Star className="h-5 w-5 mr-2 text-[#F0C14B]" />
                      Points & Achievements
                    </CardTitle>
                  </CardHeader>
                  <CardContent className="space-y-4">
                    <div>
                      <h4 className="text-white font-medium mb-2">Placement Points</h4>
                      <div className="space-y-2">
                        {Object.entries(rewards.points.placement).map(([place, points]) => (
                          <div key={place} className="flex justify-between text-sm">
                            <span className="text-gray-300">{place === '1' ? '1st' : place === '2' ? '2nd' : '3rd'} Place</span>
                            <span className="text-[#F0C14B]">{points} pts</span>
                          </div>
                        ))}
                      </div>
                    </div>
                    
                    <div>
                      <h4 className="text-white font-medium mb-2">Performance Bonuses</h4>
                      <div className="space-y-2">
                        <div className="flex justify-between text-sm">
                          <span className="text-gray-300">Per Match Win</span>
                          <span className="text-[#F0C14B]">{rewards.points.winBonus} pts</span>
                        </div>
                        <div className="flex justify-between text-sm">
                          <span className="text-gray-300">Participation</span>
                          <span className="text-[#F0C14B]">{rewards.points.participation} pts</span>
                        </div>
                      </div>
                    </div>

                    <div>
                      <h4 className="text-white font-medium mb-2">Special Achievements</h4>
                      <div className="space-y-2">
                        {rewards.achievements.map((achievement, index) => (
                          <div key={index} className="p-2 bg-[#2D1B4A]/30 rounded border border-[#4F3580]/20">
                            <div className="flex justify-between items-start">
                              <div>
                                <p className="text-white text-sm font-medium">{achievement.name}</p>
                                <p className="text-gray-400 text-xs">{achievement.condition}</p>
                              </div>
                              <span className="text-[#F0C14B] text-sm font-bold">+{achievement.points}</span>
                            </div>
                          </div>
                        ))}
                      </div>
                    </div>
                  </CardContent>
                </Card>
              </div>
            )}
          </TabsContent>

          {/* Statistics Tab */}
          <TabsContent value="stats">
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              <Card className="bg-[#1A0F2B]/90 border border-[#4F3580] shadow-xl">
                <CardHeader>
                  <CardTitle className="text-white text-lg">Tournament Stats</CardTitle>
                </CardHeader>
                <CardContent className="space-y-3">
                  <div className="flex justify-between">
                    <span className="text-gray-300">Total Participants</span>
                    <span className="text-white font-semibold">{standings.length}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-gray-300">Total Matches</span>
                    <span className="text-white font-semibold">
                      {standings.reduce((sum, s) => sum + s.matchesPlayed, 0)}
                    </span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-gray-300">Prize Pool</span>
                    <span className="text-[#F0C14B] font-semibold">
                      ${tournament?.totalPrizePool?.toLocaleString()}
                    </span>
                  </div>
                </CardContent>
              </Card>

              <Card className="bg-[#1A0F2B]/90 border border-[#4F3580] shadow-xl">
                <CardHeader>
                  <CardTitle className="text-white text-lg">Top Performer</CardTitle>
                </CardHeader>
                <CardContent>
                  {standings[0] && (
                    <div className="text-center">
                      <Avatar className="h-16 w-16 mx-auto mb-3">
                        <AvatarImage src="/placeholder-user.jpg" />
                        <AvatarFallback className="text-lg">
                          {standings[0].participant.isSoloEntry 
                            ? standings[0].participant.user.username.slice(0, 2).toUpperCase()
                            : standings[0].participant.teamName.slice(0, 2).toUpperCase()}
                        </AvatarFallback>
                      </Avatar>
                      <h3 className="text-white font-semibold">
                        {standings[0].participant.isSoloEntry 
                          ? standings[0].participant.user.username 
                          : standings[0].participant.teamName}
                      </h3>
                      <div className="flex justify-center space-x-4 mt-2 text-sm">
                        <div>
                          <p className="text-gray-300">Win Rate</p>
                          <p className="text-[#F0C14B] font-bold">{standings[0].winRate}%</p>
                        </div>
                        <div>
                          <p className="text-gray-300">Points</p>
                          <p className="text-[#F0C14B] font-bold">{standings[0].points}</p>
                        </div>
                      </div>
                    </div>
                  )}
                </CardContent>
              </Card>

              <Card className="bg-[#1A0F2B]/90 border border-[#4F3580] shadow-xl">
                <CardHeader>
                  <CardTitle className="text-white text-lg">Average Stats</CardTitle>
                </CardHeader>
                <CardContent className="space-y-3">
                  <div className="flex justify-between">
                    <span className="text-gray-300">Avg Win Rate</span>
                    <span className="text-white font-semibold">
                      {standings.length > 0 
                        ? Math.round(standings.reduce((sum, s) => sum + s.winRate, 0) / standings.length)
                        : 0}%
                    </span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-gray-300">Avg Matches</span>
                    <span className="text-white font-semibold">
                      {standings.length > 0 
                        ? Math.round(standings.reduce((sum, s) => sum + s.matchesPlayed, 0) / standings.length)
                        : 0}
                    </span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-gray-300">Avg Points</span>
                    <span className="text-white font-semibold">
                      {standings.length > 0 
                        ? Math.round(standings.reduce((sum, s) => sum + s.points, 0) / standings.length)
                        : 0}
                    </span>
                  </div>
                </CardContent>
              </Card>
            </div>
          </TabsContent>
        </Tabs>
      </div>
    </div>
  )
} 