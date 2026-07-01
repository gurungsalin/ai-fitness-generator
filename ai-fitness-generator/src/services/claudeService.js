// claudeService.js
// This file now calls OUR OWN backend (/api/generate-workout)
// instead of calling an AI provider directly.
// Our backend safely holds the NVIDIA key and does the real work.

export async function generateWorkouts(fitnessGoal, equipment) {

  // Call our own serverless function — note the relative path
  // This works both locally (with vercel dev) and once deployed
  const response = await fetch('/api/generate-workout', {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json'
    },
    // Send the user's selections as the request body
    body: JSON.stringify({ fitnessGoal, equipment })
  })

  // If our backend responded with an error status
  if (!response.ok) {
    throw new Error(`Request failed with status: ${response.status}`)
  }

  // Parse the JSON response from our backend
  const data = await response.json()

  // Our backend already cleaned and parsed everything —
  // we just grab the routines array directly
  return data.routines
}