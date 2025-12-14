"use client"

import type React from "react"

import { useState } from "react"
import Link from "next/link"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Checkbox } from "@/components/ui/checkbox"
import { UserPlus, ArrowRight } from "lucide-react"
import { signIn } from "next-auth/react"
import { useRouter } from "next/navigation"

export default function SignupPage() {
  const [username, setUsername] = useState("")
  const [email, setEmail] = useState("")
  const [password, setPassword] = useState("")
  const [confirmPassword, setConfirmPassword] = useState("")
  const [agreeTerms, setAgreeTerms] = useState(false)
  const [isLoading, setIsLoading] = useState(false)
  const [error, setError] = useState("")
  const router = useRouter()

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    
    if (password !== confirmPassword) {
      setError("Passwords do not match")
      return
    }

    if (!agreeTerms) {
      setError("Please agree to the terms and conditions")
      return
    }

    setIsLoading(true)
    setError("")

    const apiUrl = process.env.NEXT_PUBLIC_API_URL || ""

    try {
      const res = await fetch(`${apiUrl}/api/auth/register`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ username, email, password }),
      })

      const data = await res.json()

      if (!res.ok) {
        throw new Error(data.message || "Something went wrong")
      }

      // Save token to localStorage
      localStorage.setItem("token", data.token)
      
      // Save user info for profile display
      localStorage.setItem("userInfo", JSON.stringify({
        id: data._id,
        username: data.username,
        email: data.email
      }))
      
      // Trigger auth state change event for navbar
      window.dispatchEvent(new Event("authStateChange"))
      
      router.push("/")
    } catch (error) {
      console.error("Registration error:", error)
      const err = error as Error
      setError(err.message)
    } finally {
      setIsLoading(false)
    }
  }

  const handleSocialLogin = async (provider: string) => {
    try {
      setIsLoading(true)
      const result = await signIn(provider, {
        callbackUrl: "/",
        redirect: false
      })
      
      if (result?.url) {
        window.location.href = result.url
      }
    } catch (error) {
      console.error(`${provider} login error:`, error)
      setError(`Failed to login with ${provider}`)
    } finally {
      setIsLoading(false)
    }
  }

  return (
    <div className="relative min-h-screen overflow-hidden bg-gradient-to-br from-[#240046] to-[#10002B] py-20">
      {/* Decorative elements */}
      <div className="absolute left-1/3 top-1/3 h-72 w-72 rounded-full bg-[#7209B7]/20 blur-3xl"></div>
      <div className="absolute bottom-1/3 right-1/3 h-80 w-80 rounded-full bg-[#3A0CA3]/20 blur-3xl"></div>

      <div className="container relative z-10 mx-auto px-4">
        <div className="mx-auto max-w-md">
          <div className="rounded-xl border border-[#7209B7]/30 bg-black/30 p-8 backdrop-blur-lg">
            <div className="mb-8 text-center">
              <h1 className="mb-2 bg-gradient-to-r from-[#F72585] via-[#B5179E] to-[#7209B7] bg-clip-text text-3xl font-bold text-transparent">
                Create Account
              </h1>
              <p className="text-gray-400">Join the ultimate esports community</p>
            </div>

            {/* Social Login Buttons */}
            <div className="space-y-4 mb-6">
              <Button
                onClick={() => handleSocialLogin("google")}
                disabled={isLoading}
                className="w-full bg-white hover:bg-gray-100 text-gray-900 border border-gray-300 flex items-center justify-center gap-2"
              >
                <svg className="w-5 h-5" viewBox="0 0 24 24">
                  <path fill="#4285F4" d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z"/>
                  <path fill="#34A853" d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z"/>
                  <path fill="#FBBC05" d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z"/>
                  <path fill="#EA4335" d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z"/>
                </svg>
                Continue with Google
              </Button>



              <Button
                onClick={() => handleSocialLogin("discord")}
                disabled={isLoading}
                className="w-full bg-[#5865F2] hover:bg-[#4752C4] text-white flex items-center justify-center gap-2"
              >
                <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M20.317 4.492c-1.53-.69-3.17-1.2-4.885-1.49a.075.075 0 0 0-.079.036c-.21.369-.444.85-.608 1.23a18.566 18.566 0 0 0-5.487 0 12.36 12.36 0 0 0-.617-1.23A.077.077 0 0 0 8.562 3c-1.714.29-3.354.8-4.885 1.491a.07.07 0 0 0-.032.027C.533 9.093-.32 13.555.099 17.961a.08.08 0 0 0 .031.055 20.03 20.03 0 0 0 5.993 2.98.078.078 0 0 0 .084-.026 13.83 13.83 0 0 0 1.226-1.963.074.074 0 0 0-.041-.104 13.201 13.201 0 0 1-1.872-.878.075.075 0 0 1-.008-.125c.126-.093.252-.19.372-.287a.075.075 0 0 1 .078-.01c3.927 1.764 8.18 1.764 12.061 0a.075.075 0 0 1 .079.009c.12.098.245.195.372.288a.075.075 0 0 1-.006.125c-.598.344-1.22.635-1.873.877a.075.075 0 0 0-.041.105c.36.687.772 1.341 1.225 1.962a.077.077 0 0 0 .084.028 19.963 19.963 0 0 0 6.002-2.981.076.076 0 0 0 .032-.054c.5-5.094-.838-9.52-3.549-13.442a.06.06 0 0 0-.031-.028zM8.02 15.278c-1.182 0-2.157-1.069-2.157-2.38 0-1.312.956-2.38 2.157-2.38 1.21 0 2.176 1.077 2.157 2.38 0 1.312-.956 2.38-2.157 2.38zm7.975 0c-1.183 0-2.157-1.069-2.157-2.38 0-1.312.955-2.38 2.157-2.38 1.21 0 2.176 1.077 2.157 2.38 0 1.312-.946 2.38-2.157 2.38z"/>
                </svg>
                Continue with Discord
              </Button>
            </div>

            <div className="relative mb-6">
              <div className="absolute inset-0 flex items-center">
                <span className="w-full border-t border-gray-600" />
              </div>
              <div className="relative flex justify-center text-xs uppercase">
                <span className="bg-black/30 px-2 text-gray-400">Or create account with email</span>
              </div>
            </div>

            <form onSubmit={handleSubmit} className="space-y-5">
              {error && (
                <div className="p-3 rounded-lg bg-red-500/10 border border-red-500/30 text-red-400 text-sm">
                  {error}
                </div>
              )}

              <div className="space-y-2">
                <Label htmlFor="username" className="text-white">
                  Username
                </Label>
                <Input
                  id="username"
                  type="text"
                  placeholder="GamingLegend"
                  value={username}
                  onChange={(e) => setUsername(e.target.value)}
                  required
                  disabled={isLoading}
                  className="border-[#7209B7]/50 bg-black/50 text-white placeholder:text-gray-500 focus:border-[#B5179E] focus:ring-[#B5179E] disabled:opacity-50"
                />
              </div>

              <div className="space-y-2">
                <Label htmlFor="email" className="text-white">
                  Email
                </Label>
                <Input
                  id="email"
                  type="email"
                  placeholder="you@example.com"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  required
                  disabled={isLoading}
                  className="border-[#7209B7]/50 bg-black/50 text-white placeholder:text-gray-500 focus:border-[#B5179E] focus:ring-[#B5179E] disabled:opacity-50"
                />
              </div>

              <div className="space-y-2">
                <Label htmlFor="password" className="text-white">
                  Password
                </Label>
                <Input
                  id="password"
                  type="password"
                  placeholder="••••••••"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  required
                  disabled={isLoading}
                  className="border-[#7209B7]/50 bg-black/50 text-white placeholder:text-gray-500 focus:border-[#B5179E] focus:ring-[#B5179E] disabled:opacity-50"
                />
              </div>

              <div className="space-y-2">
                <Label htmlFor="confirm-password" className="text-white">
                  Confirm Password
                </Label>
                <Input
                  id="confirm-password"
                  type="password"
                  placeholder="••••••••"
                  value={confirmPassword}
                  onChange={(e) => setConfirmPassword(e.target.value)}
                  required
                  disabled={isLoading}
                  className="border-[#7209B7]/50 bg-black/50 text-white placeholder:text-gray-500 focus:border-[#B5179E] focus:ring-[#B5179E] disabled:opacity-50"
                />
              </div>

              <div className="flex items-center space-x-2">
                <Checkbox
                  id="terms"
                  checked={agreeTerms}
                  onCheckedChange={(checked) => setAgreeTerms(checked as boolean)}
                  required
                  disabled={isLoading}
                  className="border-[#7209B7] data-[state=checked]:bg-[#B5179E] data-[state=checked]:text-white disabled:opacity-50"
                />
                <Label htmlFor="terms" className="text-sm text-gray-300">
                  I agree to the{" "}
                  <Link href="/terms" className="text-[#B5179E] hover:text-[#F72585]">
                    Terms of Service
                  </Link>{" "}
                  and{" "}
                  <Link href="/privacy" className="text-[#B5179E] hover:text-[#F72585]">
                    Privacy Policy
                  </Link>
                </Label>
              </div>

              <Button
                type="submit"
                disabled={!agreeTerms || isLoading}
                className="w-full bg-gradient-to-r from-[#7209B7] to-[#3A0CA3] hover:from-[#B5179E] hover:to-[#7209B7] text-white disabled:opacity-50 disabled:cursor-not-allowed"
              >
                {isLoading ? (
                  <>
                    <div className="mr-2 h-4 w-4 animate-spin rounded-full border-2 border-white border-t-transparent"></div>
                    Creating Account...
                  </>
                ) : (
                  <>
                    <UserPlus className="mr-2 h-4 w-4" />
                    Create Account
                  </>
                )}
              </Button>
            </form>

            <div className="mt-6 text-center">
              <p className="text-sm text-gray-400">
                Already have an account?{" "}
                <Link href="/login" className="text-[#B5179E] hover:text-[#F72585]">
                  Sign in <ArrowRight className="ml-1 inline h-3 w-3" />
                </Link>
              </p>
            </div>
          </div>

          {/* Additional Content for SEO */}
          <div className="mt-12 space-y-8">
            <div className="rounded-xl border border-[#7209B7]/30 bg-black/30 p-6 backdrop-blur-lg">
              <h2 className="mb-4 text-xl font-bold text-white">Start Your Esports Journey Today</h2>
              <p className="mb-4 text-gray-300">
                Join EsportGate and unlock a world of competitive gaming opportunities. Whether you're a casual player looking to improve your skills or an aspiring professional aiming for the top, our platform provides everything you need to succeed in the esports arena.
              </p>
              <div className="grid grid-cols-2 gap-4 text-sm">
                <div className="rounded-lg border border-[#7209B7]/20 bg-black/20 p-3">
                  <h3 className="mb-1 font-semibold text-[#F72585]">Free Account Benefits</h3>
                  <ul className="space-y-1 text-gray-300">
                    <li>• Join unlimited tournaments</li>
                    <li>• Track your statistics</li>
                    <li>• Connect with players</li>
                    <li>• Basic team features</li>
                  </ul>
                </div>
                <div className="rounded-lg border border-[#7209B7]/20 bg-black/20 p-3">
                  <h3 className="mb-1 font-semibold text-[#F72585]">Premium Features</h3>
                  <ul className="space-y-1 text-gray-300">
                    <li>• Priority tournament entry</li>
                    <li>• Advanced analytics</li>
                    <li>• Custom team branding</li>
                    <li>• Exclusive rewards</li>
                  </ul>
                </div>
              </div>
            </div>

            <div className="rounded-xl border border-[#7209B7]/30 bg-black/30 p-6 backdrop-blur-lg">
              <h2 className="mb-4 text-xl font-bold text-white">Supported Games & Platforms</h2>
              <p className="mb-4 text-gray-300">
                Compete in tournaments for all major esports titles including:
              </p>
              <div className="mb-4 flex flex-wrap gap-2">
                {["League of Legends", "Valorant", "CS:GO", "Fortnite", "Apex Legends", "Dota 2", "Overwatch 2", "Rocket League"].map((game) => (
                  <span key={game} className="rounded-full border border-[#7209B7]/50 bg-black/50 px-3 py-1 text-xs text-gray-300">
                    {game}
                  </span>
                ))}
              </div>
              <p className="text-sm text-gray-400">
                New games are added regularly based on community demand. Cross-platform play supported where available.
              </p>
            </div>

            <div className="rounded-xl border border-[#7209B7]/30 bg-black/30 p-6 backdrop-blur-lg">
              <h2 className="mb-4 text-xl font-bold text-white">Account Security & Fair Play</h2>
              <p className="mb-4 text-gray-300">
                We take competitive integrity seriously. Every account is protected with:
              </p>
              <ul className="mb-4 space-y-2 text-gray-300">
                <li className="flex items-start">
                  <span className="mr-2 text-[#F72585]">✓</span>
                  <span>Two-factor authentication options</span>
                </li>
                <li className="flex items-start">
                  <span className="mr-2 text-[#F72585]">✓</span>
                  <span>Anti-cheat monitoring systems</span>
                </li>
                <li className="flex items-start">
                  <span className="mr-2 text-[#F72585]">✓</span>
                  <span>Verified player profiles</span>
                </li>
                <li className="flex items-start">
                  <span className="mr-2 text-[#F72585]">✓</span>
                  <span>Secure payment processing</span>
                </li>
              </ul>
              <p className="text-sm text-gray-400">
                Your personal information is never shared with third parties without your consent.
              </p>
            </div>

            <div className="text-center text-sm text-gray-400">
              <p>
                Questions about creating an account?{" "}
                <Link href="/support" className="text-[#B5179E] hover:text-[#F72585]">
                  Visit our Support Center
                </Link>{" "}
                or{" "}
                <Link href="/faq" className="text-[#B5179E] hover:text-[#F72585]">
                  Check our FAQ
                </Link>
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
