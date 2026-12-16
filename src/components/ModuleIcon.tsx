import { Bean, Bone, Brain, Droplet, Droplets, Eye, FlaskConical, HeartPulse, Stethoscope, Utensils, Waypoints, Wind, type LucideIcon } from 'lucide-react'
import { MODULE_ICON } from '../data/imagery'

const ICONS: Record<string, LucideIcon> = { HeartPulse, Wind, FlaskConical, Utensils, Waypoints, Droplet, Bean, Droplets, Brain, Bone, Eye }
export function ModuleIcon({ id, size = 18, className = '' }: { id: string; size?: number; className?: string }) {
  const Icon = ICONS[MODULE_ICON[id]] ?? Stethoscope
  return <Icon size={size} className={className} aria-hidden="true" />
}
