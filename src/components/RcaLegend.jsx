import { PRIORITY_COLORS, RCA_ABBREVIATIONS } from '../utils/rcaColors'

export function RcaLegend() {
  const priorities = [
    { priority: 'Critical', color: 'bg-red-600' },
    { priority: 'High', color: 'bg-orange-500' },
    { priority: 'Medium', color: 'bg-yellow-500' },
    { priority: 'Low', color: 'bg-green-500' },
  ]

  const rcaCodes = [
    { code: 'BC', label: 'Buggy Code', textColor: 'text-black' },
    { code: 'DI', label: 'Design Issue', textColor: 'text-black' },
    { code: 'MTC', label: 'Missed Test Case', textColor: 'text-black' },
    { code: 'MREQ', label: 'Missed Requirement', textColor: 'text-black' },
    { code: 'SF', label: 'Security Flaw', textColor: 'text-black' },
    { code: 'FAT', label: 'Flaky Automation Test', textColor: 'text-black' },
    { code: 'NC', label: 'Not Classified', textColor: 'text-red-600' },
  ]

  return (
    <div className="bg-gray-800 rounded-lg p-4 border border-gray-700 mb-8">
      <div className="flex flex-wrap gap-8">
        <div>
          <h3 className="text-sm font-semibold text-gray-300 mb-3">Priority Legend</h3>
          <div className="flex flex-wrap gap-3">
            {priorities.map((item) => (
              <div key={item.priority} className="flex items-center gap-2">
                <div className={`w-4 h-4 rounded ${item.color}`} />
                <span className="text-xs text-gray-400">{item.priority}</span>
              </div>
            ))}
          </div>
        </div>
        
        <div>
          <h3 className="text-sm font-semibold text-gray-300 mb-3">RCA Codes</h3>
          <div className="flex flex-wrap gap-3">
            {rcaCodes.map((item) => (
              <div key={item.code} className="flex items-center gap-2">
                <div className="h-4 min-w-4 rounded bg-white flex items-center justify-center px-1">
                  <span className={`font-bold text-[8px] ${item.textColor}`}>{item.code}</span>
                </div>
                <span className="text-xs text-gray-400">{item.label}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  )
}
