"use client"

import Image from "next/image"
import { useState } from "react"
import { Users, Eye, Clock } from "lucide-react"

export default function TournamentSlider() {
  const [activeTab, setActiveTab] = useState("details")

  // Countdown timer data (example values)
  const countdownData = {
    days: 2,
    hours: 14,
    minutes: 35,
    seconds: 22,
  }

  return (
    <div className="tournament-slider-container" style={{ backgroundColor: "#141414" }}>
      {/* Main large card */}
      <div className="featured-card" style={{ backgroundColor: "#141414" }}>
        {/* Left side: big image */}
        <div className="featured-image relative">
          <Image
            src="/telus-arena.png"
            alt="TELUS Arena"
            width={800}
            height={400}
            className="w-full h-full object-cover blur-sm"
          />

          {/* Coming Soon overlay */}
          <div className="absolute inset-0 flex items-center justify-center">
            <div className="px-4 py-2 rounded-full bg-black/70 border border-white/20">
              <span className="text-white font-bold tracking-wider">COMING SOON</span>
            </div>
          </div>

          {/* Countdown overlay */}
          <div className="absolute top-4 right-4 bg-black/70 rounded-lg p-2 flex items-center space-x-2">
            <Clock className="h-4 w-4 text-purple-400" />
            <span className="text-white text-sm font-medium">
              {countdownData.days}d {countdownData.hours}h {countdownData.minutes}m {countdownData.seconds}s
            </span>
          </div>
        </div>

        {/* Right side: black info card */}
        <div className="featured-info" style={{ backgroundColor: "#141414" }}>
          <h2 className="featured-title">TELUS Arena Community</h2>
          <p className="featured-meta">Ongoing</p>
          <p className="featured-meta">Thousands in prizing each month!</p>

          {/* Interactive indicators */}
          <div className="flex space-x-4 my-3">
            <div className="flex items-center space-x-1 text-purple-400">
              <Users className="h-4 w-4" />
              <span className="text-sm">1,248 participants</span>
            </div>
            <div className="flex items-center space-x-1 text-purple-400">
              <Eye className="h-4 w-4" />
              <span className="text-sm">3.2k viewers</span>
            </div>
          </div>

          {/* Sub-tabs */}
          <div className="mt-3 mb-4">
            <div className="flex border-b border-gray-800">
              <button
                onClick={() => setActiveTab("details")}
                className={`px-3 py-2 text-sm ${activeTab === "details" ? "text-purple-400 border-b-2 border-purple-400" : "text-gray-400"}`}
              >
                Tournament Details
              </button>
              <button
                onClick={() => setActiveTab("awards")}
                className={`px-3 py-2 text-sm ${activeTab === "awards" ? "text-purple-400 border-b-2 border-purple-400" : "text-gray-400"}`}
              >
                Awards
              </button>
              <button
                onClick={() => setActiveTab("teams")}
                className={`px-3 py-2 text-sm ${activeTab === "teams" ? "text-purple-400 border-b-2 border-purple-400" : "text-gray-400"}`}
              >
                Participating Teams
              </button>
            </div>

            <div className="py-2 text-sm">
              {activeTab === "details" && (
                <p className="text-gray-300">
                  Monthly tournaments with multiple game categories and skill levels. Join solo or with your team!
                </p>
              )}
              {activeTab === "awards" && (
                <p className="text-gray-300">
                  $5,000 prize pool with awards for 1st, 2nd, and 3rd place finishers. Special awards for MVP and Best
                  Newcomer.
                </p>
              )}
              {activeTab === "teams" && (
                <p className="text-gray-300">
                  32 teams currently registered including top competitors from across the region.
                </p>
              )}
            </div>
          </div>

          <button className="featured-button">Play</button>
        </div>
      </div>

      {/* Row of small cards below */}
      <div className="small-cards-row" style={{ backgroundColor: "#141414" }}>
        <div className="small-card" style={{ backgroundColor: "#141414" }}>
          <Image src="/game-1.png" alt="Tournament 1" width={120} height={60} className="w-full h-full object-cover" />
        </div>
        <div className="small-card selected relative" style={{ backgroundColor: "#141414" }}>
          <Image
            src="/telus-arena.png"
            alt="Tournament 2"
            width={120}
            height={60}
            className="w-full h-full object-cover blur-[2px]"
          />
          <div className="absolute inset-0 flex items-center justify-center">
            <span className="text-[10px] font-semibold text-white bg-black/70 px-2 py-0.5 rounded">COMING SOON</span>
          </div>
        </div>
        <div className="small-card" style={{ backgroundColor: "#141414" }}>
          <Image src="/game-3.png" alt="Tournament 3" width={120} height={60} className="w-full h-full object-cover" />
        </div>
      </div>
    </div>
  )
}
