'use client'

import { ChevronDown } from 'lucide-react'

interface FilterSelectProps {
  value: string
  onChange: (value: string) => void
}

const filters = [
  { value: 'relevance', label: 'Relevancia' },
  { value: 'date', label: 'Fecha de subida' },
  { value: 'viewCount', label: 'Más vistas' },
  { value: 'rating', label: 'Mejor rating' },
]

export function FilterSelect({ value, onChange }: FilterSelectProps) {
  return (
    <div className="relative">
      <select
        value={value}
        onChange={(e) => onChange(e.target.value)}
        className="appearance-none rounded-lg border border-slate-700 bg-slate-800 px-4 py-2 pr-10 text-sm text-white focus:border-red-600 focus:outline-none focus:ring-1 focus:ring-red-600"
      >
        {filters.map((filter) => (
          <option key={filter.value} value={filter.value}>
            {filter.label}
          </option>
        ))}
      </select>
      <ChevronDown className="absolute right-3 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400 pointer-events-none" />
    </div>
  )
}