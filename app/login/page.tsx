"use client"

import type React from "react"

import { useState, useEffect } from "react"
import Link from "next/link"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Checkbox } from "@/components/ui/checkbox"
import { LogIn, ArrowRight } from "lucide-react"
import { signIn, useSession } from "next-auth/react"
import { useRouter } from "next/navigation"

export default function LoginPage() {
  const [email, setEmail] = useState("")
  const [password, setPassword] = useState("")
  const [rememberMe, setRememberMe] = useState(false)
  const [isLoading, setIsLoading] = useState(false)
  const [error, setError] = useState("")
  const router = useRouter()
  const { data: session, status } = useSession()

  // Redirect if already authenticated
  useEffect(() => {
    const token = localStorage.getItem("token")
    if (session || token) {
      router.push("/")
    }
  }, [session, router])

    const handleSubmit = async (e: React.FormEvent) => {
    console.log("=== LOGIN FORM SUBMIT ===")
    e.preventDefault()
    setIsLoading(true)
    setError("")

    const apiUrl = process.env.NEXT_PUBLIC_API_URL || ""

    try {
      const res = await fetch(`${apiUrl}/api/auth/login`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ email, password }),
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
      console.error("Login error:", error)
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
      <div className="absolute left-1/4 top-1/4 h-64 w-64 rounded-full bg-[#7209B7]/20 blur-3xl"></div>
      <div className="absolute bottom-1/4 right-1/4 h-96 w-96 rounded-full bg-[#3A0CA3]/20 blur-3xl"></div>

      <div className="container relative z-10 mx-auto px-4">
        <div className="mx-auto max-w-md">
          <div className="rounded-xl border border-[#7209B7]/30 bg-black/30 p-8 backdrop-blur-lg">
            <div className="mb-8 text-center">
              <h1 className="mb-2 bg-gradient-to-r from-[#F72585] via-[#B5179E] to-[#7209B7] bg-clip-text text-3xl font-bold text-transparent">
                Welcome Back
              </h1>
              <p className="text-gray-400">Sign in to continue to your account</p>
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
                <span className="bg-black/30 px-2 text-gray-400">Or continue with email</span>
              </div>
            </div>

            <form onSubmit={handleSubmit} className="space-y-6">
              {error && (
                <div className="p-3 rounded-lg bg-red-500/10 border border-red-500/30 text-red-400 text-sm">
                  {error}
                </div>
              )}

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
                <div className="flex items-center justify-between">
                  <Label htmlFor="password" className="text-white">
                    Password
                  </Label>
                  <Link href="/forgot-password" className="text-sm text-[#B5179E] hover:text-[#F72585]">
                    Forgot password?
                  </Link>
                </div>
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

              <div className="flex items-center space-x-2">
                <Checkbox
                  id="remember"
                  checked={rememberMe}
                  onCheckedChange={(checked) => setRememberMe(checked as boolean)}
                  disabled={isLoading}
                  className="border-[#7209B7] data-[state=checked]:bg-[#B5179E] data-[state=checked]:text-white disabled:opacity-50"
                />
                <Label htmlFor="remember" className="text-sm text-gray-300">
                  Remember me for 30 days
                </Label>
              </div>

              <Button
                type="submit"
                disabled={isLoading}
                className="w-full bg-gradient-to-r from-[#7209B7] to-[#3A0CA3] hover:from-[#B5179E] hover:to-[#7209B7] text-white disabled:opacity-50 disabled:cursor-not-allowed"
              >
                {isLoading ? (
                  <>
                    <div className="mr-2 h-4 w-4 animate-spin rounded-full border-2 border-white border-t-transparent"></div>
                    Signing In...
                  </>
                ) : (
                  <>
                    <LogIn className="mr-2 h-4 w-4" />
                    Sign In
                  </>
                )}
              </Button>
            </form>

            <div className="mt-6 text-center">
              <p className="text-sm text-gray-400">
                Don&apos;t have an account?{" "}
                <Link href="/signup" className="text-[#B5179E] hover:text-[#F72585]">
                  Sign up <ArrowRight className="ml-1 inline h-3 w-3" />
                </Link>
              </p>
            </div>
          </div>

          {/* Additional Content for SEO */}
          <div className="mt-12 space-y-8">
            <div className="rounded-xl border border-[#7209B7]/30 bg-black/30 p-6 backdrop-blur-lg">
              <h2 className="mb-4 text-xl font-bold text-white">Why Join EsportGate?</h2>
              <ul className="space-y-3 text-gray-300">
                <li className="flex items-start">
                  <span className="mr-2 text-[#F72585]">•</span>
                  <span>Access thousands of esports tournaments across all major gaming titles</span>
                </li>
                <li className="flex items-start">
                  <span className="mr-2 text-[#F72585]">•</span>
                  <span>Compete for real prizes and build your professional gaming career</span>
                </li>
                <li className="flex items-start">
                  <span className="mr-2 text-[#F72585]">•</span>
                  <span>Connect with players worldwide and form competitive teams</span>
                </li>
                <li className="flex items-start">
                  <span className="mr-2 text-[#F72585]">•</span>
                  <span>Track your performance with detailed statistics and rankings</span>
                </li>
                <li className="flex items-start">
                  <span className="mr-2 text-[#F72585]">•</span>
                  <span>Stream your matches and grow your gaming audience</span>
                </li>
              </ul>
            </div>

            <div className="rounded-xl border border-[#7209B7]/30 bg-black/30 p-6 backdrop-blur-lg">
              <h2 className="mb-4 text-xl font-bold text-white">Secure & Trusted Platform</h2>
              <p className="mb-4 text-gray-300">
                Your account security is our top priority. EsportGate uses industry-standard encryption and secure authentication methods to protect your personal information and gaming achievements.
              </p>
              <p className="text-gray-300">
                Join over 100,000 competitive gamers who trust EsportGate for their esports journey. From casual players to professional teams, our platform provides a safe and fair environment for all skill levels.
              </p>
            </div>

            <div className="text-center text-sm text-gray-400">
              <p className="mb-2">
                By signing in, you agree to our{" "}
                <Link href="/terms" className="text-[#B5179E] hover:text-[#F72585]">
                  Terms of Service
                </Link>{" "}
                and{" "}
                <Link href="/privacy" className="text-[#B5179E] hover:text-[#F72585]">
                  Privacy Policy
                </Link>
              </p>
              <p>
                Need help?{" "}
                <Link href="/support" className="text-[#B5179E] hover:text-[#F72585]">
                  Contact Support
                </Link>
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
