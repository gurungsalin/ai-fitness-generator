// HomePage.jsx — FINAL VERSION
// Contains all features:
// - AI workout generation
// - Smooth scroll to results
// - Loading skeleton
// - Error handling
// - Footer

import { useState, useRef, useEffect } from 'react'
import Navbar from '../components/Navbar'
import HeroSection from '../components/HeroSection'
import WorkoutForm from '../components/WorkoutForm'
import WorkoutResults from '../components/WorkoutResults'
import LoadingSkeleton from '../components/LoadingSkeleton'
import Footer from '../components/Footer'
import { generateWorkouts } from '../services/claudeService'

function HomePage() {

  const [workouts, setWorkouts] = useState(null)
  const [isLoading, setIsLoading] = useState(false)
  const [error, setError] = useState(null)

  // useRef creates a reference to the results section DOM element
  // We'll use this to scroll to it automatically
  const resultsRef = useRef(null)

  // useEffect watches the `workouts` state
  // When workouts changes from null to having data, this fires
  useEffect(() => {

    // Only scroll if we actually have workouts to show
    if (workouts && resultsRef.current) {
      // scrollIntoView smoothly scrolls the page to that element
      resultsRef.current.scrollIntoView({
        behavior: 'smooth', // smooth animation instead of instant jump
        block: 'start'      // align to the top of the viewport
      })
    }

  }, [workouts]) // ← only re-run when `workouts` changes

  const handleGenerate = async ({ fitnessGoal, equipment }) => {
    setWorkouts(null)
    setError(null)
    setIsLoading(true)

    // Scroll to skeleton while loading
    // Small timeout lets the skeleton render first
    setTimeout(() => {
      if (resultsRef.current) {
        resultsRef.current.scrollIntoView({
          behavior: 'smooth',
          block: 'start'
        })
      }
    }, 100)

    try {
      const routines = await generateWorkouts(fitnessGoal, equipment)
      setWorkouts(routines)
    } catch (err) {
      console.error('Error generating workout:', err)
      setError('Something went wrong generating your workout. Please try again.')
    } finally {
      setIsLoading(false)
    }
  }

  return (
    // flex flex-col = stacks everything vertically
    // min-h-screen = page fills the full viewport height
    <div className="flex flex-col min-h-screen bg-gray-900">

      <Navbar />
      <HeroSection />
      <WorkoutForm
        onGenerate={handleGenerate}
        isLoading={isLoading}
      />

      {/* This div is our scroll target — useRef points here */}
      {/* It's invisible but marks the spot on the page */}
      <div ref={resultsRef} />

      {/* ERROR STATE */}
      {error && (
        <div className="max-w-2xl mx-auto px-6 pb-8 w-full">
          <div className="
            bg-red-500/10 border border-red-500/20
            text-red-400 rounded-xl px-6 py-5
            text-sm text-center
          ">
            <div className="text-2xl mb-2">⚠️</div>
            <div className="font-medium mb-1">Generation Failed</div>
            <div className="text-red-400/70">{error}</div>
            <button
              onClick={() => setError(null)}
              className="
                mt-4 text-xs text-red-400
                border border-red-400/20
                px-4 py-1.5 rounded-full
                hover:bg-red-400/10
                transition-colors
              "
            >
              Dismiss
            </button>
          </div>
        </div>
      )}

      {/* LOADING STATE — shows skeleton cards */}
      {isLoading && <LoadingSkeleton />}

      {/* RESULTS STATE — shows real workout cards */}
      {workouts && <WorkoutResults routines={workouts} />}

      {/* EMPTY STATE — shows before first generation */}
      {!isLoading && !workouts && !error && (
        <div className="flex-1 flex items-center justify-center py-16">
          <div className="text-center">
            <div className="text-5xl mb-4">🏋️</div>
            <p className="text-gray-600 text-sm">
              Select your goal and equipment above to get started
            </p>
          </div>
        </div>
      )}

      {/* Footer always at the bottom */}
      <Footer />

    </div>
  )
}

export default HomePage