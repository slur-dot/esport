"use client"

import { useEffect, useState, useRef } from "react"

export function DynamicPrompt() {
  const prompts = [
    "What are you playing?",
    "Choose your next battlefield",
    "Which arena today?",
    "Pick your challenge",
    "Ready for competition?",
  ]

  const [currentPrompt, setCurrentPrompt] = useState(prompts[0])
  const [isChanging, setIsChanging] = useState(false)
  const intervalRef = useRef<NodeJS.Timeout | null>(null)

  useEffect(() => {
    // Start the rotation after 3 seconds
    const timeout = setTimeout(() => {
      intervalRef.current = setInterval(() => {
        setIsChanging(true)
        setTimeout(() => {
          setCurrentPrompt((prev) => {
            const currentIndex = prompts.indexOf(prev)
            const nextIndex = (currentIndex + 1) % prompts.length
            return prompts[nextIndex]
          })
          setIsChanging(false)
        }, 500) // Half of the transition time
      }, 4000) // Change every 4 seconds
    }, 3000)

    return () => {
      clearTimeout(timeout)
      if (intervalRef.current) {
        clearInterval(intervalRef.current)
      }
    }
  }, [])

  return <h2 className={`prompt-text ${isChanging ? "prompt-changing" : ""}`}>{currentPrompt}</h2>
}
