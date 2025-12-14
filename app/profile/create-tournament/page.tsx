"use client"

import { Label } from "@/components/ui/label"

import { useState, useEffect } from "react"
import { useRouter } from "next/navigation"
import { useSession } from "next-auth/react"
import { zodResolver } from "@hookform/resolvers/zod"
import { useForm } from "react-hook-form"
import { z } from "zod"
import { format } from "date-fns"
import { CalendarIcon, ChevronLeft, ChevronRight, Info, Trophy } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Form, FormControl, FormDescription, FormField, FormItem, FormLabel, FormMessage } from "@/components/ui/form"
import { Input } from "@/components/ui/input"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Textarea } from "@/components/ui/textarea"
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group"
import { Checkbox } from "@/components/ui/checkbox"
import { Separator } from "@/components/ui/separator"
import { Calendar } from "@/components/ui/calendar"
import { Popover, PopoverContent, PopoverTrigger } from "@/components/ui/popover"
import { Switch } from "@/components/ui/switch"
import { Tooltip, TooltipContent, TooltipProvider, TooltipTrigger } from "@/components/ui/tooltip"
import { cn } from "@/lib/utils"

// Define the form schema for each step
const basicDetailsSchema = z.object({
  tournamentName: z
    .string()
    .min(3, "Tournament name must be at least 3 characters")
    .max(60, "Tournament name cannot exceed 60 characters"),
  gameTitle: z.string().min(1, "Please select a game"),
  shortDescription: z.string().max(120, "Short description cannot exceed 120 characters"),
  fullDescription: z.string().min(50, "Please provide a detailed description of at least 50 characters"),
  bracketType: z.string().min(1, "Please select a bracket type"),
  teamType: z.string().min(1, "Please select team or individual format"),
  maxParticipants: z.number().int().min(2, "Minimum 2 participants required"),
  seedingMethod: z.string().min(1, "Please select a seeding method"),
  registrationType: z.string().min(1, "Please select a registration type"),
  registrationFee: z.number().min(0, "Registration fee cannot be negative"),
  refundPolicy: z.string().optional(),
  registrationDeadline: z.date(),
})

const schedulingSchema = z.object({
  startDate: z.date(),
  startTime: z.string().min(1, "Please select a start time"),
  timeZone: z.string().min(1, "Please select a time zone"),
  checkInWindow: z.number().int().min(5, "Check-in window must be at least 5 minutes"),
  matchDuration: z.number().int().min(10, "Match duration must be at least 10 minutes"),
  mapPool: z.array(z.string()).min(1, "Please select at least one map"),
})

const prizeSchema = z.object({
  totalPrizePool: z.number().min(0, "Prize pool cannot be negative"),
  prizeDistribution: z.array(
    z.object({
      place: z.string(),
      amount: z.number().min(0, "Prize amount cannot be negative"),
    }),
  ),
  sponsorName: z.string().optional(),
  sponsorLogo: z.string().optional(),
  physicalPrizes: z.boolean(),
  shippingAddress: z
    .object({
      address1: z.string().optional(),
      city: z.string().optional(),
      state: z.string().optional(),
      postalCode: z.string().optional(),
      country: z.string().optional(),
    })
    .optional(),
})

const contactSchema = z.object({
  organizerName: z.string().min(1, "Organizer name is required"),
  organizerEmail: z.string().email("Please enter a valid email"),
  discordLink: z.string().optional(),
  supportContact: z.string().email("Please enter a valid email for support contact"),
})

// Game options
const gameOptions = [
  { value: "valorant", label: "Valorant" },
  { value: "csgo", label: "Counter-Strike 2" },
  { value: "dota2", label: "Dota 2" },
  { value: "lol", label: "League of Legends" },
  { value: "fortnite", label: "Fortnite" },
  { value: "apex", label: "Apex Legends" },
  { value: "rocketleague", label: "Rocket League" },
  { value: "overwatch2", label: "Overwatch 2" },
]

// Bracket type options
const bracketOptions = [
  { 
    value: "single", 
    label: "Single Elimination",
    description: "One loss and you're out. Fast, exciting format. Best for smaller tournaments."
  },
  { 
    value: "double", 
    label: "Double Elimination",
    description: "Two losses to be eliminated. More forgiving, ensures better placement accuracy."
  },
  { 
    value: "roundrobin", 
    label: "Round Robin",
    description: "Everyone plays everyone. Fair but time-consuming. Best for 8 or fewer participants."
  },
  { 
    value: "swiss", 
    label: "Swiss System",
    description: "Paired based on performance. Balances fairness with efficiency."
  },
  { 
    value: "custom", 
    label: "Custom Format",
    description: "Manual bracket management. Full control over matchups and structure."
  },
]

// Map options (example for Valorant)
const mapOptions = [
  { value: "ascent", label: "Ascent" },
  { value: "bind", label: "Bind" },
  { value: "breeze", label: "Breeze" },
  { value: "fracture", label: "Fracture" },
  { value: "haven", label: "Haven" },
  { value: "icebox", label: "Icebox" },
  { value: "lotus", label: "Lotus" },
  { value: "pearl", label: "Pearl" },
  { value: "split", label: "Split" },
]

// Time zone options
const timeZoneOptions = [
  { value: "utc-8", label: "Pacific Time (UTC-8)" },
  { value: "utc-5", label: "Eastern Time (UTC-5)" },
  { value: "utc", label: "Universal Time (UTC)" },
  { value: "utc+1", label: "Central European Time (UTC+1)" },
  { value: "utc+8", label: "China Standard Time (UTC+8)" },
  { value: "utc+9", label: "Japan Standard Time (UTC+9)" },
]

const AUTHORIZED_TOURNAMENT_CREATOR_EMAIL = "ceo@espoergate.com"

