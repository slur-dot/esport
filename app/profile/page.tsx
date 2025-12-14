"use client"

import type React from "react"
import { useState, useEffect } from "react"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Switch } from "@/components/ui/switch"
import { Badge } from "@/components/ui/badge"
import { Progress } from "@/components/ui/progress"
import { Separator } from "@/components/ui/separator"
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Textarea } from "@/components/ui/textarea"
import {
  Trophy,
  Medal,
  CreditCard,
  Settings,
  Shield,
  Bell,
  Eye,
  Calendar,
  Clock,
  ArrowUpRight,
  ArrowDownRight,
  CheckCircle2,
  PlusCircle,
  GamepadIcon,
  Link as LinkIcon,
  Plus,
  Edit,
  Save,
  X,
  Upload,
  Star,
  Award,
  type LucideIcon,
} from "lucide-react"
import Link from "next/link"
import { toast } from "sonner"

interface StatItemProps {
  label: string
  value: string
}

interface LinkedAccount {
  platform: string;
  username: string;
  verified: boolean;
}

interface GameStat {
  gameTitle: string;
  rank: string;
  level: number;
  winRate: number;
  totalMatches: number;
  totalWins: number;
  bestPlacement: string;
}

interface UserProfile {
  _id: string;
  username: string;
  displayName: string;
  email: string;
  bio: string;
  avatar: string;
  level: number;
  experiencePoints: number;
  totalPoints: number;
  availablePoints: number;
  linkedAccounts: LinkedAccount[];
  gameStats: GameStat[];
  preferredGames: string[];
  location: {
    country: string;
    timezone: string;
  };
  tournamentsPlayed: number;
  tournamentsWon: number;
  winRate: number;
  totalEarnings: number;
}

interface UserReward {
  _id: string;
  reward: {
    name: string;
    description: string;
    type: string;
    rarity: string;
    pointsCost: number;
  };
  earnedAt: string;
  pointsEarned: number;
  placement: string;
  isRedeemed: boolean;
}

interface TournamentMatch {
  _id: string;
  round: number;
  matchNumber: number;
  scheduledTime?: string;
  startTime?: string;
  endTime?: string;
  status: 'pending' | 'scheduled' | 'in_progress' | 'completed';
  team1: {
    id: string;
    name: string;
    score?: number;
  };
  team2: {
    id: string;
    name: string;
    score?: number;
  };
  winner?: string;
  isUserMatch: boolean;
  userWon?: boolean;
}

interface TeamMember {
  username: string;
  userId: string;
  isValidated: boolean;
  user?: {
    username: string;
    email: string;
  };
}

interface UserTournament {
  tournament: {
    _id: string;
    tournamentName: string;
    gameTitle: string;
    startDate: string;
    endDate?: string;
    status: 'draft' | 'published' | 'ongoing' | 'completed' | 'cancelled';
    totalPrizePool: number;
    bracketType: string;
    maxParticipants: number;
    organizerName: string;
    createdBy: {
      username: string;
      email: string;
    };
  };
  participation: {
    _id: string;
    teamName?: string;
    isSoloEntry: boolean;
    registrationDate: string;
    registrationStatus: string;
    checkInDate?: string;
    pointsEarned: number;
    finalPlacement?: number;
    eliminatedIn?: string;
    eliminatedBy?: string;
    teamMembers?: TeamMember[];
  };
  stats: {
    totalParticipants: number;
    matchesPlayed: number;
    matchesWon: number;
    matchesLost: number;
    winRate: number;
    placementText: string;
    earnings: number;
  };
  nextMatch?: {
    _id: string;
    round: number;
    matchNumber: number;
    scheduledTime?: string;
    status: string;
    opponent: {
      id: string;
      name: string;
    };
  };
  matchHistory: TournamentMatch[];
}

const StatItem: React.FC<StatItemProps> = ({ label, value }) => {
  return (
    <div>
      <div className="text-gray-400 text-xs">{label}</div>
      <div className="text-white font-medium">{value}</div>
    </div>
  )
}

interface ActivityItemProps {
  title: string
  description: string
  time: string
  icon: LucideIcon
  iconColor: string
}

const ActivityItem: React.FC<ActivityItemProps> = ({ title, description, time, icon: Icon, iconColor }) => {
  return (
    <Card className="bg-[#2D1B4A] border border-[#4F3580]/50">
      <CardContent className="p-4">
        <div className="flex items-center">
          <Icon className={`mr-3 h-5 w-5 ${iconColor}`} />
          <div>
            <h4 className="font-semibold text-white">{title}</h4>
            <p className="text-sm text-gray-400">{description}</p>
          </div>
        </div>
        <div className="text-right text-xs text-gray-400">{time}</div>
      </CardContent>
    </Card>
  )
}

