"use client"

import { useState, useEffect } from "react"
import { Trophy, Zap, Crown, Star, Target, Gamepad2, Users, MessageSquare, Video, Calendar, Megaphone, Star as StarIcon, Music, Award, Bell, BarChart } from "lucide-react"

const sliderItems = [
  // Communication Tools
  { type: "feature", icon: MessageSquare, text: "Live Chat & Real-Time Chat Rooms", color: "from-blue-500 to-purple-500", accent: "text-blue-400" },
  { type: "feature", icon: Bell, text: "Waiting Page with Real-Time Updates", color: "from-purple-500 to-pink-500", accent: "text-purple-400" },
  
  // Ranking & Gamification
  { type: "feature", icon: Award, text: "Multi-tiered Player Levels & Achievements", color: "from-yellow-500 to-orange-500", accent: "text-yellow-400" },
  { type: "feature", icon: BarChart, text: "Dynamic Leaderboards & Progress Tracking", color: "from-green-500 to-blue-500", accent: "text-green-400" },
  
  // Live Video & Streaming
  { type: "feature", icon: Video, text: "High-Quality Live Streaming with Overlays", color: "from-red-500 to-orange-500", accent: "text-red-400" },
  { type: "feature", icon: StarIcon, text: "On-Demand Video Replays & Highlights", color: "from-indigo-500 to-blue-500", accent: "text-indigo-400" },
  
  // Event Management
  { type: "feature", icon: Calendar, text: "Customizable Event Management Tools", color: "from-pink-500 to-purple-500", accent: "text-pink-400" },
  { type: "feature", icon: Bell, text: "Automated Notifications & Reminders", color: "from-orange-500 to-red-500", accent: "text-orange-400" },
  
  // Marketing Tools
  { type: "feature", icon: Megaphone, text: "Campaign Management & SEO Tools", color: "from-cyan-500 to-blue-500", accent: "text-cyan-400" },
  { type: "feature", icon: Star, text: "Review & Feedback System", color: "from-blue-500 to-indigo-500", accent: "text-blue-400" },
  
  // Multimedia & Audio
  { type: "feature", icon: Music, text: "Curated Playlists & Live Audio Features", color: "from-purple-500 to-pink-500", accent: "text-purple-400" },
]

const partnersLogos = [
  { name: "Twitch", logo: "🎥" },
  { name: "Discord", logo: "💬" },
  { name: "YouTube", logo: "📺" },
  { name: "Spotify", logo: "🎵" },
  { name: "Google", logo: "🔍" },
  { name: "Mailchimp", logo: "📧" },
  { name: "Slack", logo: "💼" },
  { name: "Zoom", logo: "🎤" },
]

const liveStats = [
  { label: "Active Users", value: "50K+", icon: Users },
  { label: "Live Events", value: "100+", icon: Calendar },
  { label: "Streaming Hours", value: "1M+", icon: Video },
  { label: "Community Chat", value: "24/7", icon: MessageSquare },
]

