'use client';

import React, { useState, useEffect } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Badge } from '@/components/ui/badge';
import { Separator } from '@/components/ui/separator';
import { toast } from 'sonner';
import { Trophy, Users, Crown, Calendar, ArrowRight } from 'lucide-react';

interface Team {
  id: string;
  name: string;
  eliminated?: boolean;
  finishingPosition?: string;
}

interface BracketMatch {
  id: string;
  round: number;
  matchNumber: number;
  team1: Team | null;
  team2: Team | null;
  winner: Team | null;
  loser: Team | null;
  status: 'pending' | 'completed' | 'bye';
  nextMatchId?: string;
  finishedPosition?: string;
}

interface BracketRound {
  roundNumber: number;
  roundName: string;
  matches: BracketMatch[];
  eliminatedTeams: Team[];
  finishingPositions: string[];
}

interface EliminationBracketManagerProps {
  tournamentId: string;
  teams: Team[];
  onBracketGenerated?: (bracket: BracketRound[]) => void;
  onMatchCompleted?: (match: BracketMatch) => void;
}

export default function EliminationBracketManager({
  tournamentId,
  teams,
  onBracketGenerated,
  onMatchCompleted
}: EliminationBracketManagerProps) {
  const [bracket, setBracket] = useState<BracketRound[]>([]);
  const [currentRound, setCurrentRound] = useState<number>(1);
  const [champion, setChampion] = useState<Team | null>(null);
  const [tournamentComplete, setTournamentComplete] = useState(false);
  const [loading, setLoading] = useState(false);

  // Generate initial bracket structure
  const generateBracket = () => {
    if (teams.length < 2) {
      toast.error('Need at least 2 teams to generate bracket');
      return;
    }

    setLoading(true);
    const shuffledTeams = [...teams].sort(() => Math.random() - 0.5);
    const totalRounds = Math.ceil(Math.log2(shuffledTeams.length));
    const brackets: BracketRound[] = [];

    // Generate first round with bye handling
    const firstRoundMatches = generateFirstRound(shuffledTeams);
    const firstRound: BracketRound = {
      roundNumber: 1,
      roundName: totalRounds === 1 ? 'Final' : `Round 1`,
      matches: firstRoundMatches,
      eliminatedTeams: [],
      finishingPositions: []
    };

    brackets.push(firstRound);

    // Generate subsequent rounds (empty initially)
    for (let round = 2; round <= totalRounds; round++) {
      const roundName = getRoundName(round, totalRounds);
      const emptyRound: BracketRound = {
        roundNumber: round,
        roundName,
        matches: [],
        eliminatedTeams: [],
        finishingPositions: []
      };
      brackets.push(emptyRound);
    }

    setBracket(brackets);
    setCurrentRound(1);
    setChampion(null);
    setTournamentComplete(false);
    setLoading(false);

    onBracketGenerated?.(brackets);
    toast.success('Tournament bracket generated successfully!');
  };

  // Generate first round matches with bye handling
  const generateFirstRound = (shuffledTeams: Team[]): BracketMatch[] => {
    const matches: BracketMatch[] = [];
    const teamCount = shuffledTeams.length;
    const matchCount = Math.floor(teamCount / 2);

    for (let i = 0; i < matchCount; i++) {
      const team1 = shuffledTeams[i * 2];
      const team2 = shuffledTeams[i * 2 + 1];

      matches.push({
        id: `r1-m${i + 1}`,
        round: 1,
        matchNumber: i + 1,
        team1,
        team2,
        winner: null,
        loser: null,
        status: 'pending',
        nextMatchId: `r2-m${Math.floor(i / 2) + 1}`
      });
    }

    // Handle bye if odd number of teams
    if (teamCount % 2 === 1) {
      const byeTeam = shuffledTeams[teamCount - 1];
      matches.push({
        id: `r1-bye`,
        round: 1,
        matchNumber: matchCount + 1,
        team1: byeTeam,
        team2: null,
        winner: byeTeam,
        loser: null,
        status: 'bye',
        nextMatchId: `r2-m${Math.floor(matchCount / 2) + 1}`
      });
    }

    return matches;
  };

  // Get round name based on position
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

  // Calculate finishing positions for eliminated teams
  const calculateFinishingPositions = (round: number, totalRounds: number): string => {
    const teamsInRound = Math.pow(2, totalRounds - round + 1);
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

  // Get ordinal suffix for numbers
  const getOrdinalSuffix = (num: number): string => {
    const j = num % 10;
    const k = num % 100;
    if (j === 1 && k !== 11) return 'st';
    if (j === 2 && k !== 12) return 'nd';
    if (j === 3 && k !== 13) return 'rd';
    return 'th';
  };

  // Complete a match and update bracket
  const completeMatch = (matchId: string, winnerId: string) => {
    const updatedBracket = [...bracket];
    let matchFound = false;

    for (let roundIndex = 0; roundIndex < updatedBracket.length; roundIndex++) {
      const round = updatedBracket[roundIndex];
      const matchIndex = round.matches.findIndex(m => m.id === matchId);

      if (matchIndex !== -1) {
        const match = round.matches[matchIndex];
        if (!match.team1 || !match.team2) {
          toast.error('Cannot complete match with missing teams');
          return;
        }

        // Determine winner and loser
        const winner = match.team1.id === winnerId ? match.team1 : match.team2;
        const loser = match.team1.id === winnerId ? match.team2 : match.team1;

        // Update match
        match.winner = winner;
        match.loser = loser;
        match.status = 'completed';

        // Add loser to eliminated teams with finishing position
        const finishingPosition = calculateFinishingPositions(round.roundNumber, bracket.length);
        loser.eliminated = true;
        loser.finishingPosition = finishingPosition;
        round.eliminatedTeams.push(loser);
        
        if (!round.finishingPositions.includes(finishingPosition)) {
          round.finishingPositions.push(finishingPosition);
        }

        matchFound = true;

        // Check if round is complete
        const roundComplete = round.matches.every(m => m.status === 'completed' || m.status === 'bye');
        
        if (roundComplete) {
          // If this is the final round, we have a champion
          if (round.roundNumber === bracket.length) {
            setChampion(winner);
            setTournamentComplete(true);
            toast.success(`🏆 Tournament Complete! Champion: ${winner.name}`);
          } else {
            // Generate next round
            generateNextRound(updatedBracket, round.roundNumber);
            setCurrentRound(round.roundNumber + 1);
          }
        }

        onMatchCompleted?.(match);
        break;
      }
    }

    if (matchFound) {
      setBracket(updatedBracket);
      toast.success('Match completed successfully');
    }
  };

  // Generate next round based on completed matches
  const generateNextRound = (brackets: BracketRound[], completedRound: number) => {
    const nextRoundIndex = completedRound;
    if (nextRoundIndex >= brackets.length) return;

    const currentRoundMatches = brackets[completedRound - 1].matches;
    const winners = currentRoundMatches
      .filter(m => m.winner)
      .map(m => m.winner!)
      .sort((a, b) => a.name.localeCompare(b.name));

    const nextRoundMatches: BracketMatch[] = [];
    const matchCount = Math.floor(winners.length / 2);

    for (let i = 0; i < matchCount; i++) {
      const team1 = winners[i * 2];
      const team2 = winners[i * 2 + 1];

      nextRoundMatches.push({
        id: `r${completedRound + 1}-m${i + 1}`,
        round: completedRound + 1,
        matchNumber: i + 1,
        team1,
        team2,
        winner: null,
        loser: null,
        status: 'pending',
        nextMatchId: completedRound + 2 <= brackets.length ? `r${completedRound + 2}-m${Math.floor(i / 2) + 1}` : undefined
      });
    }

    // Handle bye in next round if odd number of winners
    if (winners.length % 2 === 1) {
      const byeTeam = winners[winners.length - 1];
      nextRoundMatches.push({
        id: `r${completedRound + 1}-bye`,
        round: completedRound + 1,
        matchNumber: matchCount + 1,
        team1: byeTeam,
        team2: null,
        winner: byeTeam,
        loser: null,
        status: 'bye',
        nextMatchId: completedRound + 2 <= brackets.length ? `r${completedRound + 2}-m${Math.floor(matchCount / 2) + 1}` : undefined
      });
    }

    brackets[nextRoundIndex].matches = nextRoundMatches;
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
      totalTeams: teams.length,
      eliminatedTeams: bracket.flatMap(round => round.eliminatedTeams),
      activeTeams: teams.filter(team => !team.eliminated)
    };
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div className="flex items-center space-x-4">
          <Trophy className="w-8 h-8 text-yellow-500" />
          <div>
            <h2 className="text-2xl font-bold text-white">Elimination Bracket</h2>
            <p className="text-gray-400">{teams.length} teams competing</p>
          </div>
        </div>
        <Button
          onClick={generateBracket}
          disabled={loading || teams.length < 2}
          className="bg-gradient-to-r from-purple-500 to-pink-500 hover:from-purple-600 hover:to-pink-600"
        >
          <Users className="w-4 h-4 mr-2" />
          Generate Bracket
        </Button>
      </div>

      {/* Tournament Status */}
      {bracket.length > 0 && (
        <Card className="bg-gray-800/50 border-gray-700">
          <CardContent className="p-6">
            <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
              <div className="text-center">
                <div className="text-2xl font-bold text-blue-400">{currentRound}</div>
                <div className="text-sm text-gray-400">Current Round</div>
              </div>
              <div className="text-center">
                <div className="text-2xl font-bold text-green-400">
                  {teams.filter(t => !t.eliminated).length}
                </div>
                <div className="text-sm text-gray-400">Teams Remaining</div>
              </div>
              <div className="text-center">
                <div className="text-2xl font-bold text-red-400">
                  {teams.filter(t => t.eliminated).length}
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
          </CardContent>
        </Card>
      )}

      {/* Current Round Matches */}
      {bracket.length > 0 && currentRound <= bracket.length && (
        <Card className="bg-gray-800/50 border-gray-700">
          <CardHeader>
            <CardTitle className="text-white flex items-center">
              <Calendar className="w-5 h-5 mr-2" />
              {bracket[currentRound - 1]?.roundName} - Active Matches
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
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
          </CardContent>
        </Card>
      )}

      {/* Full Bracket Structure */}
      {bracket.length > 0 && (
        <Card className="bg-gray-800/50 border-gray-700">
          <CardHeader>
            <CardTitle className="text-white">Full Tournament Bracket</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-6">
              {bracket.map((round, roundIndex) => (
                <div key={round.roundNumber}>
                  <div className="flex items-center space-x-4 mb-4">
                    <h3 className="text-lg font-semibold text-white">{round.roundName}</h3>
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
                      <h4 className="text-red-400 font-medium mb-2">Eliminated in {round.roundName}</h4>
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
          </CardContent>
        </Card>
      )}

      {/* Tournament Complete */}
      {tournamentComplete && champion && (
        <Card className="bg-gradient-to-r from-yellow-600/20 to-yellow-800/20 border-yellow-600">
          <CardContent className="p-6 text-center">
            <Trophy className="w-16 h-16 text-yellow-500 mx-auto mb-4" />
            <h2 className="text-3xl font-bold text-yellow-400 mb-2">Tournament Complete!</h2>
            <p className="text-white text-xl">🏆 Champion: {champion.name}</p>
            <p className="text-gray-300 mt-2">Congratulations on a successful tournament!</p>
          </CardContent>
        </Card>
      )}
    </div>
  );
} 