export default function ProfilePage() {
  const [progress, setProgress] = useState(67)
  const [profile, setProfile] = useState<UserProfile | null>(null)
  const [rewards, setRewards] = useState<UserReward[]>([])
  const [tournaments, setTournaments] = useState<UserTournament[]>([])
  const [tournamentsLoading, setTournamentsLoading] = useState(false)
  const [loading, setLoading] = useState(true)
  const [isEditing, setIsEditing] = useState(false)
  const [editForm, setEditForm] = useState<Partial<UserProfile>>({})
  const [newAccount, setNewAccount] = useState({ platform: '', username: '' })
  const [showAddAccount, setShowAddAccount] = useState(false)

  useEffect(() => {
    fetchProfileData()
    fetchUserTournaments()
  }, [])

  const fetchProfileData = async () => {
    try {
      const token = localStorage.getItem('token')
      if (!token) {
        toast.error('Please log in to view your profile')
        return
      }

      // Fetch user profile
      const profileResponse = await fetch('/api/users/profile', {
        headers: { Authorization: `Bearer ${token}` }
      })

      if (profileResponse.ok) {
        const profileData = await profileResponse.json()
        setProfile(profileData.data)
        setEditForm(profileData.data)
        
        // Calculate progress based on experience points
        const xpProgress = profileData.data.experiencePoints % 100
        setProgress(xpProgress)
      }

      // Fetch user rewards
      const rewardsResponse = await fetch('/api/rewards/user', {
        headers: { Authorization: `Bearer ${token}` }
      })

      if (rewardsResponse.ok) {
        const rewardsData = await rewardsResponse.json()
        setRewards(rewardsData.data.rewards)
      }

    } catch (error) {
      console.error('Error fetching profile:', error)
      toast.error('Failed to load profile data')
    } finally {
      setLoading(false)
    }
  }

  const fetchUserTournaments = async () => {
    try {
      setTournamentsLoading(true)
      const token = localStorage.getItem('token')
      if (!token) {
        return
      }

      const response = await fetch('/api/tournaments/user/participated', {
        headers: { Authorization: `Bearer ${token}` }
      })

      if (response.ok) {
        const data = await response.json()
        setTournaments(data.data)
      }
    } catch (error) {
      console.error('Error fetching tournaments:', error)
      toast.error('Failed to load tournament data')
    } finally {
      setTournamentsLoading(false)
    }
  }

  const updateProfile = async () => {
    try {
      const token = localStorage.getItem('token')
      const response = await fetch('/api/users/profile', {
        method: 'PUT',
        headers: {
          'Content-Type': 'application/json',
          Authorization: `Bearer ${token}`
        },
        body: JSON.stringify(editForm)
      })

      if (response.ok) {
        const data = await response.json()
        setProfile(data.data)
        setIsEditing(false)
        toast.success('Profile updated successfully')
      }
    } catch (error) {
      console.error('Error updating profile:', error)
      toast.error('Failed to update profile')
    }
  }

  const addLinkedAccount = async () => {
    if (!newAccount.platform || !newAccount.username) {
      toast.error('Please fill in all fields')
      return
    }

    try {
      const token = localStorage.getItem('token')
      const response = await fetch('/api/users/linked-accounts', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Authorization: `Bearer ${token}`
        },
        body: JSON.stringify(newAccount)
      })

      if (response.ok) {
        await fetchProfileData()
        setNewAccount({ platform: '', username: '' })
        setShowAddAccount(false)
        toast.success('Account linked successfully')
      }
    } catch (error) {
      console.error('Error linking account:', error)
      toast.error('Failed to link account')
    }
  }

  const getPlatformIcon = (platform: string) => {
    return <LinkIcon className="w-4 h-4" />
  }

  if (loading) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-[#1A0F2B] to-[#2D1B4A] flex items-center justify-center">
        <div className="text-white text-xl">Loading profile...</div>
      </div>
    )
  }

  if (!profile) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-[#1A0F2B] to-[#2D1B4A] flex items-center justify-center">
        <div className="text-red-400">Failed to load profile</div>
      </div>
    )
  }

  return (
    <div
      className="min-h-screen w-full"
      style={{
        background: "linear-gradient(to bottom, #1A0F2B, #2D1B4A)",
        backgroundAttachment: "fixed",
      }}
    >
      <div className="container mx-auto py-8 px-4 md:px-6">
        <h1 className="sr-only">User Profile - Gaming Dashboard</h1>
        <div className="flex flex-col md:flex-row gap-8">
          {/* Profile Header */}
          <div className="w-full md:w-1/3">
            <Card className="bg-[#1A0F2B]/80 border border-[#4F3580] shadow-lg shadow-purple-900/20">
              <CardHeader className="relative pb-0">
                <div className="absolute top-0 left-0 w-full h-24 bg-gradient-to-r from-[#3F2869] to-[#4F3580] rounded-t-lg" />
                <div className="relative z-10 flex flex-col items-center">
                  <div className="relative">
                    <Avatar className="w-24 h-24 border-4 border-[#1A0F2B]">
                      <AvatarImage src={profile.avatar} alt={profile.username} />
                      <AvatarFallback className="bg-[#3F2869] text-[#F0C14B]">
                        {profile.username[0].toUpperCase()}
                      </AvatarFallback>
                    </Avatar>
                    <Button
                      size="sm"
                      className="absolute -top-2 -right-2 w-8 h-8 rounded-full bg-purple-600 hover:bg-purple-700 p-0"
                      onClick={() => isEditing ? updateProfile() : setIsEditing(true)}
                    >
                      {isEditing ? <Save className="w-4 h-4" /> : <Edit className="w-4 h-4" />}
                    </Button>
                  </div>
                  
                  {isEditing ? (
                    <div className="mt-4 space-y-3 w-full max-w-sm">
                      <Input
                        value={editForm.displayName || editForm.username || ''}
                        onChange={(e) => setEditForm({ ...editForm, displayName: e.target.value })}
                        placeholder="Display Name"
                        className="bg-[#2D1B4A] border-[#4F3580] text-white text-center"
                      />
                      <Textarea
                        value={editForm.bio || ''}
                        onChange={(e) => setEditForm({ ...editForm, bio: e.target.value })}
                        placeholder="Bio"
                        className="bg-[#2D1B4A] border-[#4F3580] text-white text-center resize-none h-16"
                      />
                    </div>
                  ) : (
                    <>
                      <CardTitle className="mt-4 text-2xl text-white">
                        {profile.displayName || profile.username}
                      </CardTitle>
                      <p className="text-gray-400">@{profile.username}</p>
                      <div className="flex items-center gap-2 mt-1">
                        <Badge variant="outline" className="bg-[#3F2869] text-[#F0C14B] border-[#4F3580]">
                          Level {profile.level}
                        </Badge>
                        <Badge variant="outline" className="bg-[#3F2869] text-[#F0C14B] border-[#4F3580]">
                          {profile.totalPoints} Points
                        </Badge>
                      </div>
                      <CardDescription className="text-center mt-2 text-gray-300">
                        {profile.bio || 'No bio added yet.'}
                      </CardDescription>
                    </>
                  )}
                </div>
              </CardHeader>
              <CardContent className="pt-6">
                <div className="space-y-4">
                  <div>
                    <div className="flex justify-between text-sm mb-1">
                      <span className="text-gray-400">Season Progress</span>
                      <span className="text-[#F0C14B]">{progress}%</span>
                    </div>
                    <Progress
                      value={progress}
                      className="h-2 bg-[#2D1B4A]"
                      indicatorClassName="bg-gradient-to-r from-[#F0C14B] to-[#E9A43F]"
                    />
                  </div>

                  <div className="grid grid-cols-3 gap-2 text-center">
                    <div className="bg-[#2D1B4A] rounded-lg p-2 border border-[#4F3580]/50">
                      <div className="text-2xl font-bold text-[#F0C14B]">
                        {profile.gameStats?.reduce((sum, stat) => sum + (stat.totalMatches || 0), 0) || 0}
                      </div>
                      <div className="text-xs text-gray-400">Matches</div>
                    </div>
                    <div className="bg-[#2D1B4A] rounded-lg p-2 border border-[#4F3580]/50">
                      <div className="text-2xl font-bold text-[#F0C14B]">{profile.winRate}%</div>
                      <div className="text-xs text-gray-400">Win Rate</div>
                    </div>
                    <div className="bg-[#2D1B4A] rounded-lg p-2 border border-[#4F3580]/50">
                      <div className="text-2xl font-bold text-[#F0C14B]">{profile.tournamentsPlayed}</div>
                      <div className="text-xs text-gray-400">Tournaments</div>
                    </div>
                  </div>

                  <Separator className="bg-[#4F3580]/50" />

                  <div className="space-y-2">
                    <h3 className="text-sm font-medium text-gray-300">Quick Stats</h3>
                    <div className="grid grid-cols-2 gap-2">
                      <StatItem 
                        label="Total Wins" 
                        value={(profile.gameStats?.reduce((sum, stat) => sum + (stat.totalWins || 0), 0) || 0).toString()} 
                      />
                      <StatItem 
                        label="Total Losses" 
                        value={((profile.gameStats?.reduce((sum, stat) => sum + (stat.totalMatches || 0), 0) || 0) - 
                               (profile.gameStats?.reduce((sum, stat) => sum + (stat.totalWins || 0), 0) || 0)).toString()} 
                      />
                      <StatItem 
                        label="Total Earnings" 
                        value={`$${profile.totalEarnings?.toLocaleString() || '0'}`} 
                      />
                      <StatItem 
                        label="Tournaments Won" 
                        value={profile.tournamentsWon.toString()} 
                      />
                    </div>
                  </div>

                  <Separator className="bg-[#4F3580]/50" />

                  <div className="pt-2">
                    <Button
                      asChild
                      className="w-full bg-gradient-to-r from-[#F72585] via-[#B5179E] to-[#7209B7] hover:from-[#7209B7] hover:via-[#B5179E] hover:to-[#F72585] text-white border-none shadow-lg shadow-purple-900/30 transition-all duration-300 hover:scale-[1.02]"
                    >
                      <Link href="/profile/create-tournament">
                        <PlusCircle className="mr-2 h-4 w-4" />
                        Create Tournament
                      </Link>
                    </Button>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>

          {/* Tabs Content */}
          <div className="w-full md:w-2/3">
            <Tabs defaultValue="dashboard" className="w-full">
              <TabsList className="grid grid-cols-6 bg-[#1A0F2B]/80 border border-[#4F3580] mb-4">
                <TabsTrigger
                  value="dashboard"
                  className="data-[state=active]:bg-[#3F2869] data-[state=active]:text-[#F0C14B]"
                >
                  Dashboard
                </TabsTrigger>
                <TabsTrigger
                  value="account"
                  className="data-[state=active]:bg-[#3F2869] data-[state=active]:text-[#F0C14B]"
                >
                  Account
                </TabsTrigger>
                <TabsTrigger
                  value="tournaments"
                  className="data-[state=active]:bg-[#3F2869] data-[state=active]:text-[#F0C14B]"
                >
                  Tournaments
                </TabsTrigger>
                <TabsTrigger
                  value="linked"
                  className="data-[state=active]:bg-[#3F2869] data-[state=active]:text-[#F0C14B]"
                >
                  Linked Accounts
                </TabsTrigger>
                <TabsTrigger
                  value="rewards"
                  className="data-[state=active]:bg-[#3F2869] data-[state=active]:text-[#F0C14B]"
                >
                  Rewards
                </TabsTrigger>
                <TabsTrigger
                  value="achievements"
                  className="data-[state=active]:bg-[#3F2869] data-[state=active]:text-[#F0C14B]"
                >
                  Achievements
                </TabsTrigger>
              </TabsList>

              {/* Dashboard Tab */}
              <TabsContent value="dashboard">
                <Card className="bg-[#1A0F2B]/80 border border-[#4F3580] shadow-lg shadow-purple-900/20">
                  <CardHeader>
                    <CardTitle className="text-white">Dashboard</CardTitle>
                    <CardDescription className="text-gray-400">
                      Your gaming activity overview and upcoming events
                    </CardDescription>
                    <div className="mt-4 flex flex-wrap gap-3">
                      <Button
                        className="bg-[#3F2869] hover:bg-[#4F3580] text-[#F0C14B]"
                        onClick={() => (window.location.href = "/")}
                      >
                        <ArrowUpRight className="mr-2 h-4 w-4" />
                        Back to Homepage
                      </Button>

                      <Button
                        asChild
                        className="bg-gradient-to-r from-[#F72585] via-[#B5179E] to-[#7209B7] hover:from-[#7209B7] hover:via-[#B5179E] hover:to-[#F72585] text-white border-none shadow-lg shadow-purple-900/30"
                      >
                        <Link href="/profile/create-tournament">
                          <PlusCircle className="mr-2 h-4 w-4" />
                          Create Tournament
                        </Link>
                      </Button>
                    </div>
                  </CardHeader>
                  <CardContent className="space-y-6">
                    {/* Recent Activity */}
                    <div>
                      <h3 className="text-lg font-semibold mb-3 flex items-center text-white">
                        <Clock className="mr-2 h-5 w-5 text-[#F0C14B]" />
                        Recent Activity
                      </h3>
                      <div className="space-y-3">
                        <ActivityItem
                          title="Won Tournament Match"
                          description="Apex Legends Qualifier Round 2"
                          time="2 hours ago"
                          icon={Trophy}
                          iconColor="text-[#F0C14B]"
                        />
                        <ActivityItem
                          title="Earned Achievement"
                          description="First Blood: Win 5 matches in a row"
                          time="Yesterday"
                          icon={Medal}
                          iconColor="text-[#F0C14B]"
                        />
                        <ActivityItem
                          title="Received Reward"
                          description="500 Nexus Points from weekly challenge"
                          time="2 days ago"
                          icon={CreditCard}
                          iconColor="text-[#F0C14B]"
                        />
                      </div>
                    </div>

                    <Separator className="bg-[#4F3580]/50" />

                    {/* Upcoming Tournaments */}
                    <div>
                      <h3 className="text-lg font-semibold mb-3 flex items-center text-white">
                        <Calendar className="mr-2 h-5 w-5 text-[#F0C14B]" />
                        Upcoming Tournaments
                      </h3>
                      <div className="space-y-3">
                        <Card className="bg-[#2D1B4A] border border-[#4F3580]/50">
                          <CardContent className="p-4">
                            <div className="flex justify-between items-center">
                              <div>
                                <h4 className="font-semibold text-white">Summer Showdown Finals</h4>
                                <p className="text-sm text-gray-400">May 15, 2025 • 7:00 PM</p>
                              </div>
                              <Button size="sm" className="bg-[#3F2869] hover:bg-[#4F3580] text-[#F0C14B]">
                                Details
                              </Button>
                            </div>
                          </CardContent>
                        </Card>
                        <Card className="bg-[#2D1B4A] border border-[#4F3580]/50">
                          <CardContent className="p-4">
                            <div className="flex justify-between items-center">
                              <div>
                                <h4 className="font-semibold text-white">Pro League Qualifier</h4>
                                <p className="text-sm text-gray-400">May 22, 2025 • 6:00 PM</p>
                              </div>
                              <Button size="sm" className="bg-[#3F2869] hover:bg-[#4F3580] text-[#F0C14B]">
                                Details
                              </Button>
                            </div>
                          </CardContent>
                        </Card>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              </TabsContent>

              {/* Account Settings Tab */}
              <TabsContent value="account">
                <Card className="bg-[#1A0F2B]/80 border border-[#4F3580] shadow-lg shadow-purple-900/20">
                  <CardHeader>
                    <CardTitle className="text-white">Account Settings</CardTitle>
                    <CardDescription className="text-gray-400">
                      Manage your account information and security settings
                    </CardDescription>
                  </CardHeader>
                  <CardContent className="space-y-6">
                    {/* Profile Information */}
                    <div className="space-y-4">
                      <h3 className="text-lg font-semibold flex items-center text-white">
                        <Settings className="mr-2 h-5 w-5 text-[#F0C14B]" />
                        Profile Information
                      </h3>
                      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                        <div className="space-y-2">
                          <Label htmlFor="username" className="text-gray-300">
                            Username
                          </Label>
                          <Input
                            id="username"
                            defaultValue="NexusXtreme"
                            className="bg-[#2D1B4A] border-[#4F3580] focus-visible:ring-[#F0C14B]"
                          />
                        </div>
                        <div className="space-y-2">
                          <Label htmlFor="display-name" className="text-gray-300">
                            Display Name
                          </Label>
                          <Input
                            id="display-name"
                            defaultValue="Alex Johnson"
                            className="bg-[#2D1B4A] border-[#4F3580] focus-visible:ring-[#F0C14B]"
                          />
                        </div>
                        <div className="space-y-2">
                          <Label htmlFor="email" className="text-gray-300">
                            Email
                          </Label>
                          <Input
                            id="email"
                            type="email"
                            defaultValue="alex@example.com"
                            className="bg-[#2D1B4A] border-[#4F3580] focus-visible:ring-[#F0C14B]"
                          />
                        </div>
                        <div className="space-y-2">
                          <Label htmlFor="phone" className="text-gray-300">
                            Phone Number
                          </Label>
                          <Input
                            id="phone"
                            type="tel"
                            defaultValue="+1 (555) 123-4567"
                            className="bg-[#2D1B4A] border-[#4F3580] focus-visible:ring-[#F0C14B]"
                          />
                        </div>
                      </div>
                      <Button className="bg-[#3F2869] hover:bg-[#4F3580] text-[#F0C14B]">Save Changes</Button>
                    </div>

                    <Separator className="bg-[#4F3580]/50" />

                    {/* Security */}
                    <div className="space-y-4">
                      <h3 className="text-lg font-semibold flex items-center text-white">
                        <Shield className="mr-2 h-5 w-5 text-[#F0C14B]" />
                        Security
                      </h3>
                      <div className="space-y-4">
                        <div className="space-y-2">
                          <Label htmlFor="current-password" className="text-gray-300">
                            Current Password
                          </Label>
                          <Input
                            id="current-password"
                            type="password"
                            className="bg-[#2D1B4A] border-[#4F3580] focus-visible:ring-[#F0C14B]"
                          />
                        </div>
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                          <div className="space-y-2">
                            <Label htmlFor="new-password" className="text-gray-300">
                              New Password
                            </Label>
                            <Input
                              id="new-password"
                              type="password"
                              className="bg-[#2D1B4A] border-[#4F3580] focus-visible:ring-[#F0C14B]"
                            />
                          </div>
                          <div className="space-y-2">
                            <Label htmlFor="confirm-password" className="text-gray-300">
                              Confirm Password
                            </Label>
                            <Input
                              id="confirm-password"
                              type="password"
                              className="bg-[#2D1B4A] border-[#4F3580] focus-visible:ring-[#F0C14B]"
                            />
                          </div>
                        </div>
                        <Button className="bg-[#3F2869] hover:bg-[#4F3580] text-[#F0C14B]">Update Password</Button>
                      </div>

                      <div className="pt-2">
                        <div className="flex items-center justify-between">
                          <div className="space-y-0.5">
                            <h4 className="font-medium text-white">Two-Factor Authentication</h4>
                            <p className="text-sm text-gray-400">Add an extra layer of security to your account</p>
                          </div>
                          <Switch />
                        </div>
                      </div>
                    </div>

                    <Separator className="bg-[#4F3580]/50" />

                    {/* Preferences */}
                    <div className="space-y-4">
                      <h3 className="text-lg font-semibold flex items-center text-white">
                        <Bell className="mr-2 h-5 w-5 text-[#F0C14B]" />
                        Notification Preferences
                      </h3>
                      <div className="space-y-3">
                        <div className="flex items-center justify-between">
                          <div>
                            <h4 className="font-medium text-white">Tournament Reminders</h4>
                            <p className="text-sm text-gray-400">Get notified about upcoming tournaments</p>
                          </div>
                          <Switch defaultChecked />
                        </div>
                        <div className="flex items-center justify-between">
                          <div>
                            <h4 className="font-medium text-white">Team Invitations</h4>
                            <p className="text-sm text-gray-400">Receive notifications for team invites</p>
                          </div>
                          <Switch defaultChecked />
                        </div>
                        <div className="flex items-center justify-between">
                          <div>
                            <h4 className="font-medium text-white">Marketing Emails</h4>
                            <p className="text-sm text-gray-400">Receive promotional offers and updates</p>
                          </div>
                          <Switch />
                        </div>
                      </div>
                    </div>

                    <Separator className="bg-[#4F3580]/50" />

                    {/* Privacy */}
                    <div className="space-y-4">
                      <h3 className="text-lg font-semibold flex items-center text-white">
                        <Eye className="mr-2 h-5 w-5 text-[#F0C14B]" />
                        Privacy Settings
                      </h3>
                      <div className="space-y-3">
                        <div className="flex items-center justify-between">
                          <div>
                            <h4 className="font-medium text-white">Profile Visibility</h4>
                            <p className="text-sm text-gray-400">Make your profile visible to other users</p>
                          </div>
                          <Switch defaultChecked />
                        </div>
                        <div className="flex items-center justify-between">
                          <div>
                            <h4 className="font-medium text-white">Show Online Status</h4>
                            <p className="text-sm text-gray-400">Let others see when you're online</p>
                          </div>
                          <Switch defaultChecked />
                        </div>
                        <div className="flex items-center justify-between">
                          <div>
                            <h4 className="font-medium text-white">Show Game Activity</h4>
                            <p className="text-sm text-gray-400">Share what games you're currently playing</p>
                          </div>
                          <Switch defaultChecked />
                        </div>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              </TabsContent>

              {/* Tournaments Tab */}
              <TabsContent value="tournaments">
                <Card className="bg-[#1A0F2B]/80 border border-[#4F3580] shadow-lg shadow-purple-900/20">
                  <CardHeader>
                    <CardTitle className="text-white flex items-center gap-2">
                      <Trophy className="h-5 w-5 text-[#F0C14B]" />
                      My Tournaments
                    </CardTitle>
                    <CardDescription className="text-gray-400">
                      Your tournament participation history and current matches
                    </CardDescription>
                  </CardHeader>
                  <CardContent>
                    {tournamentsLoading ? (
                      <div className="flex items-center justify-center py-8">
                        <div className="text-white text-xl">Loading tournaments...</div>
                      </div>
                    ) : tournaments && tournaments.length > 0 ? (
                      <div className="space-y-6">
                        {tournaments.map((tournamentData, index) => (
                          <div key={index} className="p-6 bg-[#2D1B4A] rounded-lg border border-[#4F3580]/50">
                            {/* Tournament Header */}
                            <div className="flex justify-between items-start mb-4">
                              <div>
                                <h3 className="text-xl font-semibold text-white mb-1">
                                  {tournamentData.tournament.tournamentName}
                                </h3>
                                <div className="flex items-center gap-3 text-sm text-gray-400">
                                  <span className="capitalize">{tournamentData.tournament.gameTitle}</span>
                                  <span>•</span>
                                  <span>{new Date(tournamentData.tournament.startDate).toLocaleDateString()}</span>
                                  <span>•</span>
                                  <span>{tournamentData.stats.totalParticipants} participants</span>
                                </div>
                              </div>
                              <div className="text-right">
                                <Badge className={`${
                                  tournamentData.tournament.status === 'completed' ? 'bg-green-600' :
                                  tournamentData.tournament.status === 'ongoing' ? 'bg-blue-600' :
                                  tournamentData.tournament.status === 'cancelled' ? 'bg-red-600' :
                                  'bg-gray-600'
                                } text-white`}>
                                  {tournamentData.tournament.status}
                                </Badge>
                                <div className="text-lg font-bold text-[#F0C14B] mt-1">
                                  {tournamentData.stats.placementText}
                                </div>
                              </div>
                            </div>

                            {/* Tournament Stats */}
                            <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-4">
                              <div className="text-center p-3 bg-[#1A0F2B] rounded border border-[#4F3580]/30">
                                <div className="text-lg font-bold text-white">{tournamentData.stats.matchesPlayed}</div>
                                <div className="text-xs text-gray-400">Matches Played</div>
                              </div>
                              <div className="text-center p-3 bg-[#1A0F2B] rounded border border-[#4F3580]/30">
                                <div className="text-lg font-bold text-green-400">{tournamentData.stats.matchesWon}</div>
                                <div className="text-xs text-gray-400">Matches Won</div>
                              </div>
                              <div className="text-center p-3 bg-[#1A0F2B] rounded border border-[#4F3580]/30">
                                <div className="text-lg font-bold text-[#F0C14B]">{tournamentData.stats.winRate}%</div>
                                <div className="text-xs text-gray-400">Win Rate</div>
                              </div>
                              <div className="text-center p-3 bg-[#1A0F2B] rounded border border-[#4F3580]/30">
                                <div className="text-lg font-bold text-purple-400">
                                  ${tournamentData.stats.earnings.toLocaleString()}
                                </div>
                                <div className="text-xs text-gray-400">Earnings</div>
                              </div>
                            </div>

                            {/* Next Match */}
                            {tournamentData.nextMatch && (
                              <div className="mb-4 p-4 bg-[#1A0F2B] rounded border border-green-500/50">
                                <div className="flex items-center gap-2 mb-2">
                                  <Calendar className="w-4 h-4 text-green-400" />
                                  <span className="text-green-400 font-medium">Next Match</span>
                                </div>
                                <div className="flex justify-between items-center">
                                  <div>
                                    <p className="text-white font-medium">
                                      Round {tournamentData.nextMatch.round} - Match {tournamentData.nextMatch.matchNumber}
                                    </p>
                                    <p className="text-gray-400 text-sm">
                                      vs {tournamentData.nextMatch.opponent.name}
                                    </p>
                                  </div>
                                  <div className="text-right">
                                    {tournamentData.nextMatch.scheduledTime ? (
                                      <p className="text-[#F0C14B] text-sm">
                                        {new Date(tournamentData.nextMatch.scheduledTime).toLocaleString()}
                                      </p>
                                    ) : (
                                      <p className="text-gray-400 text-sm">TBD</p>
                                    )}
                                    <Badge className="bg-blue-600 text-white">
                                      {tournamentData.nextMatch.status}
                                    </Badge>
                                  </div>
                                </div>
                              </div>
                            )}

                            {/* Team Info */}
                            <div className="mb-4">
                              <div className="text-sm text-gray-400 mb-1">Team</div>
                              {tournamentData.participation.isSoloEntry ? (
                                <div className="text-white font-medium">Solo Entry</div>
                              ) : (
                                <div>
                                  <div className="text-white font-medium mb-2">
                                    {tournamentData.participation.teamName}
                                  </div>
                                  {tournamentData.participation.teamMembers && 
                                   tournamentData.participation.teamMembers.length > 0 && (
                                    <div className="space-y-1">
                                      <div className="text-xs text-gray-500 mb-1">Team Members:</div>
                                      <div className="flex flex-wrap gap-2">
                                        {tournamentData.participation.teamMembers.map((member, memberIndex) => (
                                          <Badge 
                                            key={memberIndex} 
                                            className="bg-[#3F2869] text-[#F0C14B] text-xs"
                                          >
                                            {member.user?.username || member.username}
                                            {member.isValidated && (
                                              <span className="ml-1 text-green-400">✓</span>
                                            )}
                                          </Badge>
                                        ))}
                                      </div>
                                    </div>
                                  )}
                                </div>
                              )}
                            </div>

                            {/* Match History Preview */}
                            {tournamentData.matchHistory && tournamentData.matchHistory.length > 0 && (
                              <div>
                                <div className="text-sm text-gray-400 mb-2">Recent Matches</div>
                                <div className="space-y-2">
                                  {tournamentData.matchHistory.slice(0, 3).map((match, matchIndex) => (
                                    <div key={matchIndex} className="flex justify-between items-center p-2 bg-[#1A0F2B] rounded border border-[#4F3580]/30">
                                      <div className="flex items-center gap-3">
                                        <span className="text-gray-400 text-sm">
                                          R{match.round}M{match.matchNumber}
                                        </span>
                                        <span className="text-white text-sm">
                                          {match.team1.name} vs {match.team2.name}
                                        </span>
                                      </div>
                                      <div className="flex items-center gap-2">
                                        {match.status === 'completed' && (
                                          <>
                                            <span className="text-gray-400 text-sm">
                                              {match.team1.score} - {match.team2.score}
                                            </span>
                                            <Badge className={`${match.userWon ? 'bg-green-600' : 'bg-red-600'} text-white`}>
                                              {match.userWon ? 'Won' : 'Lost'}
                                            </Badge>
                                          </>
                                        )}
                                        {match.status !== 'completed' && (
                                          <Badge className="bg-yellow-600 text-white">
                                            {match.status}
                                          </Badge>
                                        )}
                                      </div>
                                    </div>
                                  ))}
                                  {tournamentData.matchHistory.length > 3 && (
                                    <div className="text-center">
                                      <button className="text-[#F0C14B] text-sm hover:underline">
                                        View All Matches ({tournamentData.matchHistory.length})
                                      </button>
                                    </div>
                                  )}
                                </div>
                              </div>
                            )}
                          </div>
                        ))}
                      </div>
                    ) : (
                      <div className="text-center py-8">
                        <Trophy className="w-12 h-12 text-gray-500 mx-auto mb-3" />
                        <p className="text-gray-400">No tournaments participated yet.</p>
                        <p className="text-gray-500 text-sm">
                          <Link href="/tournaments" className="text-[#F0C14B] hover:underline">
                            Browse tournaments
                          </Link> to get started!
                        </p>
                      </div>
                    )}
                  </CardContent>
                </Card>
              </TabsContent>

              {/* Linked Accounts Tab */}
              <TabsContent value="linked">
                <Card className="bg-[#1A0F2B]/80 border border-[#4F3580] shadow-lg shadow-purple-900/20">
                  <CardHeader>
                    <div className="flex justify-between items-center">
                      <div>
                        <CardTitle className="text-white flex items-center gap-2">
                          <LinkIcon className="h-5 w-5 text-[#F0C14B]" />
                          Linked Accounts
                        </CardTitle>
                        <CardDescription className="text-gray-400">
                          Connect your gaming accounts to showcase your achievements
                        </CardDescription>
                      </div>
                      <Button
                        size="sm"
                        onClick={() => setShowAddAccount(true)}
                        className="bg-[#3F2869] hover:bg-[#4F3580] text-[#F0C14B]"
                      >
                        <Plus className="w-4 h-4 mr-1" />
                        Add Account
                      </Button>
                    </div>
                  </CardHeader>
                  <CardContent>
                    {showAddAccount && (
                      <div className="mb-4 p-4 bg-[#2D1B4A] rounded-lg border border-[#4F3580]/50">
                        <div className="flex gap-2 mb-3">
                          <Select value={newAccount.platform} onValueChange={(value) => setNewAccount({ ...newAccount, platform: value })}>
                            <SelectTrigger className="bg-[#1A0F2B] border-[#4F3580] text-white">
                              <SelectValue placeholder="Platform" />
                            </SelectTrigger>
                            <SelectContent className="bg-[#2D1B4A] border-[#4F3580]">
                              <SelectItem value="discord">Discord</SelectItem>
                              <SelectItem value="twitch">Twitch</SelectItem>
                              <SelectItem value="steam">Steam</SelectItem>
                              <SelectItem value="epic">Epic Games</SelectItem>
                              <SelectItem value="xbox">Xbox Live</SelectItem>
                              <SelectItem value="playstation">PlayStation</SelectItem>
                            </SelectContent>
                          </Select>
                          <Input
                            placeholder="Username"
                            value={newAccount.username}
                            onChange={(e) => setNewAccount({ ...newAccount, username: e.target.value })}
                            className="bg-[#1A0F2B] border-[#4F3580] text-white"
                          />
                        </div>
                        <div className="flex gap-2">
                          <Button size="sm" onClick={addLinkedAccount} className="bg-green-600 hover:bg-green-700">
                            Add
                          </Button>
                          <Button size="sm" variant="outline" onClick={() => setShowAddAccount(false)} className="border-[#4F3580]">
                            Cancel
                          </Button>
                        </div>
                      </div>
                    )}

                    {profile.linkedAccounts && profile.linkedAccounts.length > 0 ? (
                      <div className="space-y-3">
                        {profile.linkedAccounts.map((account, index) => (
                          <div key={index} className="flex items-center justify-between p-3 bg-[#2D1B4A] rounded-lg border border-[#4F3580]/50">
                            <div className="flex items-center gap-3">
                              {getPlatformIcon(account.platform)}
                              <div>
                                <p className="text-white font-medium">{account.username}</p>
                                <p className="text-gray-400 text-sm capitalize">{account.platform}</p>
                              </div>
                            </div>
                            <div className="flex items-center gap-2">
                              {account.verified ? (
                                <Badge className="bg-green-600 text-white">Verified</Badge>
                              ) : (
                                <Badge className="bg-gray-600 text-white">Unverified</Badge>
                              )}
                              <Button size="sm" variant="outline" className="text-red-400 border-red-400">
                                <X className="w-3 h-3" />
                              </Button>
                            </div>
                          </div>
                        ))}
                      </div>
                    ) : (
                      <div className="text-center py-8">
                        <LinkIcon className="w-12 h-12 text-gray-500 mx-auto mb-3" />
                        <p className="text-gray-400">No linked accounts yet.</p>
                        <p className="text-gray-500 text-sm">Connect your gaming accounts to showcase your achievements!</p>
                      </div>
                    )}
                  </CardContent>
                </Card>
              </TabsContent>

              {/* Rewards Tab */}
              <TabsContent value="rewards">
                <Card className="bg-[#1A0F2B]/80 border border-[#4F3580] shadow-lg shadow-purple-900/20">
                  <CardHeader>
                    <div className="flex justify-between items-center">
                      <div>
                        <CardTitle className="text-white flex items-center gap-2">
                          <Trophy className="h-5 w-5 text-[#F0C14B]" />
                          Rewards & Points
                        </CardTitle>
                        <CardDescription className="text-gray-400">
                          Your earned rewards and points balance
                        </CardDescription>
                      </div>
                      <div className="text-right">
                        <div className="text-2xl font-bold text-[#F0C14B]">{profile.availablePoints}</div>
                        <div className="text-sm text-gray-400">Available Points</div>
                      </div>
                    </div>
                  </CardHeader>
                  <CardContent>
                    {/* Points Summary */}
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-6">
                      <div className="p-4 bg-[#2D1B4A] rounded-lg border border-[#4F3580]/50 text-center">
                        <Trophy className="w-8 h-8 text-[#F0C14B] mx-auto mb-2" />
                        <div className="text-2xl font-bold text-white">{profile.totalPoints}</div>
                        <div className="text-sm text-gray-400">Total Points Earned</div>
                      </div>
                      <div className="p-4 bg-[#2D1B4A] rounded-lg border border-[#4F3580]/50 text-center">
                        <Star className="w-8 h-8 text-[#F0C14B] mx-auto mb-2" />
                        <div className="text-2xl font-bold text-white">{profile.availablePoints}</div>
                        <div className="text-sm text-gray-400">Available to Spend</div>
                      </div>
                      <div className="p-4 bg-[#2D1B4A] rounded-lg border border-[#4F3580]/50 text-center">
                        <Award className="w-8 h-8 text-[#F0C14B] mx-auto mb-2" />
                        <div className="text-2xl font-bold text-white">{rewards.length}</div>
                        <div className="text-sm text-gray-400">Total Rewards</div>
                      </div>
                    </div>

                    <Separator className="bg-[#4F3580]/50 my-6" />

                    {/* Recent Rewards */}
                    <div>
                      <h3 className="text-lg font-semibold mb-4 text-white">Recent Rewards</h3>
                      {rewards && rewards.length > 0 ? (
                        <div className="space-y-3">
                          {rewards.slice(0, 5).map((userReward, index) => (
                            <div key={index} className="flex items-center justify-between p-3 bg-[#2D1B4A] rounded-lg border border-[#4F3580]/50">
                              <div className="flex items-center gap-3">
                                <Award className="w-6 h-6 text-[#F0C14B]" />
                                <div>
                                  <p className="text-white font-medium">{userReward.reward.name}</p>
                                  <p className="text-gray-400 text-sm">{userReward.reward.description}</p>
                                  <div className="flex items-center gap-2 mt-1">
                                    <Badge className={`text-white ${
                                      userReward.reward.rarity === 'legendary' ? 'bg-orange-600' :
                                      userReward.reward.rarity === 'epic' ? 'bg-purple-600' :
                                      userReward.reward.rarity === 'rare' ? 'bg-blue-600' :
                                      userReward.reward.rarity === 'uncommon' ? 'bg-green-600' : 'bg-gray-600'
                                    }`}>
                                      {userReward.reward.rarity}
                                    </Badge>
                                    {userReward.placement && (
                                      <Badge className="bg-[#F0C14B] text-black">
                                        {userReward.placement} Place
                                      </Badge>
                                    )}
                                  </div>
                                </div>
                              </div>
                              <div className="text-right">
                                <div className="text-[#F0C14B] font-bold">+{userReward.pointsEarned}</div>
                                <div className="text-gray-400 text-sm">
                                  {new Date(userReward.earnedAt).toLocaleDateString()}
                                </div>
                                {userReward.isRedeemed && (
                                  <Badge className="bg-green-600 text-white">Redeemed</Badge>
                                )}
                              </div>
                            </div>
                          ))}
                        </div>
                      ) : (
                        <div className="text-center py-8">
                          <Trophy className="w-12 h-12 text-gray-500 mx-auto mb-3" />
                          <p className="text-gray-400">No rewards earned yet.</p>
                          <p className="text-gray-500 text-sm">Participate in tournaments to earn rewards!</p>
                        </div>
                      )}
                    </div>
                  </CardContent>
                </Card>
              </TabsContent>

              {/* Achievements Tab */}
              <TabsContent value="achievements">
                <Card className="bg-[#1A0F2B]/80 border border-[#4F3580] shadow-lg shadow-purple-900/20">
                  <CardHeader>
                    <CardTitle className="text-white flex items-center gap-2">
                      <Award className="h-5 w-5 text-[#F0C14B]" />
                      Achievements
                    </CardTitle>
                    <CardDescription className="text-gray-400">
                      Your in-game accomplishments and milestones
                    </CardDescription>
                  </CardHeader>
                  <CardContent>
                    <div className="text-center py-8">
                      <Trophy className="w-12 h-12 text-gray-500 mx-auto mb-3" />
                      <p className="text-gray-400">No achievements yet.</p>
                      <p className="text-gray-500 text-sm">Participate in tournaments to earn achievements!</p>
                    </div>
                  </CardContent>
                </Card>
              </TabsContent>
            </Tabs>
          </div>
        </div>
      </div>
    </div>
  )
}
