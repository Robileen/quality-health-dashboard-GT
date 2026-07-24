export const PRIORITY_COLORS = {
  'Critical': 'bg-red-600',
  'High': 'bg-orange-500',
  'Medium': 'bg-yellow-500',
  'Low': 'bg-green-500',
}

export const RCA_ABBREVIATIONS = {
  'Major / Code Defect': 'BC',
  'Design Issue': 'DI',
  'Missed Test Case': 'MTC',
  'Missed Requirement': 'MREQ',
  'Security Flaw': 'SF',
  'Flaky Automation Test': 'FAT',
  'Flaky Automation': 'FAT',
}

export const RCA_DISPLAY_NAMES = {
  'BC': 'Buggy Code',
  'DI': 'Design Issue',
  'MTC': 'Missed Test Case',
  'MREQ': 'Missed Requirement',
  'SF': 'Security Flaw',
  'FAT': 'Flaky Automation Test',
  'NC': 'Not Classified',
}

export function getPriorityColor(priority) {
  return PRIORITY_COLORS[priority] || 'bg-gray-500'
}

export function getRcaAbbreviation(rca) {
  return RCA_ABBREVIATIONS[rca] || null
}

export function getRcaDisplayName(code) {
  return RCA_DISPLAY_NAMES[code] || null
}
