// LoadingSkeleton.jsx
// Shows animated placeholder cards while the AI is generating.
// This is called a "skeleton screen" — a common professional UI pattern.
// It mimics the shape of the real content so the layout doesn't jump.

function SkeletonBlock({ className }) {
  return (
    // animate-pulse = Tailwind's built-in pulsing animation
    // bg-gray-700/50 = dark gray placeholder color
    <div className={`animate-pulse bg-gray-700/50 rounded-lg ${className}`} />
  )
}

// One skeleton card — mirrors the shape of WorkoutCard
function SkeletonCard() {
  return (
    <div className="
      bg-gray-800/60
      border border-gray-700/30
      rounded-2xl
      overflow-hidden
    ">
      {/* Header area */}
      <div className="p-6 border-b border-gray-700/50">
        <div className="flex justify-between mb-4">
          <SkeletonBlock className="h-5 w-20" />
          <SkeletonBlock className="h-5 w-24" />
        </div>
        <SkeletonBlock className="h-6 w-48 mb-2" />
        <SkeletonBlock className="h-4 w-64 mb-4" />
        <SkeletonBlock className="h-3 w-20" />
      </div>

      {/* Body area */}
      <div className="p-6 flex flex-col gap-5">

        {/* Warm-up skeleton */}
        <div>
          <SkeletonBlock className="h-4 w-24 mb-3" />
          <div className="flex flex-col gap-2">
            <SkeletonBlock className="h-12 w-full" />
            <SkeletonBlock className="h-12 w-full" />
          </div>
        </div>

        <div className="h-px bg-gray-700/30" />

        {/* Main exercises skeleton */}
        <div>
          <SkeletonBlock className="h-4 w-32 mb-3" />
          <div className="flex flex-col gap-2">
            <SkeletonBlock className="h-16 w-full" />
            <SkeletonBlock className="h-16 w-full" />
            <SkeletonBlock className="h-16 w-full" />
          </div>
        </div>

        <div className="h-px bg-gray-700/30" />

        {/* Cooldown skeleton */}
        <div>
          <SkeletonBlock className="h-4 w-24 mb-3" />
          <div className="flex flex-col gap-2">
            <SkeletonBlock className="h-12 w-full" />
            <SkeletonBlock className="h-12 w-full" />
          </div>
        </div>

      </div>
    </div>
  )
}

// The main export — shows two skeleton cards side by side
function LoadingSkeleton() {
  return (
    <section className="py-12 px-6">

      {/* Header skeleton */}
      <div className="text-center mb-10">
        <div className="flex justify-center mb-3">
          <SkeletonBlock className="h-4 w-40" />
        </div>
        <div className="flex justify-center mb-3">
          <SkeletonBlock className="h-8 w-72" />
        </div>
        <div className="flex justify-center">
          <SkeletonBlock className="h-4 w-80" />
        </div>
      </div>

      {/* Two skeleton cards */}
      <div className="
        grid grid-cols-1 md:grid-cols-2
        gap-6 max-w-5xl mx-auto
      ">
        <SkeletonCard />
        <SkeletonCard />
      </div>

    </section>
  )
}

export default LoadingSkeleton