'use client';

import { useState } from 'react';
import { Card } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { toast } from 'sonner';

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

interface MatchScheduleProps {
  matches: Match[];
  onScheduleMatch: (matchId: string, scheduledTime: string) => Promise<void>;
  onUpdateScore: (matchId: string, score: { team1: number; team2: number }) => Promise<void>;
}

export default function MatchSchedule({ matches, onScheduleMatch, onUpdateScore }: MatchScheduleProps) {
  const [editingMatch, setEditingMatch] = useState<string | null>(null);
  const [scheduledTime, setScheduledTime] = useState('');
  const [scores, setScores] = useState<{ [key: string]: { team1: number; team2: number } }>({});

  const handleScheduleMatch = async (matchId: string) => {
    try {
      await onScheduleMatch(matchId, scheduledTime);
      setEditingMatch(null);
      setScheduledTime('');
      toast.success('Match scheduled successfully');
    } catch (error) {
      toast.error('Failed to schedule match');
    }
  };

  const handleUpdateScore = async (matchId: string) => {
    try {
      await onUpdateScore(matchId, scores[matchId]);
      setEditingMatch(null);
      toast.success('Score updated successfully');
    } catch (error) {
      toast.error('Failed to update score');
    }
  };

  const getStatusColor = (status: Match['status']) => {
    switch (status) {
      case 'scheduled':
        return 'bg-blue-100 text-blue-800';
      case 'in_progress':
        return 'bg-yellow-100 text-yellow-800';
      case 'completed':
        return 'bg-green-100 text-green-800';
      default:
        return 'bg-gray-100 text-gray-800';
    }
  };

  return (
    <div className="space-y-4">
      <div className="grid gap-4">
        {matches.map((match) => (
          <Card key={match.id} className="p-4">
            <div className="space-y-4">
              <div className="flex items-center justify-between">
                <div className="flex-1">
                  <div className="flex items-center space-x-2">
                    <span className="font-medium">{match.team1.name}</span>
                    <span>vs</span>
                    <span className="font-medium">{match.team2.name}</span>
                  </div>
                  {match.scheduledTime && (
                    <p className="text-sm text-gray-500">
                      Scheduled for: {new Date(match.scheduledTime).toLocaleString()}
                    </p>
                  )}
                </div>
                <div className="flex items-center space-x-2">
                  <span className={`px-2 py-1 rounded-full text-xs ${getStatusColor(match.status)}`}>
                    {match.status.replace('_', ' ')}
                  </span>
                  {match.score && (
                    <span className="font-medium">
                      {match.score.team1} - {match.score.team2}
                    </span>
                  )}
                </div>
              </div>

              {editingMatch === match.id ? (
                <div className="space-y-4">
                  {match.status === 'scheduled' ? (
                    <div className="space-y-2">
                      <Label>Schedule Time</Label>
                      <Input
                        type="datetime-local"
                        value={scheduledTime}
                        onChange={(e) => setScheduledTime(e.target.value)}
                      />
                      <div className="flex justify-end space-x-2">
                        <Button
                          size="sm"
                          onClick={() => handleScheduleMatch(match.id)}
                        >
                          Save Schedule
                        </Button>
                        <Button
                          size="sm"
                          variant="outline"
                          onClick={() => setEditingMatch(null)}
                        >
                          Cancel
                        </Button>
                      </div>
                    </div>
                  ) : (
                    <div className="space-y-2">
                      <div className="grid grid-cols-2 gap-4">
                        <div>
                          <Label>{match.team1.name} Score</Label>
                          <Input
                            type="number"
                            value={scores[match.id]?.team1 || 0}
                            onChange={(e) => setScores({
                              ...scores,
                              [match.id]: {
                                ...scores[match.id],
                                team1: parseInt(e.target.value) || 0
                              }
                            })}
                          />
                        </div>
                        <div>
                          <Label>{match.team2.name} Score</Label>
                          <Input
                            type="number"
                            value={scores[match.id]?.team2 || 0}
                            onChange={(e) => setScores({
                              ...scores,
                              [match.id]: {
                                ...scores[match.id],
                                team2: parseInt(e.target.value) || 0
                              }
                            })}
                          />
                        </div>
                      </div>
                      <div className="flex justify-end space-x-2">
                        <Button
                          size="sm"
                          onClick={() => handleUpdateScore(match.id)}
                        >
                          Save Score
                        </Button>
                        <Button
                          size="sm"
                          variant="outline"
                          onClick={() => setEditingMatch(null)}
                        >
                          Cancel
                        </Button>
                      </div>
                    </div>
                  )}
                </div>
              ) : (
                <div className="flex justify-end space-x-2">
                  {match.status === 'scheduled' ? (
                    <Button
                      size="sm"
                      variant="outline"
                      onClick={() => setEditingMatch(match.id)}
                    >
                      Schedule Match
                    </Button>
                  ) : (
                    <Button
                      size="sm"
                      variant="outline"
                      onClick={() => setEditingMatch(match.id)}
                    >
                      Update Score
                    </Button>
                  )}
                </div>
              )}
            </div>
          </Card>
        ))}
      </div>
    </div>
  );
} 