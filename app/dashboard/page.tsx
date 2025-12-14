"use client"

import Link from "next/link"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card"
import { PlusCircle, Trophy, Calendar, Users, BarChart, Loader2, Edit, Trash2, Play, Pause, Target, Crown, Plus, ExternalLink, Copy, CheckCircle, XCircle, Settings, Zap } from "lucide-react"
import { useEffect, useState } from "react"
import axios from "axios"
import { useRouter } from 'next/navigation'
import { Badge } from '@/components/ui/badge'
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs'
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from '@/components/ui/dialog'
import { AlertDialog, AlertDialogAction, AlertDialogCancel, AlertDialogContent, AlertDialogDescription, AlertDialogFooter, AlertDialogHeader, AlertDialogTitle, AlertDialogTrigger } from "@/components/ui/alert-dialog"
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select'
import { Separator } from '@/components/ui/separator'
import { toast } from 'sonner'
import TournamentBracket from '@/components/TournamentBracket'
import MatchSchedule from '@/components/MatchSchedule'
import { cn } from '@/lib/utils'
import { DollarSign, ArrowRight } from 'lucide-react'

interface TournamentStats {
  totalRevenue: number
  avgParticipants: number
  completionRate: number
  totalPrizePoolDistributed: number
}

interface Tournament {
  _id: string;
  tournamentName: string;
  gameTitle: string;
  startDate: string;
  endDate?: string;
  maxParticipants: number;
  totalPrizePool: number;
  registrationFee: number;
  bracketType: string;
  status: 'draft' | 'published' | 'upcoming' | 'ongoing' | 'completed' | 'cancelled';
  createdBy: string;
  createdAt: string;
  participantCount?: number;
  matchesCompleted?: number;
  totalMatches?: number;
  participants?: Array<{
    _id: string;
    teamName: string;
    isSoloEntry: boolean;
    user: {
      username: string;
    };
  }>;
}

interface TournamentParticipant {
  _id: string;
  user: {
    username: string;
    email: string;
  };
  teamName: string;
  registrationStatus: string;
  registrationDate: string;
  checkInDate?: string;
  isSoloEntry: boolean;
  teamMembers?: Array<{
    username: string;
    gameId: string;
    rank: string;
    role: string;
  }>;
}

interface Match {
  id: string;
  team1: {
    id: string;
    name: string;
  };
  team2: {
    id: string;
    name: string;
  };
  scheduledTime?: string;
  status: 'scheduled' | 'in_progress' | 'completed';
  score?: {
    team1: number;
    team2: number;
  };
}

interface BracketTeam {
  id: string;
  name: string;
  eliminated?: boolean;
  finishingPosition?: string;
}

interface BracketMatch {
  id: string;
  round: number;
  matchNumber: number;
  team1: BracketTeam | null;
  team2: BracketTeam | null;
  winner: BracketTeam | null;
  loser: BracketTeam | null;
  status: 'pending' | 'completed' | 'bye';
  nextMatchId?: string;
  finishedPosition?: string;
}

interface BracketRound {
  roundNumber: number;
  roundName: string;
  matches: BracketMatch[];
  eliminatedTeams: BracketTeam[];
  finishingPositions: string[];
}

