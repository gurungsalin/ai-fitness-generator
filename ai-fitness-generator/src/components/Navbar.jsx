// Navbar.jsx
// This component renders the top navigation bar of our website.
// It will appear at the top of every page.

function Navbar() {
  return (
    // This outer div is our ONE parent element (the JSX rule)
    // w-full = width 100% of the screen
    // bg-gray-950 = very dark background color
    // border-b = a line at the bottom of the navbar
    // border-gray-800 = that line is dark gray
    // px-6 = padding left and right (horizontal)
    // py-4 = padding top and bottom (vertical)
    <div className="w-full bg-gray-950 border-b border-gray-800 px-6 py-4">

      {/* This inner div centers our content and limits its max width */}
      {/* max-w-6xl = content won't stretch wider than 1152px */}
      {/* mx-auto = centers the content horizontally */}
      {/* flex = turns this into a flexbox container */}
      {/* items-center = vertically centers children */}
      {/* justify-between = pushes children to opposite ends */}
      <div className="max-w-6xl mx-auto flex items-center justify-between">

        {/* LEFT SIDE — Logo and app name */}
        <div className="flex items-center gap-3">

          {/* The emoji icon acting as our logo */}
          <span className="text-3xl">🏋️</span>

          {/* App name and tagline stacked vertically */}
          {/* flex flex-col = stacks children top to bottom */}
          <div className="flex flex-col">

            {/* App name */}
            {/* text-xl = slightly large text */}
            {/* font-bold = bold */}
            {/* text-white = white color */}
            {/* tracking-tight = letters slightly closer together */}
            <span className="text-xl font-bold text-white tracking-tight">
              FitAI Generator
            </span>

            {/* Tagline below the name */}
            {/* text-xs = extra small text */}
            {/* text-gray-400 = muted gray color */}
            <span className="text-xs text-gray-400">
            </span>

          </div>
        </div>

        {/* RIGHT SIDE — A small badge */}
        {/* This is a decorative pill/badge on the right side of the navbar */}
        <div className="flex items-center gap-2">
          <span className="
            text-xs
            font-medium
            text-emerald-400
            bg-emerald-400/10
            border border-emerald-400/20
            px-3 py-1
            rounded-full
          ">
            ✦ Fitness Generator
          </span>
        </div>

      </div>
    </div>
  )
}

// Export so HomePage can import and use it
export default Navbar