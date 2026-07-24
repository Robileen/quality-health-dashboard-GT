import { useState } from 'react'
import { cn } from '../utils/cn'
import { getPriorityColor, getRcaAbbreviation } from '../utils/rcaColors'

export function Tile({ bug, index, onHover, onClick, isHighlighted, isDimmed }) {
  const [isHovered, setIsHovered] = useState(false)
  const rcaAbbreviation = getRcaAbbreviation(bug.rca) || (bug.status === 'Closed' ? 'NC' : null)
  const isNotClassified = !getRcaAbbreviation(bug.rca) && bug.status === 'Closed'

  return (
    <div
      className={cn(
        'h-8 min-w-8 rounded cursor-pointer transition-all duration-200 flex items-center justify-center px-1',
        getPriorityColor(bug.priority),
        isHovered && 'scale-125 z-10 shadow-lg',
        isHighlighted && 'ring-2 ring-white ring-offset-2 ring-offset-gray-900',
        isDimmed && 'opacity-30',
        'animate-scale-in'
      )}
      style={{ animationDelay: `${index * 30}ms` }}
      onMouseEnter={() => {
        setIsHovered(true)
        onHover(bug)
      }}
      onMouseLeave={() => {
        setIsHovered(false)
        onHover(null)
      }}
      onClick={() => onClick(bug)}
      title={`${bug.id}: ${bug.summary} - ${bug.priority} - ${bug.rca || 'Not Classified'}`}
    >
      {rcaAbbreviation && (
        <span className={cn(
          'bg-white font-bold text-xs px-1.5 py-0.5 rounded',
          isNotClassified ? 'text-red-600' : 'text-black'
        )}>
          {rcaAbbreviation}
        </span>
      )}
    </div>
  )
}
