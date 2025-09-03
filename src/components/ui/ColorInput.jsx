import React from 'react'
export default function ColorInput({ label, value, onChange }){
  return (
    <label className="block space-y-1 text-sm">
      <div className="text-xs text-slate-500">{label}</div>
      <input type="color" value={value} onChange={(e) => onChange(e.target.value)} className="h-9 w-full cursor-pointer rounded-lg border px-2" />
    </label>
  )
}
