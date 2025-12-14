import Link from "next/link"
import { Metadata } from "next"
import {
  MessageSquare,
  Search,
  Filter,
  ShoppingCart,
  UserPlus,
  Star,
  Trophy,
  Swords,
  Clock,
  Plus,
  Send,
  MoreHorizontal,
  UserCheck,
  Bell,
  Settings,
  AtSign,
  Gamepad2,
  UserX,
  ThumbsUp,
  Flag,
  Share2,
  HelpCircle,
} from "lucide-react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Badge } from "@/components/ui/badge"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { AppSidebar } from "@/components/app-sidebar"
import { SidebarProvider, SidebarTrigger } from "@/components/ui/sidebar"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import { Progress } from "@/components/ui/progress"
import { ScrollArea } from "@/components/ui/scroll-area"
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuTrigger } from "@/components/ui/dropdown-menu"

export const metadata: Metadata = {
  title: "EsportGate Community Hub - Connect with Gamers & Join Teams",
  description: "Join the ultimate gaming community hub. Connect with fellow gamers, form teams, participate in community events, and find your perfect gaming squad.",
}

export default function CommunityPage() {
  return (
    <SidebarProvider>
      <div className="relative flex min-h-screen bg-[#1A0F2B]">
        {/* Blur overlay and Coming Soon banner */}
        <div className="pointer-events-none absolute inset-0 z-20 flex items-center justify-center">
          <div className="text-center">
            <div className="mx-auto w-full max-w-5xl px-6">
              <div className="text-5xl md:text-7xl font-extrabold tracking-widest text-white drop-shadow-[0_0_20px_rgba(240,193,75,0.35)]">
                COMING SOON
              </div>
              <p className="mt-4 text-lg md:text-2xl text-[#F0C14B] opacity-90">Our community hub is almost ready. Stay tuned!</p>
            </div>
          </div>
        </div>

        <AppSidebar />
        <main className="flex-1 overflow-auto blur-sm select-none pointer-events-none">
          {/* Top Navigation Bar */}
          <header className="sticky top-0 z-10 flex h-16 items-center justify-between border-b border-[#4F3580] bg-[#1A0F2B]/95 px-4 backdrop-blur">
            <div className="flex items-center gap-4">
              <SidebarTrigger className="text-[#F0C14B]" />
              <h1 className="text-xl font-bold text-white">COMMUNITY</h1>
            </div>
            <div className="flex items-center gap-4">
              <div className="relative hidden md:block">
                <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-gray-400" />
                <Input
                  placeholder="Search players, groups..."
                  className="w-64 rounded-full border-[#4F3580] bg-[#2D1B4A] pl-10 text-white placeholder:text-gray-400 focus:border-[#F0C14B] focus:ring-[#F0C14B]"
                />
              </div>
              <Link href="/support">
                <Button
                  variant="outline"
                  className="border-[#4F3580] bg-[#2D1B4A] text-white hover:bg-[#3F2869] hover:text-[#F0C14B]"
                >
                  <HelpCircle className="mr-2 h-4 w-4" />
                  Support
                </Button>
              </Link>
              <Link href="/store">
                <Button
                  variant="outline"
                  className="border-[#4F3580] bg-[#2D1B4A] text-white hover:bg-[#3F2869] hover:text-[#F0C14B]"
                >
                  <ShoppingCart className="mr-2 h-4 w-4" />
                  Store
                </Button>
              </Link>
              <Button
                variant="outline"
                className="border-[#4F3580] bg-[#2D1B4A] text-white hover:bg-[#3F2869] hover:text-[#F0C14B]"
              >
                <Filter className="mr-2 h-4 w-4" />
                Filter
              </Button>
            </div>
          </header>

          {/* Main Content Tabs */}
          <section className="py-8">
            <div className="container mx-auto px-4">
              <Tabs defaultValue="friends" className="w-full">
                <TabsList className="mb-8 grid w-full grid-cols-4 bg-[#2D1B4A]">
                  <TabsTrigger
                    value="friends"
                    className="data-[state=active]:bg-[#3F2869] data-[state=active]:text-[#F0C14B] data-[state=active]:shadow-none"
                  >
                    Friends & Groups
                  </TabsTrigger>
                  <TabsTrigger
                    value="messages"
                    className="data-[state=active]:bg-[#3F2869] data-[state=active]:text-[#F0C14B] data-[state=active]:shadow-none"
                  >
                    Messages
                  </TabsTrigger>
                  <TabsTrigger
                    value="challenges"
                    className="data-[state=active]:bg-[#3F2869] data-[state=active]:text-[#F0C14B] data-[state=active]:shadow-none"
                  >
                    Challenges
                  </TabsTrigger>
                  <TabsTrigger
                    value="ratings"
                    className="data-[state=active]:bg-[#3F2869] data-[state=active]:text-[#F0C14B] data-[state=active]:shadow-none"
                  >
                    Ratings & Reviews
                  </TabsTrigger>
                </TabsList>

                {/* Friends & Groups Tab */}
                <TabsContent value="friends" className="mt-0">
                  <div className="grid gap-8 md:grid-cols-3">
                    {/* Friends Section */}
                    <div className="md:col-span-2">
                      <div className="mb-6 flex items-center justify-between">
                        <h2 className="text-2xl font-bold text-white">
                          Friends
                          <div className="mt-1 h-1 w-16 bg-[#F0C14B]"></div>
                        </h2>
                        <Button className="bg-[#F0C14B] text-[#1A0F2B] hover:bg-[#FFD166]">
                          <UserPlus className="mr-2 h-4 w-4" />
                          Add Friend
                        </Button>
                      </div>

                      {/* Friends List */}
                      <div className="mb-8 rounded-xl border border-[#4F3580] bg-[#2D1B4A] p-4">
                        <div className="mb-4 flex items-center justify-between">
                          <div className="flex items-center gap-2">
                            <Badge className="bg-[#3F2869] text-white">All</Badge>
                            <Badge className="bg-[#1A0F2B] text-[#F0C14B]">Online</Badge>
                            <Badge className="bg-[#1A0F2B] text-white">Pending</Badge>
                          </div>
                          <div className="relative">
                            <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-gray-400" />
                            <Input
                              placeholder="Search friends..."
                              className="w-48 rounded-full border-[#4F3580] bg-[#1A0F2B] pl-10 text-white placeholder:text-gray-400 focus:border-[#F0C14B] focus:ring-[#F0C14B]"
                            />
                          </div>
                        </div>

                        <div className="space-y-2">
                          {friends.map((friend, index) => (
                            <div
                              key={index}
                              className="flex items-center justify-between rounded-lg border border-[#4F3580] bg-[#1A0F2B] p-3 transition-all hover:border-[#F0C14B]"
                            >
                              <div className="flex items-center gap-3">
                                <div className="relative">
                                  <Avatar className="h-10 w-10 border border-[#4F3580]">
                                    <AvatarImage src={`/placeholder.svg?height=40&width=40`} />
                                    <AvatarFallback className="bg-[#3F2869] text-[#F0C14B]">
                                      {friend.name.charAt(0)}
                                    </AvatarFallback>
                                  </Avatar>
                                  <div
                                    className={`absolute -bottom-1 -right-1 h-3 w-3 rounded-full border-2 border-[#1A0F2B] ${
                                      friend.status === "online"
                                        ? "bg-green-500"
                                        : friend.status === "away"
                                          ? "bg-yellow-500"
                                          : "bg-gray-500"
                                    }`}
                                  ></div>
                                </div>
                                <div>
                                  <div className="flex items-center gap-2">
                                    <span className="font-medium text-white">{friend.name}</span>
                                    {friend.mutualFriends > 0 && (
                                      <span className="text-xs text-gray-400">
                                        {friend.mutualFriends} mutual friend{friend.mutualFriends > 1 ? "s" : ""}
                                      </span>
                                    )}
                                  </div>
                                  <div className="flex items-center gap-2 text-xs text-gray-400">
                                    {friend.currentGame ? (
                                      <>
                                        <Gamepad2 className="h-3 w-3 text-[#F0C14B]" />
                                        <span>Playing {friend.currentGame}</span>
                                      </>
                                    ) : (
                                      <span>{friend.lastSeen}</span>
                                    )}
                                  </div>
                                </div>
                              </div>
                              <div className="flex items-center gap-2">
                                <Button
                                  variant="ghost"
                                  size="icon"
                                  className="h-8 w-8 rounded-full text-gray-400 hover:bg-[#3F2869] hover:text-[#F0C14B]"
                                >
                                  <MessageSquare className="h-4 w-4" />
                                </Button>
                                <Button
                                  variant="ghost"
                                  size="icon"
                                  className="h-8 w-8 rounded-full text-gray-400 hover:bg-[#3F2869] hover:text-[#F0C14B]"
                                >
                                  <Swords className="h-4 w-4" />
                                </Button>
                                <DropdownMenu>
                                  <DropdownMenuTrigger asChild>
                                    <Button
                                      variant="ghost"
                                      size="icon"
                                      className="h-8 w-8 rounded-full text-gray-400 hover:bg-[#3F2869] hover:text-[#F0C14B]"
                                    >
                                      <MoreHorizontal className="h-4 w-4" />
                                    </Button>
                                  </DropdownMenuTrigger>
                                  <DropdownMenuContent align="end">
                                    <DropdownMenuItem>View Profile</DropdownMenuItem>
                                    <DropdownMenuItem>Invite to Group</DropdownMenuItem>
                                    <DropdownMenuItem className="text-red-500">Remove Friend</DropdownMenuItem>
                                  </DropdownMenuContent>
                                </DropdownMenu>
                              </div>
                            </div>
                          ))}
                        </div>

                        {/* Friend Requests */}
                        <div className="mt-6">
                          <h3 className="mb-3 text-lg font-bold text-white">Friend Requests</h3>
                          <div className="space-y-2">
                            {friendRequests.map((request, index) => (
                              <div
                                key={index}
                                className="flex items-center justify-between rounded-lg border border-[#4F3580] bg-[#1A0F2B] p-3"
                              >
                                <div className="flex items-center gap-3">
                                  <Avatar className="h-10 w-10 border border-[#4F3580]">
                                    <AvatarImage src={`/placeholder.svg?height=40&width=40`} />
                                    <AvatarFallback className="bg-[#3F2869] text-[#F0C14B]">
                                      {request.name.charAt(0)}
                                    </AvatarFallback>
                                  </Avatar>
                                  <div>
                                    <div className="font-medium text-white">{request.name}</div>
                                    <div className="text-xs text-gray-400">
                                      {request.mutualFriends > 0
                                        ? `${request.mutualFriends} mutual friend${
                                            request.mutualFriends > 1 ? "s" : ""
                                          }`
                                        : "No mutual friends"}
                                    </div>
                                  </div>
                                </div>
                                <div className="flex items-center gap-2">
                                  <Button
                                    size="sm"
                                    className="bg-[#3F2869] text-[#F0C14B] hover:bg-[#4F3580]"
                                    title="Accept"
                                  >
                                    <UserCheck className="h-4 w-4" />
                                  </Button>
                                  <Button
                                    variant="outline"
                                    size="sm"
                                    className="border-[#4F3580] bg-transparent text-white hover:bg-[#3F2869] hover:text-[#F0C14B]"
                                    title="Decline"
                                  >
                                    <UserX className="h-4 w-4" />
                                  </Button>
                                </div>
                              </div>
                            ))}
                          </div>
                        </div>
                      </div>

                      {/* Groups Section */}
                      <div className="mb-6 flex items-center justify-between">
                        <h2 className="text-2xl font-bold text-white">
                          Your Groups
                          <div className="mt-1 h-1 w-16 bg-[#F0C14B]"></div>
                        </h2>
                        <Button className="bg-[#F0C14B] text-[#1A0F2B] hover:bg-[#FFD166]">
                          <Plus className="mr-2 h-4 w-4" />
                          Create Group
                        </Button>
                      </div>

                      <div className="grid gap-4 sm:grid-cols-2">
                        {groups.map((group, index) => (
                          <div
                            key={index}
                            className="group overflow-hidden rounded-xl border border-[#4F3580] bg-[#2D1B4A] transition-all duration-300 hover:border-[#F0C14B] hover:shadow-[0_0_15px_rgba(240,193,75,0.2)]"
                          >
                            <div
                              className="relative h-24 bg-cover bg-center"
                              style={{
                                backgroundImage: `linear-gradient(to bottom, rgba(26, 15, 43, 0.7), rgba(26, 15, 43, 0.9)), ${getGroupGradient(
                                  group.game,
                                )}`,
                              }}
                            >
                              <div className="absolute inset-0 p-4">
                                <div className="flex items-start justify-between">
                                  <div>
                                    <Badge
                                      className="mb-1"
                                      style={{
                                        backgroundColor: getGameColor(group.game),
                                        color: "#1A0F2B",
                                      }}
                                    >
                                      {group.game}
                                    </Badge>
                                    <h3 className="text-lg font-bold text-white group-hover:text-[#F0C14B]">
                                      {group.name}
                                    </h3>
                                  </div>
                                  <Badge className="bg-[#1A0F2B]/80 text-white backdrop-blur-sm">
                                    {group.members} members
                                  </Badge>
                                </div>
                              </div>
                            </div>
                            <div className="p-4">
                              <div className="mb-3 flex -space-x-2">
                                {[...Array(Math.min(5, group.members))].map((_, i) => (
                                  <Avatar key={i} className="border-2 border-[#2D1B4A]">
                                    <AvatarFallback className="bg-[#3F2869] text-[#F0C14B] text-xs">
                                      {String.fromCharCode(65 + i)}
                                    </AvatarFallback>
                                  </Avatar>
                                ))}
                                {group.members > 5 && (
                                  <div className="flex h-10 w-10 items-center justify-center rounded-full border-2 border-[#2D1B4A] bg-[#1A0F2B] text-xs text-white">
                                    +{group.members - 5}
                                  </div>
                                )}
                              </div>
                              <div className="mb-3 text-sm text-gray-300">{group.description}</div>
                              <div className="flex items-center justify-between">
                                <div className="text-xs text-gray-400">Last active: {group.lastActive}</div>
                                <Button size="sm" className="bg-[#3F2869] text-[#F0C14B] hover:bg-[#4F3580]">
                                  View Group
                                </Button>
                              </div>
                            </div>
                          </div>
                        ))}
                      </div>
                    </div>

                    {/* Suggested Friends & Groups */}
                    <div>
                      <div className="mb-6">
                        <h2 className="text-xl font-bold text-white">
                          Suggested Friends
                          <div className="mt-1 h-1 w-12 bg-[#F0C14B]"></div>
                        </h2>
                      </div>

                      <div className="mb-8 rounded-xl border border-[#4F3580] bg-[#2D1B4A] p-4">
                        <div className="space-y-3">
                          {suggestedFriends.map((friend, index) => (
                            <div
                              key={index}
                              className="flex items-center justify-between rounded-lg border border-[#4F3580] bg-[#1A0F2B] p-3"
                            >
                              <div className="flex items-center gap-3">
                                <Avatar className="h-10 w-10 border border-[#4F3580]">
                                  <AvatarImage src={`/placeholder.svg?height=40&width=40`} />
                                  <AvatarFallback className="bg-[#3F2869] text-[#F0C14B]">
                                    {friend.name.charAt(0)}
                                  </AvatarFallback>
                                </Avatar>
                                <div>
                                  <div className="font-medium text-white">{friend.name}</div>
                                  <div className="text-xs text-gray-400">{friend.reason}</div>
                                </div>
                              </div>
                              <Button size="sm" className="bg-[#3F2869] text-[#F0C14B] hover:bg-[#4F3580]">
                                <UserPlus className="mr-2 h-4 w-4" />
                                Add
                              </Button>
                            </div>
                          ))}
                        </div>
                      </div>

                      <div className="mb-6">
                        <h2 className="text-xl font-bold text-white">
                          Discover Groups
                          <div className="mt-1 h-1 w-12 bg-[#F0C14B]"></div>
                        </h2>
                      </div>

                      <div className="rounded-xl border border-[#4F3580] bg-[#2D1B4A] p-4">
                        <div className="space-y-4">
                          {suggestedGroups.map((group, index) => (
                            <div
                              key={index}
                              className="overflow-hidden rounded-lg border border-[#4F3580] bg-[#1A0F2B] transition-all hover:border-[#F0C14B]"
                            >
                              <div className="p-3">
                                <div className="mb-2 flex items-start justify-between">
                                  <div>
                                    <h3 className="font-medium text-white">{group.name}</h3>
                                    <div className="flex items-center gap-2 text-xs text-gray-400">
                                      <span>{group.members} members</span>
                                      <span>•</span>
                                      <span>{group.game}</span>
                                    </div>
                                  </div>
                                  <Badge
                                    className="text-xs"
                                    style={{
                                      backgroundColor: getGameColor(group.game),
                                      color: "#1A0F2B",
                                    }}
                                  >
                                    {group.type}
                                  </Badge>
                                </div>
                                <div className="mb-3 text-xs text-gray-300">{group.description}</div>
                                <Button size="sm" className="w-full bg-[#3F2869] text-[#F0C14B] hover:bg-[#4F3580]">
                                  Join Group
                                </Button>
                              </div>
                            </div>
                          ))}
                        </div>
                      </div>

                      <div className="mt-6 rounded-xl border border-[#4F3580] bg-[#2D1B4A] p-4">
                        <h3 className="mb-3 font-bold text-white">Upcoming Group Events</h3>
                        <div className="space-y-3">
                          {groupEvents.map((event, index) => (
                            <div
                              key={index}
                              className="rounded-lg border border-[#4F3580] bg-[#1A0F2B] p-3 transition-all hover:border-[#F0C14B]"
                            >
                              <div className="mb-1 flex items-center justify-between">
                                <h4 className="font-medium text-white">{event.name}</h4>
                                <Badge className="bg-[#3F2869] text-white">{event.type}</Badge>
                              </div>
                              <div className="mb-2 flex items-center gap-2 text-xs text-gray-400">
                                <Clock className="h-3 w-3 text-[#F0C14B]" />
                                <span>{event.date}</span>
                                <span>•</span>
                                <span>{event.group}</span>
                              </div>
                              <div className="flex items-center justify-between text-xs">
                                <span className="text-gray-300">{event.attendees} attending</span>
                                <Button
                                  size="sm"
                                  variant="link"
                                  className="h-auto p-0 text-[#F0C14B] hover:text-[#FFD166]"
                                >
                                  View Details
                                </Button>
                              </div>
                            </div>
                          ))}
                        </div>
                      </div>
                    </div>
                  </div>
                </TabsContent>

                {/* Messages Tab */}
                <TabsContent value="messages" className="mt-0">
                  <div className="grid gap-6 md:grid-cols-3">
                    {/* Conversations List */}
                    <div className="rounded-xl border border-[#4F3580] bg-[#2D1B4A] p-0">
                      <div className="border-b border-[#4F3580] p-4">
                        <div className="mb-4 flex items-center justify-between">
                          <h2 className="text-xl font-bold text-white">Messages</h2>
                          <Button
                            variant="ghost"
                            size="icon"
                            className="h-8 w-8 rounded-full text-gray-400 hover:bg-[#3F2869] hover:text-[#F0C14B]"
                          >
                            <Plus className="h-4 w-4" />
                          </Button>
                        </div>
                        <div className="relative">
                          <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-gray-400" />
                          <Input
                            placeholder="Search conversations..."
                            className="w-full rounded-full border-[#4F3580] bg-[#1A0F2B] pl-10 text-white placeholder:text-gray-400 focus:border-[#F0C14B] focus:ring-[#F0C14B]"
                          />
                        </div>
                      </div>

                      <div className="flex border-b border-[#4F3580]">
                        <Button
                          variant="ghost"
                          className="flex-1 rounded-none border-b-2 border-[#F0C14B] py-2 text-[#F0C14B]"
                        >
                          Direct Messages
                        </Button>
                        <Button variant="ghost" className="flex-1 rounded-none py-2 text-gray-400">
                          Group Chats
                        </Button>
                      </div>

                      <ScrollArea className="h-[600px]">
                        <div className="space-y-1 p-2">
                          {conversations.map((conversation, index) => (
                            <div
                              key={index}
                              className={`flex items-center gap-3 rounded-lg p-3 transition-all hover:bg-[#3F2869] ${
                                index === 0 ? "bg-[#3F2869]" : ""
                              }`}
                            >
                              <div className="relative">
                                <Avatar className="h-10 w-10 border border-[#4F3580]">
                                  <AvatarImage src={`/placeholder.svg?height=40&width=40`} />
                                  <AvatarFallback className="bg-[#3F2869] text-[#F0C14B]">
                                    {conversation.name.charAt(0)}
                                  </AvatarFallback>
                                </Avatar>
                                <div
                                  className={`absolute -bottom-1 -right-1 h-3 w-3 rounded-full border-2 border-[#2D1B4A] ${
                                    conversation.online ? "bg-green-500" : "bg-gray-500"
                                  }`}
                                ></div>
                              </div>
                              <div className="flex-1 overflow-hidden">
                                <div className="flex items-center justify-between">
                                  <span className="font-medium text-white">{conversation.name}</span>
                                  <span className="text-xs text-gray-400">{conversation.time}</span>
                                </div>
                                <div className="flex items-center gap-2">
                                  <p className="truncate text-sm text-gray-300">{conversation.lastMessage}</p>
                                  {conversation.unread > 0 && (
                                    <Badge className="bg-[#F0C14B] text-[#1A0F2B]">{conversation.unread}</Badge>
                                  )}
                                </div>
                              </div>
                            </div>
                          ))}
                        </div>
                      </ScrollArea>
                    </div>

                    {/* Chat Window */}
                    <div className="md:col-span-2">
                      <div className="flex h-full flex-col rounded-xl border border-[#4F3580] bg-[#2D1B4A]">
                        {/* Chat Header */}
                        <div className="flex items-center justify-between border-b border-[#4F3580] p-4">
                          <div className="flex items-center gap-3">
                            <Avatar className="h-10 w-10 border border-[#4F3580]">
                              <AvatarImage src={`/placeholder.svg?height=40&width=40`} />
                              <AvatarFallback className="bg-[#3F2869] text-[#F0C14B]">A</AvatarFallback>
                            </Avatar>
                            <div>
                              <div className="font-medium text-white">Alex Johnson</div>
                              <div className="flex items-center gap-2 text-xs text-gray-400">
                                <div className="h-2 w-2 rounded-full bg-green-500"></div>
                                <span>Online</span>
                                <span>•</span>
                                <span>Playing Valorant</span>
                              </div>
                            </div>
                          </div>
                          <div className="flex items-center gap-2">
                            <Button
                              variant="ghost"
                              size="icon"
                              className="h-8 w-8 rounded-full text-gray-400 hover:bg-[#3F2869] hover:text-[#F0C14B]"
                            >
                              <Swords className="h-4 w-4" />
                            </Button>
                            <Button
                              variant="ghost"
                              size="icon"
                              className="h-8 w-8 rounded-full text-gray-400 hover:bg-[#3F2869] hover:text-[#F0C14B]"
                            >
                              <Bell className="h-4 w-4" />
                            </Button>
                            <Button
                              variant="ghost"
                              size="icon"
                              className="h-8 w-8 rounded-full text-gray-400 hover:bg-[#3F2869] hover:text-[#F0C14B]"
                            >
                              <Settings className="h-4 w-4" />
                            </Button>
                          </div>
                        </div>

                        {/* Chat Messages */}
                        <ScrollArea className="flex-1 p-4">
                          <div className="space-y-4">
                            {/* Date Separator */}
                            <div className="relative flex items-center py-2">
                              <div className="flex-grow border-t border-[#4F3580]"></div>
                              <span className="mx-4 flex-shrink text-xs text-gray-400">Today</span>
                              <div className="flex-grow border-t border-[#4F3580]"></div>
                            </div>

                            {/* Message - Received */}
                            <div className="flex items-start gap-3">
                              <Avatar className="h-8 w-8">
                                <AvatarFallback className="bg-[#3F2869] text-[#F0C14B]">A</AvatarFallback>
                              </Avatar>
                              <div className="max-w-[80%]">
                                <div className="mb-1 flex items-center gap-2">
                                  <span className="font-medium text-white">Alex Johnson</span>
                                  <span className="text-xs text-gray-400">10:32 AM</span>
                                </div>
                                <div className="rounded-lg rounded-tl-none bg-[#3F2869] p-3 text-white">
                                  <p>Hey! Are you up for some Valorant matches today?</p>
                                </div>
                              </div>
                            </div>

                            {/* Message - Sent */}
                            <div className="flex items-start justify-end gap-3">
                              <div className="max-w-[80%]">
                                <div className="mb-1 flex items-center justify-end gap-2">
                                  <span className="text-xs text-gray-400">10:35 AM</span>
                                  <span className="font-medium text-white">You</span>
                                </div>
                                <div className="rounded-lg rounded-tr-none bg-[#F0C14B]/20 p-3 text-white">
                                  <p>I'm free after 3 PM. Want to team up with some others?</p>
                                </div>
                              </div>
                              <Avatar className="h-8 w-8">
                                <AvatarFallback className="bg-[#F0C14B] text-[#1A0F2B]">Y</AvatarFallback>
                              </Avatar>
                            </div>

                            {/* Message - Received */}
                            <div className="flex items-start gap-3">
                              <Avatar className="h-8 w-8">
                                <AvatarFallback className="bg-[#3F2869] text-[#F0C14B]">A</AvatarFallback>
                              </Avatar>
                              <div className="max-w-[80%]">
                                <div className="mb-1 flex items-center gap-2">
                                  <span className="font-medium text-white">Alex Johnson</span>
                                  <span className="text-xs text-gray-400">10:38 AM</span>
                                </div>
                                <div className="rounded-lg rounded-tl-none bg-[#3F2869] p-3 text-white">
                                  <p>
                                    Perfect! I've already got Sarah and Mike interested. We could do a full 5-stack if
                                    you can bring one more person.
                                  </p>
                                </div>
                              </div>
                            </div>

                            {/* Message - Received with Challenge */}
                            <div className="flex items-start gap-3">
                              <Avatar className="h-8 w-8">
                                <AvatarFallback className="bg-[#3F2869] text-[#F0C14B]">A</AvatarFallback>
                              </Avatar>
                              <div className="max-w-[80%]">
                                <div className="mb-1 flex items-center gap-2">
                                  <span className="font-medium text-white">Alex Johnson</span>
                                  <span className="text-xs text-gray-400">10:40 AM</span>
                                </div>
                                <div className="space-y-3 rounded-lg rounded-tl-none bg-[#3F2869] p-3 text-white">
                                  <p>Also, I'm challenging you to a 1v1 before we start! 😎</p>
                                  <div className="rounded-md border border-[#4F3580] bg-[#1A0F2B] p-3">
                                    <div className="mb-2 flex items-center justify-between">
                                      <div className="flex items-center gap-2">
                                        <Swords className="h-4 w-4 text-[#F0C14B]" />
                                        <span className="font-medium text-white">1v1 Challenge</span>
                                      </div>
                                      <Badge className="bg-[#F0C14B] text-[#1A0F2B]">Valorant</Badge>
                                    </div>
                                    <p className="mb-3 text-sm text-gray-300">First to 7 rounds wins!</p>
                                    <div className="flex items-center justify-between">
                                      <span className="text-xs text-gray-400">Expires in 2 hours</span>
                                      <div className="flex gap-2">
                                        <Button size="sm" className="bg-[#F0C14B] text-[#1A0F2B] hover:bg-[#FFD166]">
                                          Accept
                                        </Button>
                                        <Button
                                          size="sm"
                                          variant="outline"
                                          className="border-[#4F3580] bg-transparent text-white hover:bg-[#3F2869] hover:text-[#F0C14B]"
                                        >
                                          Decline
                                        </Button>
                                      </div>
                                    </div>
                                  </div>
                                </div>
                              </div>
                            </div>

                            {/* Message - Sent */}
                            <div className="flex items-start justify-end gap-3">
                              <div className="max-w-[80%]">
                                <div className="mb-1 flex items-center justify-end gap-2">
                                  <span className="text-xs text-gray-400">10:42 AM</span>
                                  <span className="font-medium text-white">You</span>
                                </div>
                                <div className="rounded-lg rounded-tr-none bg-[#F0C14B]/20 p-3 text-white">
                                  <p>You're on! I've been practicing my Jett plays. Prepare to lose! 😄</p>
                                </div>
                              </div>
                              <Avatar className="h-8 w-8">
                                <AvatarFallback className="bg-[#F0C14B] text-[#1A0F2B]">Y</AvatarFallback>
                              </Avatar>
                            </div>

                            {/* Typing Indicator */}
                            <div className="flex items-start gap-3">
                              <Avatar className="h-8 w-8">
                                <AvatarFallback className="bg-[#3F2869] text-[#F0C14B]">A</AvatarFallback>
                              </Avatar>
                              <div className="max-w-[80%]">
                                <div className="flex items-center gap-2">
                                  <div className="flex space-x-1 rounded-full bg-[#3F2869] px-3 py-2">
                                    <div className="h-2 w-2 animate-bounce rounded-full bg-gray-400"></div>
                                    <div className="h-2 w-2 animate-bounce rounded-full bg-gray-400 [animation-delay:0.2s]"></div>
                                    <div className="h-2 w-2 animate-bounce rounded-full bg-gray-400 [animation-delay:0.4s]"></div>
                                  </div>
                                </div>
                              </div>
                            </div>
                          </div>
                        </ScrollArea>

                        {/* Chat Input */}
                        <div className="border-t border-[#4F3580] p-4">
                          <div className="flex items-center gap-2">
                            <Button
                              variant="ghost"
                              size="icon"
                              className="h-8 w-8 rounded-full text-gray-400 hover:bg-[#3F2869] hover:text-[#F0C14B]"
                            >
                              <Plus className="h-4 w-4" />
                            </Button>
                            <div className="relative flex-1">
                              <Input
                                placeholder="Type a message..."
                                className="w-full rounded-full border-[#4F3580] bg-[#1A0F2B] pr-10 text-white placeholder:text-gray-400 focus:border-[#F0C14B] focus:ring-[#F0C14B]"
                              />
                              <Button
                                variant="ghost"
                                size="icon"
                                className="absolute right-1 top-1/2 h-8 w-8 -translate-y-1/2 rounded-full text-gray-400 hover:bg-[#3F2869] hover:text-[#F0C14B]"
                              >
                                <AtSign className="h-4 w-4" />
                              </Button>
                            </div>
                            <Button
                              size="icon"
                              className="h-10 w-10 rounded-full bg-[#F0C14B] text-[#1A0F2B] hover:bg-[#FFD166]"
                            >
                              <Send className="h-4 w-4" />
                            </Button>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                </TabsContent>

                {/* Challenges Tab */}
                <TabsContent value="challenges" className="mt-0">
                  <div className="grid gap-8 md:grid-cols-3">
                    {/* Active Challenges */}
                    <div className="md:col-span-2">
                      <div className="mb-6 flex items-center justify-between">
                        <h2 className="text-2xl font-bold text-white">
                          Player Challenges
                          <div className="mt-1 h-1 w-16 bg-[#F0C14B]"></div>
                        </h2>
                        <Button className="bg-[#F0C14B] text-[#1A0F2B] hover:bg-[#FFD166]">
                          <Swords className="mr-2 h-4 w-4" />
                          Create Challenge
                        </Button>
                      </div>

                      {/* Active Challenges */}
                      <div className="mb-8 rounded-xl border border-[#4F3580] bg-[#2D1B4A] p-6">
                        <h3 className="mb-4 text-xl font-bold text-white">Active Challenges</h3>
                        <div className="space-y-4">
                          {activeChallenges.map((challenge, index) => (
                            <div
                              key={index}
                              className="overflow-hidden rounded-lg border border-[#4F3580] bg-[#1A0F2B] transition-all hover:border-[#F0C14B]"
                            >
                              <div className="border-b border-[#4F3580] bg-[#3F2869]/50 p-4">
                                <div className="flex items-center justify-between">
                                  <div className="flex items-center gap-3">
                                    <div
                                      className="flex h-10 w-10 items-center justify-center rounded-full"
                                      style={{ backgroundColor: getGameColor(challenge.game) }}
                                    >
                                      <Swords className="h-5 w-5 text-[#1A0F2B]" />
                                    </div>
                                    <div>
                                      <h4 className="font-bold text-white">{challenge.title}</h4>
                                      <div className="flex items-center gap-2 text-sm text-gray-300">
                                        <span>{challenge.game}</span>
                                        <span>•</span>
                                        <span>{challenge.type}</span>
                                      </div>
                                    </div>
                                  </div>
                                  <Badge
                                    className={
                                      challenge.status === "In Progress"
                                        ? "bg-blue-500 text-white"
                                        : challenge.status === "Scheduled"
                                          ? "bg-[#F0C14B] text-[#1A0F2B]"
                                          : "bg-green-500 text-white"
                                    }
                                  >
                                    {challenge.status}
                                  </Badge>
                                </div>
                              </div>
                              <div className="p-4">
                                <div className="mb-4 grid grid-cols-2 gap-4 md:grid-cols-4">
                                  <div className="rounded-lg bg-[#2D1B4A] p-3">
                                    <div className="text-xs text-gray-400">Challenger</div>
                                    <div className="flex items-center gap-2">
                                      <Avatar className="h-6 w-6">
                                        <AvatarFallback className="bg-[#3F2869] text-[#F0C14B] text-xs">
                                          {challenge.challenger.charAt(0)}
                                        </AvatarFallback>
                                      </Avatar>
                                      <span className="text-sm font-medium text-white">{challenge.challenger}</span>
                                    </div>
                                  </div>
                                  <div className="rounded-lg bg-[#2D1B4A] p-3">
                                    <div className="text-xs text-gray-400">Opponent</div>
                                    <div className="flex items-center gap-2">
                                      <Avatar className="h-6 w-6">
                                        <AvatarFallback className="bg-[#3F2869] text-[#F0C14B] text-xs">
                                          {challenge.opponent.charAt(0)}
                                        </AvatarFallback>
                                      </Avatar>
                                      <span className="text-sm font-medium text-white">{challenge.opponent}</span>
                                    </div>
                                  </div>
                                  <div className="rounded-lg bg-[#2D1B4A] p-3">
                                    <div className="text-xs text-gray-400">Prize</div>
                                    <div className="text-sm font-medium text-[#F0C14B]">{challenge.prize}</div>
                                  </div>
                                  <div className="rounded-lg bg-[#2D1B4A] p-3">
                                    <div className="text-xs text-gray-400">Date & Time</div>
                                    <div className="text-sm font-medium text-white">{challenge.dateTime}</div>
                                  </div>
                                </div>
                                <div className="mb-4 text-sm text-gray-300">{challenge.description}</div>
                                <div className="flex items-center justify-between">
                                  <div className="flex items-center gap-2">
                                    <Button
                                      variant="ghost"
                                      size="sm"
                                      className="text-gray-400 hover:bg-[#3F2869] hover:text-[#F0C14B]"
                                    >
                                      <MessageSquare className="mr-2 h-4 w-4" />
                                      Chat
                                    </Button>
                                    <Button
                                      variant="ghost"
                                      size="sm"
                                      className="text-gray-400 hover:bg-[#3F2869] hover:text-[#F0C14B]"
                                    >
                                      <Share2 className="mr-2 h-4 w-4" />
                                      Share
                                    </Button>
                                  </div>
                                  <Button size="sm" className="bg-[#3F2869] text-[#F0C14B] hover:bg-[#4F3580]">
                                    View Details
                                  </Button>
                                </div>
                              </div>
                            </div>
                          ))}
                        </div>
                      </div>

                      {/* Challenge History */}
                      <div className="mb-6 flex items-center justify-between">
                        <h3 className="text-xl font-bold text-white">Challenge History</h3>
                        <Button
                          variant="outline"
                          className="border-[#4F3580] bg-transparent text-white hover:bg-[#3F2869] hover:text-[#F0C14B]"
                        >
                          View All
                        </Button>
                      </div>

                      <div className="overflow-hidden rounded-xl border border-[#4F3580] bg-[#2D1B4A]">
                        <div className="overflow-x-auto">
                          <table className="w-full">
                            <thead>
                              <tr className="border-b border-[#4F3580] bg-[#1A0F2B]">
                                <th className="px-4 py-3 text-left text-sm font-medium text-gray-300">Challenge</th>
                                <th className="px-4 py-3 text-left text-sm font-medium text-gray-300">Opponent</th>
                                <th className="px-4 py-3 text-left text-sm font-medium text-gray-300">Game</th>
                                <th className="px-4 py-3 text-left text-sm font-medium text-gray-300">Date</th>
                                <th className="px-4 py-3 text-left text-sm font-medium text-gray-300">Result</th>
                              </tr>
                            </thead>
                            <tbody className="divide-y divide-[#4F3580]">
                              {pastChallenges.map((challenge, index) => (
                                <tr key={index} className="transition-colors hover:bg-[#3F2869]/30">
                                  <td className="px-4 py-3 text-sm text-white">{challenge.title}</td>
                                  <td className="px-4 py-3">
                                    <div className="flex items-center gap-2">
                                      <Avatar className="h-6 w-6">
                                        <AvatarFallback className="bg-[#3F2869] text-[#F0C14B] text-xs">
                                          {challenge.opponent.charAt(0)}
                                        </AvatarFallback>
                                      </Avatar>
                                      <span className="text-sm text-white">{challenge.opponent}</span>
                                    </div>
                                  </td>
                                  <td className="px-4 py-3 text-sm text-gray-300">{challenge.game}</td>
                                  <td className="px-4 py-3 text-sm text-gray-300">{challenge.date}</td>
                                  <td className="px-4 py-3">
                                    <Badge
                                      className={
                                        challenge.result === "Victory"
                                          ? "bg-green-500 text-white"
                                          : challenge.result === "Defeat"
                                            ? "bg-red-500 text-white"
                                            : "bg-gray-500 text-white"
                                      }
                                    >
                                      {challenge.result}
                                    </Badge>
                                  </td>
                                </tr>
                              ))}
                            </tbody>
                          </table>
                        </div>
                      </div>
                    </div>

                    {/* Challenge Stats & Leaderboard */}
                    <div>
                      {/* Challenge Stats */}
                      <div className="mb-6">
                        <h2 className="text-xl font-bold text-white">
                          Your Challenge Stats
                          <div className="mt-1 h-1 w-12 bg-[#F0C14B]"></div>
                        </h2>
                      </div>

                      <div className="mb-8 rounded-xl border border-[#4F3580] bg-[#2D1B4A] p-4">
                        <div className="grid grid-cols-2 gap-4">
                          <div className="rounded-lg bg-[#1A0F2B] p-3">
                            <div className="text-sm text-gray-400">Win Rate</div>
                            <div className="text-2xl font-bold text-[#F0C14B]">68%</div>
                            <Progress value={68} className="mt-2 h-1 bg-[#3F2869]" indicatorClassName="bg-[#F0C14B]" />
                          </div>
                          <div className="rounded-lg bg-[#1A0F2B] p-3">
                            <div className="text-sm text-gray-400">Total Challenges</div>
                            <div className="text-2xl font-bold text-white">42</div>
                            <div className="mt-2 text-xs text-gray-400">
                              <span className="text-green-500">+5</span> this month
                            </div>
                          </div>
                          <div className="rounded-lg bg-[#1A0F2B] p-3">
                            <div className="text-sm text-gray-400">Victories</div>
                            <div className="text-2xl font-bold text-green-500">28</div>
                          </div>
                          <div className="rounded-lg bg-[#1A0F2B] p-3">
                            <div className="text-sm text-gray-400">Defeats</div>
                            <div className="text-2xl font-bold text-red-500">14</div>
                          </div>
                        </div>

                        <div className="mt-4 rounded-lg bg-[#1A0F2B] p-3">
                          <div className="mb-2 text-sm text-gray-400">Game Performance</div>
                          <div className="space-y-3">
                            {gamePerformance.map((game, index) => (
                              <div key={index}>
                                <div className="mb-1 flex items-center justify-between">
                                  <span className="text-sm text-white">{game.name}</span>
                                  <span className="text-xs text-gray-400">
                                    {game.wins}W - {game.losses}L
                                  </span>
                                </div>
                                <Progress
                                  value={(game.wins / (game.wins + game.losses)) * 100}
                                  className="h-1 bg-[#3F2869]"
                                  indicatorClassName="bg-[#F0C14B]"
                                />
                              </div>
                            ))}
                          </div>
                        </div>
                      </div>

                      {/* Challenge Leaderboard */}
                      <div className="mb-6">
                        <h2 className="text-xl font-bold text-white">
                          Challenge Leaderboard
                          <div className="mt-1 h-1 w-12 bg-[#F0C14B]"></div>
                        </h2>
                      </div>

                      <div className="rounded-xl border border-[#4F3580] bg-[#2D1B4A] p-4">
                        <div className="mb-4 flex items-center justify-between">
                          <div className="flex items-center gap-2">
                            <Badge className="bg-[#3F2869] text-white">All Games</Badge>
                            <Badge className="bg-[#1A0F2B] text-white">This Month</Badge>
                          </div>
                          <Button
                            variant="ghost"
                            size="sm"
                            className="text-gray-400 hover:bg-[#3F2869] hover:text-[#F0C14B]"
                          >
                            <Filter className="mr-2 h-4 w-4" />
                            Filter
                          </Button>
                        </div>

                        <div className="space-y-2">
                          {leaderboard.map((player, index) => (
                            <div
                              key={index}
                              className={`flex items-center justify-between rounded-lg border ${
                                player.isYou ? "border-[#F0C14B]" : "border-[#4F3580]"
                              } bg-[#1A0F2B] p-3`}
                            >
                              <div className="flex items-center gap-3">
                                <div
                                  className={`flex h-7 w-7 items-center justify-center rounded-full ${
                                    index < 3 ? "bg-[#F0C14B] text-[#1A0F2B]" : "bg-[#3F2869] text-white"
                                  } text-sm font-bold`}
                                >
                                  {index + 1}
                                </div>
                                <Avatar className="h-8 w-8">
                                  <AvatarFallback
                                    className={`${
                                      player.isYou ? "bg-[#F0C14B] text-[#1A0F2B]" : "bg-[#3F2869] text-[#F0C14B]"
                                    }`}
                                  >
                                    {player.name.charAt(0)}
                                  </AvatarFallback>
                                </Avatar>
                                <div>
                                  <div className="flex items-center gap-2">
                                    <span className="font-medium text-white">{player.name}</span>
                                    {player.isYou && <Badge className="bg-[#F0C14B] text-[#1A0F2B]">You</Badge>}
                                  </div>
                                  <div className="text-xs text-gray-400">
                                    {player.wins}W - {player.losses}L
                                  </div>
                                </div>
                              </div>
                              <div className="text-lg font-bold text-[#F0C14B]">{player.points} pts</div>
                            </div>
                          ))}
                        </div>

                        <div className="mt-4 text-center">
                          <Button variant="link" className="text-[#F0C14B] hover:text-[#FFD166]">
                            View Full Leaderboard
                          </Button>
                        </div>
                      </div>
                    </div>
                  </div>
                </TabsContent>

                {/* Ratings & Reviews Tab */}
                <TabsContent value="ratings" className="mt-0">
                  <div className="grid gap-8 md:grid-cols-3">
                    {/* Tournament Ratings */}
                    <div className="md:col-span-2">
                      <div className="mb-6 flex items-center justify-between">
                        <h2 className="text-2xl font-bold text-white">
                          Tournament Ratings & Reviews
                          <div className="mt-1 h-1 w-16 bg-[#F0C14B]"></div>
                        </h2>
                        <Button className="bg-[#F0C14B] text-[#1A0F2B] hover:bg-[#FFD166]">
                          <Star className="mr-2 h-4 w-4" />
                          Write a Review
                        </Button>
                      </div>

                      {/* Recent Tournaments to Rate */}
                      <div className="mb-8 rounded-xl border border-[#4F3580] bg-[#2D1B4A] p-6">
                        <h3 className="mb-4 text-xl font-bold text-white">Recent Tournaments to Rate</h3>
                        <div className="space-y-4">
                          {tournamentsToRate.map((tournament, index) => (
                            <div
                              key={index}
                              className="overflow-hidden rounded-lg border border-[#4F3580] bg-[#1A0F2B] transition-all hover:border-[#F0C14B]"
                            >
                              <div className="border-b border-[#4F3580] bg-[#3F2869]/50 p-4">
                                <div className="flex items-center justify-between">
                                  <div className="flex items-center gap-3">
                                    <div
                                      className="flex h-10 w-10 items-center justify-center rounded-full"
                                      style={{ backgroundColor: getGameColor(tournament.game) }}
                                    >
                                      <Trophy className="h-5 w-5 text-[#1A0F2B]" />
                                    </div>
                                    <div>
                                      <h4 className="font-bold text-white">{tournament.name}</h4>
                                      <div className="flex items-center gap-2 text-sm text-gray-300">
                                        <span>{tournament.game}</span>
                                        <span>•</span>
                                        <span>{tournament.date}</span>
                                      </div>
                                    </div>
                                  </div>
                                  <Badge className="bg-[#F0C14B] text-[#1A0F2B]">Rate Now</Badge>
                                </div>
                              </div>
                              <div className="p-4">
                                <div className="mb-4 grid grid-cols-2 gap-4 md:grid-cols-4">
                                  <div className="rounded-lg bg-[#2D1B4A] p-3">
                                    <div className="text-xs text-gray-400">Organizer</div>
                                    <div className="text-sm font-medium text-white">{tournament.organizer}</div>
                                  </div>
                                  <div className="rounded-lg bg-[#2D1B4A] p-3">
                                    <div className="text-xs text-gray-400">Prize Pool</div>
                                    <div className="text-sm font-medium text-[#F0C14B]">{tournament.prizePool}</div>
                                  </div>
                                  <div className="rounded-lg bg-[#2D1B4A] p-3">
                                    <div className="text-xs text-gray-400">Teams</div>
                                    <div className="text-sm font-medium text-white">{tournament.teams}</div>
                                  </div>
                                  <div className="rounded-lg bg-[#2D1B4A] p-3">
                                    <div className="text-xs text-gray-400">Your Placement</div>
                                    <div className="text-sm font-medium text-white">{tournament.placement}</div>
                                  </div>
                                </div>
                                <div className="mb-4 text-sm text-gray-300">{tournament.description}</div>
                                <div className="flex items-center justify-between">
                                  <div className="flex items-center gap-1">
                                    {[1, 2, 3, 4, 5].map((star) => (
                                      <Button
                                        key={star}
                                        variant="ghost"
                                        size="sm"
                                        className="h-8 w-8 p-0 text-gray-400 hover:bg-transparent hover:text-[#F0C14B]"
                                      >
                                        <Star className="h-5 w-5" />
                                      </Button>
                                    ))}
                                    <span className="ml-2 text-sm text-gray-400">Tap to rate</span>
                                  </div>
                                  <Button size="sm" className="bg-[#3F2869] text-[#F0C14B] hover:bg-[#4F3580]">
                                    Write Review
                                  </Button>
                                </div>
                              </div>
                            </div>
                          ))}
                        </div>
                      </div>

                      {/* Your Reviews */}
                      <div className="mb-6 flex items-center justify-between">
                        <h3 className="text-xl font-bold text-white">Your Reviews</h3>
                        <Button
                          variant="outline"
                          className="border-[#4F3580] bg-transparent text-white hover:bg-[#3F2869] hover:text-[#F0C14B]"
                        >
                          View All
                        </Button>
                      </div>

                      <div className="space-y-4">
                        {yourReviews.map((review, index) => (
                          <div
                            key={index}
                            className="rounded-xl border border-[#4F3580] bg-[#2D1B4A] p-4 transition-all hover:border-[#F0C14B]"
                          >
                            <div className="mb-3 flex items-center justify-between">
                              <div className="flex items-center gap-3">
                                <div
                                  className="flex h-10 w-10 items-center justify-center rounded-full"
                                  style={{ backgroundColor: getGameColor(review.game) }}
                                >
                                  <Trophy className="h-5 w-5 text-[#1A0F2B]" />
                                </div>
                                <div>
                                  <h4 className="font-bold text-white">{review.tournamentName}</h4>
                                  <div className="flex items-center gap-2 text-sm text-gray-300">
                                    <span>{review.game}</span>
                                    <span>•</span>
                                    <span>{review.date}</span>
                                  </div>
                                </div>
                              </div>
                              <div className="flex items-center gap-1">
                                {[...Array(5)].map((_, i) => (
                                  <Star
                                    key={i}
                                    className={`h-4 w-4 ${
                                      i < review.rating ? "fill-[#F0C14B] text-[#F0C14B]" : "text-gray-400"
                                    }`}
                                  />
                                ))}
                              </div>
                            </div>
                            <p className="mb-3 text-sm text-gray-300">{review.comment}</p>
                            <div className="flex items-center justify-between text-xs text-gray-400">
                              <div>Posted {review.postedDate}</div>
                              <div className="flex items-center gap-4">
                                <Button
                                  variant="ghost"
                                  size="sm"
                                  className="h-auto p-0 text-gray-400 hover:text-[#F0C14B]"
                                >
                                  Edit
                                </Button>
                                <Button
                                  variant="ghost"
                                  size="sm"
                                  className="h-auto p-0 text-gray-400 hover:text-red-500"
                                >
                                  Delete
                                </Button>
                              </div>
                            </div>
                          </div>
                        ))}
                      </div>
                    </div>

                    {/* Tournament Ratings & Community Reviews */}
                    <div>
                      {/* Tournament Ratings */}
                      <div className="mb-6">
                        <h2 className="text-xl font-bold text-white">
                          Top Rated Tournaments
                          <div className="mt-1 h-1 w-12 bg-[#F0C14B]"></div>
                        </h2>
                      </div>

                      <div className="mb-8 rounded-xl border border-[#4F3580] bg-[#2D1B4A] p-4">
                        <div className="space-y-3">
                          {topRatedTournaments.map((tournament, index) => (
                            <div
                              key={index}
                              className="rounded-lg border border-[#4F3580] bg-[#1A0F2B] p-3 transition-all hover:border-[#F0C14B]"
                            >
                              <div className="mb-2 flex items-center justify-between">
                                <h4 className="font-medium text-white">{tournament.name}</h4>
                                <div className="flex items-center gap-1">
                                  <Star className="h-4 w-4 fill-[#F0C14B] text-[#F0C14B]" />
                                  <span className="text-sm font-medium text-[#F0C14B]">{tournament.rating}</span>
                                </div>
                              </div>
                              <div className="mb-2 flex items-center gap-2 text-xs text-gray-400">
                                <span>{tournament.game}</span>
                                <span>•</span>
                                <span>{tournament.organizer}</span>
                                <span>•</span>
                                <span>{tournament.reviewCount} reviews</span>
                              </div>
                              <div className="flex items-center justify-between text-xs">
                                <span className="text-gray-300">{tournament.date}</span>
                                <Button
                                  size="sm"
                                  variant="link"
                                  className="h-auto p-0 text-[#F0C14B] hover:text-[#FFD166]"
                                >
                                  View Details
                                </Button>
                              </div>
                            </div>
                          ))}
                        </div>
                      </div>

                      {/* Community Reviews */}
                      <div className="mb-6">
                        <h2 className="text-xl font-bold text-white">
                          Recent Community Reviews
                          <div className="mt-1 h-1 w-12 bg-[#F0C14B]"></div>
                        </h2>
                      </div>

                      <div className="rounded-xl border border-[#4F3580] bg-[#2D1B4A] p-4">
                        <div className="space-y-4">
                          {communityReviews.map((review, index) => (
                            <div
                              key={index}
                              className="rounded-lg border border-[#4F3580] bg-[#1A0F2B] p-3 transition-all hover:border-[#F0C14B]"
                            >
                              <div className="mb-2 flex items-center justify-between">
                                <div className="flex items-center gap-2">
                                  <Avatar className="h-6 w-6">
                                    <AvatarFallback className="bg-[#3F2869] text-[#F0C14B] text-xs">
                                      {review.reviewer.charAt(0)}
                                    </AvatarFallback>
                                  </Avatar>
                                  <span className="text-sm font-medium text-white">{review.reviewer}</span>
                                </div>
                                <div className="flex items-center gap-1">
                                  {[...Array(5)].map((_, i) => (
                                    <Star
                                      key={i}
                                      className={`h-3 w-3 ${
                                        i < review.rating ? "fill-[#F0C14B] text-[#F0C14B]" : "text-gray-400"
                                      }`}
                                    />
                                  ))}
                                </div>
                              </div>
                              <div className="mb-2 text-xs text-gray-400">
                                <span>{review.tournamentName}</span>
                                <span> • </span>
                                <span>{review.game}</span>
                              </div>
                              <p className="mb-3 text-sm text-gray-300">{review.comment}</p>
                              <div className="flex items-center justify-between text-xs text-gray-400">
                                <div>{review.date}</div>
                                <div className="flex items-center gap-3">
                                  <Button
                                    variant="ghost"
                                    size="sm"
                                    className="flex h-auto items-center gap-1 p-0 text-gray-400 hover:text-[#F0C14B]"
                                  >
                                    <ThumbsUp className="h-3 w-3" />
                                    <span>{review.likes}</span>
                                  </Button>
                                  <Button
                                    variant="ghost"
                                    size="sm"
                                    className="flex h-auto items-center gap-1 p-0 text-gray-400 hover:text-red-500"
                                  >
                                    <Flag className="h-3 w-3" />
                                    <span>Report</span>
                                  </Button>
                                </div>
                              </div>
                            </div>
                          ))}
                        </div>

                        <div className="mt-4 text-center">
                          <Button variant="link" className="text-[#F0C14B] hover:text-[#FFD166]">
                            View More Reviews
                          </Button>
                        </div>
                      </div>
                    </div>
                  </div>
                </TabsContent>
              </Tabs>
            </div>
          </section>
        </main>
      </div>
    </SidebarProvider>
  )
}

