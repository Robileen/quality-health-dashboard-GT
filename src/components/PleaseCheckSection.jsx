import { Terminal, AlertTriangle, Bug, ExternalLink } from 'lucide-react'

export function PleaseCheckSection({ platformName, features, dateFilter, envFilter }) {
  const failures = features
    .flatMap((feature) =>
      feature.testCases
        .filter((tc) => {
          const dateMatch = dateFilter === 'All' || tc.runDate === dateFilter
          const envMatch = envFilter === 'All' || tc.environment === envFilter
          return dateMatch && envMatch && tc.status === 'Fail'
        })
        .map((tc) => ({ ...tc, featureName: feature.name }))
    )
    .sort((a, b) => a.type.localeCompare(b.type) || a.featureName.localeCompare(b.featureName))

  return (
    <div className="bg-gray-800 rounded-lg border border-gray-700 flex flex-col h-full max-h-[600px]">
      <div className="p-4 border-b border-gray-700 flex items-center gap-2">
        <AlertTriangle className="text-yellow-400" size={18} />
        <h3 className="font-semibold text-gray-200">Please Check</h3>
        <span className="ml-auto text-xs text-gray-500">{failures.length} items</span>
      </div>
      <div className="p-4 overflow-y-auto space-y-3 flex-1">
        {failures.length === 0 && (
          <p className="text-gray-500 text-sm text-center py-4">No failures for selected filters.</p>
        )}
        {failures.map((tc) => (
          <div key={tc.id} className="bg-gray-900/50 rounded border border-gray-700 p-3">
            <div className="flex items-start justify-between gap-2">
              <div>
                <p className="text-sm font-medium text-gray-200">{tc.name}</p>
                <p className="text-xs text-gray-500">{tc.featureName}</p>
              </div>
              <span
                className={`text-[10px] uppercase tracking-wide px-1.5 py-0.5 rounded ${
                  tc.type === 'automated' ? 'bg-red-500/20 text-red-400' : 'bg-orange-500/20 text-orange-400'
                }`}
              >
                {tc.type}
              </span>
            </div>

            {tc.type === 'automated' && (
              <div className="mt-2 space-y-1">
                <p className="text-xs text-gray-400 flex items-start gap-1.5">
                  <Terminal size={12} className="mt-0.5 shrink-0" />
                  {tc.triageReason || 'No triage reason recorded'}
                </p>
                {tc.pipelineOutputLink && (
                  <a
                    href={tc.pipelineOutputLink}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1 text-xs text-blue-400 hover:text-blue-300"
                  >
                    Pipeline output
                    <ExternalLink size={10} />
                  </a>
                )}
              </div>
            )}

            {tc.type === 'manual' && (
              <div className="mt-2 space-y-1">
                <p className="text-xs text-gray-400 flex items-center gap-1.5">
                  <Bug size={12} />
                  {tc.bugTicket ? `Bug: ${tc.bugTicket}` : 'No bug linked'}
                </p>
                {tc.rca && <p className="text-xs text-gray-500">RCA: {tc.rca}</p>}
                {tc.bugUrl && (
                  <a
                    href={tc.bugUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1 text-xs text-blue-400 hover:text-blue-300"
                  >
                    Open Jira / RCA
                    <ExternalLink size={10} />
                  </a>
                )}
              </div>
            )}
          </div>
        ))}
      </div>
    </div>
  )
}
