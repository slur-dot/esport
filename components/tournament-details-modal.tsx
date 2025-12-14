"use client";

import { useState, useEffect } from "react";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Separator } from "@/components/ui/separator";
import {
  Calendar,
  Clock,
  Users,
  Trophy,
  MapPin,
  Mail,
  User,
  DollarSign,
  Target,
  Shield,
  Info,
  Globe,
  MessageCircle,
  GamepadIcon,
  Zap,
  Award,
  Timer,
  CheckCircle,
  Gamepad2,
} from "lucide-react";
import { ScrollArea } from "@/components/ui/scroll-area";

interface TournamentDetailsModalProps {
  isOpen: boolean;
  onClose: () => void;
  tournamentId: string;
}

interface DetailedTournament {
  _id: string;
  tournamentName: string;
  gameTitle: string;
  shortDescription: string;
  fullDescription: string;
  bracketType: string;
  teamType: string;
  maxParticipants: number;
  seedingMethod: string;
  registrationType: string;
  registrationFee: number;
  refundPolicy?: string;
  registrationDeadline: string;
  startDate: string;
  startTime: string;
  timeZone: string;
  checkInWindow: number;
  matchDuration: number;
  mapPool: string[];
  totalPrizePool: number;
  prizeDistribution: Array<{
    place: string;
    amount: number;
  }>;
  sponsorName?: string;
  sponsorLogo?: string;
  physicalPrizes: boolean;
  organizerName: string;
  organizerEmail: string;
  discordLink?: string;
  supportContact: string;
  status: string;
  createdAt: string;
  participantCount?: number;
}