// Helper function to get game color
function getGameColor(game) {
  switch (game) {
    case "League of Legends":
      return "#0AC8B9"
    case "Fortnite":
      return "#E98D4B"
    case "Apex Legends":
      return "#DA292A"
    case "Counter-Strike":
      return "#F5D563"
    case "Valorant":
      return "#FF4655"
    case "Rocket League":
      return "#0095DE"
    default:
      return "#F0C14B"
  }
}

// Helper function to get group gradient
function getGroupGradient(game) {
  switch (game) {
    case "League of Legends":
      return "linear-gradient(135deg, #0A323C 0%, #091428 100%)"
    case "Fortnite":
      return "linear-gradient(135deg, #5B4534 0%, #2A2A2A 100%)"
    case "Apex Legends":
      return "linear-gradient(135deg, #A31C1C 0%, #3A0808 100%)"
    case "Counter-Strike":
      return "linear-gradient(135deg, #1E2B3A 0%, #0D1117 100%)"
    case "Valorant":
      return "linear-gradient(135deg, #BD3944 0%, #53212B 100%)"
    case "Rocket League":
      return "linear-gradient(135deg, #006AB5 0%, #002A4A 100%)"
    default:
      return "linear-gradient(135deg, #3F2869 0%, #1A0F2B 100%)"
  }
}

