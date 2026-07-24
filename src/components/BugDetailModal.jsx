import { X, ExternalLink } from 'lucide-react'
import { cn } from '../utils/cn'
import { getRcaAbbreviation, getRcaDisplayName } from '../utils/rcaColors'

export function BugDetailModal({ bug, onClose }) {
  if (!bug) return null
  const rcaAbbreviation = getRcaAbbreviation(bug.rca) || (bug.status === 'Closed' ? 'NC' : null)
  const rcaDisplayName = rcaAbbreviation ? getRcaDisplayName(rcaAbbreviation) : null
  const isNotClassified = !getRcaAbbreviation(bug.rca) && bug.status === 'Closed'
  const rcaValue = rcaDisplayName 
    ? rcaDisplayName 
    : bug.rca 
      ? bug.rca 
      : bug.status === 'Open' 
        ? 'Pending RCA' 
        : 'Not Classified'

  return (
    <div className="fixed inset-0 bg-black/70 flex items-center justify-center z-50 p-4">
      <div className="bg-gray-800 rounded-lg border border-gray-700 max-w-md w-full p-6">
        <div className="flex justify-between items-start mb-4">
          <h2 className="text-xl font-bold text-gray-100">{bug.id}</h2>
          <button
            onClick={onClose}
            className="text-gray-400 hover:text-gray-200 transition-colors"
          >
            <X size={20} />
          </button>
        </div>

        <div className="space-y-4">
          <div>
            <h3 className="text-sm font-semibold text-gray-400 mb-1">Summary</h3>
            <p className="text-gray-200">{bug.summary}</p>
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div>
              <h3 className="text-sm font-semibold text-gray-400 mb-1">Priority</h3>
              <p className="text-gray-200">{bug.priority}</p>
            </div>
            <div>
              <h3 className="text-sm font-semibold text-gray-400 mb-1">Status</h3>
              <p className="text-gray-200">{bug.status}</p>
            </div>
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div>
              <h3 className="text-sm font-semibold text-gray-400 mb-1">Epic</h3>
              <p className="text-gray-200">{bug.epic}</p>
            </div>
            <div>
              <h3 className="text-sm font-semibold text-gray-400 mb-1">Environment</h3>
              <p className="text-gray-200">{bug.environment}</p>
            </div>
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div>
              <h3 className="text-sm font-semibold text-gray-400 mb-1">Assignee</h3>
              <p className="text-gray-200">{bug.assignee}</p>
            </div>
            <div>
              <h3 className="text-sm font-semibold text-gray-400 mb-1">Created</h3>
              <p className="text-gray-200">{bug.created}</p>
            </div>
          </div>

          <div>
            <h3 className="text-sm font-semibold text-gray-400 mb-1">RCA</h3>
            <p className={cn('text-gray-200', isNotClassified && 'text-red-500 font-semibold')}>
              {rcaValue}
            </p>
          </div>

          <a
            href={bug.jiraUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center justify-center gap-2 w-full bg-blue-600 hover:bg-blue-700 text-white font-medium py-2 px-4 rounded transition-colors"
          >
            Open Jira
            <ExternalLink size={16} />
          </a>
        </div>
      </div>
    </div>
  )
}
