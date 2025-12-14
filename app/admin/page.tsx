"use client"

import { useState, useEffect } from "react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Badge } from "@/components/ui/badge"
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import {
  Users,
  Trophy,
  Calendar,
  Activity,
  Shield,
  Settings,
  AlertTriangle,
  CheckCircle,
  XCircle,
  Crown,
  UserCog,
  Search,
  Filter,
  MoreHorizontal
} from "lucide-react"
import { toast } from "sonner"

interface DashboardStats {
  totalUsers: number;
  totalTournaments: number;
  activeTournaments: number;
  totalRegistrations: number;
}

interface User {
  _id: string;
  username: string;
  email: string;
  role: string;
  status: string;
  createdAt: string;
  level: number;
  totalPoints: number;
}

interface Tournament {
  _id: string;
  tournamentName: string;
  gameTitle: string;
  status: string;
  createdAt: string;
  createdBy: {
    username: string;
  };
  maxParticipants: number;
  totalPrizePool: number;
}

export default function AdminPage() {
  const [stats, setStats] = useState<DashboardStats | null>(null);
  const [users, setUsers] = useState<User[]>([]);
  const [tournaments, setTournaments] = useState<Tournament[]>([]);
  const [loading, setLoading] = useState(true);
  const [selectedUser, setSelectedUser] = useState<User | null>(null);

  useEffect(() => {
    // Check if user is admin
    const userInfo = localStorage.getItem('userInfo');
    if (!userInfo) {
      window.location.href = '/login';
      return;
    }

    const user = JSON.parse(userInfo);
    if (user.role !== 'admin') {
      toast.error('Access denied. Admin privileges required.');
      window.location.href = '/';
      return;
    }

    fetchDashboardData();
  }, []);

  const fetchDashboardData = async () => {
    try {
      const token = localStorage.getItem('token');
      
      // Fetch dashboard stats
      const statsResponse = await fetch('/api/admin/dashboard', {
        headers: { Authorization: `Bearer ${token}` }
      });
      
      if (statsResponse.ok) {
        const statsData = await statsResponse.json();
        setStats(statsData.data);
      }

      // Fetch users
      const usersResponse = await fetch('/api/admin/users', {
        headers: { Authorization: `Bearer ${token}` }
      });
      
      if (usersResponse.ok) {
        const usersData = await usersResponse.json();
        setUsers(usersData.data.users);
      }

      // Fetch tournaments
      const tournamentsResponse = await fetch('/api/tournaments', {
        headers: { Authorization: `Bearer ${token}` }
      });
      
      if (tournamentsResponse.ok) {
        const tournamentsData = await tournamentsResponse.json();
        setTournaments(tournamentsData.data);
      }

    } catch (error) {
      console.error('Error fetching admin data:', error);
      toast.error('Failed to load admin dashboard');
    } finally {
      setLoading(false);
    }
  };

  const updateUserStatus = async (userId: string, status: string, role?: string) => {
    try {
      const token = localStorage.getItem('token');
      const response = await fetch(`/api/admin/users/${userId}`, {
        method: 'PATCH',
        headers: {
          'Content-Type': 'application/json',
          Authorization: `Bearer ${token}`
        },
        body: JSON.stringify({ status, role })
      });

      if (response.ok) {
        toast.success('User updated successfully');
        fetchDashboardData(); // Refresh data
      } else {
        throw new Error('Failed to update user');
      }
    } catch (error) {
      console.error('Error updating user:', error);
      toast.error('Failed to update user');
    }
  };

  const getStatusBadge = (status: string) => {
    switch (status) {
      case 'active':
        return <Badge className="bg-green-500 text-white">Active</Badge>;
      case 'inactive':
        return <Badge className="bg-gray-500 text-white">Inactive</Badge>;
      case 'banned':
        return <Badge className="bg-red-500 text-white">Banned</Badge>;
      case 'suspended':
        return <Badge className="bg-orange-500 text-white">Suspended</Badge>;
      default:
        return <Badge>{status}</Badge>;
    }
  };

  const getRoleBadge = (role: string) => {
    switch (role) {
      case 'admin':
        return <Badge className="bg-purple-500 text-white"><Crown className="w-3 h-3 mr-1" />Admin</Badge>;
      case 'moderator':
        return <Badge className="bg-blue-500 text-white"><Shield className="w-3 h-3 mr-1" />Moderator</Badge>;
      case 'organizer':
        return <Badge className="bg-indigo-500 text-white"><Trophy className="w-3 h-3 mr-1" />Organizer</Badge>;
      default:
        return <Badge className="bg-gray-500 text-white"><Users className="w-3 h-3 mr-1" />Player</Badge>;
    }
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-[#1A0F2B] to-[#2D1B4A] flex items-center justify-center">
        <div className="text-white text-xl">Loading admin dashboard...</div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-[#1A0F2B] to-[#2D1B4A] p-8">
      <div className="max-w-7xl mx-auto space-y-8">
        {/* Header */}
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-4xl font-bold text-white mb-2">Admin Panel</h1>
            <p className="text-gray-300">Manage users, tournaments, and system settings</p>
          </div>
          <div className="flex items-center gap-2">
            <Shield className="w-6 h-6 text-purple-400" />
            <span className="text-purple-400 font-semibold">Administrator</span>
          </div>
        </div>

        {/* Dashboard Stats */}
        {stats && (
          <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
            <Card className="bg-[#2D1B4A] border-purple-900/40">
              <CardContent className="p-6">
                <div className="flex items-center gap-4">
                  <div className="p-3 bg-blue-500/20 rounded-lg">
                    <Users className="w-6 h-6 text-blue-400" />
                  </div>
                  <div>
                    <p className="text-gray-400 text-sm">Total Users</p>
                    <p className="text-2xl font-bold text-white">{stats.totalUsers}</p>
                  </div>
                </div>
              </CardContent>
            </Card>

            <Card className="bg-[#2D1B4A] border-purple-900/40">
              <CardContent className="p-6">
                <div className="flex items-center gap-4">
                  <div className="p-3 bg-purple-500/20 rounded-lg">
                    <Trophy className="w-6 h-6 text-purple-400" />
                  </div>
                  <div>
                    <p className="text-gray-400 text-sm">Total Tournaments</p>
                    <p className="text-2xl font-bold text-white">{stats.totalTournaments}</p>
                  </div>
                </div>
              </CardContent>
            </Card>

            <Card className="bg-[#2D1B4A] border-purple-900/40">
              <CardContent className="p-6">
                <div className="flex items-center gap-4">
                  <div className="p-3 bg-green-500/20 rounded-lg">
                    <Activity className="w-6 h-6 text-green-400" />
                  </div>
                  <div>
                    <p className="text-gray-400 text-sm">Active Tournaments</p>
                    <p className="text-2xl font-bold text-white">{stats.activeTournaments}</p>
                  </div>
                </div>
              </CardContent>
            </Card>

            <Card className="bg-[#2D1B4A] border-purple-900/40">
              <CardContent className="p-6">
                <div className="flex items-center gap-4">
                  <div className="p-3 bg-orange-500/20 rounded-lg">
                    <Calendar className="w-6 h-6 text-orange-400" />
                  </div>
                  <div>
                    <p className="text-gray-400 text-sm">Total Registrations</p>
                    <p className="text-2xl font-bold text-white">{stats.totalRegistrations}</p>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>
        )}

        {/* Main Content */}
        <Tabs defaultValue="users" className="w-full">
          <TabsList className="bg-[#2D1B4A] border border-purple-900/40">
            <TabsTrigger value="users" className="data-[state=active]:bg-purple-600 data-[state=active]:text-white">
              <Users className="w-4 h-4 mr-2" />
              User Management
            </TabsTrigger>
            <TabsTrigger value="tournaments" className="data-[state=active]:bg-purple-600 data-[state=active]:text-white">
              <Trophy className="w-4 h-4 mr-2" />
              Tournament Management
            </TabsTrigger>
            <TabsTrigger value="settings" className="data-[state=active]:bg-purple-600 data-[state=active]:text-white">
              <Settings className="w-4 h-4 mr-2" />
              System Settings
            </TabsTrigger>
          </TabsList>

          {/* User Management Tab */}
          <TabsContent value="users">
            <Card className="bg-[#2D1B4A] border-purple-900/40">
              <CardHeader>
                <div className="flex items-center justify-between">
                  <div>
                    <CardTitle className="text-white">User Management</CardTitle>
                    <CardDescription className="text-gray-400">
                      Manage user accounts, roles, and permissions
                    </CardDescription>
                  </div>
                  <div className="flex items-center gap-2">
                    <div className="relative">
                      <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-4 h-4" />
                      <Input
                        placeholder="Search users..."
                        className="pl-10 bg-[#1A0F2B] border-purple-900/40 text-white"
                      />
                    </div>
                    <Button variant="outline" size="sm" className="border-purple-900/40">
                      <Filter className="w-4 h-4 mr-2" />
                      Filter
                    </Button>
                  </div>
                </div>
              </CardHeader>
              <CardContent>
                <div className="overflow-x-auto">
                  <Table>
                    <TableHeader>
                      <TableRow>
                        <TableHead className="text-gray-300">User</TableHead>
                        <TableHead className="text-gray-300">Role</TableHead>
                        <TableHead className="text-gray-300">Status</TableHead>
                        <TableHead className="text-gray-300">Level</TableHead>
                        <TableHead className="text-gray-300">Points</TableHead>
                        <TableHead className="text-gray-300">Joined</TableHead>
                        <TableHead className="text-gray-300">Actions</TableHead>
                      </TableRow>
                    </TableHeader>
                    <TableBody>
                      {users.map((user) => (
                        <TableRow key={user._id}>
                          <TableCell>
                            <div>
                              <div className="font-medium text-white">{user.username}</div>
                              <div className="text-sm text-gray-400">{user.email}</div>
                            </div>
                          </TableCell>
                          <TableCell>{getRoleBadge(user.role)}</TableCell>
                          <TableCell>{getStatusBadge(user.status)}</TableCell>
                          <TableCell className="text-white">{user.level || 1}</TableCell>
                          <TableCell className="text-white">{user.totalPoints || 0}</TableCell>
                          <TableCell className="text-gray-400">
                            {new Date(user.createdAt).toLocaleDateString()}
                          </TableCell>
                          <TableCell>
                            <div className="flex items-center gap-2">
                              <Select
                                onValueChange={(value) => updateUserStatus(user._id, user.status, value)}
                                defaultValue={user.role}
                              >
                                <SelectTrigger className="w-32 bg-[#1A0F2B] border-purple-900/40 text-white">
                                  <SelectValue />
                                </SelectTrigger>
                                <SelectContent className="bg-[#2D1B4A] border-purple-900/40">
                                  <SelectItem value="player">Player</SelectItem>
                                  <SelectItem value="organizer">Organizer</SelectItem>
                                  <SelectItem value="moderator">Moderator</SelectItem>
                                  <SelectItem value="admin">Admin</SelectItem>
                                </SelectContent>
                              </Select>
                              <Select
                                onValueChange={(value) => updateUserStatus(user._id, value, user.role)}
                                defaultValue={user.status}
                              >
                                <SelectTrigger className="w-32 bg-[#1A0F2B] border-purple-900/40 text-white">
                                  <SelectValue />
                                </SelectTrigger>
                                <SelectContent className="bg-[#2D1B4A] border-purple-900/40">
                                  <SelectItem value="active">Active</SelectItem>
                                  <SelectItem value="inactive">Inactive</SelectItem>
                                  <SelectItem value="suspended">Suspended</SelectItem>
                                  <SelectItem value="banned">Banned</SelectItem>
                                </SelectContent>
                              </Select>
                            </div>
                          </TableCell>
                        </TableRow>
                      ))}
                    </TableBody>
                  </Table>
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          {/* Tournament Management Tab */}
          <TabsContent value="tournaments">
            <Card className="bg-[#2D1B4A] border-purple-900/40">
              <CardHeader>
                <CardTitle className="text-white">Tournament Management</CardTitle>
                <CardDescription className="text-gray-400">
                  Monitor and manage tournaments across the platform
                </CardDescription>
              </CardHeader>
              <CardContent>
                <div className="overflow-x-auto">
                  <Table>
                    <TableHeader>
                      <TableRow>
                        <TableHead className="text-gray-300">Tournament</TableHead>
                        <TableHead className="text-gray-300">Game</TableHead>
                        <TableHead className="text-gray-300">Organizer</TableHead>
                        <TableHead className="text-gray-300">Status</TableHead>
                        <TableHead className="text-gray-300">Prize Pool</TableHead>
                        <TableHead className="text-gray-300">Participants</TableHead>
                        <TableHead className="text-gray-300">Created</TableHead>
                      </TableRow>
                    </TableHeader>
                    <TableBody>
                      {tournaments.map((tournament) => (
                        <TableRow key={tournament._id}>
                          <TableCell className="font-medium text-white">
                            {tournament.tournamentName}
                          </TableCell>
                          <TableCell className="text-gray-300">{tournament.gameTitle}</TableCell>
                          <TableCell className="text-gray-300">
                            {tournament.createdBy?.username || 'Unknown'}
                          </TableCell>
                          <TableCell>
                            <Badge className={
                              tournament.status === 'ongoing' ? 'bg-green-500 text-white' :
                              tournament.status === 'upcoming' ? 'bg-blue-500 text-white' :
                              tournament.status === 'completed' ? 'bg-gray-500 text-white' :
                              'bg-yellow-500 text-black'
                            }>
                              {tournament.status}
                            </Badge>
                          </TableCell>
                          <TableCell className="text-white">
                            ${tournament.totalPrizePool?.toLocaleString() || '0'}
                          </TableCell>
                          <TableCell className="text-white">
                            {tournament.maxParticipants || 'N/A'}
                          </TableCell>
                          <TableCell className="text-gray-400">
                            {new Date(tournament.createdAt).toLocaleDateString()}
                          </TableCell>
                        </TableRow>
                      ))}
                    </TableBody>
                  </Table>
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          {/* System Settings Tab */}
          <TabsContent value="settings">
            <Card className="bg-[#2D1B4A] border-purple-900/40">
              <CardHeader>
                <CardTitle className="text-white">System Settings</CardTitle>
                <CardDescription className="text-gray-400">
                  Configure platform settings and preferences
                </CardDescription>
              </CardHeader>
              <CardContent className="space-y-6">
                <div className="text-center py-8">
                  <Settings className="w-16 h-16 text-gray-400 mx-auto mb-4" />
                  <h3 className="text-xl font-semibold text-white mb-2">System Settings</h3>
                  <p className="text-gray-400">Advanced configuration options coming soon...</p>
                </div>
              </CardContent>
            </Card>
          </TabsContent>
        </Tabs>
      </div>
    </div>
  );
} 