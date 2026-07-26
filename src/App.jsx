import { useState, useMemo, useEffect } from 'react'
import { SummaryCards } from './components/SummaryCards'
import { RcaLegend } from './components/RcaLegend'
import { EpicRow } from './components/EpicRow'
import { BugDetailModal } from './components/BugDetailModal'
import { EnvironmentFilter } from './components/EnvironmentFilter'
import { AffectedVersionFilter } from './components/AffectedVersionFilter'
import { PrioritySort, sortBugs } from './components/PrioritySort'
import { TileTooltip } from './components/TileTooltip'
import sampleData from './data/sampleData.json'

const environmentOptions = [...new Set(sampleData.bugs.map((bug) => bug.environment))]
const defaultEnvironment = environmentOptions[0]
const defaultAffectedVersion =
  (sampleData.bugs.find((bug) => bug.environment === defaultEnvironment) || {}).affectedVersion || ''

function App() {
  const [environmentFilter, setEnvironmentFilter] = useState(defaultEnvironment)
  const [affectedVersionFilter, setAffectedVersionFilter] = useState(defaultAffectedVersion)
  const [sortBy, setSortBy] = useState('default')
  const [selectedBug, setSelectedBug] = useState(null)
  const [hoveredBug, setHoveredBug] = useState(null)
  const [tooltipPosition, setTooltipPosition] = useState({ x: 0, y: 0 })

  const affectedVersionOptions = useMemo(() => {
    return [
      ...new Set(
        sampleData.bugs
          .filter((bug) => bug.environment === environmentFilter)
          .map((bug) => bug.affectedVersion)
      ),
    ]
  }, [environmentFilter])

  useEffect(() => {
    if (
      affectedVersionOptions.length > 0 &&
      !affectedVersionOptions.includes(affectedVersionFilter)
    ) {
      setAffectedVersionFilter(affectedVersionOptions[0])
    }
  }, [affectedVersionFilter, affectedVersionOptions, environmentFilter])

  const filteredBugs = useMemo(() => {
    const bugs = sampleData.bugs.filter(
      bug => bug.environment === environmentFilter && bug.affectedVersion === affectedVersionFilter
    )
    
    return sortBugs(bugs, sortBy)
  }, [environmentFilter, affectedVersionFilter, sortBy])

  const epics = useMemo(() => {
    return [...new Set(filteredBugs.map(bug => bug.epic))]
  }, [filteredBugs])

  const handleTileHover = (bug) => {
    setHoveredBug(bug)
    if (bug) {
      setTooltipPosition({ x: event.clientX, y: event.clientY })
    }
  }

  const handleTileClick = (bug) => {
    setSelectedBug(bug)
  }

  return (
    <div className="p-6">
      <div className="max-w-7xl mx-auto">
        <header className="mb-8">
          <h1 className="text-3xl font-bold text-gray-100 mb-2">
            🧩 Quality Health Dashboard
          </h1>
          <p className="text-gray-400">Interactive Root Cause Analysis (RCA) Heatmap for Software Quality</p>
        </header>

        <div className="flex items-center gap-4 mb-6 flex-wrap">
          <EnvironmentFilter
            value={environmentFilter}
            onChange={setEnvironmentFilter}
            options={environmentOptions}
          />
          <AffectedVersionFilter
            value={affectedVersionFilter}
            onChange={setAffectedVersionFilter}
            options={affectedVersionOptions}
          />
          <PrioritySort
            value={sortBy}
            onChange={setSortBy}
          />
        </div>

        <SummaryCards bugs={filteredBugs} />

        <RcaLegend />

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          <div className="bg-gray-800 rounded-lg p-6 border border-gray-700">
            <h2 className="text-xl font-semibold text-green-400 mb-6">🔴 OPEN Bugs</h2>
            
            {epics.map((epic) => (
              <EpicRow
                key={epic}
                epic={epic}
                bugs={filteredBugs.filter(b => b.status === 'Open')}
                hoveredBug={hoveredBug}
                onTileHover={handleTileHover}
                onTileClick={handleTileClick}
              />
            ))}

            {filteredBugs.filter(b => b.status === 'Open').length === 0 && (
              <p className="text-gray-500 text-center py-8">
                No open bugs found.
              </p>
            )}
          </div>

          <div className="bg-gray-800 rounded-lg p-6 border border-gray-700">
            <h2 className="text-xl font-semibold text-gray-500 mb-6">✅ CLOSED Defects</h2>
            
            {epics.map((epic) => (
              <EpicRow
                key={epic}
                epic={epic}
                bugs={filteredBugs.filter(b => b.status === 'Closed')}
                hoveredBug={hoveredBug}
                onTileHover={handleTileHover}
                onTileClick={handleTileClick}
              />
            ))}

            {filteredBugs.filter(b => b.status === 'Closed').length === 0 && (
              <p className="text-gray-500 text-center py-8">
                No closed defects found.
              </p>
            )}
          </div>
        </div>

        <BugDetailModal
          bug={selectedBug}
          onClose={() => setSelectedBug(null)}
        />

        {hoveredBug && (
          <TileTooltip
            bug={hoveredBug}
            position={tooltipPosition}
          />
        )}
      </div>
    </div>
  )
}

export default App
