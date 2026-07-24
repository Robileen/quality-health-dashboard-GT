import { Tile } from './Tile'

export function EpicRow({ epic, bugs, hoveredBug, onTileHover, onTileClick }) {
  const epicBugs = bugs.filter(b => b.epic === epic)

  return (
    <div className="mb-6">
      <div className="flex items-center gap-2 mb-2">
        <h3 className="text-lg font-semibold text-gray-200">{epic}</h3>
        <span className="text-sm text-gray-500">({epicBugs.length} Bugs)</span>
      </div>
      <div className="flex flex-wrap gap-1">
        {epicBugs.map((bug, index) => (
          <Tile
            key={bug.id}
            bug={bug}
            index={index}
            onHover={onTileHover}
            onClick={onTileClick}
            isHighlighted={hoveredBug?.id === bug.id}
            isDimmed={hoveredBug && hoveredBug.id !== bug.id}
          />
        ))}
      </div>
    </div>
  )
}
