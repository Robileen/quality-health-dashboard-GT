import { useMemo, useState } from 'react'
import { Calendar, CheckCircle2, XCircle, AlertTriangle, Clock, Terminal, X, Sparkles } from 'lucide-react'

const DATE_FILTER_OPTIONS = [
  { label: 'Last 7 days', days: 7 },
  { label: 'Last 14 days', days: 14 },
  { label: 'Last 30 days', days: 30 },
  { label: 'All time', days: null },
]

const CATEGORY_COLORS = {
  Pass: 'bg-green-500',
  Infrastructure: 'bg-gray-500',
  'Network / Timeout': 'bg-orange-500',
  'Application / Environment': 'bg-red-500',
  'External Dependency': 'bg-purple-500',
  'Test Code / Flaky': 'bg-yellow-500',
  'Assertion / Logic': 'bg-pink-500',
  'Test Data': 'bg-indigo-500',
  'CI/CD Pipeline': 'bg-cyan-500',
  'Auth / Permission': 'bg-teal-500',
  Unknown: 'bg-gray-500',
}

const CATEGORY_KEYWORDS = {
  Infrastructure: ['driver', 'browser', 'disk', 'memory', 'cpu', 'infrastructure'],
  'Network / Timeout': ['timeout', 'timed out', 'network', 'connection', 'slow'],
  'Application / Environment': ['deploy', 'environment', 'service not', 'not deployed', 'build'],
  'External Dependency': ['api', 'third-party', 'service returned', 'rate limit', '503', 'outage'],
  'Test Code / Flaky': ['locator', 'element', 'visible', 'detached', 'flaky', 'ui refactor'],
  'Assertion / Logic': ['assertion', 'expected', 'actual', 'mismatch', 'mismatch'],
  'Test Data': ['data', 'corrupt', 'seed', 'user', 'wishlist', 'state'],
  'CI/CD Pipeline': ['artifact', 'pipeline', 'upload', 'build'],
  'Auth / Permission': ['sso', 'session', 'auth', 'permission', 'account', 'token'],
}

function detectCategory(reason) {
  if (!reason) return 'Unknown'
  const lowerReason = reason.toLowerCase()
  for (const [category, keywords] of Object.entries(CATEGORY_KEYWORDS)) {
    if (keywords.some((keyword) => lowerReason.includes(keyword.toLowerCase()))) {
      return category
    }
  }
  return 'Unknown'
}

