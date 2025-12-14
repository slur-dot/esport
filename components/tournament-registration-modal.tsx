"use client"

import React, { useState } from "react"
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogDescription } from "@/components/ui/dialog"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Checkbox } from "@/components/ui/checkbox"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Alert, AlertDescription } from "@/components/ui/alert"
import { Loader2, ChevronRight, ChevronLeft, Trophy, Users, Gamepad2, FileCheck, CreditCard, Clock, Check } from "lucide-react"

// Add CSS for webkit scrollbar styling
const scrollbarStyles = `
  .custom-scrollbar {
    scrollbar-width: auto;
    scrollbar-color: #F0C14B #2D1B4A;
  }
  
  .custom-scrollbar::-webkit-scrollbar {
    width: 14px;
    background: #2D1B4A;
  }
  
  .custom-scrollbar::-webkit-scrollbar-track {
    background: #2D1B4A;
    border-radius: 8px;
    border: 2px solid #4F3580;
    margin: 4px;
  }
  
  .custom-scrollbar::-webkit-scrollbar-thumb {
    background: linear-gradient(180deg, #F0C14B 0%, #D4A017 100%);
    border-radius: 8px;
    border: 2px solid #2D1B4A;
    min-height: 30px;
  }
  
  .custom-scrollbar::-webkit-scrollbar-thumb:hover {
    background: linear-gradient(180deg, #FFD166 0%, #F0C14B 100%);
    border: 2px solid #4F3580;
  }
  
  .custom-scrollbar::-webkit-scrollbar-thumb:active {
    background: #D4A017;
  }
  
  .custom-scrollbar::-webkit-scrollbar-corner {
    background: #2D1B4A;
  }
  
  /* Force scrollbar to always be visible */
  .force-scrollbar {
    overflow-y: scroll !important;
  }
`

interface TournamentRegistrationModalProps {
  isOpen: boolean
  onClose: () => void
  tournament: {
    _id: string
    name: string
    game: string
    date: string
    prize: string
    teams: string
    format?: string
    status?: string
    gameTitle?: string  // Add gameTitle from backend
    teamType?: string   // Add teamType from backend
    registrationFee?: number // Add registration fee
  }
}

type RegistrationStep = "team" | "game" | "contact" | "agreement"

interface TeamMember {
  username: string;
  userId?: string; // Will be populated after validation
  isValidated?: boolean;
  validationMessage?: string;
}

interface FormData {
  // Team Registration (if team tournament)
  teamName: string;
  teamMembers: TeamMember[];
  isSoloEntry: boolean;
  
  // Game Details
  gameId: string;
  rank: string;
  preferredRegion: string;
  gameDetails: {
    game: string;
    steamId?: string;
    riotId?: string;
    riotTag?: string;
    leagueOfLegendsId?: string;
    dota2Id?: string;
    apexId?: string;
    fortniteId?: string;
    rocketLeagueId?: string;
    overwatchId?: string;
  };
  
  // Contact Information
  contactEmail: string;
  discordHandle: string;
  phoneNumber: string;
  
  // Payment Information
  paymentMethod: string;
  
  // Agreements
  rulesAgreed: boolean;
  dataConsent: boolean;
  paymentAgreed: boolean;
}

// Game title mapping function
const getGameDisplayName = (gameTitle: string): string => {
  const gameMap: { [key: string]: string } = {
    'valorant': 'Valorant',
    'csgo': 'Counter-Strike 2',
    'dota2': 'Dota 2',
    'lol': 'League of Legends',
    'fortnite': 'Fortnite',
    'apex': 'Apex Legends',
    'rocketleague': 'Rocket League',
    'overwatch2': 'Overwatch 2'
  };
  return gameMap[gameTitle] || gameTitle;
};

// Get game-specific field requirements
const getGameRequirements = (gameTitle: string) => {
  switch (gameTitle) {
    case 'csgo':
      return { requiresSteamId: true, label: 'Steam ID' };
    case 'valorant':
      return { requiresRiotId: true, requiresRiotTag: true, label: 'Riot ID & Tag' };
    case 'lol':
      return { requiresLeagueId: true, label: 'League of Legends ID' };
    case 'dota2':
      return { requiresDota2Id: true, label: 'Dota 2 ID' };
    case 'apex':
      return { requiresApexId: true, label: 'Apex Legends ID' };
    case 'fortnite':
      return { requiresFortniteId: true, label: 'Fortnite ID' };
    case 'rocketleague':
      return { requiresRocketLeagueId: true, label: 'Rocket League ID' };
    case 'overwatch2':
      return { requiresOverwatchId: true, label: 'Overwatch ID' };
    default:
      return {};
  }
};

