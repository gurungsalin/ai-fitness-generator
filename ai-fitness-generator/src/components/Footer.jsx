// Footer.jsx
// The bottom section of our page.
// Keeps it looking complete and professional.

function Footer() {
  return (
    // mt-auto = pushes footer to bottom if content is short
    // border-t = line at the very top of the footer
    <footer className="
      mt-auto
      border-t border-gray-800
      bg-gray-950
      px-6 py-10
    ">

      <div className="max-w-5xl mx-auto">

        {/* TOP ROW — Logo + Links */}
        <div className="
          flex flex-col md:flex-row
          items-center justify-between
          gap-6 mb-8
        ">

          {/* LEFT — Logo */}
          <div className="flex items-center gap-3">
            <span className="text-2xl">🏋️</span>
            <div className="flex flex-col">
              <span className="text-white font-bold text-sm">
                FitAI Generator
              </span>
              <span className="text-gray-600 text-xs">
              </span>
            </div>
          </div>

          {/* RIGHT — Small tag links (decorative) */}
          <div className="flex flex-wrap justify-center gap-2">

            {/* Each tag is just a decorative pill */}
            {[
              '🔥 Weight Loss',
              '💪 Muscle Gain',
              '🏃 Endurance',
              '🧘 Flexibility',
              '🏋️ Strength',
            ].map((tag) => (
              <span
                key={tag}
                className="
                  text-xs text-gray-600
                  bg-gray-800/50
                  border border-gray-700/50
                  px-3 py-1 rounded-full
                "
              >
                {tag}
              </span>
            ))}

          </div>
        </div>

        {/* DIVIDER */}
        <div className="h-px bg-gray-800 mb-8" />

        {/* FEATURE HIGHLIGHTS */}
        {/* Three small feature callouts */}
        <div className="
          grid grid-cols-1 md:grid-cols-3
          gap-6 mb-8
        ">

          {/* Feature 1 */}
          <div className="text-center">
            <div className="text-2xl mb-2">⚡</div>
            <div className="text-white text-sm font-medium mb-1">
              Instant Generation
            </div>
            <div className="text-gray-600 text-xs">
              AI creates your routines in seconds
            </div>
          </div>

          {/* Feature 2 */}
          <div className="text-center">
            <div className="text-2xl mb-2">🎯</div>
            <div className="text-white text-sm font-medium mb-1">
              Goal Specific
            </div>
            <div className="text-gray-600 text-xs">
              Tailored to your exact fitness goal
            </div>
          </div>

          {/* Feature 3 */}
          <div className="text-center">
            <div className="text-2xl mb-2">🏋️</div>
            <div className="text-white text-sm font-medium mb-1">
              Equipment Aware
            </div>
            <div className="text-gray-600 text-xs">
              Works with whatever you have available
            </div>
          </div>

        </div>

        {/* DIVIDER */}
        <div className="h-px bg-gray-800 mb-6" />

        {/* BOTTOM ROW — Copyright */}
        <div className="
          flex flex-col md:flex-row
          items-center justify-between
          gap-3
        ">

        <p className="text-gray-600 text-xs">
         © 2025 FitAI Generator. All rights reserved.
        </p>

          {/* Tech stack badges */}
          <div className="flex items-center gap-2">
            {['React', 'Vite', 'Tailwind CSS', 'Claude AI'].map((tech) => (
              <span
                key={tech}
                className="
                  text-xs text-gray-600
                  bg-gray-800
                  px-2 py-0.5 rounded
                "
              >
                {tech}
              </span>
            ))}
          </div>

        </div>
      </div>
    </footer>
  )
}

export default Footer