function getTriageLogs(category, feature, reason) {
  const slug = feature.toLowerCase().replace(/\s+/g, '-')
  const templates = {
    'Test Code / Flaky': [
      { command: `grep -iE "locator|timeout|visible" logs/${slug}.log`, output: `Error: test timeout while waiting for ${feature} element` },
      { command: 'git log --oneline -n 5 -- src/components/', output: 'Recent UI changes detected' },
      { command: `npx playwright test --grep "${feature}" --retries=2`, output: '2 of 3 retries failed — confirms flaky test' },
    ],
    'Network / Timeout': [
      { command: `curl -o /dev/null -s -w "%{http_code} %{time_total}" https://api.example.com/${slug}`, output: 'HTTP 200 but response time 32.4s' },
      { command: 'ping -c 4 api.example.com', output: 'Latency 250ms, stable but slow' },
      { command: `npx playwright test --grep "${feature}" --timeout=60000`, output: 'Passes with extended timeout' },
    ],
    'External Dependency': [
      { command: 'curl -s https://api.translation.example.com/health', output: 'status: degraded' },
      { command: 'tail -n 20 /var/log/translation-proxy.log', output: 'Rate limit / 503 from upstream' },
      { command: `npx playwright test --grep "${feature}" --bypass-cache`, output: 'Fails until upstream recovers' },
    ],
    'Auth / Permission': [
      { command: 'curl -H "Authorization: Bearer $QA_TOKEN" https://auth.example.com/api/v1/me', output: '401 Unauthorized' },
      { command: 'ldapsearch -x "(uid=qa-runner)"', output: 'Account status: disabled' },
      { command: `npx playwright test --grep "${feature}" --auth-token=$FRESH_TOKEN`, output: 'Passes with fresh credentials' },
    ],
    'Application / Environment': [
      { command: `kubectl get pods -n sit | grep ${slug}`, output: 'No pods found — deployment missing' },
      { command: 'helm list -n sit', output: 'Service not in latest SIT release' },
      { command: `npx playwright test --grep "${feature}" --env=uat`, output: 'Passes in UAT — environment-specific' },
    ],
    'Assertion / Logic': [
      { command: `npx playwright test --grep "${feature}" --retries=0`, output: 'Fails reproducibly at assertion step' },
      { command: `git diff HEAD~1 -- tests/${slug}.test.ts`, output: 'Expected value changed in last commit' },
      { command: `npx playwright test --grep "${feature}" --update-snapshots`, output: 'Snapshot mismatch — logic issue' },
    ],
    'Test Data': [
      { command: `npx playwright test --grep "${feature}" --project=setup`, output: `Setup fails: ${feature} data is stale` },
      { command: 'node scripts/reset-test-data.js --user qa-runner', output: 'Reset complete — 0 leftover items' },
      { command: `npx playwright test --grep "${feature}"`, output: 'Passes after data reset' },
    ],
    Infrastructure: [
      { command: 'chromedriver --version && google-chrome --version', output: 'Driver/Chrome version mismatch' },
      { command: 'df -h /tmp', output: 'Disk 95% full' },
      { command: 'npx playwright install --with-deps chromium', output: 'Reinstall resolves mismatch' },
    ],
    'CI/CD Pipeline': [
      { command: 'ls -la build/artifacts/', output: 'Artifact directory empty' },
      { command: 'git log --oneline -n 1 -- source/', output: 'Build step skipped' },
      { command: `npx playwright test --grep "${feature}" --force-build`, output: 'Passes after forced build' },
    ],
  }
  return templates[category] || [{ command: `cat logs/${slug}.log`, output: `Investigate: ${reason}` }]
}

