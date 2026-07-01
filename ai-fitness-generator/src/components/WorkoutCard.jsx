// WorkoutCard.jsx
// Displays ONE complete workout routine.
// It receives a single routine object as a prop and renders all its data.

// This component receives:
// - routine: the workout object from Claude (name, exercises, etc.)
// - index: which card this is (0 or 1) — used for styling differences
function WorkoutCard({ routine, index }) {

  // We'll give each card a slightly different accent color
  // Card 1 (index 0) gets emerald/green, Card 2 (index 1) gets blue
  const isFirstCard = index === 0
  const accentColor = isFirstCard ? 'emerald' : 'blue'

  // Tailwind doesn't support dynamic class names like `text-${color}-400`
  // So we define the full class strings here based on which card it is
  const colors = {
    badge: isFirstCard
      ? 'bg-emerald-400/10 text-emerald-400 border-emerald-400/20'
      : 'bg-blue-400/10 text-blue-400 border-blue-400/20',
    title: isFirstCard ? 'text-emerald-400' : 'text-blue-400',
    divider: isFirstCard ? 'bg-emerald-500/20' : 'bg-blue-500/20',
    dot: isFirstCard ? 'bg-emerald-400' : 'bg-blue-400',
    sectionBadge: isFirstCard
      ? 'bg-emerald-400/10 text-emerald-300'
      : 'bg-blue-400/10 text-blue-300',
    border: isFirstCard ? 'border-emerald-500/20' : 'border-blue-500/20',
  }

  return (
    // CARD WRAPPER
    // flex flex-col = stacks content vertically
    // h-full = takes full height (so both cards are same height)
    // bg-gray-800/60 = dark semi-transparent background
    // backdrop-blur-sm = frosted glass effect
    // border = adds border
    // rounded-2xl = very rounded corners
    // overflow-hidden = clips content to rounded corners
    <div className={`
      flex flex-col h-full
      bg-gray-800/60
      backdrop-blur-sm
      border ${colors.border}
      rounded-2xl
      overflow-hidden
    `}>

      {/* ---- CARD HEADER ---- */}
      <div className="p-6 border-b border-gray-700/50">

        {/* TOP ROW: Card number badge + difficulty */}
        <div className="flex items-center justify-between mb-4">

          {/* Routine number badge */}
          <span className={`
            text-xs font-bold uppercase tracking-widest
            px-3 py-1 rounded-full border
            ${colors.badge}
          `}>
            Routine {index + 1}
          </span>

          {/* Difficulty badge */}
          <span className="
            text-xs font-medium
            text-gray-400
            bg-gray-700/50
            px-3 py-1 rounded-full
          ">
            {routine.difficulty}
          </span>

        </div>

        {/* ROUTINE NAME */}
        <h3 className={`text-xl font-bold mb-1 ${colors.title}`}>
          {routine.name}
        </h3>

        {/* TAGLINE */}
        <p className="text-gray-400 text-sm mb-4">
          {routine.tagline}
        </p>

        {/* DURATION */}
        <div className="flex items-center gap-2 text-gray-500 text-xs">
          <span>⏱️</span>
          <span>{routine.duration}</span>
        </div>

      </div>

      {/* ---- CARD BODY ---- */}
      {/* flex-1 = takes up remaining space so cards stretch to same height */}
      {/* p-6 = padding inside */}
      {/* flex flex-col gap-6 = stacks sections with space between */}
      <div className="flex-1 p-6 flex flex-col gap-6">

        {/* ---- WARM-UP SECTION ---- */}
        <div>
          {/* Section header */}
          <div className="flex items-center gap-2 mb-3">
            <span className="text-base">🔥</span>
            <span className={`
              text-xs font-bold uppercase tracking-widest
              px-2 py-0.5 rounded
              ${colors.sectionBadge}
            `}>
              Warm-Up
            </span>
          </div>

          {/* List of warm-up exercises */}
          {/* flex flex-col gap-2 = stacks exercises with small gap */}
          <div className="flex flex-col gap-2">
            {routine.warmup.map((item, i) => (
              // Each warm-up item
              <div
                key={i}
                className="
                  flex items-start gap-3
                  bg-gray-900/40
                  rounded-lg
                  px-3 py-2.5
                "
              >
                {/* Colored dot indicator */}
                <div className={`
                  w-1.5 h-1.5 rounded-full mt-1.5 shrink-0
                  ${colors.dot}
                `}/>

                <div className="flex-1 min-w-0">
                  {/* Exercise name + duration on same line */}
                  <div className="flex items-center justify-between gap-2">
                    <span className="text-white text-xs font-medium">
                      {item.exercise}
                    </span>
                    <span className="text-gray-500 text-xs shrink-0">
                      {item.duration}
                    </span>
                  </div>
                  {/* How-to description */}
                  <p className="text-gray-500 text-xs mt-0.5">
                    {item.description}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Divider between sections */}
        <div className={`h-px ${colors.divider}`} />

        {/* ---- MAIN EXERCISES SECTION ---- */}
        <div>
          <div className="flex items-center gap-2 mb-3">
            <span className="text-base">💪</span>
            <span className={`
              text-xs font-bold uppercase tracking-widest
              px-2 py-0.5 rounded
              ${colors.sectionBadge}
            `}>
              Main Exercises
            </span>
          </div>

          <div className="flex flex-col gap-2">
            {routine.mainExercises.map((item, i) => (
              <div
                key={i}
                className="
                  bg-gray-900/40
                  rounded-lg
                  px-3 py-2.5
                "
              >
                {/* Exercise name */}
                <div className="flex items-center gap-2 mb-1.5">
                  <div className={`
                    w-1.5 h-1.5 rounded-full shrink-0
                    ${colors.dot}
                  `}/>
                  <span className="text-white text-xs font-medium">
                    {item.exercise}
                  </span>
                </div>

                {/* Sets / Reps / Rest — displayed as small pills */}
                <div className="flex flex-wrap gap-1.5 ml-3.5 mb-1.5">

                  <span className="
                    text-xs text-gray-400
                    bg-gray-700/60
                    px-2 py-0.5 rounded
                  ">
                    {item.sets} sets
                  </span>

                  <span className="
                    text-xs text-gray-400
                    bg-gray-700/60
                    px-2 py-0.5 rounded
                  ">
                    {item.reps} reps
                  </span>

                  <span className="
                    text-xs text-gray-400
                    bg-gray-700/60
                    px-2 py-0.5 rounded
                  ">
                    {item.rest} rest
                  </span>

                </div>

                {/* Description */}
                <p className="text-gray-500 text-xs ml-3.5">
                  {item.description}
                </p>

              </div>
            ))}
          </div>
        </div>

        {/* Divider */}
        <div className={`h-px ${colors.divider}`} />

        {/* ---- COOLDOWN SECTION ---- */}
        <div>
          <div className="flex items-center gap-2 mb-3">
            <span className="text-base">🧊</span>
            <span className={`
              text-xs font-bold uppercase tracking-widest
              px-2 py-0.5 rounded
              ${colors.sectionBadge}
            `}>
              Cooldown
            </span>
          </div>

          <div className="flex flex-col gap-2">
            {routine.cooldown.map((item, i) => (
              <div
                key={i}
                className="
                  flex items-start gap-3
                  bg-gray-900/40
                  rounded-lg
                  px-3 py-2.5
                "
              >
                <div className={`
                  w-1.5 h-1.5 rounded-full mt-1.5 shrink-0
                  ${colors.dot}
                `}/>
                <div className="flex-1 min-w-0">
                  <div className="flex items-center justify-between gap-2">
                    <span className="text-white text-xs font-medium">
                      {item.exercise}
                    </span>
                    <span className="text-gray-500 text-xs shrink-0">
                      {item.duration}
                    </span>
                  </div>
                  <p className="text-gray-500 text-xs mt-0.5">
                    {item.description}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>

      </div>
    </div>
  )
}

export default WorkoutCard