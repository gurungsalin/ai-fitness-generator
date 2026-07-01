// App.jsx
// This is the ROOT of our React app.
// Think of it as the "frame" that holds everything else.
// Right now it just shows our HomePage.

// We IMPORT our HomePage component so we can use it here
import HomePage from './pages/HomePage'

function App() {
  return (
    // App's job is simple: just render the HomePage
    <HomePage />
  )
}

// Export so main.jsx can use it
export default App