// Sample data for friends
const friends = [
  {
    name: "Alex Johnson",
    status: "online",
    mutualFriends: 5,
    currentGame: "Valorant",
    lastSeen: "",
  },
  {
    name: "Sarah Williams",
    status: "online",
    mutualFriends: 3,
    currentGame: "League of Legends",
    lastSeen: "",
  },
  {
    name: "Mike Chen",
    status: "away",
    mutualFriends: 2,
    currentGame: "",
    lastSeen: "Last seen 20 minutes ago",
  },
  {
    name: "Emma Davis",
    status: "offline",
    mutualFriends: 1,
    currentGame: "",
    lastSeen: "Last seen 2 hours ago",
  },
  {
    name: "Ryan Thompson",
    status: "online",
    mutualFriends: 7,
    currentGame: "Apex Legends",
    lastSeen: "",
  },
]

// Sample data for friend requests
const friendRequests = [
  {
    name: "Jessica Lee",
    mutualFriends: 2,
  },
  {
    name: "David Wilson",
    mutualFriends: 0,
  },
]

// Sample data for groups
const groups = [
  {
    name: "Valorant Pro Squad",
    game: "Valorant",
    members: 12,
    description: "Competitive Valorant team for high-ranked players",
    lastActive: "Today",
  },
  {
    name: "League Friends",
    game: "League of Legends",
    members: 28,
    description: "Casual League of Legends group for fun matches and events",
    lastActive: "Yesterday",
  },
  {
    name: "Apex Predators",
    game: "Apex Legends",
    members: 15,
    description: "Grinding to Predator rank together",
    lastActive: "2 days ago",
  },
  {
    name: "CS Veterans",
    game: "Counter-Strike",
    members: 8,
    description: "Long-time CS players looking for serious matches",
    lastActive: "Today",
  },
]

