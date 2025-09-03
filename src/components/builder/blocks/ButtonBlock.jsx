import React from 'react'

export default function ButtonBlock({ label, align, bg, color, width }){
  return (
    <div style={{ textAlign: align }}>
      <button style={{ background: bg, color }} className={`rounded-xl px-4 py-2 font-medium shadow ${width==='full'?'w-full':''}`}>{label}</button>
    </div>
  )
}