export default function CreateTournamentPage() {
  const router = useRouter()
  const { data: session, status } = useSession()
  const [isAuthorized, setIsAuthorized] = useState(false)

  useEffect(() => {
    if (typeof window === "undefined") return
    if (status === "loading") return

    const token = localStorage.getItem("token")
    if (!token && !session) {
      router.replace("/login")
      return
    }

    let storedEmail = ""
    try {
      const userInfo = localStorage.getItem("userInfo")
      if (userInfo) {
        const parsed = JSON.parse(userInfo)
        storedEmail = parsed.email || ""
      }
    } catch (error) {
      console.error("Failed to parse user info:", error)
    }

    const sessionEmail = session?.user?.email || ""
    const effectiveEmail = (sessionEmail || storedEmail).toLowerCase()

    if (effectiveEmail !== AUTHORIZED_TOURNAMENT_CREATOR_EMAIL) {
      router.replace("/profile")
      return
    }

    setIsAuthorized(true)
  }, [router, session, status])
  const [step, setStep] = useState(1)
  const [prizeDistribution, setPrizeDistribution] = useState([
    { place: "1st Place", amount: 500 },
    { place: "2nd Place", amount: 300 },
    { place: "3rd Place", amount: 200 },
  ])
  const [physicalPrizes, setPhysicalPrizes] = useState(false)

  // Form for basic details (Step 1)
  const basicDetailsForm = useForm<z.infer<typeof basicDetailsSchema>>({
    resolver: zodResolver(basicDetailsSchema),
    defaultValues: {
      tournamentName: "",
      gameTitle: "",
      shortDescription: "",
      fullDescription: "",
      bracketType: "",
      teamType: "team",
      maxParticipants: 16,
      seedingMethod: "random",
      registrationType: "open",
      registrationFee: 0,
      refundPolicy: "Full refund if canceled >48 hrs before start",
      registrationDeadline: new Date(Date.now() + 7 * 24 * 60 * 60 * 1000), // 1 week from now
    },
  })

  // Form for scheduling (Step 2)
  const schedulingForm = useForm<z.infer<typeof schedulingSchema>>({
    resolver: zodResolver(schedulingSchema),
    defaultValues: {
      startDate: new Date(Date.now() + 14 * 24 * 60 * 60 * 1000), // 2 weeks from now
      startTime: "18:00",
      timeZone: "utc",
      checkInWindow: 15,
      matchDuration: 45,
      mapPool: [],
    },
  })

  // Form for prize details (Step 3)
  const prizeForm = useForm<z.infer<typeof prizeSchema>>({
    resolver: zodResolver(prizeSchema),
    defaultValues: {
      totalPrizePool: 1000,
      prizeDistribution: prizeDistribution,
      sponsorName: "",
      sponsorLogo: "",
      physicalPrizes: false,
      shippingAddress: {
        address1: "",
        city: "",
        state: "",
        postalCode: "",
        country: "",
      },
    },
  })

  // Form for contact info (Step 4)
  const contactForm = useForm<z.infer<typeof contactSchema>>({
    resolver: zodResolver(contactSchema),
    defaultValues: {
      organizerName: "",
      organizerEmail: "",
      discordLink: "",
      supportContact: "",
    },
  })

  // Handle form submissions for each step
  const onBasicDetailsSubmit = (data: z.infer<typeof basicDetailsSchema>) => {
    console.log("Basic details:", data)
    setStep(2)
  }

  const onSchedulingSubmit = (data: z.infer<typeof schedulingSchema>) => {
    console.log("Scheduling details:", data)
    setStep(3)
  }

  const onPrizeSubmit = (data: z.infer<typeof prizeSchema>) => {
    console.log("Prize details:", data)
    setStep(4)
  }

  const onContactSubmit = async (data: z.infer<typeof contactSchema>) => {
    try {
      // Get auth token
      const token = localStorage.getItem('token');
      if (!token) {
        throw new Error('You must be logged in to create a tournament');
      }

      // Combine all form data
      const tournamentData = {
        ...basicDetailsForm.getValues(),
        ...schedulingForm.getValues(),
        ...prizeForm.getValues(),
        ...data,
        status: 'draft' // Set initial status as draft
      };

      // Calculate dynamic point rewards based on prize pool
      const pointRewards = {
        winBonus: 10,
        participation: Math.max(10, Math.floor(tournamentData.maxParticipants / 5)),
        placement: {
          1: Math.floor(tournamentData.totalPrizePool * 0.1), // 10% of prize pool as points
          2: Math.floor(tournamentData.totalPrizePool * 0.06), // 6% for 2nd
          3: Math.floor(tournamentData.totalPrizePool * 0.04), // 4% for 3rd
        }
      };

      // Add point rewards to tournament data
      const enhancedTournamentData = {
        ...tournamentData,
        pointRewards
      };

      // Make API call to create tournament
      const response = await fetch('/api/tournaments', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${token}`
        },
        credentials: 'include',
        body: JSON.stringify(enhancedTournamentData),
      });

      if (!response.ok) {
        const error = await response.json();
        throw new Error(error.message || 'Failed to create tournament');
      }

      const result = await response.json();
      
      // Show success message with next steps
      alert(`Tournament created successfully! 
      
Tournament ID: ${result.data._id}
Status: ${result.data.status}

Next steps:
1. Share tournament link with participants
2. Monitor registrations in your profile
3. Generate bracket when ready to start
4. Access live standings at: /tournaments/${result.data._id}/standings`);
      
      router.push("/profile");
    } catch (error: any) {
      console.error('Error creating tournament:', error);
      alert(error.message || 'Failed to create tournament. Please try again.');
    }
  };

  // Handle prize distribution changes
  const updatePrizeDistribution = (index: number, amount: number) => {
    const newDistribution = [...prizeDistribution]
    newDistribution[index].amount = amount
    setPrizeDistribution(newDistribution)
    prizeForm.setValue("prizeDistribution", newDistribution)
  }

  if (!isAuthorized) {
    return null
  }

  return (
    <div
      className="min-h-screen w-full py-12 px-4 md:px-6"
      style={{
        background: "linear-gradient(to bottom, #3A0CA3, #7209B7)",
        backgroundAttachment: "fixed",
      }}
    >
      <div className="max-w-5xl mx-auto">
        {/* Header */}
        <div className="mb-8 text-center">
          <h1 className="text-4xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-pink-500 via-purple-500 to-indigo-500">
            Create Your Tournament
          </h1>
          <p className="mt-2 text-gray-300">Set up your tournament in just a few steps and start competing!</p>
        </div>

        {/* Progress indicator */}
        <div className="mb-8">
          <div className="flex justify-between items-center">
            {[1, 2, 3, 4].map((i) => (
              <div key={i} className="flex flex-col items-center">
                <div
                  className={`w-10 h-10 rounded-full flex items-center justify-center ${
                    step === i
                      ? "bg-gradient-to-r from-pink-500 to-purple-600 text-white"
                      : step > i
                        ? "bg-green-500 text-white"
                        : "bg-gray-700 text-gray-300"
                  }`}
                >
                  {step > i ? "✓" : i}
                </div>
                <span className={`mt-2 text-sm ${step === i ? "text-white" : "text-gray-400"}`}>
                  {i === 1 ? "Basic Details" : i === 2 ? "Scheduling" : i === 3 ? "Prizes" : "Contact"}
                </span>
              </div>
            ))}
            <div className="absolute left-0 right-0 h-0.5 bg-gray-700" style={{ top: "calc(6rem + 5px)", zIndex: -1 }}>
              <div
                className="h-full bg-gradient-to-r from-pink-500 to-purple-600"
                style={{ width: `${(step - 1) * 33.33}%` }}
              ></div>
            </div>
          </div>
        </div>

        {/* Step 1: Basic Tournament Details */}
        {step === 1 && (
          <Card className="bg-[#1A0F2B]/90 border border-purple-500/30 backdrop-blur-sm shadow-xl shadow-purple-900/20">
            <CardHeader>
              <CardTitle className="text-2xl text-white flex items-center">
                <Trophy className="mr-2 h-6 w-6 text-purple-400" />
                Basic Tournament Details
              </CardTitle>
              <CardDescription className="text-gray-400">
                Provide the essential information about your tournament
              </CardDescription>
            </CardHeader>
            <CardContent>
              <Form {...basicDetailsForm}>
                <form onSubmit={basicDetailsForm.handleSubmit(onBasicDetailsSubmit)} className="space-y-6">
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    {/* Tournament Name */}
                    <FormField
                      control={basicDetailsForm.control}
                      name="tournamentName"
                      render={({ field }) => (
                        <FormItem>
                          <FormLabel className="text-white">
                            Tournament Name
                            <TooltipProvider>
                              <Tooltip>
                                <TooltipTrigger asChild>
                                  <Info className="h-4 w-4 inline ml-2 text-gray-400" />
                                </TooltipTrigger>
                                <TooltipContent className="bg-gray-800 text-white border-purple-500">
                                  <p>Choose a clear, descriptive title (max 60 characters)</p>
                                </TooltipContent>
                              </Tooltip>
                            </TooltipProvider>
                          </FormLabel>
                          <FormControl>
                            <Input
                              placeholder="Spring 2025 Valorant Open"
                              className="bg-[#2D1B4A] border-purple-500/50 text-white focus-visible:ring-purple-500"
                              {...field}
                            />
                          </FormControl>
                          <FormDescription className="text-gray-400">
                            {60 - (field.value?.length || 0)} characters remaining
                          </FormDescription>
                          <FormMessage className="text-red-400" />
                        </FormItem>
                      )}
                    />

                    {/* Game Title */}
                    <FormField
                      control={basicDetailsForm.control}
                      name="gameTitle"
                      render={({ field }) => (
                        <FormItem>
                          <FormLabel className="text-white">Game Title</FormLabel>
                          <Select onValueChange={field.onChange} defaultValue={field.value}>
                            <FormControl>
                              <SelectTrigger className="bg-[#2D1B4A] border-purple-500/50 text-white focus:ring-purple-500">
                                <SelectValue placeholder="Select a game" />
                              </SelectTrigger>
                            </FormControl>
                            <SelectContent className="bg-[#2D1B4A] border-purple-500/50 text-white">
                              {gameOptions.map((game) => (
                                <SelectItem key={game.value} value={game.value}>
                                  {game.label}
                                </SelectItem>
                              ))}
                            </SelectContent>
                          </Select>
                          <FormMessage className="text-red-400" />
                        </FormItem>
                      )}
                    />
                  </div>

                  {/* Short Description */}
                  <FormField
                    control={basicDetailsForm.control}
                    name="shortDescription"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel className="text-white">Short Description</FormLabel>
                        <FormControl>
                          <Input
                            placeholder="A brief 1-2 sentence overview of your tournament"
                            className="bg-[#2D1B4A] border-purple-500/50 text-white focus-visible:ring-purple-500"
                            {...field}
                          />
                        </FormControl>
                        <FormDescription className="text-gray-400">
                          This will appear in tournament listings (max 120 characters)
                        </FormDescription>
                        <FormMessage className="text-red-400" />
                      </FormItem>
                    )}
                  />

                  {/* Full Description */}
                  <FormField
                    control={basicDetailsForm.control}
                    name="fullDescription"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel className="text-white">Full Description & Rules</FormLabel>
                        <FormControl>
                          <Textarea
                            placeholder="Provide detailed information about your tournament, including game mode, rule set, and any house rules."
                            className="min-h-32 bg-[#2D1B4A] border-purple-500/50 text-white focus-visible:ring-purple-500"
                            {...field}
                          />
                        </FormControl>
                        <FormDescription className="text-gray-400">
                          Include game mode, match format, map pool, and any special rules
                        </FormDescription>
                        <FormMessage className="text-red-400" />
                      </FormItem>
                    )}
                  />

                  <Separator className="bg-purple-500/30" />

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    {/* Bracket Type */}
                    <FormField
                      control={basicDetailsForm.control}
                      name="bracketType"
                      render={({ field }) => (
                        <FormItem>
                          <FormLabel className="text-white">
                            Bracket Type
                            <TooltipProvider>
                              <Tooltip>
                                <TooltipTrigger asChild>
                                  <Info className="h-4 w-4 inline ml-2 text-gray-400" />
                                </TooltipTrigger>
                                <TooltipContent className="bg-gray-800 text-white border-purple-500 max-w-sm">
                                  <p>Choose the tournament format that best suits your event size and desired competitiveness</p>
                                </TooltipContent>
                              </Tooltip>
                            </TooltipProvider>
                          </FormLabel>
                          
                          <div className="space-y-3">
                            {bracketOptions.map((bracket) => (
                              <div
                                key={bracket.value}
                                className={`p-3 rounded-lg cursor-pointer transition-all border ${
                                  field.value === bracket.value
                                    ? "border-purple-500 bg-purple-900/30"
                                    : "border-gray-700 bg-[#2D1B4A]/50 hover:border-purple-500/50"
                                }`}
                                onClick={() => field.onChange(bracket.value)}
                              >
                                <div className="flex items-start justify-between">
                                  <div className="flex-1">
                                    <div className="flex items-center">
                                      <input
                                        type="radio"
                                        checked={field.value === bracket.value}
                                        onChange={() => field.onChange(bracket.value)}
                                        className="mr-3 text-purple-500"
                                      />
                                      <h4 className="text-white font-medium">{bracket.label}</h4>
                                    </div>
                                    <p className="text-gray-400 text-sm mt-1 ml-6">{bracket.description}</p>
                                  </div>
                                </div>
                              </div>
                            ))}
                          </div>
                          
                          <FormMessage className="text-red-400" />
                        </FormItem>
                      )}
                    />

                    {/* Team vs Individual */}
                    <FormField
                      control={basicDetailsForm.control}
                      name="teamType"
                      render={({ field }) => (
                        <FormItem className="space-y-3">
                          <FormLabel className="text-white">Tournament Format</FormLabel>
                          <FormControl>
                            <RadioGroup
                              onValueChange={field.onChange}
                              defaultValue={field.value}
                              className="flex space-x-4"
                            >
                              <FormItem className="flex items-center space-x-2 space-y-0">
                                <FormControl>
                                  <RadioGroupItem value="team" className="text-purple-500" />
                                </FormControl>
                                <FormLabel className="text-white font-normal">Team-based</FormLabel>
                              </FormItem>
                              <FormItem className="flex items-center space-x-2 space-y-0">
                                <FormControl>
                                  <RadioGroupItem value="individual" className="text-purple-500" />
                                </FormControl>
                                <FormLabel className="text-white font-normal">Individual</FormLabel>
                              </FormItem>
                            </RadioGroup>
                          </FormControl>
                          <FormMessage className="text-red-400" />
                        </FormItem>
                      )}
                    />
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    {/* Maximum Participants */}
                    <FormField
                      control={basicDetailsForm.control}
                      name="maxParticipants"
                      render={({ field }) => (
                        <FormItem>
                          <FormLabel className="text-white">Maximum Participants</FormLabel>
                          <FormControl>
                            <Input
                              type="number"
                              className="bg-[#2D1B4A] border-purple-500/50 text-white focus-visible:ring-purple-500"
                              {...field}
                              onChange={(e) => field.onChange(Number.parseInt(e.target.value) || 0)}
                            />
                          </FormControl>
                          <FormDescription className="text-gray-400">
                            Maximum number of teams or players
                          </FormDescription>
                          <FormMessage className="text-red-400" />
                        </FormItem>
                      )}
                    />

                    {/* Seeding Method */}
                    <FormField
                      control={basicDetailsForm.control}
                      name="seedingMethod"
                      render={({ field }) => (
                        <FormItem>
                          <FormLabel className="text-white">Seeding Method</FormLabel>
                          <Select onValueChange={field.onChange} defaultValue={field.value}>
                            <FormControl>
                              <SelectTrigger className="bg-[#2D1B4A] border-purple-500/50 text-white focus:ring-purple-500">
                                <SelectValue placeholder="Select seeding method" />
                              </SelectTrigger>
                            </FormControl>
                            <SelectContent className="bg-[#2D1B4A] border-purple-500/50 text-white">
                              <SelectItem value="random">Random</SelectItem>
                              <SelectItem value="manual">Manual</SelectItem>
                              <SelectItem value="ranking">Based on Ranking</SelectItem>
                            </SelectContent>
                          </Select>
                          <FormMessage className="text-red-400" />
                        </FormItem>
                      )}
                    />
                  </div>

                  <Separator className="bg-purple-500/30" />

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    {/* Registration Type */}
                    <FormField
                      control={basicDetailsForm.control}
                      name="registrationType"
                      render={({ field }) => (
                        <FormItem className="space-y-3">
                          <FormLabel className="text-white">Registration Type</FormLabel>
                          <FormControl>
                            <RadioGroup
                              onValueChange={field.onChange}
                              defaultValue={field.value}
                              className="flex space-x-4"
                            >
                              <FormItem className="flex items-center space-x-2 space-y-0">
                                <FormControl>
                                  <RadioGroupItem value="open" className="text-purple-500" />
                                </FormControl>
                                <FormLabel className="text-white font-normal">Open</FormLabel>
                              </FormItem>
                              <FormItem className="flex items-center space-x-2 space-y-0">
                                <FormControl>
                                  <RadioGroupItem value="invite" className="text-purple-500" />
                                </FormControl>
                                <FormLabel className="text-white font-normal">Invite Only</FormLabel>
                              </FormItem>
                            </RadioGroup>
                          </FormControl>
                          <FormDescription className="text-gray-400">
                            Open: Anyone can join. Invite Only: Only invited teams/players can join.
                          </FormDescription>
                          <FormMessage className="text-red-400" />
                        </FormItem>
                      )}
                    />

                    {/* Registration Fee */}
                    <FormField
                      control={basicDetailsForm.control}
                      name="registrationFee"
                      render={({ field }) => (
                        <FormItem>
                          <FormLabel className="text-white">Registration Fee (USD)</FormLabel>
                          <FormControl>
                            <Input
                              type="number"
                              className="bg-[#2D1B4A] border-purple-500/50 text-white focus-visible:ring-purple-500"
                              {...field}
                              onChange={(e) => field.onChange(Number.parseInt(e.target.value) || 0)}
                            />
                          </FormControl>
                          <FormDescription className="text-gray-400">Enter 0 for free tournaments</FormDescription>
                          <FormMessage className="text-red-400" />
                        </FormItem>
                      )}
                    />
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    {/* Refund Policy */}
                    <FormField
                      control={basicDetailsForm.control}
                      name="refundPolicy"
                      render={({ field }) => (
                        <FormItem>
                          <FormLabel className="text-white">Refund Policy</FormLabel>
                          <FormControl>
                            <Textarea
                              placeholder="Describe your refund policy"
                              className="bg-[#2D1B4A] border-purple-500/50 text-white focus-visible:ring-purple-500"
                              {...field}
                            />
                          </FormControl>
                          <FormDescription className="text-gray-400">
                            Only required if registration fee is greater than 0
                          </FormDescription>
                          <FormMessage className="text-red-400" />
                        </FormItem>
                      )}
                    />

                    {/* Registration Deadline */}
                    <FormField
                      control={basicDetailsForm.control}
                      name="registrationDeadline"
                      render={({ field }) => (
                        <FormItem className="flex flex-col">
                          <FormLabel className="text-white">Registration Deadline</FormLabel>
                          <Popover>
                            <PopoverTrigger asChild>
                              <FormControl>
                                <Button
                                  variant="outline"
                                  className={cn(
                                    "w-full pl-3 text-left font-normal bg-[#2D1B4A] border-purple-500/50 text-white hover:bg-[#3F2869] hover:text-white",
                                    !field.value && "text-gray-400",
                                  )}
                                >
                                  {field.value ? format(field.value, "PPP") : <span>Pick a date</span>}
                                  <CalendarIcon className="ml-auto h-4 w-4 opacity-50" />
                                </Button>
                              </FormControl>
                            </PopoverTrigger>
                            <PopoverContent className="w-auto p-0 bg-[#2D1B4A] border-purple-500/50">
                              <Calendar
                                mode="single"
                                selected={field.value}
                                onSelect={field.onChange}
                                initialFocus
                                className="bg-[#2D1B4A] text-white"
                              />
                            </PopoverContent>
                          </Popover>
                          <FormDescription className="text-gray-400">
                            Registration will close on this date
                          </FormDescription>
                          <FormMessage className="text-red-400" />
                        </FormItem>
                      )}
                    />
                  </div>

                  <div className="flex justify-end pt-4">
                    <Button
                      type="submit"
                      className="bg-gradient-to-r from-pink-500 to-purple-600 hover:from-pink-600 hover:to-purple-700 text-white px-8"
                    >
                      Next Step
                      <ChevronRight className="ml-2 h-4 w-4" />
                    </Button>
                  </div>
                </form>
              </Form>
            </CardContent>
          </Card>
        )}

        {/* Step 2: Scheduling & Logistics */}
        {step === 2 && (
          <Card className="bg-[#1A0F2B]/90 border border-purple-500/30 backdrop-blur-sm shadow-xl shadow-purple-900/20">
            <CardHeader>
              <CardTitle className="text-2xl text-white flex items-center">
                <CalendarIcon className="mr-2 h-6 w-6 text-purple-400" />
                Scheduling & Logistics
              </CardTitle>
              <CardDescription className="text-gray-400">
                Set up the timing and logistics for your tournament
              </CardDescription>
            </CardHeader>
            <CardContent>
              <Form {...schedulingForm}>
                <form onSubmit={schedulingForm.handleSubmit(onSchedulingSubmit)} className="space-y-6">
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    {/* Start Date */}
                    <FormField
                      control={schedulingForm.control}
                      name="startDate"
                      render={({ field }) => (
                        <FormItem className="flex flex-col">
                          <FormLabel className="text-white">Start Date</FormLabel>
                          <Popover>
                            <PopoverTrigger asChild>
                              <FormControl>
                                <Button
                                  variant="outline"
                                  className={cn(
                                    "w-full pl-3 text-left font-normal bg-[#2D1B4A] border-purple-500/50 text-white hover:bg-[#3F2869] hover:text-white",
                                    !field.value && "text-gray-400",
                                  )}
                                >
                                  {field.value ? format(field.value, "PPP") : <span>Pick a date</span>}
                                  <CalendarIcon className="ml-auto h-4 w-4 opacity-50" />
                                </Button>
                              </FormControl>
                            </PopoverTrigger>
                            <PopoverContent className="w-auto p-0 bg-[#2D1B4A] border-purple-500/50">
                              <Calendar
                                mode="single"
                                selected={field.value}
                                onSelect={field.onChange}
                                initialFocus
                                className="bg-[#2D1B4A] text-white"
                              />
                            </PopoverContent>
                          </Popover>
                          <FormMessage className="text-red-400" />
                        </FormItem>
                      )}
                    />

                    {/* Start Time */}
                    <FormField
                      control={schedulingForm.control}
                      name="startTime"
                      render={({ field }) => (
                        <FormItem>
                          <FormLabel className="text-white">Start Time</FormLabel>
                          <FormControl>
                            <Input
                              type="time"
                              className="bg-[#2D1B4A] border-purple-500/50 text-white focus-visible:ring-purple-500"
                              {...field}
                            />
                          </FormControl>
                          <FormMessage className="text-red-400" />
                        </FormItem>
                      )}
                    />
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    {/* Time Zone */}
                    <FormField
                      control={schedulingForm.control}
                      name="timeZone"
                      render={({ field }) => (
                        <FormItem>
                          <FormLabel className="text-white">Time Zone</FormLabel>
                          <Select onValueChange={field.onChange} defaultValue={field.value}>
                            <FormControl>
                              <SelectTrigger className="bg-[#2D1B4A] border-purple-500/50 text-white focus:ring-purple-500">
                                <SelectValue placeholder="Select time zone" />
                              </SelectTrigger>
                            </FormControl>
                            <SelectContent className="bg-[#2D1B4A] border-purple-500/50 text-white">
                              {timeZoneOptions.map((tz) => (
                                <SelectItem key={tz.value} value={tz.value}>
                                  {tz.label}
                                </SelectItem>
                              ))}
                            </SelectContent>
                          </Select>
                          <FormMessage className="text-red-400" />
                        </FormItem>
                      )}
                    />

                    {/* Check-In Window */}
                    <FormField
                      control={schedulingForm.control}
                      name="checkInWindow"
                      render={({ field }) => (
                        <FormItem>
                          <FormLabel className="text-white">Check-In Window (minutes)</FormLabel>
                          <FormControl>
                            <Input
                              type="number"
                              className="bg-[#2D1B4A] border-purple-500/50 text-white focus-visible:ring-purple-500"
                              {...field}
                              onChange={(e) => field.onChange(Number.parseInt(e.target.value) || 0)}
                            />
                          </FormControl>
                          <FormDescription className="text-gray-400">
                            How many minutes before the match should participants check in
                          </FormDescription>
                          <FormMessage className="text-red-400" />
                        </FormItem>
                      )}
                    />
                  </div>

                  {/* Match Duration */}
                  <FormField
                    control={schedulingForm.control}
                    name="matchDuration"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel className="text-white">Expected Match Duration (minutes)</FormLabel>
                        <FormControl>
                          <Input
                            type="number"
                            className="bg-[#2D1B4A] border-purple-500/50 text-white focus-visible:ring-purple-500"
                            {...field}
                            onChange={(e) => field.onChange(Number.parseInt(e.target.value) || 0)}
                          />
                        </FormControl>
                        <FormDescription className="text-gray-400">
                          Estimated time for each match to complete
                        </FormDescription>
                        <FormMessage className="text-red-400" />
                      </FormItem>
                    )}
                  />

                  <Separator className="bg-purple-500/30" />

                  {/* Map Pool */}
                  <FormField
                    control={schedulingForm.control}
                    name="mapPool"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel className="text-white block mb-3">Map Pool</FormLabel>
                        <FormDescription className="text-gray-400 mb-4">
                          Select the maps that will be played in your tournament
                        </FormDescription>
                        <div className="grid grid-cols-2 md:grid-cols-3 gap-3">
                          {mapOptions.map((map) => (
                            <div
                              key={map.value}
                              className={`p-3 rounded-lg cursor-pointer transition-all border ${
                                field.value?.includes(map.value)
                                  ? "border-purple-500 bg-purple-900/30"
                                  : "border-gray-700 bg-[#2D1B4A]/50 hover:border-purple-500/50"
                              }`}
                            >
                              <div className="flex items-center">
                                <Checkbox
                                  checked={field.value?.includes(map.value)}
                                  onCheckedChange={(checked) => {
                                    const newValue = checked
                                      ? [...(field.value || []), map.value]
                                      : field.value?.filter((m) => m !== map.value) || [];
                                    field.onChange(newValue);
                                  }}
                                  className="mr-2 data-[state=checked]:bg-purple-500 data-[state=checked]:border-purple-500"
                                />
                                <span className="text-white">{map.label}</span>
                              </div>
                            </div>
                          ))}
                        </div>
                        <FormMessage className="text-red-400" />
                      </FormItem>
                    )}
                  />

                  <div className="flex justify-between pt-4">
                    <Button
                      type="button"
                      variant="outline"
                      onClick={() => setStep(1)}
                      className="border-purple-500/50 text-white hover:bg-[#3F2869] hover:text-white"
                    >
                      <ChevronLeft className="mr-2 h-4 w-4" />
                      Previous
                    </Button>
                    <Button
                      type="submit"
                      className="bg-gradient-to-r from-pink-500 to-purple-600 hover:from-pink-600 hover:to-purple-700 text-white px-8"
                    >
                      Next Step
                      <ChevronRight className="ml-2 h-4 w-4" />
                    </Button>
                  </div>
                </form>
              </Form>
            </CardContent>
          </Card>
        )}

        {/* Step 3: Prize & Rewards */}
        {step === 3 && (
          <Card className="bg-[#1A0F2B]/90 border border-purple-500/30 backdrop-blur-sm shadow-xl shadow-purple-900/20">
            <CardHeader>
              <CardTitle className="text-2xl text-white flex items-center">
                <Trophy className="mr-2 h-6 w-6 text-purple-400" />
                Prize & Rewards
              </CardTitle>
              <CardDescription className="text-gray-400">
                Set up the prize pool and distribution for your tournament
              </CardDescription>
            </CardHeader>
            <CardContent>
              <Form {...prizeForm}>
                <form onSubmit={prizeForm.handleSubmit(onPrizeSubmit)} className="space-y-6">
                  {/* Total Prize Pool */}
                  <FormField
                    control={prizeForm.control}
                    name="totalPrizePool"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel className="text-white">Total Prize Pool (USD)</FormLabel>
                        <FormControl>
                          <Input
                            type="number"
                            className="bg-[#2D1B4A] border-purple-500/50 text-white focus-visible:ring-purple-500"
                            {...field}
                            onChange={(e) => field.onChange(Number.parseInt(e.target.value) || 0)}
                          />
                        </FormControl>
                        <FormDescription className="text-gray-400">
                          The total amount to be distributed as prizes
                        </FormDescription>
                        <FormMessage className="text-red-400" />
                      </FormItem>
                    )}
                  />

                  {/* Prize Distribution */}
                  <div>
                    <FormLabel className="text-white block mb-3">Prize Distribution</FormLabel>
                    <FormDescription className="text-gray-400 mb-4">
                      Specify how the prize pool will be distributed
                    </FormDescription>
                    <div className="space-y-3">
                      {prizeDistribution.map((prize, index) => (
                        <div key={index} className="flex items-center space-x-3">
                          <div className="w-24 text-white">{prize.place}</div>
                          <div className="flex-1">
                            <Input
                              type="number"
                              value={prize.amount}
                              onChange={(e) => updatePrizeDistribution(index, Number.parseInt(e.target.value) || 0)}
                              className="bg-[#2D1B4A] border-purple-500/50 text-white focus-visible:ring-purple-500"
                            />
                          </div>
                          <div className="w-16 text-gray-400">USD</div>
                        </div>
                      ))}
                    </div>
                  </div>

                  <Separator className="bg-purple-500/30" />

                  {/* Sponsor Information */}
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <FormField
                      control={prizeForm.control}
                      name="sponsorName"
                      render={({ field }) => (
                        <FormItem>
                          <FormLabel className="text-white">Sponsor Name (Optional)</FormLabel>
                          <FormControl>
                            <Input
                              placeholder="Enter sponsor name"
                              className="bg-[#2D1B4A] border-purple-500/50 text-white focus-visible:ring-purple-500"
                              {...field}
                            />
                          </FormControl>
                          <FormMessage className="text-red-400" />
                        </FormItem>
                      )}
                    />

                    <FormField
                      control={prizeForm.control}
                      name="sponsorLogo"
                      render={({ field }) => (
                        <FormItem>
                          <FormLabel className="text-white">Sponsor Logo URL (Optional)</FormLabel>
                          <FormControl>
                            <Input
                              placeholder="https://example.com/logo.png"
                              className="bg-[#2D1B4A] border-purple-500/50 text-white focus-visible:ring-purple-500"
                              {...field}
                            />
                          </FormControl>
                          <FormMessage className="text-red-400" />
                        </FormItem>
                      )}
                    />
                  </div>

                  {/* Physical Prizes */}
                  <div className="space-y-4">
                    <div className="flex items-center space-x-2">
                      <Switch
                        id="physical-prizes"
                        checked={physicalPrizes}
                        onCheckedChange={(checked) => {
                          setPhysicalPrizes(checked)
                          prizeForm.setValue("physicalPrizes", checked)
                        }}
                        className="data-[state=checked]:bg-purple-500"
                      />
                      <Label htmlFor="physical-prizes" className="text-white">
                        Include Physical Prizes/Trophies
                      </Label>
                    </div>

                    {physicalPrizes && (
                      <Card className="bg-[#2D1B4A]/50 border-purple-500/30">
                        <CardContent className="pt-6">
                          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                            <FormField
                              control={prizeForm.control}
                              name="shippingAddress.address1"
                              render={({ field }) => (
                                <FormItem>
                                  <FormLabel className="text-white">Address</FormLabel>
                                  <FormControl>
                                    <Input
                                      placeholder="123 Main St"
                                      className="bg-[#2D1B4A] border-purple-500/50 text-white focus-visible:ring-purple-500"
                                      {...field}
                                    />
                                  </FormControl>
                                  <FormMessage className="text-red-400" />
                                </FormItem>
                              )}
                            />

                            <FormField
                              control={prizeForm.control}
                              name="shippingAddress.city"
                              render={({ field }) => (
                                <FormItem>
                                  <FormLabel className="text-white">City</FormLabel>
                                  <FormControl>
                                    <Input
                                      placeholder="City"
                                      className="bg-[#2D1B4A] border-purple-500/50 text-white focus-visible:ring-purple-500"
                                      {...field}
                                    />
                                  </FormControl>
                                  <FormMessage className="text-red-400" />
                                </FormItem>
                              )}
                            />

                            <FormField
                              control={prizeForm.control}
                              name="shippingAddress.state"
                              render={({ field }) => (
                                <FormItem>
                                  <FormLabel className="text-white">State/Province</FormLabel>
                                  <FormControl>
                                    <Input
                                      placeholder="State"
                                      className="bg-[#2D1B4A] border-purple-500/50 text-white focus-visible:ring-purple-500"
                                      {...field}
                                    />
                                  </FormControl>
                                  <FormMessage className="text-red-400" />
                                </FormItem>
                              )}
                            />

                            <FormField
                              control={prizeForm.control}
                              name="shippingAddress.postalCode"
                              render={({ field }) => (
                                <FormItem>
                                  <FormLabel className="text-white">Postal Code</FormLabel>
                                  <FormControl>
                                    <Input
                                      placeholder="12345"
                                      className="bg-[#2D1B4A] border-purple-500/50 text-white focus-visible:ring-purple-500"
                                      {...field}
                                    />
                                  </FormControl>
                                  <FormMessage className="text-red-400" />
                                </FormItem>
                              )}
                            />

                            <FormField
                              control={prizeForm.control}
                              name="shippingAddress.country"
                              render={({ field }) => (
                                <FormItem>
                                  <FormLabel className="text-white">Country</FormLabel>
                                  <FormControl>
                                    <Input
                                      placeholder="Country"
                                      className="bg-[#2D1B4A] border-purple-500/50 text-white focus-visible:ring-purple-500"
                                      {...field}
                                    />
                                  </FormControl>
                                  <FormMessage className="text-red-400" />
                                </FormItem>
                              )}
                            />
                          </div>
                        </CardContent>
                      </Card>
                    )}
                  </div>

                  <div className="flex justify-between pt-4">
                    <Button
                      type="button"
                      variant="outline"
                      onClick={() => setStep(2)}
                      className="border-purple-500/50 text-white hover:bg-[#3F2869] hover:text-white"
                    >
                      <ChevronLeft className="mr-2 h-4 w-4" />
                      Previous
                    </Button>
                    <Button
                      type="submit"
                      className="bg-gradient-to-r from-pink-500 to-purple-600 hover:from-pink-600 hover:to-purple-700 text-white px-8"
                    >
                      Next Step
                      <ChevronRight className="ml-2 h-4 w-4" />
                    </Button>
                  </div>
                </form>
              </Form>
            </CardContent>
          </Card>
        )}

        {/* Step 4: Organizer & Contact Information */}
        {step === 4 && (
          <Card className="bg-[#1A0F2B]/90 border border-purple-500/30 backdrop-blur-sm shadow-xl shadow-purple-900/20">
            <CardHeader>
              <CardTitle className="text-2xl text-white flex items-center">
                <Info className="mr-2 h-6 w-6 text-purple-400" />
                Organizer & Contact Information
              </CardTitle>
              <CardDescription className="text-gray-400">
                Provide contact details for tournament inquiries
              </CardDescription>
            </CardHeader>
            <CardContent>
              <Form {...contactForm}>
                <form onSubmit={contactForm.handleSubmit(onContactSubmit)} className="space-y-6">
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    {/* Organizer Name */}
                    <FormField
                      control={contactForm.control}
                      name="organizerName"
                      render={({ field }) => (
                        <FormItem>
                          <FormLabel className="text-white">Organizer Display Name</FormLabel>
                          <FormControl>
                            <Input
                              placeholder="Your name or organization name"
                              className="bg-[#2D1B4A] border-purple-500/50 text-white focus-visible:ring-purple-500"
                              {...field}
                            />
                          </FormControl>
                          <FormDescription className="text-gray-400">
                            This will be displayed publicly as the tournament organizer
                          </FormDescription>
                          <FormMessage className="text-red-400" />
                        </FormItem>
                      )}
                    />

                    {/* Organizer Email */}
                    <FormField
                      control={contactForm.control}
                      name="organizerEmail"
                      render={({ field }) => (
                        <FormItem>
                          <FormLabel className="text-white">Organizer Email</FormLabel>
                          <FormControl>
                            <Input
                              type="email"
                              placeholder="contact@example.com"
                              className="bg-[#2D1B4A] border-purple-500/50 text-white focus-visible:ring-purple-500"
                              {...field}
                            />
                          </FormControl>
                          <FormDescription className="text-gray-400">
                            Email for tournament inquiries (can be different from account email)
                          </FormDescription>
                          <FormMessage className="text-red-400" />
                        </FormItem>
                      )}
                    />
                  </div>

                  {/* Discord Link */}
                  <FormField
                    control={contactForm.control}
                    name="discordLink"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel className="text-white">Discord Link (Optional)</FormLabel>
                        <FormControl>
                          <Input
                            placeholder="https://discord.gg/example"
                            className="bg-[#2D1B4A] border-purple-500/50 text-white focus-visible:ring-purple-500"
                            {...field}
                          />
                        </FormControl>
                        <FormDescription className="text-gray-400">
                          Link to Discord server or channel for tournament communication
                        </FormDescription>
                        <FormMessage className="text-red-400" />
                      </FormItem>
                    )}
                  />

                  {/* Support Contact */}
                  <FormField
                    control={contactForm.control}
                    name="supportContact"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel className="text-white">Support Contact Email</FormLabel>
                        <FormControl>
                          <Input
                            type="email"
                            placeholder="support@example.com"
                            className="bg-[#2D1B4A] border-purple-500/50 text-white focus-visible:ring-purple-500"
                            {...field}
                          />
                        </FormControl>
                        <FormDescription className="text-gray-400">
                          Secondary contact in case the main organizer is unreachable
                        </FormDescription>
                        <FormMessage className="text-red-400" />
                      </FormItem>
                    )}
                  />

                  {/* Preview */}
                  <Card className="bg-[#2D1B4A]/50 border-purple-500/30">
                    <CardHeader>
                      <CardTitle className="text-white text-lg">Tournament Preview</CardTitle>
                      <CardDescription className="text-gray-400">
                        Review your tournament details before submitting
                      </CardDescription>
                    </CardHeader>
                    <CardContent className="space-y-4">
                      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                        <div>
                          <h4 className="text-purple-400 font-medium mb-1">Basic Details</h4>
                          <p className="text-white">
                            {basicDetailsForm.getValues().tournamentName || "Tournament Name"}
                          </p>
                          <p className="text-gray-300 text-sm">
                            {gameOptions.find((g) => g.value === basicDetailsForm.getValues().gameTitle)?.label ||
                              "Game Title"}
                          </p>
                          <p className="text-gray-400 text-sm mt-1">
                            {basicDetailsForm.getValues().shortDescription || "Short description"}
                          </p>
                        </div>
                        <div>
                          <h4 className="text-purple-400 font-medium mb-1">Format</h4>
                          <p className="text-white">
                            {bracketOptions.find((b) => b.value === basicDetailsForm.getValues().bracketType)?.label ||
                              "Bracket Type"}
                          </p>
                          <p className="text-gray-300 text-sm">
                            {basicDetailsForm.getValues().teamType === "team" ? "Team-based" : "Individual"} • Max{" "}
                            {basicDetailsForm.getValues().maxParticipants} participants
                          </p>
                          <p className="text-gray-400 text-sm mt-1">
                            Registration:{" "}
                            {basicDetailsForm.getValues().registrationType === "open" ? "Open" : "Invite Only"}
                          </p>
                        </div>
                      </div>

                      <Separator className="bg-purple-500/30" />

                      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                        <div>
                          <h4 className="text-purple-400 font-medium mb-1">Schedule</h4>
                          <p className="text-white">
                            {schedulingForm.getValues().startDate
                              ? format(schedulingForm.getValues().startDate, "PPP")
                              : "Start Date"}
                          </p>
                          <p className="text-gray-300 text-sm">
                            {schedulingForm.getValues().startTime || "Start Time"} •
                            {timeZoneOptions.find((tz) => tz.value === schedulingForm.getValues().timeZone)?.label ||
                              "Time Zone"}
                          </p>
                        </div>
                        <div>
                          <h4 className="text-purple-400 font-medium mb-1">Prize Pool & Rewards</h4>
                          <p className="text-white">${prizeForm.getValues().totalPrizePool || "0"} USD</p>
                          <p className="text-gray-300 text-sm">
                            1st: ${prizeDistribution[0].amount} • 2nd: ${prizeDistribution[1].amount} • 3rd: $
                            {prizeDistribution[2].amount}
                          </p>
                          <div className="mt-2 p-2 bg-[#3F2869]/30 rounded">
                            <p className="text-yellow-400 text-xs font-medium">Estimated Point Rewards:</p>
                            <p className="text-yellow-300 text-xs">
                              Winner: {Math.floor((prizeForm.getValues().totalPrizePool || 0) * 0.1)} pts • 
                              2nd: {Math.floor((prizeForm.getValues().totalPrizePool || 0) * 0.06)} pts • 
                              3rd: {Math.floor((prizeForm.getValues().totalPrizePool || 0) * 0.04)} pts
                            </p>
                            <p className="text-yellow-300 text-xs">
                              Per Win: 10 pts • Participation: {Math.max(10, Math.floor((basicDetailsForm.getValues().maxParticipants || 16) / 5))} pts
                            </p>
                          </div>
                        </div>
                      </div>
                    </CardContent>
                  </Card>

                  <div className="flex justify-between pt-4">
                    <Button
                      type="button"
                      variant="outline"
                      onClick={() => setStep(3)}
                      className="border-purple-500/50 text-white hover:bg-[#3F2869] hover:text-white"
                    >
                      <ChevronLeft className="mr-2 h-4 w-4" />
                      Previous
                    </Button>
                    <Button
                      type="submit"
                      className="bg-gradient-to-r from-pink-500 to-purple-600 hover:from-pink-600 hover:to-purple-700 text-white px-8"
                    >
                      Create Tournament
                      <Trophy className="ml-2 h-4 w-4" />
                    </Button>
                  </div>
                </form>
              </Form>
            </CardContent>
          </Card>
        )}
      </div>
    </div>
  )
}
