import { Skeleton } from "@/components/ui/skeleton"

export default function Loading() {
  return (
    <div
      className="min-h-screen w-full"
      style={{
        background: "linear-gradient(to bottom, #1A0F2B, #2D1B4A)",
        backgroundAttachment: "fixed",
      }}
    >
      <div className="container mx-auto py-8 px-4 md:px-6">
        <div className="flex flex-col md:flex-row gap-8">
          {/* Profile Header Skeleton */}
          <div className="w-full md:w-1/3">
            <div className="bg-[#1A0F2B]/80 border border-[#4F3580] shadow-lg shadow-purple-900/20 rounded-lg p-6">
              <div className="flex flex-col items-center">
                <Skeleton className="h-24 w-24 rounded-full bg-[#3F2869]" />
                <Skeleton className="h-8 w-48 mt-4 bg-[#3F2869]" />
                <div className="flex items-center gap-2 mt-2">
                  <Skeleton className="h-6 w-24 bg-[#3F2869]" />
                  <Skeleton className="h-6 w-24 bg-[#3F2869]" />
                </div>
                <Skeleton className="h-4 w-64 mt-2 bg-[#3F2869]" />
              </div>

              <div className="space-y-4 mt-6">
                <div>
                  <div className="flex justify-between mb-1">
                    <Skeleton className="h-4 w-24 bg-[#3F2869]" />
                    <Skeleton className="h-4 w-12 bg-[#3F2869]" />
                  </div>
                  <Skeleton className="h-2 w-full bg-[#3F2869]" />
                </div>

                <div className="grid grid-cols-3 gap-2">
                  <Skeleton className="h-20 w-full bg-[#3F2869]" />
                  <Skeleton className="h-20 w-full bg-[#3F2869]" />
                  <Skeleton className="h-20 w-full bg-[#3F2869]" />
                </div>

                <Skeleton className="h-[1px] w-full bg-[#3F2869]" />

                <div className="space-y-2">
                  <Skeleton className="h-5 w-32 bg-[#3F2869]" />
                  <div className="space-y-2">
                    <div className="flex justify-between">
                      <Skeleton className="h-4 w-24 bg-[#3F2869]" />
                      <Skeleton className="h-4 w-12 bg-[#3F2869]" />
                    </div>
                    <div className="flex justify-between">
                      <Skeleton className="h-4 w-24 bg-[#3F2869]" />
                      <Skeleton className="h-4 w-12 bg-[#3F2869]" />
                    </div>
                    <div className="flex justify-between">
                      <Skeleton className="h-4 w-24 bg-[#3F2869]" />
                      <Skeleton className="h-4 w-12 bg-[#3F2869]" />
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Tabs Content Skeleton */}
          <div className="w-full md:w-2/3">
            <div className="bg-[#1A0F2B]/80 border border-[#4F3580] shadow-lg shadow-purple-900/20 rounded-lg p-6">
              <div className="grid grid-cols-5 gap-2 mb-6">
                <Skeleton className="h-10 w-full bg-[#3F2869]" />
                <Skeleton className="h-10 w-full bg-[#3F2869]" />
                <Skeleton className="h-10 w-full bg-[#3F2869]" />
                <Skeleton className="h-10 w-full bg-[#3F2869]" />
                <Skeleton className="h-10 w-full bg-[#3F2869]" />
              </div>

              <div className="space-y-6">
                <div>
                  <Skeleton className="h-8 w-48 mb-4 bg-[#3F2869]" />
                  <Skeleton className="h-4 w-full mb-6 bg-[#3F2869]" />

                  <div className="space-y-4">
                    <div className="flex gap-3">
                      <Skeleton className="h-10 w-10 rounded-full bg-[#3F2869]" />
                      <div className="flex-1">
                        <Skeleton className="h-5 w-48 bg-[#3F2869]" />
                      </div>
                      <div className="flex-1">
                        <Skeleton className="h-5 w-48 bg-[#3F2869]" />
                        <Skeleton className="h-4 w-full bg-[#3F2869]" />
                      </div>
                      <Skeleton className="h-4 w-16 bg-[#3F2869]" />
                    </div>
                    <div className="flex gap-3">
                      <Skeleton className="h-10 w-10 rounded-full bg-[#3F2869]" />
                      <div className="flex-1">
                        <Skeleton className="h-5 w-48 bg-[#3F2869]" />
                        <Skeleton className="h-4 w-full bg-[#3F2869]" />
                      </div>
                      <Skeleton className="h-4 w-16 bg-[#3F2869]" />
                    </div>
                  </div>
                </div>

                <Skeleton className="h-[1px] w-full bg-[#3F2869]" />

                <div>
                  <Skeleton className="h-8 w-64 mb-4 bg-[#3F2869]" />
                  <div className="space-y-3">
                    <Skeleton className="h-24 w-full bg-[#3F2869]" />
                    <Skeleton className="h-24 w-full bg-[#3F2869]" />
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
