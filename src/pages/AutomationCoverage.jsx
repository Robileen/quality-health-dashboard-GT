import { useMemo, useState } from 'react'
import { CheckCircle2, Circle, XCircle, BarChart3, Filter } from 'lucide-react'
import sampleData from '../data/sampleData.json'
import { NightlyRegression } from '../components/NightlyRegression'

const STATUS_STYLES = {
  Automated: { color: 'text-green-400', bg: 'bg-green-400', icon: CheckCircle2, label: 'Automated' },
  Manual: { color: 'text-yellow-400', bg: 'bg-yellow-400', icon: Circle, label: 'Manual' },
  'Not Covered': { color: 'text-red-400', bg: 'bg-red-400', icon: XCircle, label: 'Not Covered' },
}

export function AutomationCoverage() {
  const [coverageFilter, setCoverageFilter] = useState('All')
  const [releaseFilter, setReleaseFilter] = useState('All')

  const epics = sampleData.testCases?.epics || []

  const allReleases = useMemo(() => {
    const releases = new Set()
    epics.forEach((epic) => {
      epic.testCases.forEach((tc) => {
        if (tc.release) releases.add(tc.release)
      })
    })
    return ['All', ...Array.from(releases).sort()]
  }, [epics])

  const filteredEpics = useMemo(() => {
    let result = epics.map((epic) => ({
      ...epic,
      testCases: releaseFilter === 'All'
        ? epic.testCases
        : epic.testCases.filter((tc) => tc.release === releaseFilter),
    }))

    result = result.filter((epic) => epic.testCases.length > 0)

    result = result.map((epic) => {
      const total = epic.testCases.length
      const automated = epic.testCases.filter((tc) => tc.status === 'Automated').length
      const coverage = total === 0 ? 0 : Math.round((automated / total) * 100)
      return { ...epic, total, automated, coverage }
    })

    if (coverageFilter !== 'All') {
      result = result.filter((epic) => {
        if (coverageFilter === 'High') return epic.coverage >= 70
        if (coverageFilter === 'Medium') return epic.coverage >= 40 && epic.coverage < 70
        if (coverageFilter === 'Low') return epic.coverage < 40
        return true
      })
    }

    return result
  }, [epics, releaseFilter, coverageFilter])

  const filteredTestCases = useMemo(() => {
    return filteredEpics.flatMap((e) => e.testCases)
  }, [filteredEpics])

  const totals = useMemo(() => {
    const total = filteredTestCases.length
    const automated = filteredTestCases.filter((tc) => tc.status === 'Automated').length
    const coverage = total === 0 ? 0 : Math.round((automated / total) * 100)
    const manualCount = filteredTestCases.filter((tc) => tc.status === 'Manual').length
    const notCoveredCount = filteredTestCases.filter((tc) => tc.status === 'Not Covered').length
    return { total, automated, coverage, manualCount, notCoveredCount }
  }, [filteredTestCases])

  return (
    <div className="p-6">
      <div className="max-w-7xl mx-auto">
        <header className="mb-8">
          <h1 className="text-3xl font-bold text-gray-100 mb-2 flex items-center gap-3">
            <BarChart3 className="text-blue-400" size={32} />
            Automation Coverage
          </h1>
          <p className="text-gray-400">
            Test case automation coverage grouped by Epic
          </p>
        </header>

        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-8">
          <SummaryCard value={totals.total} label="Total Test Cases" color="text-blue-400" />
          <SummaryCard value={totals.automated} label="Automated" color="text-green-400" />
          <SummaryCard value={`${totals.coverage}%`} label="Coverage" color="text-purple-400" />
          <SummaryCard value={totals.notCoveredCount} label="Not Covered" color="text-red-400" />
        </div>

        <div className="flex flex-wrap items-center gap-4 mb-6">
          <div className="flex items-center gap-3">
            <Filter size={18} className="text-gray-400" />
            <label className="text-sm text-gray-400">Coverage</label>
            <select
              value={coverageFilter}
              onChange={(e) => setCoverageFilter(e.target.value)}
              className="bg-gray-800 border border-gray-700 text-gray-200 rounded px-3 py-2 pr-8 appearance-none focus:outline-none focus:ring-2 focus:ring-blue-500"
            >
              <option value="All">All</option>
              <option value="High">High (≥70%)</option>
              <option value="Medium">Medium (40-69%)</option>
              <option value="Low">Low (&lt;40%)</option>
            </select>
          </div>

          <div className="flex items-center gap-3">
            <label className="text-sm text-gray-400">Release</label>
            <select
              value={releaseFilter}
              onChange={(e) => setReleaseFilter(e.target.value)}
              className="bg-gray-800 border border-gray-700 text-gray-200 rounded px-3 py-2 pr-8 appearance-none focus:outline-none focus:ring-2 focus:ring-blue-500"
            >
              {allReleases.map((release) => (
                <option key={release} value={release}>
                  {release}
                </option>
              ))}
            </select>
          </div>
        </div>

        <div className="bg-gray-800 rounded-lg border border-gray-700 mb-8">
          <div className="p-4 border-b border-gray-700">
            <h2 className="text-lg font-semibold text-gray-200">Epic Coverage</h2>
          </div>
          <div className="p-4 space-y-6">
            {filteredEpics.map((epic) => {
              const manual = epic.testCases.filter((tc) => tc.status === 'Manual').length
              const notCovered = epic.testCases.filter((tc) => tc.status === 'Not Covered').length

              return (
                <div key={epic.id} className="space-y-2">
                  <div className="flex items-center justify-between">
                    <h3 className="text-md font-semibold text-gray-200">{epic.name}</h3>
                    <span className="text-sm text-gray-400">
                      {epic.automated} / {epic.total} automated ({epic.coverage}%)
                    </span>
                  </div>
                  <div className="h-4 w-full bg-gray-700 rounded-full overflow-hidden flex">
                    <div
                      className="h-full bg-green-500"
                      style={{ width: `${(epic.automated / epic.total) * 100}%` }}
                    />
                    <div
                      className="h-full bg-yellow-500"
                      style={{ width: `${(manual / epic.total) * 100}%` }}
                    />
                    <div
                      className="h-full bg-red-500"
                      style={{ width: `${(notCovered / epic.total) * 100}%` }}
                    />
                  </div>
                  <div className="flex gap-4 text-xs text-gray-400">
                    <span className="flex items-center gap-1">
                      <span className="w-2 h-2 rounded-full bg-green-500" />
                      Automated ({epic.automated})
                    </span>
                    <span className="flex items-center gap-1">
                      <span className="w-2 h-2 rounded-full bg-yellow-500" />
                      Manual ({manual})
                    </span>
                    <span className="flex items-center gap-1">
                      <span className="w-2 h-2 rounded-full bg-red-500" />
                      Not Covered ({notCovered})
                    </span>
                  </div>
                </div>
              )
            })}

            {filteredEpics.length === 0 && (
              <p className="text-gray-500 text-center py-4">No epics match the selected filter.</p>
            )}
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {filteredEpics.map((epic) => (
            <div key={epic.id} className="bg-gray-800 rounded-lg border border-gray-700">
              <div className="p-4 border-b border-gray-700">
                <h3 className="font-semibold text-gray-200">{epic.name}</h3>
              </div>
              <div className="p-4 space-y-2">
                {epic.testCases.map((tc) => {
                  const style = STATUS_STYLES[tc.status]
                  const Icon = style.icon
                  return (
                    <div
                      key={tc.id}
                      className="flex items-center justify-between py-2 px-3 rounded hover:bg-gray-700/50"
                    >
                      <span className="text-sm text-gray-300">{tc.name}</span>
                      <span className={`flex items-center gap-1.5 text-xs ${style.color}`}>
                        <Icon size={14} />
                        {style.label}
                      </span>
                    </div>
                  )
                })}
              </div>
            </div>
          ))}
        </div>

        <div className="mt-12">
          <h2 className="text-2xl font-bold text-gray-100 mb-4">Nightly Regression Runs</h2>
          <NightlyRegression
            runs={sampleData.nightlyRuns?.runs || []}
            failureCategories={sampleData.nightlyRuns?.failureCategories || []}
          />
        </div>
      </div>
    </div>
  )
}

function SummaryCard({ value, label, color }) {
  return (
    <div className="bg-gray-800 rounded-lg p-4 border border-gray-700">
      <div className={`text-3xl font-bold ${color}`}>{value}</div>
      <div className="text-sm text-gray-400 mt-1">{label}</div>
    </div>
  )
}