export function TournamentRegistrationModal({ isOpen, onClose, tournament }: TournamentRegistrationModalProps) {
  const [currentStep, setCurrentStep] = useState<RegistrationStep>("team")
  const [isLoading, setIsLoading] = useState(false)
  const [error, setError] = useState<string | null>(null)

  // Check authentication when modal opens
  const isAuthenticated = () => {
    const token = localStorage.getItem("token")
    return !!token
  }

  // Close modal if user is not authenticated
  React.useEffect(() => {
    if (isOpen && !isAuthenticated()) {
      setError("You must be signed in to register for tournaments")
      onClose()
    }
  }, [isOpen, onClose])
  
  // Get the actual game title from backend or fallback to frontend value
  const actualGameTitle = tournament.gameTitle || tournament.game?.toLowerCase() || '';
  const gameDisplayName = getGameDisplayName(actualGameTitle);
  const gameRequirements = getGameRequirements(actualGameTitle);
  
  const [formData, setFormData] = useState<FormData>({
    // Team Registration
    teamName: "",
    teamMembers: [],
    isSoloEntry: tournament.teamType === 'individual', // Force based on tournament type
    
    // Game Details
    gameId: "",
    rank: "",
    preferredRegion: "",
    gameDetails: {
      game: actualGameTitle,
      steamId: "",
      riotId: "",
      riotTag: "",
      leagueOfLegendsId: "",
      dota2Id: "",
      apexId: "",
      fortniteId: "",
      rocketLeagueId: "",
      overwatchId: "",
    },
    
    // Contact Information
    contactEmail: "",
    discordHandle: "",
    phoneNumber: "",
    
    // Payment Information
    paymentMethod: "",
    
    // Agreements
    rulesAgreed: false,
    dataConsent: false,
    paymentAgreed: false,
  })

  // Add team member
  const addTeamMember = () => {
    setFormData({
      ...formData,
      teamMembers: [...formData.teamMembers, { username: "", isValidated: false }]
    });
  };

  // Remove team member
  const removeTeamMember = (index: number) => {
    const newTeamMembers = formData.teamMembers.filter((_, i) => i !== index);
    setFormData({ ...formData, teamMembers: newTeamMembers });
  };

  // Update team member username
  const updateTeamMemberUsername = (index: number, username: string) => {
    const newTeamMembers = [...formData.teamMembers];
    newTeamMembers[index] = { 
      ...newTeamMembers[index], 
      username,
      isValidated: false,
      validationMessage: "",
      userId: undefined
    };
    setFormData({ ...formData, teamMembers: newTeamMembers });
  };

  // Validate team member
  const validateTeamMember = async (index: number) => {
    const member = formData.teamMembers[index];
    if (!member.username.trim()) return;

    try {
      const token = typeof window !== 'undefined' ? localStorage.getItem("token") : null;
      const response = await fetch(
        `${process.env.NEXT_PUBLIC_API_URL}/api/tournaments/${tournament._id}/validate-member`,
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
            Authorization: `Bearer ${token}`,
          },
          body: JSON.stringify({ username: member.username.trim() }),
        }
      );

      const data = await response.json();
      const newTeamMembers = [...formData.teamMembers];
      
      if (response.ok && data.success) {
        newTeamMembers[index] = {
          ...newTeamMembers[index],
          userId: data.user._id,
          isValidated: true,
          validationMessage: "✓ User found and available"
        };
      } else {
        newTeamMembers[index] = {
          ...newTeamMembers[index],
          isValidated: false,
          validationMessage: data.message || "User validation failed"
        };
      }
      
      setFormData({ ...formData, teamMembers: newTeamMembers });
    } catch (error) {
      const newTeamMembers = [...formData.teamMembers];
      newTeamMembers[index] = {
        ...newTeamMembers[index],
        isValidated: false,
        validationMessage: "Error validating user"
      };
      setFormData({ ...formData, teamMembers: newTeamMembers });
    }
  };

  const steps: { id: RegistrationStep; title: string; description: string; icon: React.ReactNode }[] = [
    {
      id: "team",
      title: tournament.teamType === 'individual' ? "Player Registration" : "Team Registration",
      description: tournament.teamType === 'individual' ? "Enter your player details" : "Enter your team name and member details",
      icon: <Users className="h-5 w-5" />,
    },
    {
      id: "game",
      title: `${gameDisplayName} Details`,
      description: `Provide your ${gameDisplayName}-specific information`,
      icon: <Gamepad2 className="h-5 w-5" />,
    },
    {
      id: "contact",
      title: "Contact Information",
      description: "Provide your contact details for tournament communication",
      icon: <Trophy className="h-5 w-5" />,
    },
    {
      id: "agreement",
      title: "Complete Registration",
      description: "Review and agree to tournament rules to complete registration",
      icon: <FileCheck className="h-5 w-5" />,
    },
  ]

  const handleNext = () => {
    // Validate current step before proceeding
    if (currentStep === 'team' && tournament.teamType === 'team') {
      if (!formData.teamName.trim()) {
        setError('Team name is required for team tournaments');
        return;
      }
      if (formData.teamMembers.length === 0) {
        setError('Please add at least one team member to continue');
        return;
      }
      // Validate that all team members have username and are validated
      const incompleteMembers = formData.teamMembers.some(member => 
        !member.username.trim() || !member.isValidated
      );
      if (incompleteMembers) {
        setError('All team members must have a valid username and be validated. Please check each member and click "Validate".');
        return;
      }
    }

    if (currentStep === 'game') {
      if (!formData.gameId.trim()) {
        setError('Game ID is required');
        return;
      }
      if (!formData.rank.trim()) {
        setError('Rank is required');
        return;
      }
      if (!formData.preferredRegion) {
        setError('Please select a preferred region');
        return;
      }
    }

    if (currentStep === 'contact') {
      if (!formData.contactEmail.trim()) {
        setError('Contact email is required');
        return;
      }
      if (!formData.discordHandle.trim()) {
        setError('Discord handle is required');
        return;
      }
      if (!formData.paymentMethod) {
        setError('Payment method is required');
        return;
      }
    }
    
    // Clear any previous errors
    setError(null);
    
    const currentIndex = steps.findIndex(step => step.id === currentStep)
    if (currentIndex < steps.length - 1) {
      setCurrentStep(steps[currentIndex + 1].id)
    }
  }

  const handleBack = () => {
    const currentIndex = steps.findIndex(step => step.id === currentStep)
    if (currentIndex > 0) {
      setCurrentStep(steps[currentIndex - 1].id)
    }
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoading(true);
    setError(null);

    try {
      const token = typeof window !== 'undefined' ? localStorage.getItem("token") : null;
      if (!token) {
        throw new Error("Please log in to register");
      }

              // Prepare submission data matching backend schema
        const submissionData = {
          teamName: tournament.teamType === 'team' ? formData.teamName : undefined,
          teamMembers: tournament.teamType === 'team' ? 
            formData.teamMembers.map(member => ({
              username: member.username,
              userId: member.userId,
              isValidated: member.isValidated
            })) : [],
          isSoloEntry: tournament.teamType === 'individual',
          gameId: formData.gameId,
          rank: formData.rank,
          preferredRegion: formData.preferredRegion,
          contactEmail: formData.contactEmail,
          discordHandle: formData.discordHandle,
          phoneNumber: formData.phoneNumber,
          paymentMethod: formData.paymentMethod,
          rulesAgreed: formData.rulesAgreed,
          dataConsent: formData.dataConsent,
          paymentAgreed: formData.paymentAgreed,
          // Include all game-specific details
          ...formData.gameDetails,
        };

      // First step: submit registration. Backend will return 201 for free tournaments, 202 with temp id for paid
      const submitRes = await fetch(
        `${process.env.NEXT_PUBLIC_API_URL}/api/tournaments/${tournament._id}/register`,
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
            Authorization: `Bearer ${token}`,
          },
          body: JSON.stringify(submissionData),
        }
      );

      const submitData = await submitRes.json();
      if (!submitRes.ok) {
        if (submitRes.status === 401) {
          if (typeof window !== 'undefined') {
            localStorage.removeItem("token");
            window.location.href = "/login";
          }
          return;
        }
        throw new Error(submitData.message || submitData.error || 'Failed to start registration');
      }

      // If paid tournament, create Stripe Checkout session and redirect
      if (submitData.requiresPayment && submitData.temporaryRegistrationId) {
        const checkoutRes = await fetch(
          `${process.env.NEXT_PUBLIC_API_URL}/api/tournaments/${tournament._id}/payments/stripe/checkout-session`,
          {
            method: "POST",
            headers: {
              "Content-Type": "application/json",
              Authorization: `Bearer ${token}`,
            },
            body: JSON.stringify({ temporaryRegistrationId: submitData.temporaryRegistrationId })
          }
        );
        const checkoutData = await checkoutRes.json();
        if (!checkoutRes.ok || !checkoutData.url) {
          throw new Error(checkoutData.message || checkoutData.error || 'Failed to create checkout session');
        }
        window.location.href = checkoutData.url;
        return;
      }

      // Free tournament: registration completed
      onClose();
    } catch (err) {
      setError(err instanceof Error ? err.message : "Failed to register");
    } finally {
      setIsLoading(false);
    }
  };

  const renderStepContent = () => {
    switch (currentStep) {

      case "team":
        return (
          <div className="space-y-6">
            {tournament.teamType === 'team' ? (
              // Team tournaments - require team registration
              <>
                <div className="p-4 bg-[#1A0F2B] border border-[#4F3580] rounded-lg">
                  <p className="text-sm text-gray-300">
                    This is a team-based tournament. You must register as part of a team.
                  </p>
                </div>
                
                <div className="space-y-3">
                  <Label htmlFor="teamName" className="text-gray-300">Team Name *</Label>
                  <Input
                    id="teamName"
                    value={formData.teamName}
                    onChange={(e) => setFormData({ ...formData, teamName: e.target.value })}
                    required
                    className="bg-[#2D1B4A] border-[#4F3580] text-white placeholder:text-gray-400 focus:border-[#F0C14B] focus:ring-[#F0C14B]"
                  />
                </div>
                
                {/* Team Members Section - Always visible controls */}
                <div className="space-y-4">
                  <div className="flex items-center justify-between">
                    <Label className="text-gray-300">Team Members *</Label>
                    <span className="text-xs text-gray-400 bg-[#2D1B4A] px-2 py-1 rounded">
                      {formData.teamMembers.length} member{formData.teamMembers.length !== 1 ? 's' : ''} added
                    </span>
                  </div>
                  
                  {/* Always visible Add Team Member button */}
                  <Button
                    type="button"
                    variant="outline"
                    onClick={addTeamMember}
                    className="w-full border-[#4F3580] text-[#F0C14B] hover:bg-[#4F3580] hover:text-white h-12 text-base font-medium"
                  >
                    <Users className="w-5 h-5 mr-2" />
                    Add Team Member
                  </Button>
                  
                  {/* Team Members List or Empty State */}
                  {formData.teamMembers.length > 0 ? (
                    <div className="space-y-3">
                      <p className="text-xs text-gray-400">
                        Team members (scroll if needed):
                      </p>
                      <div 
                        className="space-y-3 max-h-64 overflow-y-scroll custom-scrollbar border border-[#4F3580]/30 rounded-lg p-4 pr-6 bg-[#1A0F2B]/20" 
                        style={{ scrollbarWidth: 'auto', scrollbarColor: '#4F3580 #2D1B4A' }}
                      >
                        {formData.teamMembers.map((member, index) => (
                          <div key={index} className="border border-[#4F3580] rounded-lg p-4 space-y-3 bg-[#2D1B4A]/50">
                            <div className="flex justify-between items-center">
                              <span className="text-sm text-gray-300 font-medium">Member {index + 1}</span>
                              <Button
                                type="button"
                                variant="outline"
                                size="sm"
                                onClick={() => removeTeamMember(index)}
                                className="text-red-400 border-red-400 hover:bg-red-400 hover:text-white"
                              >
                                Remove
                              </Button>
                            </div>
                            <div className="space-y-2">
                              <div className="flex gap-2">
                                <Input
                                  placeholder="Enter username *"
                                  value={member.username}
                                  onChange={(e) => updateTeamMemberUsername(index, e.target.value)}
                                  onBlur={() => validateTeamMember(index)}
                                  required
                                  className={`flex-1 bg-[#2D1B4A] border-[#4F3580] text-white placeholder:text-gray-400 ${
                                    member.isValidated ? 'border-green-500' : 
                                    member.validationMessage && !member.isValidated ? 'border-red-500' : ''
                                  }`}
                                />
                                <Button
                                  type="button"
                                  variant="outline"
                                  size="sm"
                                  onClick={() => validateTeamMember(index)}
                                  disabled={!member.username.trim()}
                                  className="border-[#4F3580] text-[#F0C14B] hover:bg-[#4F3580] hover:text-white"
                                >
                                  Validate
                                </Button>
                              </div>
                              {member.validationMessage && (
                                <p className={`text-xs ${
                                  member.isValidated ? 'text-green-400' : 'text-red-400'
                                }`}>
                                  {member.validationMessage}
                                </p>
                              )}
                            </div>
                          </div>
                        ))}
                      </div>
                    </div>
                  ) : (
                    <div className="p-6 bg-[#1A0F2B]/30 border border-[#4F3580]/30 rounded-lg text-center">
                      <Users className="w-8 h-8 text-gray-500 mx-auto mb-2" />
                      <p className="text-sm text-gray-400 mb-1">
                        No team members added yet
                      </p>
                      <p className="text-xs text-gray-500">
                        Click "Add Team Member" above to get started
                      </p>
                                      </div>
                                  )}
                </div>
              </>
            ) : (
              // Individual tournaments - only show player info
              <div className="p-4 bg-[#1A0F2B] border border-[#4F3580] rounded-lg text-center">
                <Trophy className="w-8 h-8 text-[#F0C14B] mx-auto mb-2" />
                <p className="text-sm text-gray-300 font-medium mb-1">
                  Individual Tournament
                </p>
                <p className="text-xs text-gray-400">
                  You will compete as a solo player in this tournament.
                </p>
              </div>
            )}
          </div>
        );

      case "game":
        return (
          <div className="space-y-6">
            <div className="space-y-3">
              <Label htmlFor="gameId" className="text-gray-300">Game ID</Label>
              <Input
                id="gameId"
                value={formData.gameId}
                onChange={(e) => setFormData({ ...formData, gameId: e.target.value })}
                required
                className="bg-[#2D1B4A] border-[#4F3580] text-white placeholder:text-gray-400 focus:border-[#F0C14B] focus:ring-[#F0C14B]"
              />
            </div>
            <div className="space-y-3">
              <Label htmlFor="rank" className="text-gray-300">Rank</Label>
              <Input
                id="rank"
                value={formData.rank}
                onChange={(e) => setFormData({ ...formData, rank: e.target.value })}
                required
                className="bg-[#2D1B4A] border-[#4F3580] text-white placeholder:text-gray-400 focus:border-[#F0C14B] focus:ring-[#F0C14B]"
              />
            </div>
            <div className="space-y-3">
              <Label htmlFor="preferredRegion" className="text-gray-300">Preferred Region</Label>
              <Select
                value={formData.preferredRegion}
                onValueChange={(value) => setFormData({ ...formData, preferredRegion: value })}
              >
                <SelectTrigger className="bg-[#2D1B4A] border-[#4F3580] text-white">
                  <SelectValue placeholder="Select preferred region" />
                </SelectTrigger>
                <SelectContent className="bg-[#2D1B4A] border-[#4F3580] text-white">
                  <SelectItem value="na-east" className="focus:bg-[#3F2869] focus:text-[#F0C14B]">NA East</SelectItem>
                  <SelectItem value="na-west" className="focus:bg-[#3F2869] focus:text-[#F0C14B]">NA West</SelectItem>
                  <SelectItem value="eu" className="focus:bg-[#3F2869] focus:text-[#F0C14B]">Europe</SelectItem>
                  <SelectItem value="asia" className="focus:bg-[#3F2869] focus:text-[#F0C14B]">Asia</SelectItem>
                  <SelectItem value="oce" className="focus:bg-[#3F2869] focus:text-[#F0C14B]">Oceania</SelectItem>
                </SelectContent>
              </Select>
            </div>
            
            {/* Game-specific fields based on actualGameTitle */}
            {gameRequirements.requiresSteamId && (
              <div className="space-y-2">
                <Label htmlFor="steamId" className="text-gray-300">Steam ID</Label>
                <Input
                  id="steamId"
                  value={formData.gameDetails.steamId}
                  onChange={(e) => 
                    setFormData({ 
                      ...formData, 
                      gameDetails: { ...formData.gameDetails, steamId: e.target.value } 
                    })
                  }
                  required
                  className="bg-[#2D1B4A] border-[#4F3580] text-white placeholder:text-gray-400 focus:border-[#F0C14B] focus:ring-[#F0C14B]"
                />
              </div>
            )}
            
            {gameRequirements.requiresRiotId && (
              <>
                <div className="space-y-2">
                  <Label htmlFor="riotId" className="text-gray-300">Riot ID</Label>
                  <Input
                    id="riotId"
                    value={formData.gameDetails.riotId}
                    onChange={(e) => 
                      setFormData({ 
                        ...formData, 
                        gameDetails: { ...formData.gameDetails, riotId: e.target.value } 
                      })
                    }
                    required
                    className="bg-[#2D1B4A] border-[#4F3580] text-white placeholder:text-gray-400 focus:border-[#F0C14B] focus:ring-[#F0C14B]"
                  />
                </div>
                {gameRequirements.requiresRiotTag && (
                  <div className="space-y-2">
                    <Label htmlFor="riotTag" className="text-gray-300">Riot Tag</Label>
                    <Input
                      id="riotTag"
                      value={formData.gameDetails.riotTag}
                      onChange={(e) => 
                        setFormData({ 
                          ...formData, 
                          gameDetails: { ...formData.gameDetails, riotTag: e.target.value } 
                        })
                      }
                      required
                      className="bg-[#2D1B4A] border-[#4F3580] text-white placeholder:text-gray-400 focus:border-[#F0C14B] focus:ring-[#F0C14B]"
                    />
                  </div>
                )}
              </>
            )}
            
            {gameRequirements.requiresLeagueId && (
              <div className="space-y-2">
                <Label htmlFor="leagueOfLegendsId" className="text-gray-300">League of Legends ID</Label>
                <Input
                  id="leagueOfLegendsId"
                  value={formData.gameDetails.leagueOfLegendsId}
                  onChange={(e) => 
                    setFormData({ 
                      ...formData, 
                      gameDetails: { ...formData.gameDetails, leagueOfLegendsId: e.target.value } 
                    })
                  }
                  required
                  className="bg-[#2D1B4A] border-[#4F3580] text-white placeholder:text-gray-400 focus:border-[#F0C14B] focus:ring-[#F0C14B]"
                />
              </div>
            )}
            
            {gameRequirements.requiresDota2Id && (
              <div className="space-y-2">
                <Label htmlFor="dota2Id" className="text-gray-300">Dota 2 ID</Label>
                <Input
                  id="dota2Id"
                  value={formData.gameDetails.dota2Id}
                  onChange={(e) => 
                    setFormData({ 
                      ...formData, 
                      gameDetails: { ...formData.gameDetails, dota2Id: e.target.value } 
                    })
                  }
                  required
                  className="bg-[#2D1B4A] border-[#4F3580] text-white placeholder:text-gray-400 focus:border-[#F0C14B] focus:ring-[#F0C14B]"
                />
              </div>
            )}
            
            {gameRequirements.requiresApexId && (
              <div className="space-y-2">
                <Label htmlFor="apexId" className="text-gray-300">Apex Legends ID</Label>
                <Input
                  id="apexId"
                  value={formData.gameDetails.apexId}
                  onChange={(e) => 
                    setFormData({ 
                      ...formData, 
                      gameDetails: { ...formData.gameDetails, apexId: e.target.value } 
                    })
                  }
                  required
                  className="bg-[#2D1B4A] border-[#4F3580] text-white placeholder:text-gray-400 focus:border-[#F0C14B] focus:ring-[#F0C14B]"
                />
              </div>
            )}
            
            {gameRequirements.requiresFortniteId && (
              <div className="space-y-2">
                <Label htmlFor="fortniteId" className="text-gray-300">Fortnite ID</Label>
                <Input
                  id="fortniteId"
                  value={formData.gameDetails.fortniteId}
                  onChange={(e) => 
                    setFormData({ 
                      ...formData, 
                      gameDetails: { ...formData.gameDetails, fortniteId: e.target.value } 
                    })
                  }
                  required
                  className="bg-[#2D1B4A] border-[#4F3580] text-white placeholder:text-gray-400 focus:border-[#F0C14B] focus:ring-[#F0C14B]"
                />
              </div>
            )}
            
            {gameRequirements.requiresRocketLeagueId && (
              <div className="space-y-2">
                <Label htmlFor="rocketLeagueId" className="text-gray-300">Rocket League ID</Label>
                <Input
                  id="rocketLeagueId"
                  value={formData.gameDetails.rocketLeagueId}
                  onChange={(e) => 
                    setFormData({ 
                      ...formData, 
                      gameDetails: { ...formData.gameDetails, rocketLeagueId: e.target.value } 
                    })
                  }
                  required
                  className="bg-[#2D1B4A] border-[#4F3580] text-white placeholder:text-gray-400 focus:border-[#F0C14B] focus:ring-[#F0C14B]"
                />
              </div>
            )}
            
            {gameRequirements.requiresOverwatchId && (
              <div className="space-y-2">
                <Label htmlFor="overwatchId" className="text-gray-300">Overwatch ID</Label>
                <Input
                  id="overwatchId"
                  value={formData.gameDetails.overwatchId}
                  onChange={(e) => 
                    setFormData({ 
                      ...formData, 
                      gameDetails: { ...formData.gameDetails, overwatchId: e.target.value } 
                    })
                  }
                  required
                  className="bg-[#2D1B4A] border-[#4F3580] text-white placeholder:text-gray-400 focus:border-[#F0C14B] focus:ring-[#F0C14B]"
                />
              </div>
            )}
          </div>
        );

      case "contact":
        return (
          <div className="space-y-6">
            <div className="space-y-3">
              <Label htmlFor="contactEmail" className="text-gray-300">Contact Email *</Label>
              <Input
                id="contactEmail"
                type="email"
                value={formData.contactEmail}
                onChange={(e) => setFormData({ ...formData, contactEmail: e.target.value })}
                required
                className="bg-[#2D1B4A] border-[#4F3580] text-white placeholder:text-gray-400 focus:border-[#F0C14B] focus:ring-[#F0C14B]"
              />
            </div>
            <div className="space-y-3">
              <Label htmlFor="discordHandle" className="text-gray-300">Discord Handle *</Label>
              <Input
                id="discordHandle"
                value={formData.discordHandle}
                onChange={(e) => setFormData({ ...formData, discordHandle: e.target.value })}
                required
                className="bg-[#2D1B4A] border-[#4F3580] text-white placeholder:text-gray-400 focus:border-[#F0C14B] focus:ring-[#F0C14B]"
              />
            </div>
            <div className="space-y-3">
              <Label htmlFor="phoneNumber" className="text-gray-300">Phone Number (Optional)</Label>
              <Input
                id="phoneNumber"
                type="tel"
                value={formData.phoneNumber}
                onChange={(e) => setFormData({ ...formData, phoneNumber: e.target.value })}
                className="bg-[#2D1B4A] border-[#4F3580] text-white placeholder:text-gray-400 focus:border-[#F0C14B] focus:ring-[#F0C14B]"
              />
            </div>
            <div className="space-y-3">
              <Label htmlFor="paymentMethod" className="text-gray-300">Payment Method *</Label>
              <Select
                value={formData.paymentMethod}
                onValueChange={(value) => setFormData({ ...formData, paymentMethod: value })}
              >
                <SelectTrigger className="bg-[#2D1B4A] border-[#4F3580] text-white">
                  <SelectValue placeholder="Select payment method" />
                </SelectTrigger>
                <SelectContent className="bg-[#2D1B4A] border-[#4F3580] text-white">
                  <SelectItem value="paypal" className="focus:bg-[#3F2869] focus:text-[#F0C14B]">PayPal</SelectItem>
                  <SelectItem value="stripe" className="focus:bg-[#3F2869] focus:text-[#F0C14B]">Credit/Debit Card (Stripe)</SelectItem>
                  <SelectItem value="crypto" className="focus:bg-[#3F2869] focus:text-[#F0C14B]">Cryptocurrency</SelectItem>
                </SelectContent>
              </Select>
            </div>
          </div>
        );

      case "agreement":
        return (
          <div className="space-y-6">
            {tournament.registrationFee !== undefined && Number(tournament.registrationFee) > 0 && (
              <Alert className="bg-[#2D1B4A] border-[#4F3580] text-white">
                <AlertDescription className="text-[#F0C14B]">
                  Entry fee: ${tournament.registrationFee}
                </AlertDescription>
              </Alert>
            )}
            <div className="flex items-center space-x-2">
              <Checkbox
                id="rulesAgreed"
                checked={formData.rulesAgreed}
                onCheckedChange={(checked) => 
                  setFormData({ ...formData, rulesAgreed: checked as boolean })
                }
                required
                className="border-[#4F3580] data-[state=checked]:bg-[#F0C14B] data-[state=checked]:border-[#F0C14B]"
              />
              <Label htmlFor="rulesAgreed" className="text-gray-300">I agree to the tournament rules and regulations</Label>
            </div>
            <div className="flex items-center space-x-2">
              <Checkbox
                id="dataConsent"
                checked={formData.dataConsent}
                onCheckedChange={(checked) => 
                  setFormData({ ...formData, dataConsent: checked as boolean })
                }
                required
                className="border-[#4F3580] data-[state=checked]:bg-[#F0C14B] data-[state=checked]:border-[#F0C14B]"
              />
              <Label htmlFor="dataConsent" className="text-gray-300">I consent to the processing of my personal data</Label>
            </div>
            {tournament.registrationFee !== undefined && Number(tournament.registrationFee) > 0 && (
              <div className="flex items-center space-x-2">
                <Checkbox
                  id="paymentAgreed"
                  checked={formData.paymentAgreed}
                  onCheckedChange={(checked) => 
                    setFormData({ ...formData, paymentAgreed: checked as boolean })
                  }
                  required
                  className="border-[#4F3580] data-[state=checked]:bg-[#F0C14B] data-[state=checked]:border-[#F0C14B]"
                />
                <Label htmlFor="paymentAgreed" className="text-gray-300">I agree to pay the registration fee</Label>
              </div>
            )}
          </div>
        );

      default:
        return null;
    }
  };

  return (
    <>
      <style>{scrollbarStyles}</style>
      <Dialog open={isOpen} onOpenChange={onClose}>
        <DialogContent className="sm:max-w-[700px] max-h-[90vh] bg-[#1A0F2B] border-[#4F3580] text-white p-0 gap-0 overflow-hidden">
          <div className="flex flex-col h-full max-h-[90vh]">
            {/* Header - Fixed height */}
            <div className="flex-shrink-0 p-6 pb-4 border-b border-[#4F3580]/30">
              <DialogHeader>
                <DialogTitle className="text-[#F0C14B] text-2xl font-bold">Tournament Registration</DialogTitle>
                <DialogDescription className="text-gray-400">
                  Complete all steps to register for {tournament.name}
                </DialogDescription>
              </DialogHeader>
            </div>

            {/* Progress Steps - Fixed height */}
            <div className="flex-shrink-0 px-6 py-4 border-b border-[#4F3580]/30">
              <div className="flex items-center justify-between">
                {steps.map((step, index) => (
                  <div key={step.id} className="flex items-center">
                    <div
                      className={`flex items-center justify-center w-10 h-10 rounded-full border-2 transition-all duration-200 ${
                        currentStep === step.id
                          ? "border-[#F0C14B] bg-[#F0C14B] text-[#1A0F2B] shadow-lg shadow-[#F0C14B]/20"
                          : index < steps.findIndex((s) => s.id === currentStep)
                          ? "border-[#F0C14B] bg-[#F0C14B]/10 text-[#F0C14B]"
                          : "border-[#4F3580] text-[#4F3580]"
                      }`}
                    >
                      {index < steps.findIndex((s) => s.id === currentStep) ? (
                        <Check className="w-5 h-5" />
                      ) : (
                        step.icon
                      )}
                    </div>
                    {index < steps.length - 1 && (
                      <div
                        className={`w-12 sm:w-16 h-0.5 mx-2 transition-colors duration-200 ${
                          index < steps.findIndex((s) => s.id === currentStep)
                            ? "bg-[#F0C14B]"
                            : "bg-[#4F3580]"
                        }`}
                      />
                    )}
                  </div>
                ))}
              </div>
            </div>

            {/* Step Title - Fixed height */}
            <div className="flex-shrink-0 px-6 py-4">
              <h3 className="text-xl font-semibold text-[#F0C14B] mb-1">
                {steps.find((s) => s.id === currentStep)?.title}
              </h3>
              <p className="text-gray-400 text-sm">
                {steps.find((s) => s.id === currentStep)?.description}
              </p>
            </div>

            {/* Form Container - Calculate remaining height */}
            <div className="flex-1 overflow-hidden">
              <form onSubmit={handleSubmit} className="h-full flex flex-col">
                {/* Error Alert - Fixed if present */}
                {error && (
                  <div className="flex-shrink-0 px-6 mb-4">
                    <Alert variant="destructive" className="bg-red-900/50 border-red-800 text-red-200">
                      <AlertDescription>{error}</AlertDescription>
                    </Alert>
                  </div>
                )}

                {/* Scrollable Content Area - Fixed height calculation */}
                <div 
                  className="flex-1 overflow-hidden px-6"
                  style={{ height: 'calc(100% - 80px)' }} // Reserve space for navigation
                >
                  <div 
                    className="h-full overflow-y-scroll custom-scrollbar force-scrollbar pr-4"
                    style={{
                      scrollbarWidth: 'auto',
                      scrollbarColor: '#F0C14B #2D1B4A'
                    }}
                  >
                    <div className="pb-6">
                      {renderStepContent()}
                    </div>
                  </div>
                </div>

                {/* Navigation Buttons - Fixed at bottom */}
                <div className="flex-shrink-0 px-6 py-4 border-t border-[#4F3580]/50 bg-[#1A0F2B]">
                  <div className="flex justify-between items-center">
                    <div className="flex items-center">
                      {currentStep !== "team" && (
                        <Button
                          type="button"
                          onClick={handleBack}
                          variant="outline"
                          className="border-[#4F3580] text-[#F0C14B] hover:bg-[#4F3580] hover:text-white transition-all duration-200"
                        >
                          <ChevronLeft className="w-4 h-4 mr-2" />
                          Back
                        </Button>
                      )}
                    </div>
                    
                    <div className="flex items-center space-x-3">
                      <span className="text-xs text-gray-400">
                        Step {steps.findIndex(s => s.id === currentStep) + 1} of {steps.length}
                      </span>
                      
                      {currentStep === "agreement" ? (
                        <Button
                          type="submit"
                          disabled={isLoading}
                          className="bg-[#F0C14B] text-[#1A0F2B] hover:bg-[#FFD166] transition-all duration-200 px-6"
                        >
                          {isLoading ? (
                            <>
                              <Loader2 className="w-4 h-4 mr-2 animate-spin" />
                              Registering...
                            </>
                          ) : (
                            <>
                              <Trophy className="w-4 h-4 mr-2" />
                              Complete Registration
                            </>
                          )}
                        </Button>
                      ) : (
                        <Button
                          type="button"
                          onClick={handleNext}
                          className="bg-[#F0C14B] text-[#1A0F2B] hover:bg-[#FFD166] transition-all duration-200 px-6"
                        >
                          Continue
                          <ChevronRight className="w-4 h-4 ml-2" />
                        </Button>
                      )}
                    </div>
                  </div>
                </div>
              </form>
            </div>
          </div>
        </DialogContent>
      </Dialog>
    </>
  )
} 