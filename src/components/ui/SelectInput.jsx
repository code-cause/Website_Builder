import React from 'react'
export default function SelectInput({ label, value, options=[], onChange }){
  return (
    <label className="block space-y-1 text-sm">
      <div className="text-xs text-slate-500">{label}</div>
      <select value={value} onChange={(e) => onChange(e.target.value)} className="w-full rounded-lg border px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-indigo-300">
        {options.map(opt => <option key={opt} value={opt}>{opt}</option>)}
      </select>
    </label>
  )
}
