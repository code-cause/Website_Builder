import React from 'react'
import { PALETTE } from '../../utils/constants'

export default function Palette({ onAddNew }){
  // For accessibility we still support clicking to add
  const handleDragStart = (e, type) => {
    e.dataTransfer.setData('application/x-new', JSON.stringify({ type }))
    e.dataTransfer.effectAllowed = 'copy'
  }

  return (
    <aside className="rounded-2xl border bg-white p-4 shadow-md">
      <h2 className="mb-3 text-base font-semibold text-slate-700">Add elements</h2>
      <div className="grid grid-cols-2 gap-3">
        {PALETTE.map(item => (
          <div
            key={item.type}
            draggable
            onDragStart={(e) => handleDragStart(e, item.type)}
            onClick={() => onAddNew && onAddNew(item.type)}
            className="cursor-grab rounded-xl border p-4 text-center text-base font-medium bg-slate-50 hover:bg-indigo-50 transition shadow-sm hover:shadow"
          >
            {item.label}
          </div>
        ))}
      </div>
      <div className="mt-5 rounded-xl bg-indigo-50 p-3 text-xs text-indigo-700">
        Drag any card to the middle canvas. Reorder by dragging inside the canvas too.
      </div>
    </aside>
  )
}
