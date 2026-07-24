import { useState, useEffect } from 'react'
import App from './App'
import { AutomationCoverage } from './pages/AutomationCoverage.jsx'

function Router() {
  const [path, setPath] = useState(() => window.location.pathname)

  useEffect(() => {
    const handlePopState = () => setPath(window.location.pathname)
    window.addEventListener('popstate', handlePopState)
    return () => window.removeEventListener('popstate', handlePopState)
  }, [])

  const navigate = (newPath) => {
    window.history.pushState({}, '', newPath)
    setPath(newPath)
  }

  const isActive = (target) => path === target

  return (
    <div className="min-h-screen bg-gray-900 text-gray-100">
      <nav className="bg-gray-800 border-b border-gray-700">
        <div className="max-w-7xl mx-auto px-6 py-3 flex items-center gap-6">
          <span className="font-bold text-lg">Quality Dashboard</span>
          <button
            onClick={() => navigate('/quality-health-dashboard')}
            className={`px-3 py-1.5 rounded text-sm transition-colors ${
              isActive('/quality-health-dashboard')
                ? 'bg-blue-600 text-white'
                : 'text-gray-300 hover:bg-gray-700 hover:text-white'
            }`}
          >
            Quality Health
          </button>
          <button
            onClick={() => navigate('/automation-coverage')}
            className={`px-3 py-1.5 rounded text-sm transition-colors ${
              isActive('/automation-coverage')
                ? 'bg-blue-600 text-white'
                : 'text-gray-300 hover:bg-gray-700 hover:text-white'
            }`}
          >
            Automation Coverage
          </button>
        </div>
      </nav>

      {path === '/automation-coverage' ? <AutomationCoverage /> : <App />}
    </div>
  )
}

export default Router
