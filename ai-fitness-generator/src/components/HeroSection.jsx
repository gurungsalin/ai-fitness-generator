// HeroSection.jsx
// The big bold section users see first when they land on our site.
// Its job: immediately communicate what this app does.

function HeroSection() {
  return (
    // OUTER WRAPPER
    // relative = allows us to position child elements absolutely inside it
    // overflow-hidden = hides anything that spills outside this box
    // py-20 md:py-32 = padding top/bottom (bigger on desktop)
    // px-6 = padding left and right
    <section className="relative overflow-hidden py-20 md:py-32 px-6">

      {/* ---- BACKGROUND DECORATIONS ---- */}
      {/* These are blurry glowing circles behind the content */}
      {/* They give a modern "glow" effect to the dark background */}

      {/* Top-left glow blob */}
      {/* absolute = positioned relative to the parent section */}
      {/* -top-40 -left-40 = moved UP and LEFT, partially off-screen */}
      {/* w-96 h-96 = 384px wide and tall */}
      {/* bg-emerald-500/20 = green at 20% opacity */}
      {/* rounded-full = perfect circle */}
      {/* blur-3xl = extremely blurry (creates the glow effect) */}
      {/* pointer-events-none = mouse clicks pass through this element */}
      <div className="
        absolute -top-40 -left-40
        w-96 h-96
        bg-emerald-500/20
        rounded-full
        blur-3xl
        pointer-events-none
      "/>

      {/* Bottom-right glow blob */}
      <div className="
        absolute -bottom-40 -right-40
        w-96 h-96
        bg-blue-500/20
        rounded-full
        blur-3xl
        pointer-events-none
      "/>

      {/* Center glow (subtle, behind the headline) */}
      <div className="
        absolute top-1/2 left-1/2
        -translate-x-1/2 -translate-y-1/2
        w-[600px] h-[300px]
        bg-emerald-500/5
        rounded-full
        blur-3xl
        pointer-events-none
      "/>

      {/* ---- MAIN CONTENT ---- */}
      {/* relative = sits ON TOP of the background decorations */}
      {/* z-10 = stacking order, makes sure content is above the blobs */}
      {/* max-w-4xl = content max width 896px */}
      {/* mx-auto = center horizontally */}
      {/* text-center = center all text */}
      <div className="relative z-10 max-w-4xl mx-auto text-center">

        {/* TOP BADGE */}
        {/* A small pill label above the headline */}
        <div className="inline-flex items-center gap-2 mb-6">
          <span className="
            text-xs font-semibold
            text-emerald-400
            bg-emerald-400/10
            border border-emerald-400/20
            px-4 py-1.5
            rounded-full
            tracking-widest
            uppercase
          ">
          ✦ SMART FITNESS
          </span>
        </div>

        {/* MAIN HEADLINE */}
        {/* This is the biggest text on the page */}
        {/* text-4xl on mobile, text-6xl on medium, text-7xl on large screens */}
        {/* font-extrabold = very thick font weight */}
        {/* leading-tight = tighter line height between lines */}
        <h1 className="
          text-4xl md:text-6xl lg:text-7xl
          font-extrabold
          leading-tight
          text-white
          mb-6
        ">
          Your Personal{' '}
          {/* This span makes "AI Trainer" a gradient color */}
          {/* bg-gradient-to-r = gradient going left to right */}
          {/* from-emerald-400 to-blue-400 = green to blue */}
          {/* bg-clip-text = clips the gradient to the text shape */}
          {/* text-transparent = hides the background BEHIND the text */}
          {/* Together these make gradient-colored text */}
          <span className="
            bg-gradient-to-r from-emerald-400 to-blue-400
            bg-clip-text text-transparent
          ">
            AI Trainer
          </span>
          <br />
          Awaits You
        </h1>

        {/* SUBHEADLINE */}
        {/* Explains what the app does in plain language */}
        {/* text-lg md:text-xl = slightly larger on desktop */}
        {/* text-gray-400 = muted gray */}
        {/* max-w-2xl mx-auto = narrower than headline for readability */}
        <p className="
          text-lg md:text-xl
          text-gray-400
          max-w-2xl mx-auto
          mb-10
          leading-relaxed
        ">
          Tell us your fitness goal and available equipment.
          Our AI instantly creates two personalized workout routines —
          complete with warm-up, exercises, reps, and cooldown.
        </p>

        {/* STATS ROW */}
        {/* Three small stats displayed side by side */}
        {/* flex = side by side layout */}
        {/* flex-wrap = wraps to next line on small screens */}
        {/* justify-center = centers them */}
        {/* gap-8 = space between each stat */}
        <div className="flex flex-wrap justify-center gap-8 mb-12">

          {/* Individual stat item */}
          {/* flex flex-col = stacks number and label vertically */}
          {/* items-center = centers them */}
          <div className="flex flex-col items-center">
            <span className="text-2xl font-bold text-white">2</span>
            <span className="text-xs text-gray-500 uppercase tracking-widest mt-1">
              Routines Generated
            </span>
          </div>

          {/* Vertical divider line between stats */}
          <div className="w-px bg-gray-700 self-stretch hidden md:block" />

          <div className="flex flex-col items-center">
            <span className="text-2xl font-bold text-white">AI</span>
            <span className="text-xs text-gray-500 uppercase tracking-widest mt-1">
              Personalized
            </span>
          </div>

          <div className="w-px bg-gray-700 self-stretch hidden md:block" />

          <div className="flex flex-col items-center">
            <span className="text-2xl font-bold text-white">∞</span>
            <span className="text-xs text-gray-500 uppercase tracking-widest mt-1">
              Goal Combinations
            </span>
          </div>

        </div>

        {/* SCROLL INDICATOR */}
        {/* A subtle hint to scroll down */}
        <div className="flex flex-col items-center gap-2 text-gray-600">
          <span className="text-xs uppercase tracking-widest">
            Select your goal below
          </span>
          {/* Animated bouncing arrow */}
          {/* animate-bounce = Tailwind built-in bounce animation */}
          <div className="animate-bounce text-emerald-500 text-xl">↓</div>
        </div>

      </div>
    </section>
  )
}

export default HeroSection