export function InfiniteSlider() {
  const [mounted, setMounted] = useState(false)
  const [currentTime, setCurrentTime] = useState<Date | null>(null)

  useEffect(() => {
    setMounted(true)
    setCurrentTime(new Date())
    const timer = setInterval(() => {
      setCurrentTime(new Date())
    }, 1000)
    return () => clearInterval(timer)
  }, [])

  return (
    <div className="w-full bg-gradient-to-r from-[#0B0A11] via-[#1A0F2B] to-[#0B0A11] border-b border-[#8A2BE2]/20 overflow-hidden">
      {/* Top Row - Game Announcements */}
      <div className="relative h-12 flex items-center">
        <div className="absolute inset-0 bg-gradient-to-r from-transparent via-[#8A2BE2]/10 to-transparent"></div>
        <div className="animate-scroll-left flex items-center space-x-8 whitespace-nowrap">
          {[...sliderItems, ...sliderItems].map((item, index) => (
            <div
              key={`top-${index}`}
              className="flex items-center space-x-2 px-4 py-2 rounded-full bg-gradient-to-r from-black/30 to-black/10 border border-[#8A2BE2]/30 backdrop-blur-sm"
            >
              <item.icon className={`h-4 w-4 ${item.accent}`} />
              <span className="text-white/90 text-sm font-medium">{item.text}</span>
              {item.type === "live" && (
                <div className="w-2 h-2 bg-red-500 rounded-full animate-pulse"></div>
              )}
            </div>
          ))}
        </div>
      </div>

      {/* Middle Row - Partners & Stats */}
      <div className="relative h-12 flex items-center border-y border-[#8A2BE2]/10">
        <div className="absolute inset-0 bg-gradient-to-r from-[#8A2BE2]/5 via-[#F72585]/5 to-[#8A2BE2]/5"></div>
        
        {/* Partners sliding right */}
        <div className="animate-scroll-right flex items-center space-x-6 whitespace-nowrap">
          {[...partnersLogos, ...partnersLogos, ...partnersLogos].map((partner, index) => (
            <div
              key={`partner-${index}`}
              className="flex items-center space-x-2 px-3 py-1 rounded-lg bg-gradient-to-r from-[#8A2BE2]/20 to-[#F72585]/20 border border-[#8A2BE2]/20"
            >
              <span className="text-xl">{partner.logo}</span>
              <span className="text-white/80 text-sm font-medium">{partner.name}</span>
            </div>
          ))}
        </div>
      </div>

      {/* Bottom Row - Live Stats */}
      <div className="relative h-12 flex items-center">
        <div className="absolute inset-0 bg-gradient-to-r from-transparent via-[#F72585]/10 to-transparent"></div>
        
        {/* Live stats sliding left */}
        <div className="animate-scroll-left-slow flex items-center space-x-8 whitespace-nowrap">
          {[...liveStats, ...liveStats, ...liveStats].map((stat, index) => (
            <div
              key={`stat-${index}`}
              className="flex items-center space-x-2 px-4 py-2 rounded-full bg-gradient-to-r from-[#F72585]/20 to-[#B5179E]/20 border border-[#F72585]/30"
            >
              <stat.icon className="h-4 w-4 text-[#F72585]" />
              <span className="text-white/90 text-sm font-bold">{stat.value}</span>
              <span className="text-white/70 text-xs">{stat.label}</span>
              <div className="w-1 h-1 bg-[#F72585] rounded-full animate-pulse"></div>
            </div>
          ))}
        </div>

        {/* Live time indicator - Only render on client side */}
        {mounted && (
          <div className="absolute right-4 flex items-center space-x-2 px-3 py-1 rounded-full bg-gradient-to-r from-green-600/20 to-green-500/20 border border-green-500/30">
            <div className="w-2 h-2 bg-green-500 rounded-full animate-pulse"></div>
            {currentTime && (
              <span className="text-green-400 text-xs font-mono">
                {currentTime.toLocaleTimeString([], { hour12: false })}
              </span>
            )}
          </div>
        )}
      </div>

      {/* Animated background elements */}
      <div className="absolute inset-0 pointer-events-none overflow-hidden">
        <div className="absolute -top-2 left-1/4 w-4 h-4 bg-[#8A2BE2]/30 rounded-full animate-ping"></div>
        <div className="absolute -bottom-2 right-1/3 w-3 h-3 bg-[#F72585]/30 rounded-full animate-ping delay-1000"></div>
        <div className="absolute top-1/2 left-1/2 w-2 h-2 bg-[#B5179E]/30 rounded-full animate-ping delay-500"></div>
      </div>
    </div>
  )
}

// Custom animations - these need to be added to your global CSS or Tailwind config
const styles = `
@keyframes scroll-left {
  from {
    transform: translateX(100%);
  }
  to {
    transform: translateX(-100%);
  }
}

@keyframes scroll-right {
  from {
    transform: translateX(-100%);
  }
  to {
    transform: translateX(100%);
  }
}

@keyframes scroll-left-slow {
  from {
    transform: translateX(100%);
  }
  to {
    transform: translateX(-100%);
  }
}

.animate-scroll-left {
  animation: scroll-left 60s linear infinite;
}

.animate-scroll-right {
  animation: scroll-right 80s linear infinite;
}

.animate-scroll-left-slow {
  animation: scroll-left-slow 100s linear infinite;
}
` 