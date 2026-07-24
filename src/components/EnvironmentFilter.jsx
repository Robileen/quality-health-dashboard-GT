import { ChevronDown } from 'lucide-react'

export function EnvironmentFilter({ value, onChange }) {
  const environments = ['All', 'Development', 'SIT', 'UAT', 'Production']

  return (
    <div className="relative">
      <label className="text-sm text-gray-400 mr-2">Environment</label>
      <select
        value={value}
        onChange={(e) => onChange(e.target.value)}
        className="bg-gray-800 border border-gray-700 text-gray-200 rounded px-3 py-2 pr-8 appearance-none cursor-pointer focus:outline-none focus:ring-2 focus:ring-blue-500"
      >
        {environments.map((env) => (
          <option key={env} value={env}>
            {env}
          </option>
        ))}
      </select>
      <ChevronDown
        size={16}
        className="absolute right-2 top-1/2 -translate-y-1/2 text-gray-400 pointer-events-none"
      />
    </div>
  )
}
