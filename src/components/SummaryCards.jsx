import { cn } from '../utils/cn'

export function SummaryCards({ bugs }) {
  const totalBugs = bugs.length
  const openBugs = bugs.filter(b => b.status === 'Open').length
  const closedBugs = bugs.filter(b => b.status === 'Closed').length
  const productionBugs = bugs.filter(b => b.environment === 'Production').length
  const securityBugs = bugs.filter(b => b.rca === 'Security Flaw').length
  const affectedEpics = new Set(bugs.map(b => b.epic)).size

  const cards = [
    { label: 'Total Bugs', value: totalBugs, color: 'text-blue-400' },
    { label: 'Open Bugs', value: openBugs, color: 'text-red-400' },
    { label: 'Closed Defects', value: closedBugs, color: 'text-green-400' },
    { label: 'Production Bugs', value: productionBugs, color: 'text-orange-400' },
    { label: 'Security Bugs', value: securityBugs, color: 'text-purple-400' },
  ]

  return (
    <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-4 mb-8">
      {cards.map((card) => (
        <div
          key={card.label}
          className="bg-gray-800 rounded-lg p-4 border border-gray-700"
        >
          <div className={cn('text-3xl font-bold', card.color)}>
            {card.value}
          </div>
          <div className="text-sm text-gray-400 mt-1">{card.label}</div>
        </div>
      ))}
    </div>
  )
}