// Sample data for suggested friends
const suggestedFriends = [
  {
    name: "Tyler Brown",
    reason: "5 mutual friends",
  },
  {
    name: "Olivia Martinez",
    reason: "Played in 3 same tournaments",
  },
  {
    name: "Daniel Kim",
    reason: "Friend of Alex Johnson",
  },
  {
    name: "Sophia Garcia",
    reason: "Same League of Legends club",
  },
]

// Sample data for suggested groups
const suggestedGroups = [
  {
    name: "Fortnite Champions",
    game: "Fortnite",
    members: 45,
    type: "Competitive",
    description: "Group for serious Fortnite players aiming to compete in tournaments",
  },
  {
    name: "CS:GO Tactics",
    game: "Counter-Strike",
    members: 32,
    type: "Strategy",
    description: "Focus on developing advanced CS:GO strategies and teamplay",
  },
  {
    name: "Casual Gamers Unite",
    game: "Various",
    members: 87,
    type: "Casual",
    description: "For players who enjoy multiple games and just want to have fun",
  },
]

// Sample data for group events
const groupEvents = [
  {
    name: "Weekly Tournament",
    type: "Competition",
    date: "Tomorrow, 8:00 PM",
    group: "Valorant Pro Squad",
    attendees: 10,
  },
  {
    name: "Training Session",
    type: "Practice",
    date: "Saturday, 6:00 PM",
    group: "League Friends",
    attendees: 8,
  },
  {
    name: "Community Game Night",
    type: "Social",
    date: "Sunday, 7:30 PM",
    group: "Casual Gamers Unite",
    attendees: 15,
  },
]

