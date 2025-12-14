import Link from "next/link"
import { CheckCircle, Trophy, BarChart2, Radio, Globe } from "lucide-react"

export function EsportsVision() {
  return (
    <section className="relative w-full py-16 text-center overflow-hidden">
      {/* Background with gradient and decorative elements */}
      <div className="absolute inset-0 bg-gradient-to-br from-[#3A0CA3] to-[#7209B7] opacity-90">
        {/* Decorative elements */}
        <div className="absolute top-20 left-20 w-64 h-64 rounded-full bg-[#F72585] opacity-10 blur-3xl"></div>
        <div className="absolute bottom-20 right-20 w-80 h-80 rounded-full bg-[#4CC9F0] opacity-10 blur-3xl"></div>
        <div className="absolute top-1/2 left-1/3 w-40 h-40 rounded-full bg-[#B5179E] opacity-10 blur-2xl"></div>
      </div>

      <div className="container relative z-10 mx-auto px-4">
        {/* Main Heading with gradient text */}
        <h2 className="text-5xl font-bold mb-6 bg-clip-text text-transparent bg-gradient-to-r from-[#F72585] via-[#B5179E] to-[#7209B7]">
          Ready to Elevate Your Esports Vision?
        </h2>

        {/* Description Text */}
        <p className="text-white max-w-4xl mx-auto mb-12 text-lg leading-relaxed">
          EsportGate is your strategic partner in delivering high-impact esports events that captivate audiences and
          build elite communities. Whether you're hosting regional tournaments or global showdowns, we provide the
          platform, infrastructure, and expertise you need.
        </p>

        {/* What We Offer Section with enhanced styling */}
        <div className="flex flex-col items-start max-w-2xl mx-auto mb-12 text-left bg-black bg-opacity-20 backdrop-blur-sm p-8 rounded-xl border border-purple-500/20">
          <div className="flex items-center gap-3 mb-6">
            <div className="flex items-center justify-center w-10 h-10 rounded-full bg-red-500/20">
              <CheckCircle className="h-6 w-6 text-red-400" />
            </div>
            <span className="text-white text-lg font-medium">Turnkey Tournament Management</span>
          </div>

          <div className="flex items-center gap-3 mb-6">
            <div className="flex items-center justify-center w-10 h-10 rounded-full bg-yellow-500/20">
              <Trophy className="h-6 w-6 text-yellow-400" />
            </div>
            <span className="text-white text-lg font-medium">Branded League Systems</span>
          </div>

          <div className="flex items-center gap-3 mb-6">
            <div className="flex items-center justify-center w-10 h-10 rounded-full bg-blue-500/20">
              <BarChart2 className="h-6 w-6 text-blue-400" />
            </div>
            <span className="text-white text-lg font-medium">Real-Time Analytics & Engagement Tracking</span>
          </div>

          <div className="flex items-center gap-3 mb-6">
            <div className="flex items-center justify-center w-10 h-10 rounded-full bg-gray-500/20">
              <Radio className="h-6 w-6 text-gray-300" />
            </div>
            <span className="text-white text-lg font-medium">Professional Broadcasting Support</span>
          </div>

          <div className="flex items-center gap-3">
            <div className="flex items-center justify-center w-10 h-10 rounded-full bg-cyan-500/20">
              <Globe className="h-6 w-6 text-cyan-400" />
            </div>
            <span className="text-white text-lg font-medium">Community Growth & Monetization Tools</span>
          </div>
        </div>

        {/* CTA: Coming Soon (non-clickable) */}
        <div className="inline-flex items-center justify-center px-6 py-3 rounded-full bg-black/40 border border-white/20">
          <span className="text-white font-semibold tracking-wide">Coming Soon</span>
        </div>
      </div>
    </section>
  )
}