export default function DashboardPage() {
  const [userTournaments, setUserTournaments] = useState<Tournament[]>([]);
  const [selectedTournament, setSelectedTournament] = useState<Tournament | null>(null);
  const [participants, setParticipants] = useState<TournamentParticipant[]>([]);
  const [matches, setMatches] = useState<Match[]>([]);
  const [stats, setStats] = useState<TournamentStats | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [searchQuery, setSearchQuery] = useState("");
  const [statusFilter, setStatusFilter] = useState("all");
  const router = useRouter();
  const [participantsLoading, setParticipantsLoading] = useState(false);
  const [activeTab, setActiveTab] = useState('participants');

  // Elimination Bracket State
  const [bracket, setBracket] = useState<BracketRound[]>([]);
  const [currentRound, setCurrentRound] = useState<number>(1);
  const [champion, setChampion] = useState<BracketTeam | null>(null);
  const [tournamentComplete, setTournamentComplete] = useState(false);
  const [bracketLoading, setBracketLoading] = useState(false);

  // Manual Tournament Management Functions
  const [availableTeams, setAvailableTeams] = useState<BracketTeam[]>([]);
  const [selectedTeam1, setSelectedTeam1] = useState<string>('');
  const [selectedTeam2, setSelectedTeam2] = useState<string>('');
  const [newMatchTeam1, setNewMatchTeam1] = useState<string>('');
  const [newMatchTeam2, setNewMatchTeam2] = useState<string>('');

  useEffect(() => {
    fetchUserTournaments();
  }, []);

  useEffect(() => {
    if (selectedTournament && (activeTab === 'participants' || activeTab === 'bracket')) {
      fetchParticipants(selectedTournament._id);
    }
  }, [selectedTournament, activeTab]);

  const fetchUserTournaments = async () => {
    try {
      setLoading(true);
      const token = localStorage.getItem('token');
      if (!token) {
        setError('Please log in to view your tournaments');
        return;
      }

      const response = await axios.get(
      '/api/tournaments/user/tournaments',
        {
          headers: {
            Authorization: `Bearer ${token}`
          }
        }
      );
      setUserTournaments(response.data.data);
      calculateStats(response.data.data);
      setError(null);
    } catch (error) {
      console.error('Error fetching tournaments:', error);
      setError('Failed to fetch tournaments');
    } finally {
      setLoading(false);
    }
  };

  const calculateStats = (tournamentData: Tournament[]) => {
    const totalRevenue = tournamentData.reduce((sum, t) => sum + (t.registrationFee * (t.participantCount || 0)), 0)
    const avgParticipants = tournamentData.length > 0 ? 
      tournamentData.reduce((sum, t) => sum + (t.participantCount || 0), 0) / tournamentData.length : 0
    const completedTournaments = tournamentData.filter(t => t.status === 'completed').length
    const completionRate = tournamentData.length > 0 ? (completedTournaments / tournamentData.length) * 100 : 0
    const totalPrizePoolDistributed = tournamentData
      .filter(t => t.status === 'completed')
      .reduce((sum, t) => sum + t.totalPrizePool, 0)

    setStats({
      totalRevenue,
      avgParticipants: Math.round(avgParticipants),
      completionRate: Math.round(completionRate),
      totalPrizePoolDistributed
    })
  };

  const updateTournamentStatus = async (tournamentId: string, newStatus: string) => {
    try {
      const token = localStorage.getItem('token')
      const response = await axios.patch(`/api/tournaments/${tournamentId}/status`, 
        { status: newStatus },
        {
          headers: {
            'Content-Type': 'application/json',
            'Authorization': `Bearer ${token}`
          }
        }
      )

      if (response.data.success) {
        await fetchUserTournaments()
        toast.success(`Tournament status updated to ${newStatus}`)
      }
    } catch (error) {
      console.error("Error updating tournament status:", error)
      toast.error("Failed to update tournament status")
    }
  };

  const deleteTournament = async (tournamentId: string) => {
    try {
      const token = localStorage.getItem('token')
      const response = await axios.delete(`/api/tournaments/${tournamentId}`, {
        headers: {
          'Authorization': `Bearer ${token}`
        }
      })

      if (response.data.success) {
        await fetchUserTournaments()
        toast.success("Tournament deleted successfully")
      }
    } catch (error) {
      console.error("Error deleting tournament:", error)
      toast.error("Failed to delete tournament")
    }
  };

  const generateBracket = async (tournamentId: string, bracketType: string) => {
    try {
      const token = localStorage.getItem('token')
      const response = await axios.post(`/api/tournaments/${tournamentId}/generate-bracket`,
        { bracketType },
        {
          headers: {
            'Content-Type': 'application/json',
            'Authorization': `Bearer ${token}`
          }
        }
      )

      if (response.data.success) {
        toast.success(`${bracketType} bracket generated successfully! Tournament is now live.`)
        await fetchUserTournaments()
      }
    } catch (error) {
      console.error("Error generating bracket:", error)
      toast.error("Failed to generate bracket")
    }
  };

  const calculatePoints = async (tournamentId: string) => {
    try {
      const token = localStorage.getItem('token')
      const response = await axios.post(`/api/tournaments/${tournamentId}/calculate-points`, {},
        {
          headers: {
            'Authorization': `Bearer ${token}`
          }
        }
      )

      if (response.data.success) {
        toast.success("Tournament points calculated and awarded successfully!")
        await fetchUserTournaments()
      }
    } catch (error) {
      console.error("Error calculating points:", error)
      toast.error("Failed to calculate points")
    }
  };

  const copyTournamentLink = (tournamentId: string) => {
    const link = `${window.location.origin}/tournaments/${tournamentId}`
    navigator.clipboard.writeText(link)
    toast.success("Tournament link copied to clipboard!")
  };

  const fetchParticipants = async (tournamentId: string) => {
    setParticipantsLoading(true);
    try {
      const token = localStorage.getItem('token');
      const res = await fetch(
        `/api/tournaments/${tournamentId}/registrations`,
        { headers: { Authorization: `Bearer ${token}` } }
      );
      if (!res.ok) throw new Error('Failed to fetch participants');
      const data = await res.json();
      setParticipants(data);
    } catch (err) {
      setParticipants([]);
    } finally {
      setParticipantsLoading(false);
    }
  };

  const handleManageTournament = async (tournament: Tournament) => {
    setSelectedTournament(tournament);
    await fetchParticipants(tournament._id);
  };

  const handleUpdateParticipantStatus = async (participantId: string, newStatus: string) => {
    try {
      const token = localStorage.getItem('token');
      await axios.patch(
        `/api/tournaments/${selectedTournament?._id}/registrations/${participantId}`,
        { status: newStatus },
        {
          headers: {
            Authorization: `Bearer ${token}`
          }
        }
      );
      await fetchParticipants(selectedTournament!._id);
      toast.success('Participant status updated successfully');
    } catch (error) {
      console.error('Error updating participant status:', error);
      toast.error('Failed to update participant status');
    }
  };

  const handleScheduleMatch = async (matchId: string, scheduledTime: string) => {
    try {
      const token = localStorage.getItem('token');
      await axios.patch(
        `/api/tournaments/${selectedTournament?._id}/matches/${matchId}`,
        { scheduledTime },
        {
          headers: {
            Authorization: `Bearer ${token}`
          }
        }
      );
      // Refresh matches
      toast.success('Match scheduled successfully');
    } catch (error) {
      console.error('Error scheduling match:', error);
      toast.error('Failed to schedule match');
    }
  };

  const handleUpdateMatchScore = async (matchId: string, teamId: string, score: number) => {
    try {
      const token = localStorage.getItem('token');
      const currentScores = matches.find(m => m.id === matchId)?.score || { team1: 0, team2: 0 };
      const newScores = {
        team1: teamId === matches.find(m => m.id === matchId)?.team1.id ? score : currentScores.team1,
        team2: teamId === matches.find(m => m.id === matchId)?.team2.id ? score : currentScores.team2
      };

      await axios.patch(
        `/api/tournaments/${selectedTournament?._id}/matches/${matchId}/score`,
        { score: newScores },
        {
          headers: {
            Authorization: `Bearer ${token}`
          }
        }
      );
      // Refresh matches
      toast.success('Score updated successfully');
    } catch (error) {
      console.error('Error updating score:', error);
      toast.error('Failed to update score');
    }
  };

  const getStatusColor = (status: Tournament['status']) => {
    switch (status) {
      case 'draft': return 'bg-gray-500'
      case 'published': return 'bg-blue-500'
      case 'ongoing': return 'bg-green-500'
      case 'completed': return 'bg-purple-500'
      case 'cancelled': return 'bg-red-500'
      default: return 'bg-gray-500'
    }
  };

  const getStatusActions = (tournament: Tournament) => {
    switch (tournament.status) {
      case 'draft':
        return (
          <div className="flex space-x-2">
            <Button
              size="sm"
              onClick={() => updateTournamentStatus(tournament._id, 'published')}
              className="bg-blue-500 hover:bg-blue-600"
            >
              <Play className="h-4 w-4 mr-1" />
              Publish
            </Button>
          </div>
        )
      case 'published':
        return (
          <div className="flex space-x-2">
            <Button
              size="sm"
              onClick={() => generateBracket(tournament._id, tournament.bracketType)}
              className="bg-green-500 hover:bg-green-600"
            >
              <Target className="h-4 w-4 mr-1" />
              Start Tournament
            </Button>
            <Button
              size="sm"
              variant="outline"
              onClick={() => updateTournamentStatus(tournament._id, 'draft')}
              className="border-gray-500 text-gray-300"
            >
              <Pause className="h-4 w-4 mr-1" />
              Unpublish
            </Button>
          </div>
        )
      case 'ongoing':
        return (
          <div className="flex space-x-2">
            <Button
              size="sm"
              onClick={() => calculatePoints(tournament._id)}
              className="bg-purple-500 hover:bg-purple-600"
            >
              <Trophy className="h-4 w-4 mr-1" />
              Complete & Award Points
            </Button>
          </div>
        )
      case 'completed':
        return (
          <div className="flex items-center space-x-2">
            <CheckCircle className="h-4 w-4 text-green-500" />
            <span className="text-green-400 text-sm">Tournament Completed</span>
          </div>
        )
      default:
        return null
    }
  };

  const formatDate = (dateString: string) => {
    return new Date(dateString).toLocaleDateString('en-US', {
      year: 'numeric',
      month: 'short',
      day: 'numeric'
    });
  };

  // Elimination Bracket Functions
  const generateEliminationBracket = () => {
    if (!selectedTournament || participants.length < 2) {
      toast.error('Need at least 2 participants to generate bracket');
      return;
    }

    setBracketLoading(true);
    const teams: BracketTeam[] = participants.map(p => ({
      id: p._id,
      name: p.isSoloEntry ? p.user.username : p.teamName
    }));

    // Initialize with empty first round for manual setup
    const firstRound: BracketRound = {
      roundNumber: 1,
      roundName: 'Round 1',
      matches: [],
      eliminatedTeams: [],
      finishingPositions: []
    };

    setBracket([firstRound]);
    setCurrentRound(1);
    setChampion(null);
    setTournamentComplete(false);
    setBracketLoading(false);

    toast.success('Tournament initialized! Now create matches for Round 1.');
  };

     // Initialize available teams when bracket is created
  useEffect(() => {
    if (bracket.length > 0 && participants.length > 0) {
      const teams: BracketTeam[] = participants.map(p => ({
        id: p._id,
        name: p.isSoloEntry ? p.user.username : p.teamName
      }));
      setAvailableTeams(teams);
    }
  }, [bracket, participants]);

  // Get available teams for current round (not eliminated)
  const getAvailableTeamsForRound = (roundNumber: number): BracketTeam[] => {
    if (roundNumber === 1) {
      // First round: all teams available except those already in matches
      const teamsInMatches = bracket[0]?.matches.flatMap(m => [m.team1, m.team2]).filter(Boolean) || [];
      return availableTeams.filter(team => !teamsInMatches.some(t => t?.id === team.id));
    } else {
      // Subsequent rounds: winners from previous round
      const previousRound = bracket[roundNumber - 2];
      if (!previousRound) return [];
      
      const winners = previousRound.matches
        .filter(m => m.winner)
        .map(m => m.winner!)
        .filter(team => !team.eliminated);
      
      // Remove teams already assigned to matches in current round
      const currentRound = bracket[roundNumber - 1];
      const teamsInCurrentMatches = currentRound?.matches.flatMap(m => [m.team1, m.team2]).filter(Boolean) || [];
      
      return winners.filter(team => !teamsInCurrentMatches.some(t => t?.id === team.id));
    }
  };

  // Calculate expected number of matches for current round
  const getExpectedMatchesForRound = (roundNumber: number): number => {
    if (roundNumber === 1) {
      // First round: floor(total teams / 2)
      return Math.floor(participants.length / 2);
    } else {
      // Subsequent rounds: floor(winners from previous round / 2)
      const previousRound = bracket[roundNumber - 2];
      if (!previousRound) return 0;
      
      const winnersCount = previousRound.matches.filter(m => m.winner).length;
      return Math.floor(winnersCount / 2);
    }
  };

  // Get total teams available for current round
  const getTotalTeamsForRound = (roundNumber: number): number => {
    if (roundNumber === 1) {
      return participants.length;
    } else {
      const previousRound = bracket[roundNumber - 2];
      if (!previousRound) return 0;
      return previousRound.matches.filter(m => m.winner).length;
    }
  };

  // Create a new match manually
  const createMatch = () => {
    if (!newMatchTeam1 || !newMatchTeam2) {
      toast.error('Please select both teams for the match');
      return;
    }

    if (newMatchTeam1 === newMatchTeam2) {
      toast.error('Teams cannot play against themselves');
      return;
    }

    const team1 = availableTeams.find(t => t.id === newMatchTeam1);
    const team2 = availableTeams.find(t => t.id === newMatchTeam2);

    if (!team1 || !team2) {
      toast.error('Selected teams not found');
      return;
    }

    const updatedBracket = [...bracket];
    const currentRoundIndex = currentRound - 1;
    
    if (!updatedBracket[currentRoundIndex]) {
      toast.error('Current round not found');
      return;
    }

    const newMatch: BracketMatch = {
      id: `r${currentRound}-m${updatedBracket[currentRoundIndex].matches.length + 1}`,
      round: currentRound,
      matchNumber: updatedBracket[currentRoundIndex].matches.length + 1,
      team1,
      team2,
      winner: null,
      loser: null,
      status: 'pending'
    };

    updatedBracket[currentRoundIndex].matches.push(newMatch);
    setBracket(updatedBracket);
    setNewMatchTeam1('');
    setNewMatchTeam2('');
    
    toast.success(`Match ${newMatch.matchNumber} created: ${team1.name} vs ${team2.name}`);
  };

  // Start next round manually
  const startNextRound = () => {
    const currentRoundData = bracket[currentRound - 1];
    if (!currentRoundData) {
      toast.error('Current round not found');
      return;
    }

    // Check if current round is complete
    const incompleteMatches = currentRoundData.matches.filter(m => m.status !== 'completed');
    if (incompleteMatches.length > 0) {
      toast.error(`Complete all matches in ${currentRoundData.roundName} first`);
      return;
    }

    // Get winners from current round
    const winners = currentRoundData.matches.map(m => m.winner!).filter(Boolean);
    
    // Handle BYE - if odd number of teams, one team advances automatically
    const totalTeamsInRound = getTotalTeamsForRound(currentRound);
    const expectedMatches = getExpectedMatchesForRound(currentRound);
    const actualMatches = currentRoundData.matches.length;
    
         if (totalTeamsInRound % 2 === 1 && actualMatches === expectedMatches) {
       // Find the team that didn't get matched (the BYE team)
       const allTeamsForRound = currentRound === 1 
         ? availableTeams 
         : bracket[currentRound - 2]?.matches.map(m => m.winner!).filter(Boolean) || [];
       
       const teamsInMatches = currentRoundData.matches.flatMap(m => [m.team1, m.team2]).filter(Boolean);
       const byeTeam = allTeamsForRound.find(team => 
         !teamsInMatches.some(t => t?.id === team.id)
       );
       
       if (byeTeam) {
         winners.push(byeTeam);
         toast.info(`${byeTeam.name} advances automatically (BYE)`);
       }
     }
    
    if (winners.length < 2) {
      toast.error('Need at least 2 winners to continue to next round');
      return;
    }

    if (winners.length === 1) {
      // Tournament complete
      setChampion(winners[0]);
      setTournamentComplete(true);
      toast.success(`🏆 Tournament Complete! Champion: ${winners[0].name}`);
      return;
    }

    // Create next round
    const nextRoundNumber = currentRound + 1;
    const nextRoundName = getRoundName(nextRoundNumber, bracket.length + 1);
    
    const nextRound: BracketRound = {
      roundNumber: nextRoundNumber,
      roundName: nextRoundName,
      matches: [],
      eliminatedTeams: [],
      finishingPositions: []
    };

    const updatedBracket = [...bracket, nextRound];
    setBracket(updatedBracket);
    setCurrentRound(nextRoundNumber);
    
    toast.success(`${nextRoundName} is ready! Create matches with the ${winners.length} advancing teams.`);
  };

  // Helper function to get existing match numbers to avoid collisions
  const getExistingMatchNumbers = async (tournamentId: string): Promise<number[]> => {
    try {
      const token = localStorage.getItem('token');
      const response = await axios.get(
        `/api/tournaments/${tournamentId}/matches`,
        {
          headers: {
            'Authorization': `Bearer ${token}`
          }
        }
      );
      
      return response.data.data.map((match: any) => match.matchNumber);
    } catch (error) {
      console.error('Error fetching existing matches:', error);
      return [];
    }
  };

  // Modified completeMatch function for manual system
  const completeMatch = async (matchId: string, winnerId: string) => {
    console.log('=== COMPLETE MATCH DEBUG ===');
    console.log('Match ID:', matchId);
    console.log('Winner ID:', winnerId);
    console.log('Current bracket:', bracket);
    console.log('Participants:', participants);
    
    if (!selectedTournament) {
      toast.error('No tournament selected');
      return;
    }
    
    const updatedBracket = [...bracket];
    let matchFound = false;
    let matchToSave: any = null;

    for (let roundIndex = 0; roundIndex < updatedBracket.length; roundIndex++) {
      const round = updatedBracket[roundIndex];
      console.log(`Checking round ${roundIndex + 1}, matches:`, round.matches);
      
      const matchIndex = round.matches.findIndex(m => m.id === matchId);
      console.log(`Match index in round ${roundIndex + 1}:`, matchIndex);

      if (matchIndex !== -1) {
        const match = round.matches[matchIndex];
        console.log('Found match details:', {
          match,
          team1: match.team1,
          team2: match.team2,
          matchId: match.id,
          status: match.status
        });
        
        if (!match.team1 || !match.team2) {
          console.error('Match missing teams:', match);
          toast.error('Cannot complete match with missing teams');
          return;
        }

        console.log('Looking for participants with IDs:', {
          team1Id: match.team1.id,
          team2Id: match.team2.id,
          participantIds: participants.map(p => p._id)
        });

        // Validate that both teams exist in participants
        const team1Participant = participants.find(p => p._id === match.team1?.id);
        const team2Participant = participants.find(p => p._id === match.team2?.id);
        
        console.log('Found participants:', {
          team1Participant: team1Participant ? { id: team1Participant._id, name: team1Participant.teamName || team1Participant.user?.username } : null,
          team2Participant: team2Participant ? { id: team2Participant._id, name: team2Participant.teamName || team2Participant.user?.username } : null
        });
        
        if (!team1Participant || !team2Participant) {
          console.error('Teams not found in participants:', { 
            team1: match.team1?.id, 
            team2: match.team2?.id,
            availableParticipants: participants.map(p => p._id)
          });
          toast.error('Match teams not found in tournament participants');
          return;
        }

        // Validate MongoDB ObjectId format (24 character hex string)
        const isValidObjectId = (id: string) => /^[0-9a-fA-F]{24}$/.test(id);
        
        if (!isValidObjectId(match.team1.id) || !isValidObjectId(match.team2.id)) {
          console.error('Invalid ObjectId format for teams:', {
            team1: match.team1.id,
            team2: match.team2.id
          });
          toast.error('Invalid team ID format. Please regenerate the tournament bracket.');
          return;
        }

        // Determine winner and loser
        const winner = match.team1.id === winnerId ? match.team1 : match.team2;
        const loser = match.team1.id === winnerId ? match.team2 : match.team1;

        console.log('Winner:', winner);
        console.log('Loser:', loser);

        // Update match
        match.winner = winner;
        match.loser = loser;
        match.status = 'completed';

        // Add loser to eliminated teams with finishing position
        const finishingPosition = calculateFinishingPositions(round.roundNumber, currentRound);
        loser.eliminated = true;
        loser.finishingPosition = finishingPosition;
        round.eliminatedTeams.push(loser);
        
        if (!round.finishingPositions.includes(finishingPosition)) {
          round.finishingPositions.push(finishingPosition);
        }

        // Generate a unique match number by using round + current timestamp
        // This ensures uniqueness within the tournament
        const existingMatches = selectedTournament ? await getExistingMatchNumbers(selectedTournament._id) : [];
        let uniqueMatchNumber = round.roundNumber * 1000 + (Date.now() % 1000);
        
        // Ensure uniqueness by checking against existing matches
        while (existingMatches.includes(uniqueMatchNumber)) {
          uniqueMatchNumber = round.roundNumber * 1000 + Math.floor(Math.random() * 1000);
        }

        // Prepare match data to save to database with proper participant IDs
        matchToSave = {
          round: round.roundNumber,
          matchNumber: uniqueMatchNumber,
          team1: {
            id: match.team1.id,
            name: match.team1.name
          },
          team2: {
            id: match.team2.id,
            name: match.team2.name
          }
        };

        console.log('Prepared match to save details:', {
          matchToSave,
          roundNumber: round.roundNumber,
          uniqueMatchNumber,
          team1Id: match.team1.id,
          team1Name: match.team1.name,
          team2Id: match.team2.id,
          team2Name: match.team2.name,
          winnerId
        });
        
        matchFound = true;
        break;
      }
    }

    console.log('Match found:', matchFound);
    console.log('Final matchToSave:', matchToSave);

    if (matchFound && matchToSave && selectedTournament) {
      try {
        // Save match result to database
        const token = localStorage.getItem('token');
        
        console.log('=== CREATING MATCH ===');
        console.log('Creating match with data:', JSON.stringify(matchToSave, null, 2));
        console.log('Tournament ID:', selectedTournament._id);
        console.log('URL:', `/api/tournaments/${selectedTournament._id}/match`);
        
        // First, create the match in the database
        const matchResponse = await axios.post(
          `/api/tournaments/${selectedTournament._id}/match`,
          matchToSave,
          {
            headers: {
              'Content-Type': 'application/json',
              'Authorization': `Bearer ${token}`
            }
          }
        );
        
        console.log('=== MATCH CREATED SUCCESSFULLY ===');
        console.log('Response:', matchResponse.data);
        
        const createdMatch = matchResponse.data.data;
        console.log('Created match ID:', createdMatch._id);

        // Prepare score update data
        const scoreData = {
          score: {
            team1: winnerId === matchToSave.team1.id ? 1 : 0,
            team2: winnerId === matchToSave.team2.id ? 1 : 0
          }
        };
        
        console.log('=== UPDATING MATCH SCORE ===');
        console.log('Score data:', JSON.stringify(scoreData, null, 2));
        console.log('Winner ID:', winnerId);
        console.log('Team1 ID:', matchToSave.team1.id);
        console.log('Team2 ID:', matchToSave.team2.id);
        console.log('URL:', `/api/tournaments/matches/${createdMatch._id}/score`);

        // Then update the match with the score and winner
        const scoreResponse = await axios.put(
          `/api/tournaments/matches/${createdMatch._id}/score`,
          scoreData,
          {
            headers: {
              'Content-Type': 'application/json',
              'Authorization': `Bearer ${token}`
            }
          }
        );
        
        console.log('=== SCORE UPDATED SUCCESSFULLY ===');
        console.log('Score response:', scoreResponse.data);

        setBracket(updatedBracket);
        toast.success('Match completed and saved to database');

        // Check if tournament is complete
        await checkTournamentCompletion(updatedBracket);

      } catch (error: any) {
        console.error('=== ERROR SAVING MATCH RESULT ===');
        console.error('Error object:', error);
        console.error('Match data that failed:', JSON.stringify(matchToSave, null, 2));
        console.error('Winner ID:', winnerId);
        console.error('Error response:', error.response?.data);
        console.error('Error status:', error.response?.status);
        console.error('Error headers:', error.response?.headers);
        
        if (error.response?.data) {
          console.error('Backend error details:', JSON.stringify(error.response.data, null, 2));
        }
        
        const errorMessage = error.response?.data?.error || error.message || 'Unknown error';
        toast.error(`Match completed locally but failed to save to database: ${errorMessage}. You may need to use "Complete & Award Points" manually.`);
        setBracket(updatedBracket);
        
        // Still check for tournament completion even if save failed
        await checkTournamentCompletion(updatedBracket);
      }
    } else {
      console.error('Failed to complete match:', {
        matchFound,
        matchToSave,
        selectedTournament: !!selectedTournament
      });
      toast.error('Failed to find match or prepare data for saving');
    }
  };

  // Save final placements to database
  const saveFinalPlacements = async (currentBracket: BracketRound[]) => {
    if (!selectedTournament) return;

    try {
      const token = localStorage.getItem('token');
      const allEliminatedTeams = currentBracket.flatMap(round => round.eliminatedTeams);
      
      // Create placement updates for eliminated teams
      const placementUpdates = allEliminatedTeams.map(team => {
        let finalPlacement = 1;
        
        // Calculate placement based on finishing position
        if (team.finishingPosition) {
          if (team.finishingPosition.includes('2nd')) finalPlacement = 2;
          else if (team.finishingPosition.includes('3rd-4th')) finalPlacement = Math.floor(Math.random() * 2) + 3; // 3 or 4
          else if (team.finishingPosition.includes('5th-8th')) finalPlacement = Math.floor(Math.random() * 4) + 5; // 5-8
          else if (team.finishingPosition.includes('9th-16th')) finalPlacement = Math.floor(Math.random() * 8) + 9; // 9-16
          else finalPlacement = participants.length; // Last place for others
        }

        return {
          participantId: team.id,
          finalPlacement: finalPlacement,
          eliminatedIn: team.finishingPosition || 'Group Stage'
        };
      });

      // Find champion and set their placement to 1
      const championId = participants.find(p => 
        !allEliminatedTeams.some(eliminated => eliminated.id === p._id)
      )?._id;

      if (championId) {
        placementUpdates.push({
          participantId: championId,
          finalPlacement: 1,
          eliminatedIn: '' // Champion was not eliminated
        });
      }

      // Send placement updates to backend
      for (const update of placementUpdates) {
        const updateData: any = {
          finalPlacement: update.finalPlacement
        };
        
        // Only include eliminatedIn if it exists (not for champion)
        if (update.eliminatedIn) {
          updateData.eliminatedIn = update.eliminatedIn;
        }
        
        await axios.patch(
          `/api/tournaments/${selectedTournament._id}/registrations/${update.participantId}`,
          updateData,
          {
            headers: {
              'Content-Type': 'application/json',
              'Authorization': `Bearer ${token}`
            }
          }
        );
      }

      console.log('Final placements saved:', placementUpdates);
    } catch (error) {
      console.error('Error saving final placements:', error);
      throw error;
    }
  };

  // Check if tournament is complete and automatically finalize it
  const checkTournamentCompletion = async (currentBracket: BracketRound[]) => {
    if (!selectedTournament) return;

    // Check if we have a single winner (only one team not eliminated)
    const allMatches = currentBracket.flatMap(round => round.matches);
    const allEliminatedTeams = currentBracket.flatMap(round => round.eliminatedTeams);
    const totalTeams = participants.length;
    
    // If we have total teams - 1 eliminated teams, tournament is complete
    if (allEliminatedTeams.length === totalTeams - 1) {
      // Find the champion (the one team not eliminated)
      const championId = participants.find(p => 
        !allEliminatedTeams.some(eliminated => eliminated.id === p._id)
      )?._id;

      if (championId) {
        const championName = participants.find(p => p._id === championId);
        const championTeamName = championName?.isSoloEntry ? championName.user.username : championName?.teamName;
        
        setChampion({ 
          id: championId, 
          name: championTeamName || 'Unknown Champion' 
        });
        setTournamentComplete(true);
        
        toast.success(`🏆 Tournament Complete! Champion: ${championTeamName}`);
        
        // Save final placements and automatically calculate points
        try {
          await saveFinalPlacements(currentBracket);
          await calculatePoints(selectedTournament._id);
        } catch (error) {
          console.error('Error auto-finalizing tournament:', error);
          toast.error('Tournament complete but failed to auto-finalize. Please use "Complete & Award Points" button.');
        }
      }
    }
  };

  // Remove the automatic round generation functions since we're doing manual management
  const generateFirstRound = (shuffledTeams: BracketTeam[]): BracketMatch[] => {
    // This function is no longer used in manual mode
    return [];
  };

  const generateNextRound = (brackets: BracketRound[], completedRound: number) => {
    // This function is no longer used in manual mode
    return;
  };

  const getRoundName = (round: number, totalRounds: number): string => {
    const roundsFromEnd = totalRounds - round + 1;
    switch (roundsFromEnd) {
      case 1: return 'Final';
      case 2: return 'Semi-Final';
      case 3: return 'Quarter-Final';
      case 4: return 'Round of 16';
      case 5: return 'Round of 32';
      default: return `Round ${round}`;
    }
  };

  const calculateFinishingPositions = (round: number, totalRounds: number): string => {
    const eliminatedPosition = Math.pow(2, totalRounds - round);
    
    if (eliminatedPosition === 1) return '2nd Place';
    if (eliminatedPosition === 2) return '3rd-4th Place';
    if (eliminatedPosition === 4) return '5th-8th Place';
    if (eliminatedPosition === 8) return '9th-16th Place';
    if (eliminatedPosition === 16) return '17th-32nd Place';
    
    const start = eliminatedPosition + 1;
    const end = eliminatedPosition * 2;
    return `${start}${getOrdinalSuffix(start)}-${end}${getOrdinalSuffix(end)} Place`;
  };

  const getOrdinalSuffix = (num: number): string => {
    const j = num % 10;
    const k = num % 100;
    if (j === 1 && k !== 11) return 'st';
    if (j === 2 && k !== 12) return 'nd';
    if (j === 3 && k !== 13) return 'rd';
    return 'th';
  };

  // Get current round's matchups
  const getCurrentRoundMatchups = (): BracketMatch[] => {
    if (currentRound <= bracket.length) {
      return bracket[currentRound - 1]?.matches || [];
    }
    return [];
  };

  // Get completed matches with placements
  const getCompletedMatches = (): BracketMatch[] => {
    return bracket.flatMap(round => round.matches.filter(m => m.status === 'completed'));
  };

  // Get full bracket structure
  const getBracketStructure = () => {
    return {
      rounds: bracket,
      currentRound,
      champion,
      tournamentComplete,
      totalTeams: participants.length,
      eliminatedTeams: bracket.flatMap(round => round.eliminatedTeams),
      activeTeams: participants.filter(p => {
        const team = bracket.flatMap(r => r.eliminatedTeams).find(t => t.id === p._id);
        return !team?.eliminated;
      })
    };
  };

  if (loading) {
    return <div className="flex items-center justify-center min-h-screen">Loading...</div>;
  }

  if (error) {
    return <div className="flex items-center justify-center min-h-screen text-red-500">{error}</div>;
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-[#1a1333] via-[#221a3a] to-[#2d1e4a] p-8">
      <h1 className="sr-only">Tournament Management Dashboard</h1>
      <div className="max-w-6xl mx-auto space-y-10">
        {/* Enhanced Stats */}
        {stats && (
          <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
            <div className="rounded-2xl bg-[#231a3a] shadow-lg p-6 flex flex-col items-start border border-purple-900/40">
              <div className="flex items-center gap-2 mb-2">
                <DollarSign className="w-6 h-6 text-purple-400" />
                <span className="text-lg font-semibold text-purple-300">Total Revenue</span>
              </div>
              <div className="text-4xl font-bold text-white">${stats.totalRevenue.toLocaleString()}</div>
              <div className="text-sm text-purple-200/70 mt-1">From registration fees</div>
            </div>
            <div className="rounded-2xl bg-[#231a3a] shadow-lg p-6 flex flex-col items-start border border-purple-900/40">
              <div className="flex items-center gap-2 mb-2">
                <Users className="w-6 h-6 text-blue-400" />
                <span className="text-lg font-semibold text-blue-300">Avg Participants</span>
              </div>
              <div className="text-4xl font-bold text-white">{stats.avgParticipants}</div>
              <div className="text-sm text-blue-200/70 mt-1">Per tournament</div>
            </div>
            <div className="rounded-2xl bg-[#231a3a] shadow-lg p-6 flex flex-col items-start border border-purple-900/40">
              <div className="flex items-center gap-2 mb-2">
                <BarChart className="w-6 h-6 text-green-400" />
                <span className="text-lg font-semibold text-green-300">Completion Rate</span>
              </div>
              <div className="text-4xl font-bold text-white">{stats.completionRate}%</div>
              <div className="text-sm text-green-200/70 mt-1">Tournaments completed</div>
            </div>
            <div className="rounded-2xl bg-[#231a3a] shadow-lg p-6 flex flex-col items-start border border-purple-900/40">
              <div className="flex items-center gap-2 mb-2">
                <Crown className="w-6 h-6 text-pink-400" />
                <span className="text-lg font-semibold text-pink-300">Prizes Distributed</span>
              </div>
              <div className="text-4xl font-bold text-white">${stats.totalPrizePoolDistributed.toLocaleString()}</div>
              <div className="text-sm text-pink-200/70 mt-1">Total awarded</div>
            </div>
          </div>
        )}

        {/* Search and Filters */}
        <div className="rounded-2xl bg-[#231a3a] shadow-lg p-6 border border-purple-900/40">
          <div className="flex flex-col sm:flex-row gap-4">
            <div className="flex-1">
              <Input
                placeholder="Search tournaments..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="bg-[#2D1B4A] border-[#4F3580] text-white focus-visible:ring-[#F0C14B]"
              />
            </div>
            <Select value={statusFilter} onValueChange={setStatusFilter}>
              <SelectTrigger className="w-full sm:w-48 bg-[#2D1B4A] border-[#4F3580] text-white">
                <SelectValue placeholder="Filter by status" />
              </SelectTrigger>
              <SelectContent className="bg-[#2D1B4A] border-[#4F3580] text-white">
                <SelectItem value="all">All Statuses</SelectItem>
                <SelectItem value="draft">Draft</SelectItem>
                <SelectItem value="published">Published</SelectItem>
                <SelectItem value="ongoing">Ongoing</SelectItem>
                <SelectItem value="completed">Completed</SelectItem>
                <SelectItem value="cancelled">Cancelled</SelectItem>
              </SelectContent>
            </Select>
          </div>
        </div>

        {/* Your Tournaments */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          <div>
            <h2 className="text-2xl font-bold text-white mb-4 flex items-center gap-2">
              <Trophy className="w-6 h-6 text-purple-400" />
              Your Tournaments
            </h2>
            <div className="space-y-4">
              {(() => {
                const filteredTournaments = userTournaments.filter(tournament => {
                  const matchesStatus = statusFilter === 'all' || tournament.status === statusFilter
                  const matchesSearch = tournament.tournamentName.toLowerCase().includes(searchQuery.toLowerCase()) ||
                                       tournament.gameTitle.toLowerCase().includes(searchQuery.toLowerCase())
                  return matchesStatus && matchesSearch
                })

                if (filteredTournaments.length === 0) {
                  return (
                    <div className="bg-[#231a3a] border border-purple-900/40 rounded-xl p-6 text-purple-200/70 text-center">
                      {userTournaments.length === 0 
                        ? "You haven't created any tournaments yet."
                        : "No tournaments match your current filters."
                      }
                    </div>
                  )
                }

                return filteredTournaments.map((tournament) => (
                  <div
                    key={tournament._id}
                    className="bg-gradient-to-r from-[#2d1e4a] via-[#231a3a] to-[#2d1e4a] border border-purple-900/40 rounded-xl p-6 shadow-md hover:shadow-purple-900/30 transition-all duration-300"
                  >
                    <div className="flex items-start justify-between">
                      <div className="flex-1">
                        <div className="flex items-center space-x-3 mb-2">
                          <h3 className="text-xl font-semibold text-white">{tournament.tournamentName}</h3>
                          <Badge className={`${getStatusColor(tournament.status)} text-white`}>
                            {tournament.status.toUpperCase()}
                          </Badge>
                          <Badge variant="outline" className="border-[#4F3580] text-gray-300">
                            {tournament.gameTitle.toUpperCase()}
                          </Badge>
                        </div>
                        
                        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-4">
                          <div>
                            <p className="text-gray-400 text-sm">Participants</p>
                            <p className="text-white font-medium">
                              {tournament.participantCount || 0} / {tournament.maxParticipants}
                            </p>
                          </div>
                          <div>
                            <p className="text-gray-400 text-sm">Prize Pool</p>
                            <p className="text-purple-400 font-medium">${tournament.totalPrizePool.toLocaleString()}</p>
                          </div>
                          <div>
                            <p className="text-gray-400 text-sm">Format</p>
                            <p className="text-white font-medium">{tournament.bracketType}</p>
                          </div>
                          <div>
                            <p className="text-gray-400 text-sm">Start Date</p>
                            <p className="text-white font-medium">
                              {formatDate(tournament.startDate)}
                            </p>
                          </div>
                        </div>

                        <div className="flex flex-wrap gap-2">
                          {getStatusActions(tournament)}
                        </div>
                      </div>

                      <div className="flex flex-col space-y-2 ml-4">
                        <Button
                          size="sm"
                          variant="outline"
                          onClick={() => copyTournamentLink(tournament._id)}
                          className="border-[#4F3580] text-gray-300 hover:bg-[#2D1B4A]"
                        >
                          <Copy className="h-4 w-4 mr-1" />
                          Copy Link
                        </Button>
                        
                        <Link href={`/tournaments/${tournament._id}/standings`}>
                          <Button size="sm" variant="outline" className="w-full border-[#4F3580] text-gray-300 hover:bg-[#2D1B4A]">
                            <ExternalLink className="h-4 w-4 mr-1" />
                            View Live
                          </Button>
                        </Link>

                        <Button
                          size="sm"
                          variant="outline"
                          onClick={() => handleManageTournament(tournament)}
                          className="border-[#4F3580] text-gray-300 hover:bg-[#2D1B4A]"
                        >
                          <Edit className="h-4 w-4 mr-1" />
                          Manage
                        </Button>

                        <AlertDialog>
                          <AlertDialogTrigger asChild>
                            <Button
                              size="sm"
                              variant="outline"
                              className="border-red-500 text-red-400 hover:bg-red-500/10"
                            >
                              <Trash2 className="h-4 w-4 mr-1" />
                              Delete
                            </Button>
                          </AlertDialogTrigger>
                          <AlertDialogContent className="bg-[#1A0F2B] border border-[#4F3580]">
                            <AlertDialogHeader>
                              <AlertDialogTitle className="text-white">Delete Tournament</AlertDialogTitle>
                              <AlertDialogDescription className="text-gray-400">
                                Are you sure you want to delete "{tournament.tournamentName}"? This action cannot be undone.
                              </AlertDialogDescription>
                            </AlertDialogHeader>
                            <AlertDialogFooter>
                              <AlertDialogCancel className="bg-[#2D1B4A] border-[#4F3580] text-white hover:bg-[#3F2869]">
                                Cancel
                              </AlertDialogCancel>
                              <AlertDialogAction
                                onClick={() => deleteTournament(tournament._id)}
                                className="bg-red-500 hover:bg-red-600 text-white"
                              >
                                Delete Tournament
                              </AlertDialogAction>
                            </AlertDialogFooter>
                          </AlertDialogContent>
                        </AlertDialog>
                      </div>
                    </div>
                  </div>
                ))
              })()}
            </div>
          </div>

          {/* Quick Actions */}
          <div>
            <h2 className="text-2xl font-bold text-white mb-4 flex items-center gap-2">
              <Settings className="w-6 h-6 text-blue-400" />
              Quick Actions
            </h2>
            <div className="space-y-4">
              <Link href="/profile/create-tournament">
                <button className="w-full py-3 rounded-lg font-semibold bg-gradient-to-r from-pink-500 via-purple-500 to-indigo-500 text-white shadow-lg hover:from-pink-600 hover:via-purple-600 hover:to-indigo-600 transition-all duration-300">
                  <Plus className="inline w-5 h-5 mr-2" /> Create New Tournament
                </button>
              </Link>
              
              <Button 
                className="w-full py-3 rounded-lg font-semibold bg-blue-700/90 text-white shadow hover:bg-blue-800 transition-all duration-300"
                onClick={() => setStatusFilter('draft')}
              >
                <Edit className="inline w-5 h-5 mr-2" /> Manage Drafts
              </Button>
              
              <Button 
                className="w-full py-3 rounded-lg font-semibold bg-green-700/90 text-white shadow hover:bg-green-800 transition-all duration-300"
                onClick={() => setStatusFilter('ongoing')}
              >
                <Trophy className="inline w-5 h-5 mr-2" /> Active Tournaments
              </Button>
              
              <Button 
                className="w-full py-3 rounded-lg font-semibold bg-purple-700/90 text-white shadow hover:bg-purple-800 transition-all duration-300"
                onClick={() => setStatusFilter('completed')}
              >
                <Crown className="inline w-5 h-5 mr-2" /> View Completed
              </Button>
              
              <Button 
                className="w-full py-3 rounded-lg font-semibold bg-gray-800/90 text-white shadow hover:bg-gray-900 transition-all duration-300"
                onClick={() => {
                  setStatusFilter('all')
                  setSearchQuery('')
                }}
              >
                <Zap className="inline w-5 h-5 mr-2" /> Show All
              </Button>
            </div>
          </div>
        </div>

        {/* Tournament Management Dialog */}
        <Dialog open={!!selectedTournament} onOpenChange={() => setSelectedTournament(null)}>
          <DialogContent className="max-w-4xl max-h-[90vh] overflow-y-auto bg-gradient-to-br from-purple-900/95 to-indigo-900/95 border border-purple-500/30 backdrop-blur-sm">
            <DialogHeader>
              <DialogTitle className="text-2xl font-bold text-white">
                Manage {selectedTournament?.tournamentName}
              </DialogTitle>
            </DialogHeader>
            
            <Tabs value={activeTab} onValueChange={setActiveTab} defaultValue="participants" className="w-full">
              <TabsList className="grid w-full grid-cols-2">
                <TabsTrigger value="participants">Participants</TabsTrigger>
                <TabsTrigger value="bracket">Bracket</TabsTrigger>
              </TabsList>

              <TabsContent value="participants" className="space-y-4">
                <div className="flex justify-between items-center">
                  <h3 className="text-xl font-semibold text-white">Registered Participants</h3>
                </div>
                
                <div className="overflow-x-auto rounded-lg border border-purple-900/40 bg-[#3a2563]/60">
                  <table className="min-w-full text-sm text-left">
                    <thead>
                      <tr className="bg-purple-900/40 text-white">
                        <th className="px-4 py-2">Team/Player</th>
                        <th className="px-4 py-2">Status</th>
                        <th className="px-4 py-2">Registration Date</th>
                        <th className="px-4 py-2">Check-in</th>
                        <th className="px-4 py-2">Actions</th>
                      </tr>
                    </thead>
                    <tbody>
                      {participantsLoading ? (
                        <tr><td colSpan={5} className="text-center py-6 text-purple-200">Loading...</td></tr>
                      ) : participants.length === 0 ? (
                        <tr><td colSpan={5} className="text-center py-6 text-purple-200">No participants registered yet.</td></tr>
                      ) : (
                        participants.map((p) => (
                          <tr key={p._id} className="border-b border-purple-900/20 hover:bg-purple-900/20 transition">
                            <td className="px-4 py-2 text-white">{p.isSoloEntry ? p.user.username : p.teamName}</td>
                            <td className="px-4 py-2 text-white">{p.registrationStatus}</td>
                            <td className="px-4 py-2 text-white">{p.registrationDate ? new Date(p.registrationDate).toLocaleDateString() : '-'}</td>
                            <td className="px-4 py-2 text-white">{p.checkInDate ? new Date(p.checkInDate).toLocaleDateString() : 'Not checked in'}</td>
                            <td className="px-4 py-2 text-white">-</td>
                          </tr>
                        ))
                      )}
                    </tbody>
                  </table>
                </div>
              </TabsContent>

              <TabsContent value="bracket" className="space-y-6">
                {/* Header */}
                <div className="flex items-center justify-between">
                  <div className="flex items-center space-x-4">
                    <Trophy className="w-8 h-8 text-yellow-500" />
                    <div>
                      <h2 className="text-2xl font-bold text-white">Manual Tournament Management</h2>
                      <p className="text-gray-400">{participants.length} teams available</p>
                    </div>
                  </div>
                  <Button
                    onClick={generateEliminationBracket}
                    disabled={bracketLoading || participants.length < 2}
                    className="bg-gradient-to-r from-purple-500 to-pink-500 hover:from-purple-600 hover:to-pink-600"
                  >
                    <Users className="w-4 h-4 mr-2" />
                    Initialize Tournament
                  </Button>
                </div>

                {/* Create Match Section */}
                {bracket.length > 0 && (
                  <div className="bg-gray-800/50 border border-gray-700 rounded-lg p-6">
                    <div className="flex items-center justify-between mb-4">
                      <h3 className="text-lg font-semibold text-white">Create New Match for {bracket[currentRound - 1]?.roundName}</h3>
                      <div className="flex items-center space-x-4">
                        <div className="text-sm text-gray-300">
                          <span className="font-medium text-blue-400">
                            {bracket[currentRound - 1]?.matches.length || 0}
                          </span>
                          <span className="text-gray-400"> / </span>
                          <span className="font-medium text-green-400">
                            {getExpectedMatchesForRound(currentRound)}
                          </span>
                          <span className="text-gray-400"> matches</span>
                        </div>
                        <div className="text-sm text-gray-300">
                          <span className="font-medium text-purple-400">
                            {getTotalTeamsForRound(currentRound)}
                          </span>
                          <span className="text-gray-400"> teams</span>
                          {getTotalTeamsForRound(currentRound) % 2 === 1 && (
                            <span className="ml-2 px-2 py-1 bg-yellow-600/20 text-yellow-400 rounded text-xs">
                              1 BYE
                            </span>
                          )}
                        </div>
                      </div>
                    </div>
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-4 items-end">
                      <div>
                        <label className="block text-sm font-medium text-gray-300 mb-2">Team 1</label>
                        <Select value={newMatchTeam1} onValueChange={setNewMatchTeam1}>
                          <SelectTrigger className="bg-[#2D1B4A] border-[#4F3580] text-white">
                            <SelectValue placeholder="Select first team" />
                          </SelectTrigger>
                          <SelectContent className="bg-[#2D1B4A] border-[#4F3580] text-white">
                            {getAvailableTeamsForRound(currentRound).map(team => (
                              <SelectItem key={team.id} value={team.id}>
                                {team.name}
                              </SelectItem>
                            ))}
                          </SelectContent>
                        </Select>
                      </div>
                      <div>
                        <label className="block text-sm font-medium text-gray-300 mb-2">Team 2</label>
                        <Select value={newMatchTeam2} onValueChange={setNewMatchTeam2}>
                          <SelectTrigger className="bg-[#2D1B4A] border-[#4F3580] text-white">
                            <SelectValue placeholder="Select second team" />
                          </SelectTrigger>
                          <SelectContent className="bg-[#2D1B4A] border-[#4F3580] text-white">
                            {getAvailableTeamsForRound(currentRound).map(team => (
                              <SelectItem key={team.id} value={team.id}>
                                {team.name}
                              </SelectItem>
                            ))}
                          </SelectContent>
                        </Select>
                      </div>
                      <Button
                        onClick={createMatch}
                        disabled={!newMatchTeam1 || !newMatchTeam2}
                        className="bg-green-600 hover:bg-green-700"
                      >
                        <Plus className="w-4 h-4 mr-2" />
                        Create Match
                      </Button>
                    </div>
                                         
                     {/* Progress and Round Completion */}
                     <div className="mt-4">
                       <div className="flex items-center justify-between mb-2">
                         <span className="text-sm text-gray-400">Round Progress</span>
                         <span className="text-sm text-gray-400">
                           {Math.round((bracket[currentRound - 1]?.matches.length || 0) / getExpectedMatchesForRound(currentRound) * 100)}%
                         </span>
                       </div>
                       <div className="w-full bg-gray-700 rounded-full h-2">
                         <div 
                           className="bg-gradient-to-r from-blue-500 to-green-500 h-2 rounded-full transition-all duration-300"
                           style={{ 
                             width: `${Math.min((bracket[currentRound - 1]?.matches.length || 0) / getExpectedMatchesForRound(currentRound) * 100, 100)}%` 
                           }}
                         ></div>
                       </div>
                       
                       {/* Round completion status */}
                       {bracket[currentRound - 1]?.matches.length >= getExpectedMatchesForRound(currentRound) && (
                         <div className="mt-4 p-4 bg-blue-900/20 border border-blue-600 rounded-lg">
                           <p className="text-blue-400 mb-2">
                             ✅ All {getExpectedMatchesForRound(currentRound)} matches created for this round!
                             {getTotalTeamsForRound(currentRound) % 2 === 1 && (
                               <span className="block text-yellow-400 text-sm mt-1">
                                 Note: 1 team will advance automatically (BYE)
                               </span>
                             )}
                           </p>
                           {bracket[currentRound - 1]?.matches.every(m => m.status === 'completed') ? (
                             <Button
                               onClick={startNextRound}
                               className="bg-blue-600 hover:bg-blue-700"
                             >
                               <ArrowRight className="w-4 h-4 mr-2" />
                               Start Next Round
                             </Button>
                           ) : (
                             <p className="text-gray-400 text-sm">Complete all matches to proceed to next round.</p>
                           )}
                         </div>
                       )}
                       
                       {/* Show available teams count */}
                       {bracket[currentRound - 1]?.matches.length < getExpectedMatchesForRound(currentRound) && (
                         <div className="mt-4 p-3 bg-gray-700/30 rounded-lg">
                           <p className="text-gray-300 text-sm">
                             <span className="font-medium text-blue-400">
                               {getAvailableTeamsForRound(currentRound).length}
                             </span> teams available for matchmaking
                           </p>
                         </div>
                       )}
                     </div>
                  </div>
                )}

                {/* Tournament Status */}
                {bracket.length > 0 && (
                  <div className="bg-gray-800/50 border border-gray-700 rounded-lg p-6">
                    <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
                      <div className="text-center">
                        <div className="text-2xl font-bold text-blue-400">{currentRound}</div>
                        <div className="text-sm text-gray-400">Current Round</div>
                      </div>
                      <div className="text-center">
                        <div className="text-2xl font-bold text-green-400">
                          {participants.filter(p => {
                            const team = bracket.flatMap(r => r.eliminatedTeams).find(t => t.id === p._id);
                            return !team?.eliminated;
                          }).length}
                        </div>
                        <div className="text-sm text-gray-400">Teams Remaining</div>
                      </div>
                      <div className="text-center">
                        <div className="text-2xl font-bold text-red-400">
                          {bracket.flatMap(r => r.eliminatedTeams).length}
                        </div>
                        <div className="text-sm text-gray-400">Teams Eliminated</div>
                      </div>
                      <div className="text-center">
                        {champion ? (
                          <div>
                            <div className="text-2xl font-bold text-yellow-400">🏆</div>
                            <div className="text-sm text-gray-400">Champion: {champion.name}</div>
                          </div>
                        ) : (
                          <div>
                            <div className="text-2xl font-bold text-gray-400">—</div>
                            <div className="text-sm text-gray-400">No Champion Yet</div>
                          </div>
                        )}
                      </div>
                    </div>
                  </div>
                )}

                {/* Current Round Matches */}
                {bracket.length > 0 && currentRound <= bracket.length && (
                  <div className="bg-gray-800/50 border border-gray-700 rounded-lg">
                    <div className="p-4 border-b border-gray-700">
                      <h3 className="text-lg font-semibold text-white flex items-center">
                        <Calendar className="w-5 h-5 mr-2" />
                        {bracket[currentRound - 1]?.roundName} - Active Matches
                      </h3>
                    </div>
                    <div className="p-4 space-y-4">
                      {getCurrentRoundMatchups().map((match) => (
                        <div key={match.id} className="bg-gray-700/50 rounded-lg p-4">
                          <div className="flex items-center justify-between">
                            <div className="flex items-center space-x-4">
                              <div className="text-sm text-gray-400">Match {match.matchNumber}</div>
                              <Badge variant={match.status === 'completed' ? 'default' : 'secondary'}>
                                {match.status}
                              </Badge>
                            </div>
                            {match.status === 'pending' && match.team1 && match.team2 && (
                              <div className="flex space-x-2">
                                <Button
                                  size="sm"
                                  onClick={() => completeMatch(match.id, match.team1!.id)}
                                  className="bg-green-600 hover:bg-green-700"
                                >
                                  {match.team1.name} Wins
                                </Button>
                                <Button
                                  size="sm"
                                  onClick={() => completeMatch(match.id, match.team2!.id)}
                                  className="bg-green-600 hover:bg-green-700"
                                >
                                  {match.team2.name} Wins
                                </Button>
                              </div>
                            )}
                          </div>
                          <div className="mt-3 flex items-center justify-center space-x-8">
                            <div className="text-center">
                              <div className="text-white font-medium">{match.team1?.name || 'TBD'}</div>
                              {match.winner?.id === match.team1?.id && (
                                <Crown className="w-4 h-4 text-yellow-500 mx-auto mt-1" />
                              )}
                            </div>
                            <div className="text-gray-400">VS</div>
                            <div className="text-center">
                              <div className="text-white font-medium">{match.team2?.name || 'BYE'}</div>
                              {match.winner?.id === match.team2?.id && (
                                <Crown className="w-4 h-4 text-yellow-500 mx-auto mt-1" />
                              )}
                            </div>
                          </div>
                          {match.status === 'bye' && (
                            <div className="text-center mt-2 text-blue-400 text-sm">
                              {match.team1?.name} advances automatically (BYE)
                            </div>
                          )}
                        </div>
                      ))}
                    </div>
                  </div>
                )}

                {/* Full Bracket Structure */}
                {bracket.length > 0 && (
                  <div className="bg-gray-800/50 border border-gray-700 rounded-lg">
                    <div className="p-4 border-b border-gray-700">
                      <h3 className="text-lg font-semibold text-white">Full Tournament Bracket</h3>
                    </div>
                    <div className="p-4 space-y-6">
                      {bracket.map((round, roundIndex) => (
                        <div key={round.roundNumber}>
                          <div className="flex items-center space-x-4 mb-4">
                            <h4 className="text-lg font-semibold text-white">{round.roundName}</h4>
                            {round.roundNumber === currentRound && (
                              <Badge className="bg-blue-600">Current</Badge>
                            )}
                            {round.roundNumber < currentRound && (
                              <Badge className="bg-green-600">Completed</Badge>
                            )}
                          </div>
                          
                          <div className="grid gap-3 mb-4">
                            {round.matches.map((match) => (
                              <div key={match.id} className="bg-gray-700/30 rounded-lg p-3">
                                <div className="flex items-center justify-between text-sm">
                                  <span className="text-gray-400">Match {match.matchNumber}</span>
                                  <Badge variant={match.status === 'completed' ? 'default' : 'secondary'}>
                                    {match.status}
                                  </Badge>
                                </div>
                                <div className="flex items-center justify-center space-x-6 mt-2">
                                  <div className="text-center">
                                    <div className={`${match.winner?.id === match.team1?.id ? 'text-green-400 font-bold' : 'text-white'}`}>
                                      {match.team1?.name || 'TBD'}
                                    </div>
                                  </div>
                                  <ArrowRight className="w-4 h-4 text-gray-400" />
                                  <div className="text-center">
                                    <div className={`${match.winner?.id === match.team2?.id ? 'text-green-400 font-bold' : 'text-white'}`}>
                                      {match.team2?.name || 'BYE'}
                                    </div>
                                  </div>
                                </div>
                                {match.winner && (
                                  <div className="text-center mt-2 text-green-400 text-sm">
                                    Winner: {match.winner.name}
                                  </div>
                                )}
                              </div>
                            ))}
                          </div>

                          {/* Eliminated Teams */}
                          {round.eliminatedTeams.length > 0 && (
                            <div className="bg-red-900/20 rounded-lg p-3">
                              <h5 className="text-red-400 font-medium mb-2">Eliminated in {round.roundName}</h5>
                              <div className="flex flex-wrap gap-2">
                                {round.eliminatedTeams.map((team) => (
                                  <Badge key={team.id} variant="destructive" className="text-xs">
                                    {team.name} ({team.finishingPosition})
                                  </Badge>
                                ))}
                              </div>
                            </div>
                          )}

                          {roundIndex < bracket.length - 1 && <Separator className="bg-gray-600" />}
                        </div>
                      ))}
                    </div>
                  </div>
                )}

                {/* Tournament Complete */}
                {tournamentComplete && champion && (
                  <div className="bg-gradient-to-r from-yellow-600/20 to-yellow-800/20 border border-yellow-600 rounded-lg p-6 text-center">
                    <Trophy className="w-16 h-16 text-yellow-500 mx-auto mb-4" />
                    <h2 className="text-3xl font-bold text-yellow-400 mb-2">Tournament Complete!</h2>
                    <p className="text-white text-xl">🏆 Champion: {champion.name}</p>
                    <p className="text-gray-300 mt-2">Congratulations on a successful tournament!</p>
                  </div>
                )}
              </TabsContent>


            </Tabs>
          </DialogContent>
        </Dialog>
      </div>
    </div>
  )
}
