'use client';

import { useState, useEffect } from 'react';
import { Card } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { toast } from 'sonner';
import axios from 'axios';
import { Loader2 } from 'lucide-react';
import { Trophy } from 'lucide-react';

interface Participant {
  _id: string;
  teamName: string;
  isSoloEntry: boolean;
  user: {
    username: string;
  };
}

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

interface TournamentBracketProps {
  tournamentId: string;
  participants?: Participant[];
  onUpdateScore?: (matchId: string, teamId: string, score: number) => Promise<void>;
}

export default function TournamentBracket({ tournamentId, participants = [], onUpdateScore }: TournamentBracketProps) {
  const [matches, setMatches] = useState<Match[]>([]);
  const [editingMatch, setEditingMatch] = useState<string | null>(null);
  const [scores, setScores] = useState<{ [key: string]: { team1: number; team2: number } }>({});
  const [loading, setLoading] = useState(true);
  const [generating, setGenerating] = useState(false);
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

  const generateBracket = async () => {
    if (!participants || participants.length < 2) {
      setError('Need at least 2 participants to generate bracket');
      return;
    }

    setGenerating(true);
    setError('');

    try {
      const token = localStorage.getItem('token');
      const shuffledParticipants = [...participants].sort(() => Math.random() - 0.5);
      const totalRounds = Math.ceil(Math.log2(participants.length));
      const matches: any[] = [];

      // Generate first round matches
      for (let i = 0; i < shuffledParticipants.length; i += 2) {
        const matchNumber = Math.floor(i / 2) + 1;
        const nextMatchNumber = Math.floor(matchNumber / 2) + 1;

        matches.push({
          round: 1,
          matchNumber,
          team1: {
            id: shuffledParticipants[i]._id,
            name: shuffledParticipants[i].isSoloEntry ? 
              shuffledParticipants[i].user.username : 
              shuffledParticipants[i].teamName
          },
          team2: shuffledParticipants[i + 1] ? {
            id: shuffledParticipants[i + 1]._id,
            name: shuffledParticipants[i + 1].isSoloEntry ? 
              shuffledParticipants[i + 1].user.username : 
              shuffledParticipants[i + 1].teamName
          } : {
            id: 'bye',
            name: 'BYE'
          },
          nextMatchId: `match-${nextMatchNumber}`,
          status: 'pending'
        });
      }

      // Generate subsequent rounds
      for (let round = 2; round <= totalRounds; round++) {
        const matchesInRound = Math.pow(2, totalRounds - round);
        for (let i = 0; i < matchesInRound; i++) {
          const matchNumber = matches.length + 1;
          const nextMatchNumber = Math.floor(matchNumber / 2) + 1;

          matches.push({
            round,
            matchNumber,
            team1: { id: 'tbd', name: 'TBD' },
            team2: { id: 'tbd', name: 'TBD' },
            nextMatchId: round < totalRounds ? `match-${nextMatchNumber}` : undefined,
            status: 'pending'
          });
        }
      }

      const response = await axios.post(
        `/api/tournaments/${tournamentId}/matches`,
        { matches },
        {
          headers: {
            Authorization: `Bearer ${token}`
          }
        }
      );

      setMatches(response.data.data);
    } catch (error: any) {
      setError(error.response?.data?.error || 'Failed to generate bracket');
    } finally {
      setGenerating(false);
    }
  };

  const handleScoreUpdate = async (matchId: string, teamId: string, score: number) => {
    try {
      await onUpdateScore?.(matchId, teamId, score);
      setEditingMatch(null);
      await fetchMatches(); // Refresh matches after score update
      toast.success('Score updated successfully');
    } catch (error) {
      toast.error('Failed to update score');
    }
  };

  const getMatchStyle = (round: number) => {
    const baseSpacing = 200; // Base vertical spacing between matches
    const roundSpacing = baseSpacing * Math.pow(2, round - 1);
    return {
      marginTop: `${roundSpacing}px`,
      marginBottom: `${roundSpacing}px`
    };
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
      <div className="flex justify-between items-center">
        <h3 className="text-xl font-semibold text-white">Tournament Bracket</h3>
        <Button 
          onClick={generateBracket}
          disabled={generating || participants.length < 2}
          className="bg-gradient-to-r from-pink-500 via-purple-500 to-indigo-500 hover:from-pink-600 hover:via-purple-600 hover:to-indigo-600 text-white shadow-lg border-none px-6 py-2 rounded-lg transition-all duration-300 hover:shadow-purple-500/25"
        >
          {generating ? (
            <Loader2 className="w-5 h-5 animate-spin mr-2" />
          ) : (
            <Trophy className="w-5 h-5 mr-2" />
          )}
          Generate Bracket
        </Button>
      </div>

      {error && (
        <div className="bg-red-500/10 border border-red-500/20 rounded-lg p-4 text-red-400">
          {error}
        </div>
      )}

      {matches.length === 0 ? (
        <div className="text-center py-8 text-gray-400">
          No matches generated yet. Click "Generate Bracket" to create the tournament bracket.
        </div>
      ) : (
        <div className="space-y-8">
          {Array.from(new Set(matches.map(m => m.round))).sort((a, b) => a - b).map(round => (
            <div key={round} className="space-y-4">
              <h4 className="text-lg font-medium text-white">Round {round}</h4>
              <div className="grid gap-4">
                {matches
                  .filter(match => match.round === round)
                  .sort((a, b) => a.matchNumber - b.matchNumber)
                  .map(match => (
                    <div
                      key={match._id}
                      className="bg-gray-800/50 p-4 rounded-lg space-y-3"
                    >
                      <div className="flex items-center justify-between">
                        <span className="text-sm text-gray-400">
                          Match {match.matchNumber}
                        </span>
                        <span className={`px-2 py-1 rounded text-xs ${
                          match.status === 'completed' ? 'bg-green-500/20 text-green-400' :
                          match.status === 'scheduled' ? 'bg-blue-500/20 text-blue-400' :
                          'bg-yellow-500/20 text-yellow-400'
                        }`}>
                          {match.status}
                        </span>
                      </div>
                      <div className="space-y-2">
                        <div className="flex items-center justify-between">
                          <span className="text-white">{match.team1.name}</span>
                          <input
                            type="number"
                            value={match.team1.score ?? ''}
                            onChange={(e) => onUpdateScore?.(match._id, match.team1.id, parseInt(e.target.value))}
                            className="w-20 px-2 py-1 rounded bg-gray-700 border-gray-600 text-white"
                            min="0"
                          />
                        </div>
                        <div className="flex items-center justify-between">
                          <span className="text-white">{match.team2.name}</span>
                          <input
                            type="number"
                            value={match.team2.score ?? ''}
                            onChange={(e) => onUpdateScore?.(match._id, match.team2.id, parseInt(e.target.value))}
                            className="w-20 px-2 py-1 rounded bg-gray-700 border-gray-600 text-white"
                            min="0"
                          />
                        </div>
                      </div>
                      {match.winner && (
                        <div className="flex items-center space-x-2 text-green-400">
                          <Trophy className="w-4 h-4" />
                          <span>Winner: {match.team1.id === match.winner ? match.team1.name : match.team2.name}</span>
                        </div>
                      )}
                    </div>
                  ))}
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
} 