export function TournamentDetailsModal({
  isOpen,
  onClose,
  tournamentId,
}: TournamentDetailsModalProps) {
  const [tournament, setTournament] = useState<DetailedTournament | null>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  // Game title mapping function
  const getGameDisplayName = (gameTitle: string): string => {
    const gameMap: { [key: string]: string } = {
      valorant: "Valorant",
      csgo: "Counter-Strike",
      dota2: "Dota 2",
      lol: "League of Legends",
      fortnite: "Fortnite",
      apex: "Apex Legends",
      rocketleague: "Rocket League",
      overwatch2: "Overwatch 2",
    };
    return gameMap[gameTitle] || gameTitle;
  };

  // Format date function
  const formatDate = (dateString: string) => {
    try {
      return new Date(dateString).toLocaleDateString("en-US", {
        year: "numeric",
        month: "long",
        day: "numeric",
      });
    } catch {
      return dateString;
    }
  };

  // Format currency
  const formatCurrency = (amount: number) => {
    return new Intl.NumberFormat("en-US", {
      style: "currency",
      currency: "USD",
    }).format(amount);
  };

  // Get status color
  const getStatusColor = (status: string) => {
    switch (status) {
      case "published":
        return "bg-green-500";
      case "ongoing":
        return "bg-blue-500";
      case "completed":
        return "bg-gray-500";
      case "cancelled":
        return "bg-red-500";
      default:
        return "bg-yellow-500";
    }
  };

  // Get bracket type display name
  const getBracketTypeDisplay = (bracketType: string) => {
    const bracketMap: { [key: string]: string } = {
      single: "Single Elimination",
      double: "Double Elimination",
      roundrobin: "Round Robin",
      swiss: "Swiss System",
      custom: "Custom Format",
    };
    return bracketMap[bracketType] || bracketType;
  };

  // Fetch tournament details
  useEffect(() => {
    if (isOpen && tournamentId) {
      fetchTournamentDetails();
    }
  }, [isOpen, tournamentId]);

  const fetchTournamentDetails = async () => {
    setLoading(true);
    setError("");
    try {
      const token = typeof window !== 'undefined' ? localStorage.getItem("token") : null;
      const headers: HeadersInit = {
        "Content-Type": "application/json",
      };

      // Add authorization header if token exists
      if (token) {
        headers.Authorization = `Bearer ${token}`;
      }

      const response = await fetch(
        `/api/tournaments/${tournamentId}`,
        {
          method: "GET",
          headers,
        }
      );

      if (!response.ok) {
        if (response.status === 401) {
          // Authentication error - might need to login
          setError("Authentication required. Please log in to view tournament details.");
          return;
        }
        throw new Error(`HTTP error! status: ${response.status}`);
      }

      const data = await response.json();

      if (data.success) {
        setTournament(data.data);
      } else {
        setError(data.error || "Failed to load tournament details");
      }
    } catch (err) {
      console.error("Error fetching tournament details:", err);
      setError("Failed to load tournament details");
    } finally {
      setLoading(false);
    }
  };

  if (!isOpen) return null;

  return (
    <Dialog open={isOpen} onOpenChange={onClose}>
      <DialogContent className="max-w-4xl max-h-[90vh] bg-[#1A0F2B] border-[#4F3580] text-white">
        <DialogHeader>
          <DialogTitle className="text-2xl font-bold text-[#F0C14B] flex items-center gap-2">
            <Trophy className="h-6 w-6" />
            Tournament Details
          </DialogTitle>
        </DialogHeader>

        <ScrollArea className="h-[calc(90vh-120px)] pr-4">
          {loading ? (
            <div className="flex items-center justify-center py-12">
              <div className="text-center">
                <div className="mb-4 h-12 w-12 animate-spin rounded-full border-4 border-[#F0C14B] border-t-transparent mx-auto"></div>
                <p className="text-white">Loading tournament details...</p>
              </div>
            </div>
          ) : error ? (
            <div className="flex items-center justify-center py-12">
              <div className="text-center">
                <p className="text-red-400 mb-4">{error}</p>
                {error.includes("Authentication required") ? (
                  <div className="space-y-3">
                    <p className="text-gray-300">Please sign in to view detailed tournament information.</p>
                    <div className="flex gap-3 justify-center">
                      <Button
                        className="bg-[#F0C14B] text-[#1A0F2B] hover:bg-[#FFD166]"
                        onClick={() => window.location.href = "/login"}
                      >
                        Sign In
                      </Button>
                      <Button
                        variant="outline"
                        className="border-[#4F3580] text-white hover:bg-[#3F2869]"
                        onClick={onClose}
                      >
                        Close
                      </Button>
                    </div>
                  </div>
                ) : (
                  <Button
                    className="mt-4 bg-[#3F2869] text-white hover:bg-[#4F3580]"
                    onClick={fetchTournamentDetails}
                  >
                    Try Again
                  </Button>
                )}
              </div>
            </div>
          ) : tournament ? (
            <div className="space-y-6">
              {/* Header Section */}
              <Card className="bg-[#2D1B4A] border-[#4F3580]">
                <CardHeader>
                  <div className="flex items-start justify-between">
                    <div className="flex-1">
                      <div className="flex items-center gap-3 mb-2">
                        <h1 className="text-3xl font-bold text-white">
                          {tournament.tournamentName}
                        </h1>
                        <Badge className={`${getStatusColor(tournament.status)} text-white`}>
                          {tournament.status.charAt(0).toUpperCase() + tournament.status.slice(1)}
                        </Badge>
                      </div>
                      <div className="flex items-center gap-4 text-gray-300">
                        <div className="flex items-center gap-2">
                          <Gamepad2 className="h-4 w-4" />
                          <span>{getGameDisplayName(tournament.gameTitle)}</span>
                        </div>
                        <div className="flex items-center gap-2">
                          <Users className="h-4 w-4" />
                          <span>{tournament.teamType === "team" ? "Team" : "Individual"}</span>
                        </div>
                        <div className="flex items-center gap-2">
                          <Target className="h-4 w-4" />
                          <span>{getBracketTypeDisplay(tournament.bracketType)}</span>
                        </div>
                      </div>
                    </div>
                    {tournament.sponsorName && (
                      <div className="text-right">
                        <p className="text-sm text-gray-400">Sponsored by</p>
                        <p className="font-semibold text-[#F0C14B]">{tournament.sponsorName}</p>
                      </div>
                    )}
                  </div>
                </CardHeader>
                <CardContent>
                  <p className="text-lg text-gray-300 mb-4">{tournament.shortDescription}</p>
                  <div className="bg-[#1A0F2B] rounded-lg p-4">
                    <p className="text-white leading-relaxed">{tournament.fullDescription}</p>
                  </div>
                </CardContent>
              </Card>

              {/* Key Information Grid */}
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                <Card className="bg-[#2D1B4A] border-[#4F3580]">
                  <CardContent className="p-4">
                    <div className="flex items-center gap-3 mb-2">
                      <Calendar className="h-5 w-5 text-[#F0C14B]" />
                      <h3 className="font-semibold text-white">Start Date</h3>
                    </div>
                    <p className="text-gray-300">{formatDate(tournament.startDate)}</p>
                    <p className="text-sm text-gray-400">
                      {tournament.startTime} ({tournament.timeZone})
                    </p>
                  </CardContent>
                </Card>

                <Card className="bg-[#2D1B4A] border-[#4F3580]">
                  <CardContent className="p-4">
                    <div className="flex items-center gap-3 mb-2">
                      <Timer className="h-5 w-5 text-[#F0C14B]" />
                      <h3 className="font-semibold text-white">Registration Deadline</h3>
                    </div>
                    <p className="text-gray-300">{formatDate(tournament.registrationDeadline)}</p>
                  </CardContent>
                </Card>

                <Card className="bg-[#2D1B4A] border-[#4F3580]">
                  <CardContent className="p-4">
                    <div className="flex items-center gap-3 mb-2">
                      <Users className="h-5 w-5 text-[#F0C14B]" />
                      <h3 className="font-semibold text-white">Max Participants</h3>
                    </div>
                    <p className="text-gray-300">{tournament.maxParticipants}</p>
                    {tournament.participantCount !== undefined && (
                      <p className="text-sm text-gray-400">
                        {tournament.participantCount} registered
                      </p>
                    )}
                  </CardContent>
                </Card>
              </div>

              {/* Registration & Entry Details */}
              <Card className="bg-[#2D1B4A] border-[#4F3580]">
                <CardHeader>
                  <CardTitle className="flex items-center gap-2 text-white">
                    <CheckCircle className="h-5 w-5 text-[#F0C14B]" />
                    Registration & Entry
                  </CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div>
                      <h4 className="font-semibold text-white mb-2">Registration Type</h4>
                      <p className="text-gray-300 capitalize">{tournament.registrationType}</p>
                    </div>
                    <div>
                      <h4 className="font-semibold text-white mb-2">Entry Fee</h4>
                      <p className="text-gray-300">
                        {tournament.registrationFee > 0
                          ? formatCurrency(tournament.registrationFee)
                          : "Free"}
                      </p>
                    </div>
                    <div>
                      <h4 className="font-semibold text-white mb-2">Seeding Method</h4>
                      <p className="text-gray-300 capitalize">{tournament.seedingMethod}</p>
                    </div>
                    <div>
                      <h4 className="font-semibold text-white mb-2">Check-in Window</h4>
                      <p className="text-gray-300">{tournament.checkInWindow} minutes</p>
                    </div>
                  </div>
                  {tournament.refundPolicy && (
                    <div>
                      <h4 className="font-semibold text-white mb-2">Refund Policy</h4>
                      <div className="bg-[#1A0F2B] rounded-lg p-3">
                        <p className="text-gray-300">{tournament.refundPolicy}</p>
                      </div>
                    </div>
                  )}
                </CardContent>
              </Card>

              {/* Prize Information */}
              <Card className="bg-[#2D1B4A] border-[#4F3580]">
                <CardHeader>
                  <CardTitle className="flex items-center gap-2 text-white">
                    <Trophy className="h-5 w-5 text-[#F0C14B]" />
                    Prize Pool
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="mb-4">
                    <h4 className="text-2xl font-bold text-[#F0C14B] mb-2">
                      {formatCurrency(tournament.totalPrizePool)}
                    </h4>
                    <p className="text-gray-400">Total Prize Pool</p>
                  </div>
                  
                  {tournament.prizeDistribution && tournament.prizeDistribution.length > 0 && (
                    <div>
                      <h4 className="font-semibold text-white mb-3">Prize Distribution</h4>
                      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-3">
                        {tournament.prizeDistribution.map((prize, index) => (
                          <div
                            key={index}
                            className="bg-[#1A0F2B] rounded-lg p-3 border border-[#4F3580]"
                          >
                            <div className="flex items-center justify-between">
                              <span className="text-gray-300">{prize.place}</span>
                              <span className="font-semibold text-[#F0C14B]">
                                {formatCurrency(prize.amount)}
                              </span>
                            </div>
                          </div>
                        ))}
                      </div>
                    </div>
                  )}

                  {tournament.physicalPrizes && (
                    <div className="mt-4 bg-[#1A0F2B] rounded-lg p-3">
                      <p className="text-gray-300 flex items-center gap-2">
                        <Award className="h-4 w-4 text-[#F0C14B]" />
                        Physical prizes will be shipped to winners
                      </p>
                    </div>
                  )}
                </CardContent>
              </Card>

              {/* Game Rules & Format */}
              <Card className="bg-[#2D1B4A] border-[#4F3580]">
                <CardHeader>
                  <CardTitle className="flex items-center gap-2 text-white">
                    <GamepadIcon className="h-5 w-5 text-[#F0C14B]" />
                    Game Rules & Format
                  </CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div>
                      <h4 className="font-semibold text-white mb-2">Match Duration</h4>
                      <p className="text-gray-300">{tournament.matchDuration} minutes</p>
                    </div>
                    <div>
                      <h4 className="font-semibold text-white mb-2">Tournament Format</h4>
                      <p className="text-gray-300">{getBracketTypeDisplay(tournament.bracketType)}</p>
                    </div>
                  </div>
                  
                  {tournament.mapPool && tournament.mapPool.length > 0 && (
                    <div>
                      <h4 className="font-semibold text-white mb-3">Map Pool</h4>
                      <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-2">
                        {tournament.mapPool.map((map, index) => (
                          <div
                            key={index}
                            className="bg-[#1A0F2B] rounded-lg p-2 text-center border border-[#4F3580]"
                          >
                            <span className="text-gray-300">{map}</span>
                          </div>
                        ))}
                      </div>
                    </div>
                  )}
                </CardContent>
              </Card>

              {/* Organizer & Contact Information */}
              <Card className="bg-[#2D1B4A] border-[#4F3580]">
                <CardHeader>
                  <CardTitle className="flex items-center gap-2 text-white">
                    <User className="h-5 w-5 text-[#F0C14B]" />
                    Organizer & Contact
                  </CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div>
                      <h4 className="font-semibold text-white mb-2">Organizer</h4>
                      <p className="text-gray-300">{tournament.organizerName}</p>
                    </div>
                    <div>
                      <h4 className="font-semibold text-white mb-2">Organizer Email</h4>
                      <p className="text-gray-300">{tournament.organizerEmail}</p>
                    </div>
                    <div>
                      <h4 className="font-semibold text-white mb-2">Support Contact</h4>
                      <p className="text-gray-300">{tournament.supportContact}</p>
                    </div>
                    {tournament.discordLink && (
                      <div>
                        <h4 className="font-semibold text-white mb-2">Discord</h4>
                        <a
                          href={tournament.discordLink}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="text-[#F0C14B] hover:text-[#FFD166] transition-colors"
                        >
                          Join Discord Server
                        </a>
                      </div>
                    )}
                  </div>
                </CardContent>
              </Card>

              {/* Tournament Metadata */}
              <Card className="bg-[#2D1B4A] border-[#4F3580]">
                <CardHeader>
                  <CardTitle className="flex items-center gap-2 text-white">
                    <Info className="h-5 w-5 text-[#F0C14B]" />
                    Tournament Information
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div>
                      <h4 className="font-semibold text-white mb-2">Created</h4>
                      <p className="text-gray-300">{formatDate(tournament.createdAt)}</p>
                    </div>
                    <div>
                      <h4 className="font-semibold text-white mb-2">Tournament ID</h4>
                      <p className="text-gray-300 font-mono text-sm">{tournament._id}</p>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </div>
          ) : null}
        </ScrollArea>

        <div className="flex justify-end pt-4">
          <Button
            onClick={onClose}
            className="bg-[#F0C14B] text-[#1A0F2B] hover:bg-[#FFD166]"
          >
            Close
          </Button>
        </div>
      </DialogContent>
    </Dialog>
  );
} 