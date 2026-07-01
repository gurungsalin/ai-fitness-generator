// WorkoutForm.jsx
// This component has two dropdowns and a button.
// It lets the user choose their fitness goal and equipment,
// then triggers the AI workout generation.

// useState is imported from React — it's a built-in React tool
import { useState } from 'react'

// This component receives two "props" from its parent (HomePage):
// - onGenerate: a function to call when the user clicks Generate
// - isLoading: a boolean (true/false) — true while AI is thinking
function WorkoutForm({ onGenerate, isLoading }) {

  // ---- STATE ----
  // These two variables store what the user has selected
  // React will re-render this component whenever they change

  // Stores the selected fitness goal
  // Default value is the first option: 'weight-loss'
  const [fitnessGoal, setFitnessGoal] = useState('weight-loss')

  // Stores the selected equipment type
  // Default value is the first option: 'no-equipment'
  const [equipment, setEquipment] = useState('no-equipment')

  // ---- DATA ----
  // These arrays hold the options for each dropdown
  // We define them as arrays of objects so we can have:
  // - value: what gets stored in state (simple string)
  // - label: what the user sees in the dropdown (nice text)

  const fitnessGoals = [
    { value: 'weight-loss',    label: '🔥 Weight Loss' },
    { value: 'muscle-gain',    label: '💪 Muscle Gain' },
    { value: 'endurance',      label: '🏃 Endurance & Cardio' },
    { value: 'flexibility',    label: '🧘 Flexibility & Mobility' },
    { value: 'strength',       label: '🏋️ Strength Training' },
    { value: 'general-fitness',label: '⚡ General Fitness' },
  ]

  const equipmentOptions = [
    { value: 'no-equipment',   label: '🚫 No Equipment (Bodyweight)' },
    { value: 'dumbbells',      label: '🏋️ Dumbbells Only' },
    { value: 'full-gym',       label: '🏟️ Full Gym Access' },
    { value: 'resistance-bands', label: '🎗️ Resistance Bands' },
    { value: 'kettlebells',    label: '🔔 Kettlebells' },
    { value: 'pull-up-bar',    label: '🔩 Pull-up Bar' },
  ]

  // ---- HANDLER ----
  // This function runs when the user clicks "Generate Workout"
  // It calls the onGenerate function passed down from HomePage
  // and sends up the current selections as an object
  const handleSubmit = () => {
    // Call the parent's function and pass our state values up
    onGenerate({ fitnessGoal, equipment })
  }

  // ---- RENDER ----
  return (
    // SECTION WRAPPER
    // py-16 = padding top and bottom
    // px-6 = padding left and right
    <section className="py-16 px-6">

      {/* CARD */}
      {/* max-w-2xl mx-auto = centered, max 672px wide */}
      {/* bg-gray-800/50 = dark card background at 50% opacity */}
      {/* backdrop-blur-sm = frosted glass blur effect */}
      {/* border border-gray-700/50 = subtle border */}
      {/* rounded-2xl = very rounded corners */}
      {/* p-8 = padding inside the card */}
      <div className="
        max-w-2xl mx-auto
        bg-gray-800/50
        backdrop-blur-sm
        border border-gray-700/50
        rounded-2xl
        p-8
      ">

        {/* CARD HEADER */}
        <div className="text-center mb-8">
          <h2 className="text-2xl font-bold text-white mb-2">
            Build Your Workout
          </h2>
          <p className="text-gray-400 text-sm">
            Choose your goal and equipment — AI handles the rest
          </p>
        </div>

        {/* FORM FIELDS */}
        {/* flex flex-col gap-6 = stacks fields vertically with space */}
        <div className="flex flex-col gap-6">

          {/* ---- DROPDOWN 1: FITNESS GOAL ---- */}
          {/* flex flex-col = label stacked above the select */}
          <div className="flex flex-col gap-2">

            {/* Label above the dropdown */}
            {/* text-sm = small text */}
            {/* font-medium = medium weight */}
            {/* text-gray-300 = light gray */}
            <label className="text-sm font-medium text-gray-300">
              🎯 Fitness Goal
            </label>

            {/* The actual dropdown element */}
            {/* value={fitnessGoal} = controlled by our state */}
            {/* onChange = fires every time user picks a new option */}
            {/* e.target.value = the value of the newly selected option */}
            <select
              value={fitnessGoal}
              onChange={(e) => setFitnessGoal(e.target.value)}
              className="
                w-full
                bg-gray-900
                border border-gray-600
                text-white
                rounded-xl
                px-4 py-3
                text-sm
                focus:outline-none
                focus:border-emerald-500
                focus:ring-1 focus:ring-emerald-500
                cursor-pointer
                transition-colors duration-200
              "
            >
              {/* We MAP over our fitnessGoals array to create option tags */}
              {/* .map() loops through the array and returns JSX for each item */}
              {/* key={goal.value} is required by React when rendering lists */}
              {fitnessGoals.map((goal) => (
                <option
                  key={goal.value}
                  value={goal.value}
                  className="bg-gray-900"
                >
                  {goal.label}
                </option>
              ))}
            </select>
          </div>

          {/* ---- DROPDOWN 2: EQUIPMENT ---- */}
          <div className="flex flex-col gap-2">

            <label className="text-sm font-medium text-gray-300">
              🏋️ Available Equipment
            </label>

            <select
              value={equipment}
              onChange={(e) => setEquipment(e.target.value)}
              className="
                w-full
                bg-gray-900
                border border-gray-600
                text-white
                rounded-xl
                px-4 py-3
                text-sm
                focus:outline-none
                focus:border-emerald-500
                focus:ring-1 focus:ring-emerald-500
                cursor-pointer
                transition-colors duration-200
              "
            >
              {equipmentOptions.map((option) => (
                <option
                  key={option.value}
                  value={option.value}
                  className="bg-gray-900"
                >
                  {option.label}
                </option>
              ))}
            </select>
          </div>

          {/* ---- GENERATE BUTTON ---- */}
          <button
            onClick={handleSubmit}
            disabled={isLoading}
            className="
              w-full
              bg-gradient-to-r from-emerald-500 to-blue-500
              hover:from-emerald-400 hover:to-blue-400
              disabled:from-gray-600 disabled:to-gray-600
              disabled:cursor-not-allowed
              text-white
              font-semibold
              py-4
              rounded-xl
              text-sm
              tracking-wide
              transition-all duration-300
              transform hover:scale-[1.02]
              active:scale-[0.98]
              shadow-lg shadow-emerald-500/20
            "
          >
            {/* Ternary operator: if isLoading is true show first, else show second */}
            {/* condition ? valueIfTrue : valueIfFalse */}
            {isLoading ? '⏳ Generating your routines...' : '⚡ Generate My Workout'}
          </button>

        </div>

        {/* BOTTOM NOTE */}
        <p className="text-center text-xs text-gray-600 mt-6">
          AI will generate 2 complete workout routines for you
        </p>

      </div>
    </section>
  )
}

export default WorkoutForm