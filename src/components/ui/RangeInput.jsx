import React from 'react'
export default function RangeInput({ label, value, onChange, min=0, max=100 }){
  return (
    <label className="block space-y-1 text-sm">
      <div className="text-xs text-slate-500">{label} ({value})</div>
      <input type="range" min={min} max={max} value={value} onChange={(e) => onChange(Number(e.target.value))} className="w-full" />
    </label>
  )
}
