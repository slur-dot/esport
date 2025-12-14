"use client"

import type React from "react"
import { useState } from "react"
import Link from "next/link"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { ArrowLeft, Mail } from "lucide-react"

export default function ForgotPasswordPage() {
  const [email, setEmail] = useState("")
  const [isLoading, setIsLoading] = useState(false)
  const [isSuccess, setIsSuccess] = useState(false)
  const [error, setError] = useState("")

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setIsLoading(true)
    setError("")

    try {
      // TODO: Implement actual password reset functionality
      // For now, just simulate success
      await new Promise(resolve => setTimeout(resolve, 2000))
      setIsSuccess(true)
    } catch (error) {
      setError("Failed to send reset email. Please try again.")
    } finally {
      setIsLoading(false)
    }
  }

  if (isSuccess) {
    return (
      <div className="relative min-h-screen overflow-hidden bg-gradient-to-br from-[#240046] to-[#10002B] py-20">
        <div className="absolute left-1/4 top-1/4 h-64 w-64 rounded-full bg-[#7209B7]/20 blur-3xl"></div>
        <div className="absolute bottom-1/4 right-1/4 h-96 w-96 rounded-full bg-[#3A0CA3]/20 blur-3xl"></div>

        <div className="container relative z-10 mx-auto px-4">
          <div className="mx-auto max-w-md">
            <div className="rounded-xl border border-[#7209B7]/30 bg-black/30 p-8 backdrop-blur-lg text-center">
              <div className="mx-auto mb-6 h-16 w-16 rounded-full bg-gradient-to-r from-[#7209B7] to-[#3A0CA3] flex items-center justify-center">
                <Mail className="h-8 w-8 text-white" />
              </div>
              
              <h1 className="mb-4 bg-gradient-to-r from-[#F72585] via-[#B5179E] to-[#7209B7] bg-clip-text text-2xl font-bold text-transparent">
                Check Your Email
              </h1>
              
              <p className="text-gray-400 mb-6">
                We've sent a password reset link to <span className="text-white font-medium">{email}</span>
              </p>
              
              <p className="text-sm text-gray-500 mb-8">
                Didn't receive the email? Check your spam folder or contact support.
              </p>
              
              <Link href="/login">
                <Button className="w-full bg-gradient-to-r from-[#7209B7] to-[#3A0CA3] hover:from-[#B5179E] hover:to-[#7209B7] text-white">
                  <ArrowLeft className="mr-2 h-4 w-4" />
                  Back to Login
                </Button>
              </Link>
            </div>
          </div>
        </div>
      </div>
    )
  }

  return (
    <div className="relative min-h-screen overflow-hidden bg-gradient-to-br from-[#240046] to-[#10002B] py-20">
      <div className="absolute left-1/4 top-1/4 h-64 w-64 rounded-full bg-[#7209B7]/20 blur-3xl"></div>
      <div className="absolute bottom-1/4 right-1/4 h-96 w-96 rounded-full bg-[#3A0CA3]/20 blur-3xl"></div>

      <div className="container relative z-10 mx-auto px-4">
        <div className="mx-auto max-w-md">
          <div className="rounded-xl border border-[#7209B7]/30 bg-black/30 p-8 backdrop-blur-lg">
            <div className="mb-8">
              <Link
                href="/login"
                className="inline-flex items-center text-sm text-[#B5179E] hover:text-[#F72585] transition-colors duration-200 mb-4"
              >
                <ArrowLeft className="mr-1 h-4 w-4" />
                Back to Login
              </Link>
              
              <h1 className="mb-2 bg-gradient-to-r from-[#F72585] via-[#B5179E] to-[#7209B7] bg-clip-text text-3xl font-bold text-transparent">
                Reset Password
              </h1>
              <p className="text-gray-400">
                Enter your email address and we'll send you a link to reset your password.
              </p>
            </div>

            <form onSubmit={handleSubmit} className="space-y-6">
              {error && (
                <div className="p-3 rounded-lg bg-red-500/10 border border-red-500/30 text-red-400 text-sm">
                  {error}
                </div>
              )}

              <div className="space-y-2">
                <Label htmlFor="email" className="text-white">
                  Email Address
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

              <Button
                type="submit"
                disabled={isLoading}
                className="w-full bg-gradient-to-r from-[#7209B7] to-[#3A0CA3] hover:from-[#B5179E] hover:to-[#7209B7] text-white disabled:opacity-50 disabled:cursor-not-allowed"
              >
                {isLoading ? (
                  <>
                    <div className="mr-2 h-4 w-4 animate-spin rounded-full border-2 border-white border-t-transparent"></div>
                    Sending Reset Link...
                  </>
                ) : (
                  <>
                    <Mail className="mr-2 h-4 w-4" />
                    Send Reset Link
                  </>
                )}
              </Button>
            </form>

            <div className="mt-6 text-center">
              <p className="text-sm text-gray-400">
                Remember your password?{" "}
                <Link href="/login" className="text-[#B5179E] hover:text-[#F72585]">
                  Sign in instead
                </Link>
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
} 