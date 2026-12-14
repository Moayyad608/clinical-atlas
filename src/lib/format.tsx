import type { ReactNode } from 'react'

const UNIT = String.raw`%|mmHg|mg\/dL|mg\/L|mg\/kg\/day|mg\/kg|mcg\/kg\/min|mcg\/kg|mcg\/mL|mcg|mg|g\/dL|g\/kg|g|U\/kg|U\/L|U|mL\/kg\/h|mL\/kg|mL\/h|mL|mmol\/L|mEq\/L|mOsm\/kg|ng\/mL|pg\/mL|\/mm³|\/HPF|\/uL|\/min|cmH2O|kg|cm|mm|Fr|days?|weeks?|months?|years?|hours?|minutes?|min|h`
const NUM = String.raw`(?:[≥≤<>]\s?)?\d[\d,.]*(?:\s?(?:-|to)\s?\d[\d,.]*)?\s?(?:${UNIT})(?![A-Za-z])`
const RE = new RegExp(`(${NUM})`, 'g')

/** Marks every number that carries a unit, like a highlighter on the numbers a student must remember. */
export function Hl({ text }: { text: string }): ReactNode {
  const parts = text.split(RE)
  return parts.map((p, i) => (i % 2 === 1 ? <mark key={i} className="rounded-sm bg-hi/80 px-0.5 text-ink [box-decoration-break:clone]">{p}</mark> : p))
}
