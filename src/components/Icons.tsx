import type { JSX } from 'react'
import type { CategoryId } from '../menu'

type P = { className?: string }

const base = {
  fill: 'none',
  stroke: 'currentColor',
  strokeWidth: 1.6,
  strokeLinecap: 'round' as const,
  strokeLinejoin: 'round' as const,
  viewBox: '0 0 24 24',
  'aria-hidden': true,
}

export function CoffeeIcon({ className }: P) {
  return (
    <svg {...base} className={className}>
      <path d="M4 9h12v5a5 5 0 0 1-5 5H9a5 5 0 0 1-5-5V9Z" />
      <path d="M16 10h1.5a2.5 2.5 0 0 1 0 5H16" />
      <path d="M8 3c0 1.5 1 1.5 1 3M12 3c0 1.5 1 1.5 1 3" />
    </svg>
  )
}

export function HotIcon({ className }: P) {
  return (
    <svg {...base} className={className}>
      <path d="M6 10h11l-1.2 9.2a2 2 0 0 1-2 1.8H9.2a2 2 0 0 1-2-1.8L6 10Z" />
      <path d="M9 7c0-1.5 1.5-1.5 1.5-3M13 7c0-1.5 1.5-1.5 1.5-3" />
    </svg>
  )
}

export function SoftIcon({ className }: P) {
  return (
    <svg {...base} className={className}>
      <path d="M7 7h10l-1.4 13a1.5 1.5 0 0 1-1.5 1.3H9.9a1.5 1.5 0 0 1-1.5-1.3L7 7Z" />
      <path d="M13 7l2-5h3" />
      <path d="M7.6 12h8.8" />
    </svg>
  )
}

export function SodaIcon({ className }: P) {
  return (
    <svg {...base} className={className}>
      <path d="M10 2h4v3l1.5 2.5V20a2 2 0 0 1-2 2h-3a2 2 0 0 1-2-2V7.5L10 5V2Z" />
      <circle cx="12" cy="13" r="0.8" />
      <circle cx="11" cy="16.5" r="0.6" />
      <circle cx="13" cy="10" r="0.5" />
    </svg>
  )
}

export function DessertIcon({ className }: P) {
  return (
    <svg {...base} className={className}>
      <path d="M4 20h16" />
      <path d="M5 20 3.5 11.5h17L19 20" />
      <path d="M4 11.5c0-3 3.6-5 8-5s8 2 8 5" />
      <circle cx="12" cy="4" r="1.2" />
    </svg>
  )
}

export function FreshIcon({ className }: P) {
  return (
    <svg {...base} className={className}>
      <circle cx="12" cy="12" r="9" />
      <circle cx="12" cy="12" r="5.5" />
      <path d="M12 6.5v11M6.5 12h11M8 8l8 8M16 8l-8 8" />
    </svg>
  )
}

export function EnergyIcon({ className }: P) {
  return (
    <svg {...base} className={className}>
      <path d="M13 2 4.5 13.5H11L10 22l8.5-11.5H12.5L13 2Z" />
    </svg>
  )
}

export function WaterIcon({ className }: P) {
  return (
    <svg {...base} className={className}>
      <path d="M12 3s6 6.2 6 10.5a6 6 0 0 1-12 0C6 9.2 12 3 12 3Z" />
      <path d="M9.5 14a2.5 2.5 0 0 0 2.5 2.5" />
    </svg>
  )
}

export function CloseIcon({ className }: P) {
  return (
    <svg {...base} className={className}>
      <path d="M6 6l12 12M18 6 6 18" />
    </svg>
  )
}

export function RotateIcon({ className }: P) {
  return (
    <svg {...base} className={className}>
      <path d="M3 12a9 9 0 0 1 15.5-6.2L21 8" />
      <path d="M21 3v5h-5" />
      <path d="M21 12a9 9 0 0 1-15.5 6.2L3 16" />
      <path d="M3 21v-5h5" />
    </svg>
  )
}

export const categoryIcons: Record<CategoryId, (p: P) => JSX.Element> = {
  hot: CoffeeIcon,
  fresh: FreshIcon,
  soda: SodaIcon,
  soft: SoftIcon,
  energy: EnergyIcon,
  water: WaterIcon,
  dessert: DessertIcon,
}