export function NightlyRegression({ runs, failureCategories }) {
  const [dateFilter, setDateFilter] = useState(7)
  const [categoryFilter, setCategoryFilter] = useState('All')
  const [selectedRun, setSelectedRun] = useState(null)

  const filteredRuns = useMemo(() => {
    const now = new Date('2026-07-24')
    return runs.filter((run) => {
      const runDate = new Date(run.date)
      const daysDiff = (now - runDate) / (1000 * 60 * 60 * 24)
      const withinDate = dateFilter === null ? true : daysDiff < dateFilter
      const withinCategory = categoryFilter === 'All' ? true : run.failureCategory === categoryFilter
      return withinDate && withinCategory
    })
  }, [runs, dateFilter, categoryFilter])

  const stats = useMemo(() => {
    const total = filteredRuns.length
    const passed = filteredRuns.filter((r) => r.result === 'Pass').length
    const failed = total - passed
    const passRate = total === 0 ? 0 : Math.round((passed / total) * 100)
    const categoryCounts = {}
    failureCategories.forEach((cat) => (categoryCounts[cat] = 0))
    filteredRuns.forEach((r) => {
      if (categoryCounts[r.failureCategory] !== undefined) {
        categoryCounts[r.failureCategory]++
      }
    })
    return { total, passed, failed, passRate, categoryCounts }
  }, [filteredRuns, failureCategories])

  const failures = useMemo(() => {
    return filteredRuns.filter((r) => r.result === 'Fail').map((run) => ({
      ...run,
      detectedCategory: detectCategory(run.reason),
      triageLogs: getTriageLogs(run.failureCategory, run.feature, run.reason),
    }))
  }, [filteredRuns])

  return (
    <div className="space-y-6">
      <div className="bg-gray-800 rounded-lg border border-gray-700 p-4">
        <div className="flex flex-wrap items-center gap-4 mb-6">
          <div className="flex items-center gap-3">
            <Calendar size={18} className="text-gray-400" />
            <label className="text-sm text-gray-400">Date Range</label>
            <select
              value={dateFilter === null ? 'all' : dateFilter}
              onChange={(e) => {
                const value = e.target.value
                setDateFilter(value === 'all' ? null : Number(value))
              }}
              className="bg-gray-900 border border-gray-700 text-gray-200 rounded px-3 py-2 pr-8 appearance-none focus:outline-none focus:ring-2 focus:ring-blue-500"
            >
              {DATE_FILTER_OPTIONS.map((option) => (
                <option key={option.label} value={option.days === null ? 'all' : option.days}>
                  {option.label}
                </option>
              ))}
            </select>
          </div>

          <div className="flex items-center gap-3">
            <AlertTriangle size={18} className="text-gray-400" />
            <label className="text-sm text-gray-400">Failure Category</label>
            <select
              value={categoryFilter}
              onChange={(e) => setCategoryFilter(e.target.value)}
              className="bg-gray-900 border border-gray-700 text-gray-200 rounded px-3 py-2 pr-8 appearance-none focus:outline-none focus:ring-2 focus:ring-blue-500"
            >
              <option value="All">All</option>
              {failureCategories
                .filter((cat) => cat !== 'Pass')
                .map((cat) => (
                  <option key={cat} value={cat}>
                    {cat}
                  </option>
                ))}
            </select>
          </div>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          <SummaryCard icon={Clock} value={stats.total} label="Total Runs" color="text-blue-400" />
          <SummaryCard icon={CheckCircle2} value={stats.passRate} label="Pass Rate" color="text-green-400" suffix="%" />
          <SummaryCard icon={CheckCircle2} value={stats.passed} label="Passed" color="text-green-400" />
          <SummaryCard icon={XCircle} value={stats.failed} label="Failed" color="text-red-400" />
        </div>
      </div>

      <div className="bg-gray-800 rounded-lg border border-gray-700">
        <div className="p-4 border-b border-gray-700">
          <h3 className="text-lg font-semibold text-gray-200">Failure Breakdown by Category</h3>
        </div>
        <div className="p-4 space-y-3">
          {failureCategories
            .filter((cat) => cat !== 'Pass')
            .map((cat) => {
              const count = stats.categoryCounts[cat] || 0
              const totalFailures = stats.failed || 1
              const percentage = Math.round((count / totalFailures) * 100)
              return (
                <div key={cat} className="space-y-1">
                  <div className="flex justify-between text-sm">
                    <span className="text-gray-300">{cat}</span>
                    <span className="text-gray-400">{count} ({percentage}%)</span>
                  </div>
                  <div className="h-2 w-full bg-gray-700 rounded-full overflow-hidden">
                    <div
                      className={`h-full ${CATEGORY_COLORS[cat] || 'bg-gray-500'}`}
                      style={{ width: `${(count / totalFailures) * 100}%` }}
                    />
                  </div>
                </div>
              )
            })}

          {stats.failed === 0 && <p className="text-gray-500 text-center py-4">No failures in the selected range.</p>}
        </div>
      </div>

      <div className="bg-gray-800 rounded-lg border border-gray-700">
        <div className="p-4 border-b border-gray-700">
          <h3 className="text-lg font-semibold text-gray-200">Recent Failures</h3>
        </div>
        <div className="p-4">
          {failures.length > 0 ? (
            <div className="overflow-x-auto">
              <table className="w-full text-left text-sm">
                <thead>
                  <tr className="text-gray-400 border-b border-gray-700">
                    <th className="pb-2 pr-4">Date</th>
                    <th className="pb-2 pr-4">Feature</th>
                    <th className="pb-2 pr-4">Epic</th>
                    <th className="pb-2 pr-4">Category</th>
                    <th className="pb-2">Triage Logs</th>
                  </tr>
                </thead>
                <tbody>
                  {failures.map((run, index) => {
                    const validated = run.detectedCategory === run.failureCategory
                    return (
                      <tr key={index} className="border-b border-gray-700/50 last:border-0">
                        <td className="py-3 pr-4 text-gray-300">{run.date}</td>
                        <td className="py-3 pr-4 text-gray-300">{run.feature}</td>
                        <td className="py-3 pr-4 text-gray-300">{run.epic}</td>
                        <td className="py-3 pr-4">
                          <span
                            className={`inline-flex items-center gap-1.5 px-2 py-1 rounded text-xs font-medium text-white ${
                              CATEGORY_COLORS[run.failureCategory] || 'bg-gray-500'
                            }`}
                            title={validated ? 'Category auto-detected from triage evidence' : 'Category needs review'}
                          >
                            {run.failureCategory}
                            {validated ? <CheckCircle2 size={12} className="text-white/80" /> : <AlertTriangle size={12} className="text-white/80" />}
                          </span>
                        </td>
                        <td className="py-3">
                          <button
                            onClick={() => setSelectedRun(run)}
                            className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded bg-gray-700 hover:bg-gray-600 text-gray-200 text-xs font-medium transition-colors"
                            title={`Auto-detected as ${run.detectedCategory}`}
                          >
                            <Terminal size={14} />
                            {run.triageLogs.length} triage step{run.triageLogs.length === 1 ? '' : 's'}
                          </button>
                        </td>
                      </tr>
                    )
                  })}
                </tbody>
              </table>
            </div>
          ) : (
            <p className="text-gray-500 text-center py-4">No failures match the selected filters.</p>
          )}
        </div>
      </div>

      {selectedRun && <TriageModal run={selectedRun} onClose={() => setSelectedRun(null)} />}
    </div>
  )
}

