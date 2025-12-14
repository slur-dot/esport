import { Skeleton } from "@/components/ui/skeleton"

export default function SignupLoading() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-[#240046] to-[#10002B] py-20">
      <div className="container mx-auto px-4">
        <div className="mx-auto max-w-md">
          <div className="rounded-xl border border-[#7209B7]/30 bg-black/30 p-8">
            <div className="mb-8 text-center">
              <Skeleton className="mx-auto h-8 w-48 bg-[#7209B7]/20" />
              <Skeleton className="mx-auto mt-2 h-4 w-64 bg-[#7209B7]/20" />
            </div>

            <div className="space-y-5">
              <div className="space-y-2">
                <Skeleton className="h-4 w-20 bg-[#7209B7]/20" />
                <Skeleton className="h-10 w-full bg-[#7209B7]/20" />
              </div>

              <div className="space-y-2">
                <Skeleton className="h-4 w-16 bg-[#7209B7]/20" />
                <Skeleton className="h-10 w-full bg-[#7209B7]/20" />
              </div>

              <div className="space-y-2">
                <Skeleton className="h-4 w-20 bg-[#7209B7]/20" />
                <Skeleton className="h-10 w-full bg-[#7209B7]/20" />
              </div>

              <div className="space-y-2">
                <Skeleton className="h-4 w-32 bg-[#7209B7]/20" />
                <Skeleton className="h-10 w-full bg-[#7209B7]/20" />
              </div>

              <div className="flex items-center space-x-2">
                <Skeleton className="h-4 w-4 bg-[#7209B7]/20" />
                <Skeleton className="h-4 w-64 bg-[#7209B7]/20" />
              </div>

              <Skeleton className="h-10 w-full bg-[#7209B7]/20" />
            </div>

            <div className="mt-6 text-center">
              <Skeleton className="mx-auto h-4 w-48 bg-[#7209B7]/20" />
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
