"use client";

import { useEffect, useState } from "react";
import { useSearchParams, useRouter } from "next/navigation";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { CheckCircle2, Loader2, XCircle } from "lucide-react";

export default function PaymentSuccessPage() {
  const params = useSearchParams();
  const router = useRouter();
  const [status, setStatus] = useState<"processing" | "success" | "error">("processing");
  const [message, setMessage] = useState<string>("Confirming your registration...");

  useEffect(() => {
    async function finalize() {
      const token = typeof window !== 'undefined' ? localStorage.getItem("token") : null;
      if (!token) {
        setStatus("error");
        setMessage("You must be logged in to finalize registration.");
        return;
      }

      const tournamentId = params.get("tournamentId");
      const tempId = params.get("tempId");
      const paymentId = params.get("paymentId") || params.get("session_id") || "stripe_session";
      const provider = params.get("provider") || "stripe";

      if (!tournamentId || !tempId) {
        setStatus("error");
        setMessage("Missing information to finalize registration.");
        return;
      }

      try {
        const res = await fetch(`${process.env.NEXT_PUBLIC_API_URL}/api/tournaments/${tournamentId}/registration/finalize`, {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
            Authorization: `Bearer ${token}`,
          },
          body: JSON.stringify({ temporaryRegistrationId: tempId, paymentProvider: provider, paymentId, checkoutSessionId: params.get("session_id") })
        });

        const data = await res.json();
        if (!res.ok || !data.success) {
          throw new Error(data.message || data.error || "Failed to finalize registration");
        }

        setStatus("success");
        setMessage("Registration completed successfully!");
      } catch (err: any) {
        setStatus("error");
        setMessage(err.message || "Failed to finalize registration.");
      }
    }
    finalize();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  return (
    <div className="min-h-screen w-full flex items-center justify-center bg-[#1A0F2B] p-4">
      <Card className="max-w-md w-full bg-[#2D1B4A] border-[#4F3580] text-white">
        <CardHeader>
          <CardTitle className="text-xl">Tournament Registration</CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="flex items-center justify-center">
            {status === "processing" && <Loader2 className="h-8 w-8 animate-spin text-[#F0C14B]" />}
            {status === "success" && <CheckCircle2 className="h-8 w-8 text-green-400" />}
            {status === "error" && <XCircle className="h-8 w-8 text-red-400" />}
          </div>
          <p className="text-center">{message}</p>
          <div className="flex justify-center">
            <Button
              onClick={() => router.push('/tournaments')}
              className="bg-[#F0C14B] text-[#1A0F2B] hover:bg-[#FFD166]"
            >
              Back to Tournaments
            </Button>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}