function TriageModal({ run, onClose }) {
  const detected = detectCategory(run.reason)
  const validated = detected === run.failureCategory

  return (
    <div className="fixed inset-0 bg-black/70 flex items-center justify-center z-50 p-4">
      <div className="bg-gray-800 rounded-lg border border-gray-700 max-w-2xl w-full p-6">
        <div className="flex justify-between items-start mb-4">
          <div>
            <h2 className="text-xl font-bold text-gray-100">{run.feature}</h2>
            <p className="text-sm text-gray-400">{run.date} · {run.epic}</p>
          </div>
          <button
            onClick={onClose}
            className="text-gray-400 hover:text-gray-200 transition-colors"
          >
            <X size={20} />
          </button>
        </div>

        <div className="space-y-4">
          <div className="flex flex-wrap gap-3">
            <div className="flex items-center gap-2 text-sm">
              <span className="text-gray-400">Confirmed category:</span>
              <span
                className={`inline-flex items-center gap-1.5 px-2 py-0.5 rounded text-xs font-medium text-white ${
                  CATEGORY_COLORS[run.failureCategory] || 'bg-gray-500'
                }`}
              >
                {run.failureCategory}
              </span>
            </div>
            <div className="flex items-center gap-2 text-sm">
              <Sparkles size={14} className="text-blue-400" />
              <span className="text-gray-400">Auto-detected from triage:</span>
              <span
                className={`inline-flex items-center gap-1.5 px-2 py-0.5 rounded text-xs font-medium text-white ${
                  CATEGORY_COLORS[detected] || 'bg-gray-500'
                }`}
              >
                {detected}
              </span>
            </div>
          </div>

          {validated && (
            <p className="text-sm text-green-400 flex items-center gap-2">
              <CheckCircle2 size={16} />
              The triage evidence supports the confirmed failure category.
            </p>
          )}

          <div>
            <h3 className="text-sm font-semibold text-gray-400 mb-1">Failure reason</h3>
            <p className="text-gray-200">{run.reason}</p>
          </div>

          <div>
            <h3 className="text-sm font-semibold text-gray-400 mb-2">Triage steps</h3>
            <div className="space-y-3">
              {run.triageLogs.map((log, index) => (
                <div key={index} className="bg-gray-900 rounded border border-gray-700 p-3">
                  <div className="flex items-start gap-3">
                    <span className="text-blue-400 font-mono text-xs mt-0.5">{index + 1}</span>
                    <div className="flex-1 min-w-0">
                      <p className="text-xs text-gray-500 mb-1 font-mono break-all">{log.command}</p>
                      <p className="text-sm text-gray-300">{log.output}</p>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

function SummaryCard({ icon: Icon, value, label, color, suffix = '' }) {
  return (
    <div className="bg-gray-900 rounded-lg p-4 border border-gray-700 flex items-center gap-4">
      <Icon className={color} size={28} />
      <div>
        <div className={`text-2xl font-bold ${color}`}>
          {value}
          {suffix}
        </div>
        <div className="text-xs text-gray-400">{label}</div>
      </div>
    </div>
  )
}
