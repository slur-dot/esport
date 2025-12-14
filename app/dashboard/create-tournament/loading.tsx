import { Skeleton } from "@/components/ui/skeleton"

export default function Loading() {
  return (
    <div
      className="min-h-screen w-full py-12 px-4 md:px-6"
      style={{
        background: "linear-gradient(to bottom, #3A0CA3, #7209B7)",
        backgroundAttachment: "fixed",
      }}
    >
      <div className="max-w-5xl mx-auto">
        {/* Header */}
        <div className="mb-8 text-center">
          <Skeleton className="h-10 w-64 bg-gray-700/50 mx-auto" />
          <Skeleton className="h-5 w-96 bg-gray-700/50 mx-auto mt-2" />
        </div>

        {/* Progress indicator */}
        <div className="mb-8">
          <div className="flex justify-between items-center">
            {[1, 2, 3, 4].map((i) => (
              <div key={i} className="flex flex-col items-center">
                <Skeleton className="w-10 h-10 rounded-full bg-gray-700/50" />
                <Skeleton className="w-20 h-4 mt-2 bg-gray-700/50" />
              </div>
            ))}
          </div>
        </div>

        {/* Form card */}
        <Skeleton className="w-full h-[800px] rounded-lg bg-gray-700/50" />
      </div>
    </div>
  )
}
