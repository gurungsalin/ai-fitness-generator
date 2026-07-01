// WorkoutResults.jsx
// Receives the array of routines and renders a WorkoutCard for each one.
// This is the "container" that lays out the two cards.

import WorkoutCard from './WorkoutCard'

// routines = the array of 2 workout objects from Claude
function WorkoutResults({ routines }) {
  return (
    <section className="py-12 px-6">

      {/* SECTION HEADER */}
      <div className="text-center mb-10">

        <span className="
          text-xs font-semibold uppercase tracking-widest
          text-emerald-400
        ">
          Your Personalized Plans
        </span>

        <h2 className="text-3xl font-bold text-white mt-2 mb-3">
          Your AI Workouts Are Ready
        </h2>

        <p className="text-gray-400 text-sm max-w-md mx-auto">
          Two unique routines tailored to your goal and equipment.
          Pick the one that fits your day.
        </p>

      </div>

      {/* CARDS GRID */}
      {/* grid = CSS grid layout */}
      {/* grid-cols-1 = 1 column on mobile */}
      {/* md:grid-cols-2 = 2 columns on tablet and above */}
      {/* gap-6 = space between cards */}
      {/* max-w-5xl mx-auto = centered, max width */}
      <div className="
        grid grid-cols-1 md:grid-cols-2
        gap-6
        max-w-5xl mx-auto
        items-start
      ">
        {/* Map over routines array — renders one WorkoutCard per routine */}
        {routines.map((routine, index) => (
          <WorkoutCard
            key={index}
            routine={routine}
            index={index}
          />
        ))}
      </div>

      {/* BOTTOM ACTION */}
      <div className="text-center mt-10">
        <p className="text-gray-600 text-xs">
          Want different routines? Change your selections above and generate again.
        </p>
      </div>

    </section>
  )
}

export default WorkoutResults