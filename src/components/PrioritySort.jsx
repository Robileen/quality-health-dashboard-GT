import { ChevronDown } from 'lucide-react'

const PRIORITY_ORDER = {
  'Critical': 0,
  'High': 1,
  'Medium': 2,
  'Low': 3,
}

export function PrioritySort({ value, onChange }) {
  const sortOptions = [
    { value: 'default', label: 'Default' },
    { value: 'priority-desc', label: 'Priority (High to Low)' },
    { value: 'priority-asc', label: 'Priority (Low to High)' },
    { value: 'date-desc', label: 'Date (Newest First)' },
    { value: 'date-asc', label: 'Date (Oldest First)' },
  ]

  return (
    <div className="relative">
      <label className="text-sm text-gray-400 mr-2">Sort By</label>
      <select
        value={value}
        onChange={(e) => onChange(e.target.value)}
        className="bg-gray-800 border border-gray-700 text-gray-200 rounded px-3 py-2 pr-8 appearance-none cursor-pointer focus:outline-none focus:ring-2 focus:ring-blue-500"
      >
        {sortOptions.map((option) => (
          <option key={option.value} value={option.value}>
            {option.label}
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

export function sortBugs(bugs, sortBy) {
  const sorted = [...bugs]
  
  switch (sortBy) {
    case 'priority-desc':
      return sorted.sort((a, b) => {
        const orderA = PRIORITY_ORDER[a.priority] ?? 999
        const orderB = PRIORITY_ORDER[b.priority] ?? 999
        return orderA - orderB
      })
    case 'priority-asc':
      return sorted.sort((a, b) => {
        const orderA = PRIORITY_ORDER[a.priority] ?? 999
        const orderB = PRIORITY_ORDER[b.priority] ?? 999
        return orderB - orderA
      })
    case 'date-desc':
      return sorted.sort((a, b) => new Date(b.created) - new Date(a.created))
    case 'date-asc':
      return sorted.sort((a, b) => new Date(a.created) - new Date(b.created))
    default:
      return sorted
  }
}