// Sample data for conversations
const conversations = [
  {
    name: "Alex Johnson",
    lastMessage: "I'm free after 3 PM. Want to team up with some others?",
    time: "10:35 AM",
    unread: 2,
    online: true,
  },
  {
    name: "Valorant Pro Squad",
    lastMessage: "Mike: Is everyone ready for tonight's practice?",
    time: "Yesterday",
    unread: 0,
    online: false,
    isGroup: true,
  },
  {
    name: "Sarah Williams",
    lastMessage: "Let me know when you're online",
    time: "Yesterday",
    unread: 0,
    online: true,
  },
  {
    name: "Ryan Thompson",
    lastMessage: "GG! That was an amazing match!",
    time: "2 days ago",
    unread: 0,
    online: true,
  },
  {
    name: "League Friends",
    lastMessage: "Emma: Who's joining for clash this weekend?",
    time: "3 days ago",
    unread: 0,
    online: false,
    isGroup: true,
  },
]

// Sample data for active challenges
const activeChallenges = [
  {
    title: "1v1 Sniper Showdown",
    game: "Counter-Strike",
    type: "1v1",
    status: "Scheduled",
    challenger: "You",
    opponent: "Ryan Thompson",
    prize: "500 Battle Points",
    dateTime: "Today, 7:00 PM",
    description: "First to 10 kills with AWP only on Dust2.",
  },
  {
    title: "Mid Lane Mastery",
    game: "League of Legends",
    type: "1v1",
    status: "In Progress",
    challenger: "Sarah Williams",
    opponent: "You",
    prize: "Winner picks next duo queue champions",
    dateTime: "Now",
    description: "1v1 on Howling Abyss, first to 100 CS or first kill wins.",
  },
  {
    title: "Squad vs Squad",
    game: "Apex Legends",
    type: "Team",
    status: "Completed",
    challenger: "Apex Predators",
    opponent: "Your Team",
    prize: "$50 Gift Card",
    dateTime: "Yesterday, 9:00 PM",
    description: "Best of 3 matches in public lobbies, highest combined kills wins.",
  },
]

