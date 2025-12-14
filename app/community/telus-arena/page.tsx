"use client"

import React from "react"
import Image from "next/image"

export default function TelusArenaCommunityPage() {
  return (
    <div className="relative min-h-screen bg-[#1A0F2B] pb-12">
      <div className="pointer-events-none absolute inset-0 z-20 flex items-center justify-center">
        <div className="text-center">
          <div className="mx-auto w-full max-w-5xl px-6">
            <h1 className="text-5xl md:text-7xl font-extrabold tracking-widest text-white drop-shadow-[0_0_20px_rgba(240,193,75,0.35)]">
              COMING SOON
            </h1>
            <p className="mt-4 text-lg md:text-2xl text-[#F0C14B] opacity-90">Details launching soon. Stay tuned!</p>
          </div>
        </div>
      </div>

      <div className="relative h-[300px] md:h-[400px] w-full blur-sm select-none pointer-events-none">
        <Image src="/telus-arena.png" alt="Telus Arena" fill className="object-cover brightness-75 blur" priority />
        <div className="absolute inset-0 bg-gradient-to-t from-[#1A0F2B] to-transparent"></div>
      </div>
    </div>
  )
}
