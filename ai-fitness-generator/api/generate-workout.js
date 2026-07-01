// api/generate-workout.js
// This file runs on Vercel's SERVER, not in the browser.
// It safely holds our NVIDIA API key and forwards requests to NVIDIA.

// Vercel automatically treats any file in /api as a backend endpoint.
// This function name MUST be "handler" and exported as default.
export default async function handler(req, res) {

  // Only allow POST requests (we don't want random GET visits hitting this)
  if (req.method !== 'POST') {
    return res.status(405).json({ error: 'Method not allowed' })
  }

  // Get the fitnessGoal and equipment sent from our React frontend
  const { fitnessGoal, equipment } = req.body

  // Basic validation — make sure both values were actually sent
  if (!fitnessGoal || !equipment) {
    return res.status(400).json({ error: 'Missing fitnessGoal or equipment' })
  }

  // Build the same prompt we had before
  const prompt = `You are an expert personal fitness trainer with 15 years of experience.

A user wants a personalized workout plan with these details:
- Fitness Goal: ${fitnessGoal}
- Available Equipment: ${equipment}

Generate EXACTLY 2 different workout routines for this user.
Each routine must be complete and different from the other.

You MUST respond with ONLY a valid JSON object. No extra text, no markdown, no explanation.
Use exactly this structure:

{
  "routines": [
    {
      "name": "Routine name here",
      "tagline": "One sentence description",
      "duration": "Total time e.g. 45 mins",
      "difficulty": "Beginner / Intermediate / Advanced",
      "warmup": [
        { "exercise": "Exercise name", "duration": "30 seconds", "description": "Brief how-to" }
      ],
      "mainExercises": [
        { "exercise": "Exercise name", "sets": "3", "reps": "12", "rest": "60 seconds", "description": "Brief how-to" }
      ],
      "cooldown": [
        { "exercise": "Exercise name", "duration": "30 seconds", "description": "Brief how-to" }
      ]
    }
  ]
}`

  try {
    // Call NVIDIA's API — this is the only place our secret key is used
    const response = await fetch('https://integrate.api.nvidia.com/v1/chat/completions', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        // process.env.NVIDIA_API_KEY reads our secret key from
        // Vercel's environment variables — NEVER hardcoded here
        'Authorization': `Bearer ${process.env.NVIDIA_API_KEY}`
      },
      body: JSON.stringify({
        // A solid free model for structured text generation
        model: 'meta/llama-3.3-70b-instruct',
        messages: [
          { role: 'user', content: prompt }
        ],
        temperature: 0.7,
        max_tokens: 2000
      })
    })

    // If NVIDIA's API itself returned an error
    if (!response.ok) {
      const errorText = await response.text()
      console.error('NVIDIA API error:', errorText)
      return res.status(500).json({ error: 'AI provider error' })
    }

    const data = await response.json()

    // NVIDIA's response format matches OpenAI's — text is here:
    const rawText = data.choices[0].message.content

    // Clean up in case the model wraps JSON in markdown fences
    const cleanText = rawText.replace(/```json\n?/g, '').replace(/```\n?/g, '').trim()

    // Parse into a real object
    const parsed = JSON.parse(cleanText)

    // Send the routines back to our React frontend
    return res.status(200).json({ routines: parsed.routines })

  } catch (err) {
    console.error('Server error:', err)
    return res.status(500).json({ error: 'Failed to generate workout' })
  }
}