// Sample data for past challenges
const pastChallenges = [
  {
    title: "Aim Duel",
    opponent: "Alex Johnson",
    game: "Valorant",
    date: "May 15, 2024",
    result: "Victory",
  },
  {
    title: "Top Lane Showdown",
    opponent: "Mike Chen",
    game: "League of Legends",
    date: "May 12, 2024",
    result: "Defeat",
  },
  {
    title: "2v2 Tournament",
    opponent: "Team Alpha",
    game: "Rocket League",
    date: "May 8, 2024",
    result: "Victory",
  },
  {
    title: "Quickscope Challenge",
    opponent: "SniperElite",
    game: "Counter-Strike",
    date: "May 5, 2024",
    result: "Defeat",
  },
  {
    title: "Battle Royale Solo",
    opponent: "FortniteKing",
    game: "Fortnite",
    date: "May 1, 2024",
    result: "Draw",
  },
]

// Sample data for game performance
const gamePerformance = [
  {
    name: "Valorant",
    wins: 12,
    losses: 4,
  },
  {
    name: "League of Legends",
    wins: 8,
    losses: 5,
  },
  {
    name: "Counter-Strike",
    wins: 5,
    losses: 3,
  },
  {
    name: "Apex Legends",
    wins: 3,
    losses: 2,
  },
]

