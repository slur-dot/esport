"use client";

import { Suspense, useEffect, useMemo, useState } from "react";
import { useSearchParams, useRouter } from "next/navigation";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { CreditCard, Loader2 } from "lucide-react";

function PayClient() {
  const params = useSearchParams();
  const router = useRouter();
  const amount = params.get("amount") || "0";
  const returnUrl = params.get("returnUrl");
  const provider = params.get("provider") || "stripe";
  const [isPaying, setIsPaying] = useState(false);

  const formattedAmount = useMemo(() => {
    const num = Number(amount);
    if (Number.isNaN(num)) return "$0.00";
    return new Intl.NumberFormat("en-US", { style: "currency", currency: "USD" }).format(num);
  }, [amount]);

  const handlePay = async () => {
    if (!returnUrl) {
      router.push("/tournaments");
      return;
    }
    setIsPaying(true);
    // Simulate processing delay
    setTimeout(() => {
      const paymentId = `pay_${Date.now()}`;
      const url = new URL(returnUrl);
      url.searchParams.set("paymentId", paymentId);
      url.searchParams.set("provider", provider);
      window.location.href = url.toString();
    }, 1500);
  };

  useEffect(() => {
    if (!returnUrl) {
      // No return URL, redirect back
      const timer = setTimeout(() => router.push("/tournaments"), 1500);
      return () => clearTimeout(timer);
    }
  }, [returnUrl, router]);

  return (
    <div className="min-h-screen w-full flex items-center justify-center bg-[#1A0F2B] p-4">
      <Card className="max-w-md w-full bg-[#2D1B4A] border-[#4F3580] text-white">
        <CardHeader>
          <CardTitle className="text-xl flex items-center gap-2">
            <CreditCard className="h-5 w-5 text-[#F0C14B]" />
            Tournament Payment
          </CardTitle>
        </CardHeader>
        <CardContent className="space-y-6">
          <div className="flex items-center justify-between">
            <span className="text-gray-300">Amount</span>
            <Badge className="bg-[#F0C14B] text-[#1A0F2B]">{formattedAmount}</Badge>
          </div>
          <div className="flex justify-center">
            <Button onClick={handlePay} disabled={isPaying} className="bg-[#F0C14B] text-[#1A0F2B] hover:bg-[#FFD166] w-full">
              {isPaying ? (
                <>
                  <Loader2 className="h-4 w-4 mr-2 animate-spin" />
                  Processing...
                </>
              ) : (
                <>Pay Now</>
              )}
            </Button>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}

export default function PayPage() {
  return (
    <Suspense fallback={
      <div className="min-h-screen w-full flex items-center justify-center bg-[#1A0F2B] p-4">
        <Card className="max-w-md w-full bg-[#2D1B4A] border-[#4F3580] text-white">
          <CardHeader>
            <CardTitle className="text-xl">Loading payment...</CardTitle>
          </CardHeader>
          <CardContent>
            <Loader2 className="h-5 w-5 animate-spin text-[#F0C14B]" />
          </CardContent>
        </Card>
      </div>
    }>
      <PayClient />
    </Suspense>
  );
}


