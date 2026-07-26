import { Link } from 'lucide-react'

const SEGMENTS = [
  { key: 'automatedPass', label: 'Automated Pass', color: 'bg-green-400', text: 'text-green-400' },
  { key: 'manualPass', label: 'Manual Pass', color: 'bg-green-200', text: 'text-green-200' },
  { key: 'automatedFail', label: 'Automated Fail', color: 'bg-red-500', text: 'text-red-500' },
  { key: 'manualFail', label: 'Manual Fail', color: 'bg-red-300', text: 'text-red-300' },
  { key: 'notExecuted', label: 'Not Executed', color: 'bg-gray-600', text: 'text-gray-400' },
]

export function FeatureBar({ feature, dateFilter, envFilter }) {
  const filtered = feature.testCases.filter((tc) => {
    const dateMatch = dateFilter === 'All' || tc.runDate === dateFilter
    const envMatch = tc.environment === envFilter
    return dateMatch && envMatch
  })

  const counts = {
    automatedPass: 0,
    manualPass: 0,
    automatedFail: 0,
    manualFail: 0,
    notExecuted: 0,
  }

  filtered.forEach((tc) => {
    if (tc.status === 'Not Executed') {
      counts.notExecuted++
    } else if (tc.type === 'automated' && tc.status === 'Pass') {
      counts.automatedPass++
    } else if (tc.type === 'automated' && tc.status === 'Fail') {
      counts.automatedFail++
    } else if (tc.type === 'manual' && tc.status === 'Pass') {
      counts.manualPass++
    } else if (tc.type === 'manual' && tc.status === 'Fail') {
      counts.manualFail++
    }
  })

  const total = filtered.length

  return (
    <div className="bg-gray-800 rounded-lg border border-gray-700 p-4 space-y-3">
      <div className="flex items-center justify-between">
        <h3 className="font-semibold text-gray-200">
          {feature.name}
          <span className="ml-2 text-sm font-normal text-gray-500">({total})</span>
        </h3>
        <a
          href={feature.pipelineLink}
          target="_blank"
          rel="noopener noreferrer"
          className="text-gray-400 hover:text-blue-400 transition-colors"
          title="Open pipeline"
        >
          <Link size={18} />
        </a>
      </div>

      <div className="h-4 w-full bg-gray-900 rounded-full overflow-hidden flex">
        {SEGMENTS.map((seg) => {
          const count = counts[seg.key]
          const width = total === 0 ? 0 : (count / total) * 100
          if (count === 0) return null
          return (
            <div
              key={seg.key}
              className={`h-full ${seg.color} transition-all duration-300`}
              style={{ width: `${width}%` }}
              title={`${seg.label}: ${count} (${Math.round(width)}%)`}
            />
          )
        })}
        {total === 0 && <div className="h-full w-full bg-gray-700" />}
      </div>

      <div className="flex flex-wrap gap-3 text-xs text-gray-400">
        {SEGMENTS.map((seg) => {
          const count = counts[seg.key]
          if (count === 0) return null
          return (
            <span key={seg.key} className="flex items-center gap-1">
              <span className={`w-2 h-2 rounded-full ${seg.color}`} />
              {seg.label} ({count})
            </span>
          )
        })}
      </div>
    </div>
  )
}
