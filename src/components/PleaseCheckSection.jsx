import { Terminal, AlertTriangle, Bug, ExternalLink, Activity } from 'lucide-react'

const RCA_REASONS = [
  {
    parent: 'Environment & Infrastructure Issues',
    broad: ['infrastructure', 'environment', 'network', 'connection', 'timeout', 'service', 'memory', 'cpu', 'disk', 'resource', 'driver', 'browser', 'deploy', 'artifact', 'upload'],
    subTypes: [
      { name: 'Network Timeouts', keywords: ['timeout', 'timed out', 'gateway timeout', 'request timeout', '504', '408', 'connectexception'] },
      { name: 'Missing Dependencies', keywords: ['connection refused', 'could not resolve', 'service unavailable', '503', 'dependency', 'downstream', 'rate limit', 'not deployed'] },
      { name: 'Resource Exhaustion', keywords: ['outofmemory', 'heap limit', 'exit code 137', 'oom', 'memory', 'cpu', 'disk'] },
    ],
  },
  {
    parent: 'Test Flakiness & Timing Issues',
    broad: ['flaky', 'timing', 'locator', 'element', 'visible', 'stale', 'race', 'animation', 'render', 'async', 'intermittent', 'ui'],
    subTypes: [
      { name: 'Element Not Found / Delayed Render', keywords: ['locator', 'no such element', 'waiting for visibility', 'element not found', 'not visible', 'delayed render'] },
      { name: 'Race Conditions', keywords: ['race', 'intermittent', 'async', 'animation', 'callback', 'promise', 'out of order'] },
      { name: 'Stale Element References', keywords: ['stale element', 'no longer attached', 'detached'] },
    ],
  },
  {
    parent: 'Application & Data Errors',
    broad: ['data', 'duplicate', 'constraint', 'nullpointer', 'server', '500', 'stack', 'unauthorized', 'forbidden', 'token', 'session', 'auth', 'sso', 'permission', 'mismatch', 'expected', 'actual', 'application'],
    subTypes: [
      { name: 'Bad or Expired Test Data', keywords: ['data', 'duplicate key', 'constraint', 'entity', 'corrupt', 'seed', 'test data', 'stale'] },
      { name: 'Server-Side Defects', keywords: ['500', 'internal server error', 'stack trace', 'indexoutofbounds', 'nullpointer', 'mismatch', 'expected', 'actual'] },
      { name: 'Authentication & Authorization Failure', keywords: ['unauthorized', 'forbidden', 'token expired', 'invalid signature', '401', '403', 'session', 'auth', 'sso', 'permission'] },
    ],
  },
]

function getRcaFromTriage(triageReason) {
  if (!triageReason) return 'Unknown'
  const lower = triageReason.toLowerCase()
  for (const reason of RCA_REASONS) {
    for (const sub of reason.subTypes) {
      if (sub.keywords.some((keyword) => lower.includes(keyword.toLowerCase()))) {
        return `${reason.parent} — ${sub.name}`
      }
    }
    if (reason.broad.some((keyword) => lower.includes(keyword.toLowerCase()))) {
      return reason.parent
    }
  }
  return 'Unknown'
}

export function PleaseCheckSection({ platformName, features, dateFilter, envFilter }) {
  const failures = features
    .flatMap((feature) =>
      feature.testCases
        .filter((tc) => {
          const dateMatch = tc.runDate === dateFilter
          const envMatch = tc.environment === envFilter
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
        {failures.map((tc) => {
          const rcaReason = tc.type === 'automated' ? getRcaFromTriage(tc.triageReason) : tc.rca || 'Unknown'

          return (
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

              <div className="mt-2 space-y-1">
                <p className="text-xs text-gray-300 flex items-start gap-1.5">
                  <Activity size={12} className="mt-0.5 shrink-0" />
                  RCA reason: {rcaReason}
                </p>

                {tc.type === 'automated' && (
                  <>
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
                  </>
                )}

                {tc.type === 'manual' && (
                  <>
                    <p className="text-xs text-gray-400 flex items-center gap-1.5">
                      <Bug size={12} />
                      {tc.bugTicket ? `Bug: ${tc.bugTicket}` : 'No bug linked'}
                    </p>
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
                  </>
                )}
              </div>
            </div>
          )
        })}
      </div>
    </div>
  )
}