// Sample data for leaderboard
const leaderboard = [
  {
    name: "ValorantMaster",
    wins: 42,
    losses: 8,
    points: 1250,
    isYou: false,
  },
  {
    name: "ProSniper",
    wins: 38,
    losses: 12,
    points: 1120,
    isYou: false,
  },
  {
    name: "GamingLegend",
    wins: 35,
    losses: 15,
    points: 980,
    isYou: false,
  },
  {
    name: "You",
    wins: 28,
    losses: 14,
    points: 840,
    isYou: true,
  },
  {
    name: "ApexKing",
    wins: 25,
    losses: 18,
    points: 720,
    isYou: false,
  },
]

// Sample data for tournaments to rate
const tournamentsToRate = [
  {
    name: "Summer Championship 2024",
    game: "League of Legends",
    date: "June 15-18, 2024",
    organizer: "Battlefy Official",
    prizePool: "$10,000",
    teams: "32",
    placement: "3rd",
    description: "The biggest League of Legends tournament of the summer featuring top teams from across the region.",
  },
  {
    name: "Valorant Invitational",
    game: "Valorant",
    date: "June 5-8, 2024",
    organizer: "Pro Gaming League",
    prizePool: "$5,000",
    teams: "16",
    placement: "5th-8th",
    description: "Exclusive invitational tournament for the top Valorant teams.",
  },
]

