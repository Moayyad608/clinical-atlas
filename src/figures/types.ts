export type EcgVariant = 'normal' | 'stemi' | 'pericarditis' | 'peaked' | 'wide' | 'sine'
export type Tone = 'go' | 'info' | 'warn' | 'stop'
export interface DecisionResult { result: string; detail: string; tone: Tone }
export interface DecisionNode { q: string; hint?: string; options: { label: string; to: DecisionNode | DecisionResult }[] }
export type Figure =
  | { kind: 'ecg'; title: string; strips: { variant: EcgVariant; label: string; note: string }[] }
  | { kind: 'timeline'; title: string; unit: string; max: number; ticks: number[]; bars: { from: number; to: number; label: string; tone: Tone; row: number }[]; note?: string }
  | { kind: 'decision'; title: string; root: DecisionNode }
