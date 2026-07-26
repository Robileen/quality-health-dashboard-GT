import { useMemo, useState } from 'react'
import { BarChart3, Calendar, Server } from 'lucide-react'
import sampleData from '../data/sampleData.json'
import { FeatureBar } from '../components/FeatureBar'
import { PleaseCheckSection } from '../components/PleaseCheckSection'

export function AutomationCoverage() {
  const coverage = sampleData.coverage || { environments: [], runDates: [], platforms: [] }
  const [dateFilter, setDateFilter] = useState(coverage.runDates[0] || '')
  const [envFilter, setEnvFilter] = useState(coverage.environments[0] || 'SIT')

  const filteredPlatforms = useMemo(() => {
    return coverage.platforms.map((platform) => ({
      ...platform,
      features: platform.features.map((feature) => ({
        ...feature,
        testCases: feature.testCases.filter((tc) => {
          const dateMatch = tc.runDate === dateFilter
          const envMatch = tc.environment === envFilter
          return dateMatch && envMatch
        }),
      })),
    }))
  }, [coverage.platforms, dateFilter, envFilter])

  const totals = useMemo(() => {
    const allCases = filteredPlatforms.flatMap((p) => p.features.flatMap((f) => f.testCases))
    return {
      total: allCases.length,
      automatedPass: allCases.filter((tc) => tc.type === 'automated' && tc.status === 'Pass').length,
      manualPass: allCases.filter((tc) => tc.type === 'manual' && tc.status === 'Pass').length,
      automatedFail: allCases.filter((tc) => tc.type === 'automated' && tc.status === 'Fail').length,
      manualFail: allCases.filter((tc) => tc.type === 'manual' && tc.status === 'Fail').length,
      notExecuted: allCases.filter((tc) => tc.status === 'Not Executed').length,
    }
  }, [filteredPlatforms])

  return (
    <div className="p-6">
      <div className="max-w-7xl mx-auto">
        <header className="mb-8">
          <h1 className="text-3xl font-bold text-gray-100 mb-2 flex items-center gap-3">
            <BarChart3 className="text-blue-400" size={32} />
            Automation Coverage
          </h1>
          <p className="text-gray-400">Nightly run results by platform, feature, and execution type.</p>
        </header>

        <div className="grid grid-cols-2 md:grid-cols-5 gap-4 mb-6">
          <SummaryCard value={totals.total} label="Total TCs" color="text-blue-400" />
          <SummaryCard value={totals.automatedPass} label="Auto Pass" color="text-green-400" />
          <SummaryCard value={totals.manualPass} label="Manual Pass" color="text-green-200" />
          <SummaryCard value={totals.automatedFail + totals.manualFail} label="Failed" color="text-red-400" />
          <SummaryCard value={totals.notExecuted} label="Not Executed" color="text-gray-400" />
        </div>

        <div className="flex flex-wrap items-center gap-6 mb-8">
          <div className="flex items-center gap-3">
            <Calendar size={18} className="text-gray-400" />
            <label htmlFor="date-filter" className="text-sm text-gray-400">Nightly Run Date</label>
            <select
              id="date-filter"
              value={dateFilter}
              onChange={(e) => setDateFilter(e.target.value)}
              className="bg-gray-800 border border-gray-700 text-gray-200 rounded px-3 py-2 pr-8 appearance-none focus:outline-none focus:ring-2 focus:ring-blue-500"
            >
              {coverage.runDates.map((date) => (
                <option key={date} value={date}>
                  {date}
                </option>
              ))}
            </select>
          </div>

          <div className="flex items-center gap-3">
            <Server size={18} className="text-gray-400" />
            <label htmlFor="env-filter" className="text-sm text-gray-400">Environment</label>
            <select
              id="env-filter"
              value={envFilter}
              onChange={(e) => setEnvFilter(e.target.value)}
              className="bg-gray-800 border border-gray-700 text-gray-200 rounded px-3 py-2 pr-8 appearance-none focus:outline-none focus:ring-2 focus:ring-blue-500"
            >
              {coverage.environments.map((env) => (
                <option key={env} value={env}>
                  {env}
                </option>
              ))}
            </select>
          </div>
        </div>

        {filteredPlatforms.map((platform) => (
          <section key={platform.name} className="mb-12">
            <h2 className="text-2xl font-bold text-gray-100 mb-4">
              {platform.name}
              <span className="ml-2 text-lg font-normal text-gray-500">
                ({platform.features.reduce((sum, feature) => sum + feature.testCases.length, 0)} TCs)
              </span>
            </h2>
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 items-start">
              <div className="lg:col-span-2 space-y-4">
                {platform.features.map((feature) => (
                  <FeatureBar
                    key={feature.id}
                    feature={feature}
                    dateFilter={dateFilter}
                    envFilter={envFilter}
                  />
                ))}
              </div>
              <div className="lg:col-span-1">
                <PleaseCheckSection
                  platformName={platform.name}
                  features={platform.features}
                  dateFilter={dateFilter}
                  envFilter={envFilter}
                />
              </div>
            </div>
          </section>
        ))}
      </div>
    </div>
  )
}

function SummaryCard({ value, label, color }) {
  return (
    <div className="bg-gray-800 rounded-lg p-4 border border-gray-700">
      <div className={`text-2xl font-bold ${color}`}>{value}</div>
      <div className="text-sm text-gray-400 mt-1">{label}</div>
    </div>
  )
}
