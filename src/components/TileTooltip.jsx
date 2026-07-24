export function TileTooltip({ bug, position }) {
  if (!bug) return null

  return (
    <div
      className="fixed bg-gray-900 border border-gray-700 rounded-lg p-3 shadow-xl z-50 pointer-events-none"
      style={{
        left: position.x + 10,
        top: position.y - 10,
      }}
    >
      <div className="font-bold text-gray-100">{bug.id}</div>
      <div className="text-sm text-gray-300 mt-1">{bug.summary}</div>
      <div className="text-xs text-gray-400 mt-2">{bug.rca}</div>
      <div className="text-xs text-gray-400">{bug.environment}</div>
      <div className="text-xs text-gray-400">{bug.status}</div>
    </div>
  )
}
