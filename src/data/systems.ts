import type { SystemId } from '../types/clinical'
export const SYSTEMS: { id: SystemId; label: string }[] = [
  { id: 'cardiovascular', label: 'Cardiovascular' },
  { id: 'respiratory', label: 'Respiratory' },
  { id: 'gi', label: 'Gastrointestinal and hepatobiliary' },
  { id: 'renal', label: 'Renal and urinary' },
  { id: 'heme', label: 'Hematology' },
  { id: 'neuro', label: 'Neurology' },
  { id: 'headneck', label: 'Head and neck' }
]
export const systemLabel = (id: SystemId) => SYSTEMS.find(s => s.id === id)?.label ?? id
