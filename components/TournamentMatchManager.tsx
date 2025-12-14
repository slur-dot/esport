import { useState, useEffect } from 'react';
import axios from 'axios';
import { Loader2, Plus, Calendar, Trophy } from 'lucide-react';

interface Team {
  id: string;
  name: string;
  score?: number;
}

interface Match {
  _id: string;
  round: number;
  matchNumber: number;
  team1: Team;
  team2: Team;
  winner?: string;
  status: 'pending' | 'scheduled' | 'completed';
  scheduledTime?: string;
  nextMatchId?: string;
}

interface TournamentMatchManagerProps {
  tournamentId: string;
  participants: Array<{ _id: string; name: string }>;
  onMatchCreated?: () => void;
}

export default function TournamentMatchManager({
  tournamentId,
  participants,
  onMatchCreated
}: TournamentMatchManagerProps) {
  const [matches, setMatches] = useState<Match[]>([]);
  const [loading, setLoading] = useState(true);
  const [creating, setCreating] = useState(false);
  const [selectedTeam1, setSelectedTeam1] = useState('');
  const [selectedTeam2, setSelectedTeam2] = useState('');
  const [round, setRound] = useState(1);
  const [matchNumber, setMatchNumber] = useState(1);
  const [nextMatchId, setNextMatchId] = useState('');
  const [error, setError] = useState('');

  useEffect(() => {
    fetchMatches();
  }, [tournamentId]);

  const fetchMatches = async () => {
    try {
      const token = localStorage.getItem('token');
      const response = await axios.get(
        `/api/tournaments/${tournamentId}/matches`,
        {
          headers: {
            Authorization: `Bearer ${token}`
          }
        }
      );
      setMatches(response.data.data);
      setLoading(false);
    } catch (error) {
      console.error('Error fetching matches:', error);
      setError('Failed to fetch matches');
      setLoading(false);
    }
  };

  const handleCreateMatch = async (e: React.FormEvent) => {
    e.preventDefault();
    setCreating(true);
    setError('');

    try {
      const token = localStorage.getItem('token');
      const response = await axios.post(
        `/api/tournaments/${tournamentId}/match`,
        {
          round,
          matchNumber,
          team1: {
            id: selectedTeam1,
            name: participants.find(p => p._id === selectedTeam1)?.name || ''
          },
          team2: {
            id: selectedTeam2,
            name: participants.find(p => p._id === selectedTeam2)?.name || ''
          },
          nextMatchId: nextMatchId || undefined
        },
        {
          headers: {
            Authorization: `Bearer ${token}`
          }
        }
      );

      setMatches([...matches, response.data.data]);
      setSelectedTeam1('');
      setSelectedTeam2('');
      setNextMatchId('');
      setMatchNumber(matchNumber + 1);
      onMatchCreated?.();
    } catch (error: any) {
      setError(error.response?.data?.error || 'Failed to create match');
    } finally {
      setCreating(false);
    }
  };

  const handleUpdateScore = async (matchId: string, teamId: string, score: number) => {
    try {
      const token = localStorage.getItem('token');
      const match = matches.find(m => m._id === matchId);
      if (!match) return;

      const updatedScore = {
        team1: teamId === match.team1.id ? score : match.team1.score,
        team2: teamId === match.team2.id ? score : match.team2.score
      };

      const response = await axios.put(
        `/api/tournaments/matches/${matchId}/score`,
        { score: updatedScore },
        {
          headers: {
            Authorization: `Bearer ${token}`
          }
        }
      );

      setMatches(matches.map(m => 
        m._id === matchId ? response.data.data : m
      ));
    } catch (error) {
      console.error('Error updating score:', error);
      setError('Failed to update score');
    }
  };

  const handleScheduleMatch = async (matchId: string, scheduledTime: string) => {
    try {
      const token = localStorage.getItem('token');
      const response = await axios.put(
        `/api/tournaments/matches/${matchId}/schedule`,
        { scheduledTime },
        {
          headers: {
            Authorization: `Bearer ${token}`
          }
        }
      );

      setMatches(matches.map(m => 
        m._id === matchId ? response.data.data : m
      ));
    } catch (error) {
      console.error('Error scheduling match:', error);
      setError('Failed to schedule match');
    }
  };

  if (loading) {
    return (
      <div className="flex items-center justify-center p-8">
        <Loader2 className="w-8 h-8 animate-spin text-blue-500" />
      </div>
    );
  }

  return (
    <div className="space-y-6">
      {/* Create Match Form */}
      <form onSubmit={handleCreateMatch} className="bg-gray-800/50 p-6 rounded-lg space-y-4">
        <h3 className="text-xl font-semibold text-white">Create New Match</h3>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div>
            <label className="block text-sm font-medium text-gray-300">Round</label>
            <input
              type="number"
              value={round}
              onChange={(e) => setRound(parseInt(e.target.value))}
              className="mt-1 block w-full rounded-md bg-gray-700 border-gray-600 text-white"
              min="1"
              required
            />
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-300">Match Number</label>
            <input
              type="number"
              value={matchNumber}
              onChange={(e) => setMatchNumber(parseInt(e.target.value))}
              className="mt-1 block w-full rounded-md bg-gray-700 border-gray-600 text-white"
              min="1"
              required
            />
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-300">Team 1</label>
            <select
              value={selectedTeam1}
              onChange={(e) => setSelectedTeam1(e.target.value)}
              className="mt-1 block w-full rounded-md bg-gray-700 border-gray-600 text-white"
              required
            >
              <option value="">Select Team 1</option>
              {participants.map((participant) => (
                <option key={participant._id} value={participant._id}>
                  {participant.name}
                </option>
              ))}
            </select>
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-300">Team 2</label>
            <select
              value={selectedTeam2}
              onChange={(e) => setSelectedTeam2(e.target.value)}
              className="mt-1 block w-full rounded-md bg-gray-700 border-gray-600 text-white"
              required
            >
              <option value="">Select Team 2</option>
              {participants.map((participant) => (
                <option key={participant._id} value={participant._id}>
                  {participant.name}
                </option>
              ))}
            </select>
          </div>
          <div className="md:col-span-2">
            <label className="block text-sm font-medium text-gray-300">Next Match ID (Optional)</label>
            <input
              type="text"
              value={nextMatchId}
              onChange={(e) => setNextMatchId(e.target.value)}
              className="mt-1 block w-full rounded-md bg-gray-700 border-gray-600 text-white"
              placeholder="Enter next match ID for bracket progression"
            />
          </div>
        </div>
        {error && <p className="text-red-500 text-sm">{error}</p>}
        <button
          type="submit"
          disabled={creating}
          className="w-full flex items-center justify-center px-4 py-2 border border-transparent rounded-md shadow-sm text-sm font-medium text-white bg-blue-600 hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500 disabled:opacity-50"
        >
          {creating ? (
            <Loader2 className="w-5 h-5 animate-spin mr-2" />
          ) : (
            <Plus className="w-5 h-5 mr-2" />
          )}
          Create Match
        </button>
      </form>

      {/* Matches List */}
      <div className="space-y-4">
        <h3 className="text-xl font-semibold text-white">Matches</h3>
        {matches.length === 0 ? (
          <p className="text-gray-400">No matches created yet</p>
        ) : (
          <div className="grid gap-4">
            {matches.map((match) => (
              <div
                key={match._id}
                className="bg-gray-800/50 p-4 rounded-lg space-y-3"
              >
                <div className="flex items-center justify-between">
                  <span className="text-sm text-gray-400">
                    Round {match.round} - Match {match.matchNumber}
                  </span>
                  <span className={`px-2 py-1 rounded text-xs ${
                    match.status === 'completed' ? 'bg-green-500/20 text-green-400' :
                    match.status === 'scheduled' ? 'bg-blue-500/20 text-blue-400' :
                    'bg-yellow-500/20 text-yellow-400'
                  }`}>
                    {match.status}
                  </span>
                </div>
                <div className="grid grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <div className="flex items-center justify-between">
                      <span className="text-white">{match.team1.name}</span>
                      <input
                        type="number"
                        value={match.team1.score ?? ''}
                        onChange={(e) => handleUpdateScore(match._id, match.team1.id, parseInt(e.target.value))}
                        className="w-20 px-2 py-1 rounded bg-gray-700 border-gray-600 text-white"
                        min="0"
                      />
                    </div>
                    <div className="flex items-center justify-between">
                      <span className="text-white">{match.team2.name}</span>
                      <input
                        type="number"
                        value={match.team2.score ?? ''}
                        onChange={(e) => handleUpdateScore(match._id, match.team2.id, parseInt(e.target.value))}
                        className="w-20 px-2 py-1 rounded bg-gray-700 border-gray-600 text-white"
                        min="0"
                      />
                    </div>
                  </div>
                  <div className="space-y-2">
                    <div className="flex items-center space-x-2">
                      <Calendar className="w-4 h-4 text-gray-400" />
                      <input
                        type="datetime-local"
                        value={match.scheduledTime ? new Date(match.scheduledTime).toISOString().slice(0, 16) : ''}
                        onChange={(e) => handleScheduleMatch(match._id, e.target.value)}
                        className="flex-1 px-2 py-1 rounded bg-gray-700 border-gray-600 text-white"
                      />
                    </div>
                    {match.winner && (
                      <div className="flex items-center space-x-2 text-green-400">
                        <Trophy className="w-4 h-4" />
                        <span>Winner: {match.team1.id === match.winner ? match.team1.name : match.team2.name}</span>
                      </div>
                    )}
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
} 