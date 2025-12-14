"use client"

import { useState } from "react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Separator } from "@/components/ui/separator"
import { 
  Trophy, 
  Users, 
  Clock, 
  Target, 
  Shield, 
  AlertTriangle, 
  CheckCircle,
  FileText,
  Gamepad2,
  Calendar,
  Award,
  Settings
} from "lucide-react"

export default function RulesPage() {
  const [selectedGame, setSelectedGame] = useState("valorant")

  const gameRules = {
    valorant: {
      name: "Valorant",
      format: "Best of 3 (BO3)",
      rounds: "First to 13 rounds wins",
      overtime: "First to 2 round lead in overtime",
      mapPool: ["Bind", "Haven", "Split", "Ascent", "Icebox", "Breeze", "Fracture"],
      teamSize: "5v5",
      matchDuration: "45-90 minutes",
      specific: [
        "Agent picks and bans follow official Riot Games tournament format",
        "No coaching during matches",
        "Tactical timeouts allowed: 1 per team per half",
        "Technical pauses must be approved by tournament officials",
        "Round restart only allowed for confirmed bugs or technical issues"
      ]
    },
    csgo: {
      name: "Counter-Strike: Global Offensive",
      format: "Best of 3 (BO3)",
      rounds: "First to 16 rounds wins",
      overtime: "MR3 Overtime (First to 4 round lead)",
      mapPool: ["Dust2", "Mirage", "Inferno", "Cache", "Overpass", "Train", "Nuke"],
      teamSize: "5v5",
      matchDuration: "60-120 minutes",
      specific: [
        "Knife round determines starting sides",
        "No coaching during live rounds",
        "Tactical timeouts: 4 per team per map",
        "Technical timeouts require admin approval",
        "No external communication tools allowed during match"
      ]
    },
    lol: {
      name: "League of Legends",
      format: "Best of 3 (BO3)",
      rounds: "First to destroy enemy Nexus",
      overtime: "N/A",
      mapPool: ["Summoner's Rift"],
      teamSize: "5v5",
      matchDuration: "30-60 minutes per game",
      specific: [
        "Draft pick mode with bans",
        "No pause allowed except for technical issues",
        "Coaching allowed between games only",
        "Champion substitutions not allowed during series",
        "Surrender vote requires unanimous team agreement"
      ]
    }
  }

  const universalRules = [
    {
      title: "Player Eligibility",
      items: [
        "Players must be 16 years or older to participate",
        "Each player can only compete on one team per tournament",
        "Verified account required for registration",
        "Players must use their registered in-game name",
        "Substitutes must be declared before tournament starts"
      ]
    },
    {
      title: "Match Conduct",
      items: [
        "All players must join the match lobby on time",
        "15-minute grace period for late arrivals",
        "No toxic behavior, harassment, or unsportsmanlike conduct",
        "Stream sniping is strictly prohibited",
        "Recording matches is encouraged for dispute resolution"
      ]
    },
    {
      title: "Technical Requirements",
      items: [
        "Stable internet connection required",
        "Discord required for communication with tournament officials",
        "Screenshot capabilities for reporting scores/disputes",
        "Participants responsible for their own hardware/software",
        "Server/region selection follows tournament guidelines"
      ]
    },
    {
      title: "Disputes & Protests",
      items: [
        "All disputes must be reported within 10 minutes of match completion",
        "Evidence required: screenshots, recordings, or witness statements",
        "Tournament officials have final decision authority",
        "Protest fee may apply for frivolous disputes",
        "Appeals process available for major infractions"
      ]
    }
  ]

  const penalties = [
    {
      violation: "Late to Match",
      firstOffense: "Warning",
      secondOffense: "Round/Map Forfeit",
      thirdOffense: "Match Forfeit"
    },
    {
      violation: "Unsportsmanlike Conduct",
      firstOffense: "Warning",
      secondOffense: "Tournament Ban (1 month)",
      thirdOffense: "Permanent Ban"
    },
    {
      violation: "Cheating/Hacking",
      firstOffense: "Immediate Tournament Ban",
      secondOffense: "Permanent Platform Ban",
      thirdOffense: "N/A"
    },
    {
      violation: "No-Show",
      firstOffense: "Match Forfeit",
      secondOffense: "Tournament Ban (3 months)",
      thirdOffense: "Tournament Ban (6 months)"
    }
  ]

  return (
    <div className="min-h-screen bg-gradient-to-br from-[#1A0F2B] to-[#2D1B4A] p-8">
      <div className="max-w-6xl mx-auto space-y-8">
        {/* Header */}
        <div className="text-center space-y-4">
          <div className="flex items-center justify-center gap-3 mb-4">
            <div className="p-3 bg-purple-500/20 rounded-lg">
              <FileText className="w-8 h-8 text-purple-400" />
            </div>
            <h1 className="text-4xl font-bold text-white">Tournament Rules & Format</h1>
          </div>
          <p className="text-gray-300 text-lg max-w-2xl mx-auto">
            Comprehensive rules and match formats for all supported games. 
            Please read carefully before participating in any tournament.
          </p>
        </div>

        {/* Main Content */}
        <Tabs defaultValue="game-rules" className="w-full">
          <TabsList className="grid w-full grid-cols-4 bg-[#2D1B4A] border border-purple-900/40">
            <TabsTrigger 
              value="game-rules"
              className="data-[state=active]:bg-purple-600 data-[state=active]:text-white"
            >
              <Gamepad2 className="w-4 h-4 mr-2" />
              Game Rules
            </TabsTrigger>
            <TabsTrigger 
              value="universal"
              className="data-[state=active]:bg-purple-600 data-[state=active]:text-white"
            >
              <Shield className="w-4 h-4 mr-2" />
              Universal Rules
            </TabsTrigger>
            <TabsTrigger 
              value="penalties"
              className="data-[state=active]:bg-purple-600 data-[state=active]:text-white"
            >
              <AlertTriangle className="w-4 h-4 mr-2" />
              Penalties
            </TabsTrigger>
            <TabsTrigger 
              value="format"
              className="data-[state=active]:bg-purple-600 data-[state=active]:text-white"
            >
              <Trophy className="w-4 h-4 mr-2" />
              Tournament Format
            </TabsTrigger>
          </TabsList>

          {/* Game-Specific Rules */}
          <TabsContent value="game-rules">
            <div className="space-y-6">
              {/* Game Selection */}
              <Card className="bg-[#2D1B4A] border-purple-900/40">
                <CardHeader>
                  <CardTitle className="text-white">Select Game</CardTitle>
                  <CardDescription className="text-gray-400">
                    Choose a game to view its specific rules and format
                  </CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                    {Object.entries(gameRules).map(([key, game]) => (
                      <Button
                        key={key}
                        variant={selectedGame === key ? "default" : "outline"}
                        className={`h-20 ${
                          selectedGame === key 
                            ? "bg-purple-600 text-white" 
                            : "border-purple-900/40 hover:bg-purple-600/20"
                        }`}
                        onClick={() => setSelectedGame(key)}
                      >
                        <div className="text-center">
                          <Gamepad2 className="w-6 h-6 mx-auto mb-1" />
                          <div className="font-medium">{game.name}</div>
                        </div>
                      </Button>
                    ))}
                  </div>
                </CardContent>
              </Card>

              {/* Selected Game Rules */}
              <Card className="bg-[#2D1B4A] border-purple-900/40">
                <CardHeader>
                  <CardTitle className="text-white flex items-center gap-2">
                    <Gamepad2 className="w-5 h-5 text-purple-400" />
                    {gameRules[selectedGame].name} Rules
                  </CardTitle>
                </CardHeader>
                <CardContent className="space-y-6">
                  {/* Basic Format */}
                  <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
                    <div className="p-4 bg-[#1A0F2B] rounded-lg border border-purple-900/40">
                      <Trophy className="w-5 h-5 text-purple-400 mb-2" />
                      <div className="text-sm text-gray-400">Format</div>
                      <div className="text-white font-medium">{gameRules[selectedGame].format}</div>
                    </div>
                    <div className="p-4 bg-[#1A0F2B] rounded-lg border border-purple-900/40">
                      <Target className="w-5 h-5 text-purple-400 mb-2" />
                      <div className="text-sm text-gray-400">Victory Condition</div>
                      <div className="text-white font-medium">{gameRules[selectedGame].rounds}</div>
                    </div>
                    <div className="p-4 bg-[#1A0F2B] rounded-lg border border-purple-900/40">
                      <Users className="w-5 h-5 text-purple-400 mb-2" />
                      <div className="text-sm text-gray-400">Team Size</div>
                      <div className="text-white font-medium">{gameRules[selectedGame].teamSize}</div>
                    </div>
                    <div className="p-4 bg-[#1A0F2B] rounded-lg border border-purple-900/40">
                      <Clock className="w-5 h-5 text-purple-400 mb-2" />
                      <div className="text-sm text-gray-400">Duration</div>
                      <div className="text-white font-medium">{gameRules[selectedGame].matchDuration}</div>
                    </div>
                  </div>

                  <Separator className="bg-purple-900/40" />

                  {/* Map Pool */}
                  <div>
                    <h3 className="text-lg font-semibold text-white mb-3">Map Pool</h3>
                    <div className="flex flex-wrap gap-2">
                      {gameRules[selectedGame].mapPool.map((map) => (
                        <Badge key={map} className="bg-purple-600 text-white">
                          {map}
                        </Badge>
                      ))}
                    </div>
                  </div>

                  <Separator className="bg-purple-900/40" />

                  {/* Game-Specific Rules */}
                  <div>
                    <h3 className="text-lg font-semibold text-white mb-3">Game-Specific Rules</h3>
                    <ul className="space-y-2">
                      {gameRules[selectedGame].specific.map((rule, index) => (
                        <li key={index} className="flex items-start gap-2 text-gray-300">
                          <CheckCircle className="w-4 h-4 text-green-400 mt-0.5 flex-shrink-0" />
                          {rule}
                        </li>
                      ))}
                    </ul>
                  </div>
                </CardContent>
              </Card>
            </div>
          </TabsContent>

          {/* Universal Rules */}
          <TabsContent value="universal">
            <div className="space-y-6">
              {universalRules.map((section, index) => (
                <Card key={index} className="bg-[#2D1B4A] border-purple-900/40">
                  <CardHeader>
                    <CardTitle className="text-white flex items-center gap-2">
                      <Shield className="w-5 h-5 text-purple-400" />
                      {section.title}
                    </CardTitle>
                  </CardHeader>
                  <CardContent>
                    <ul className="space-y-3">
                      {section.items.map((item, itemIndex) => (
                        <li key={itemIndex} className="flex items-start gap-2 text-gray-300">
                          <CheckCircle className="w-4 h-4 text-green-400 mt-0.5 flex-shrink-0" />
                          {item}
                        </li>
                      ))}
                    </ul>
                  </CardContent>
                </Card>
              ))}
            </div>
          </TabsContent>

          {/* Penalties */}
          <TabsContent value="penalties">
            <Card className="bg-[#2D1B4A] border-purple-900/40">
              <CardHeader>
                <CardTitle className="text-white flex items-center gap-2">
                  <AlertTriangle className="w-5 h-5 text-red-400" />
                  Penalty System
                </CardTitle>
                <CardDescription className="text-gray-400">
                  Progressive penalties for rule violations
                </CardDescription>
              </CardHeader>
              <CardContent>
                <div className="overflow-x-auto">
                  <table className="w-full">
                    <thead>
                      <tr className="border-b border-purple-900/40">
                        <th className="text-left py-3 px-4 text-gray-300 font-medium">Violation</th>
                        <th className="text-left py-3 px-4 text-gray-300 font-medium">1st Offense</th>
                        <th className="text-left py-3 px-4 text-gray-300 font-medium">2nd Offense</th>
                        <th className="text-left py-3 px-4 text-gray-300 font-medium">3rd Offense</th>
                      </tr>
                    </thead>
                    <tbody>
                      {penalties.map((penalty, index) => (
                        <tr key={index} className="border-b border-purple-900/20">
                          <td className="py-3 px-4 text-white font-medium">{penalty.violation}</td>
                          <td className="py-3 px-4 text-yellow-400">{penalty.firstOffense}</td>
                          <td className="py-3 px-4 text-orange-400">{penalty.secondOffense}</td>
                          <td className="py-3 px-4 text-red-400">{penalty.thirdOffense}</td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          {/* Tournament Format */}
          <TabsContent value="format">
            <div className="space-y-6">
              <Card className="bg-[#2D1B4A] border-purple-900/40">
                <CardHeader>
                  <CardTitle className="text-white flex items-center gap-2">
                    <Trophy className="w-5 h-5 text-purple-400" />
                    Tournament Bracket Format
                  </CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div>
                      <h3 className="text-lg font-semibold text-white mb-3">Single Elimination</h3>
                      <ul className="space-y-2 text-gray-300">
                        <li>• One loss eliminates the team</li>
                        <li>• Faster tournament progression</li>
                        <li>• Suitable for large tournaments</li>
                        <li>• Higher stakes per match</li>
                      </ul>
                    </div>
                    <div>
                      <h3 className="text-lg font-semibold text-white mb-3">Double Elimination</h3>
                      <ul className="space-y-2 text-gray-300">
                        <li>• Winners and Losers brackets</li>
                        <li>• Second chance for eliminated teams</li>
                        <li>• More matches per team</li>
                        <li>• Fairer for competitive balance</li>
                      </ul>
                    </div>
                  </div>
                </CardContent>
              </Card>

              <Card className="bg-[#2D1B4A] border-purple-900/40">
                <CardHeader>
                  <CardTitle className="text-white flex items-center gap-2">
                    <Calendar className="w-5 h-5 text-purple-400" />
                    Match Scheduling
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="space-y-4">
                    <div className="p-4 bg-[#1A0F2B] rounded-lg border border-purple-900/40">
                      <h4 className="text-white font-medium mb-2">Check-in Period</h4>
                      <p className="text-gray-300">Players must check in 30 minutes before their scheduled match time.</p>
                    </div>
                    <div className="p-4 bg-[#1A0F2B] rounded-lg border border-purple-900/40">
                      <h4 className="text-white font-medium mb-2">Match Windows</h4>
                      <p className="text-gray-300">Matches are scheduled in 2-hour windows to accommodate potential delays.</p>
                    </div>
                    <div className="p-4 bg-[#1A0F2B] rounded-lg border border-purple-900/40">
                      <h4 className="text-white font-medium mb-2">Rescheduling</h4>
                      <p className="text-gray-300">Matches can be rescheduled up to 24 hours in advance with mutual agreement.</p>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </div>
          </TabsContent>
        </Tabs>

        {/* Contact for Questions */}
        <Card className="bg-[#2D1B4A] border-purple-900/40">
          <CardContent className="p-6">
            <div className="text-center">
              <h3 className="text-xl font-semibold text-white mb-2">Questions about the rules?</h3>
              <p className="text-gray-400 mb-4">
                If you have any questions or need clarification about tournament rules, 
                feel free to contact our support team.
              </p>
              <Button className="bg-purple-600 hover:bg-purple-700 text-white">
                Contact Support
              </Button>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  )
} 