// Sample data for your reviews
const yourReviews = [
  {
    tournamentName: "Spring Invitational",
    game: "Fortnite",
    date: "March 5-8, 2024",
    rating: 4,
    comment:
      "Great tournament overall with smooth organization. The only issue was some delay between matches, but the competition was excellent and the prize distribution was fair.",
    postedDate: "2 months ago",
  },
  {
    tournamentName: "Winter Cup 2023",
    game: "Apex Legends",
    date: "December 10-15, 2023",
    rating: 5,
    comment:
      "Absolutely perfect tournament experience! The organizers were professional, matches started on time, and the competition was fierce but fair. Would definitely participate again!",
    postedDate: "5 months ago",
  },
]

// Sample data for top rated tournaments
const topRatedTournaments = [
  {
    name: "Pro League Finals",
    game: "Counter-Strike",
    organizer: "ESL Gaming",
    rating: 4.9,
    reviewCount: 245,
    date: "July 10-15, 2024",
  },
  {
    name: "Championship Series",
    game: "League of Legends",
    organizer: "Riot Games",
    rating: 4.8,
    reviewCount: 312,
    date: "August 5-12, 2024",
  },
  {
    name: "Battle Royale Masters",
    game: "Fortnite",
    organizer: "Epic Games",
    rating: 4.7,
    reviewCount: 189,
    date: "July 25-28, 2024",
  },
  {
    name: "Tactical Cup",
    game: "Valorant",
    organizer: "Battlefy",
    rating: 4.6,
    reviewCount: 156,
    date: "July 18-20, 2024",
  },
]

// Sample data for community reviews
const communityReviews = [
  {
    reviewer: "GamingPro",
    tournamentName: "Pro League Finals",
    game: "Counter-Strike",
    rating: 5,
    comment:
      "Best tournament I've ever participated in! The organization was flawless, great communication from staff, and amazing competition.",
    date: "2 days ago",
    likes: 24,
  },
  {
    reviewer: "EsportsEnthusiast",
    tournamentName: "Championship Series",
    game: "League of Legends",
    rating: 4,
    comment:
      "Very good tournament with minor technical issues. The matches were exciting and the prize pool was generous.",
    date: "1 week ago",
    likes: 18,
  },
  {
    reviewer: "CompetitiveGamer",
    tournamentName: "Tactical Cup",
    game: "Valorant",
    rating: 3,
    comment:
      "Decent tournament but had some scheduling issues. Some matches were delayed and communication could have been better.",
    date: "2 weeks ago",
    likes: 7,
  },
]
