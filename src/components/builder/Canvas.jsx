import React, { useRef, useState } from 'react'
import { findDropIndex } from '../../hooks/useDragAndDrop'
import DropIndicator from './DropIndicator'
import CanvasBlock from './CanvasBlock'

export default function Canvas({ elements, addNew, move, selectedId, setSelectedId, remove, device }){
  const containerRef = useRef(null)
  const [hoverIndex, setHoverIndex] = useState(null)

  const onDragOver = (e) => {
    e.preventDefault()
    const idx = findDropIndex(containerRef, e.clientY)
    setHoverIndex(idx)
    e.dataTransfer.dropEffect = 'copy'
  }

  const onDrop = (e) => {
    e.preventDefault()
    const newPayload = e.dataTransfer.getData('application/x-new')
    const movePayload = e.dataTransfer.getData('application/x-move')
    const idx = hoverIndex ?? elements.length

    if (newPayload){
      const { type } = JSON.parse(newPayload)
      addNew(type, idx)
    } else if (movePayload){
      const { fromIndex } = JSON.parse(movePayload)
      const toIndex = idx
      move(fromIndex, toIndex)
    }
    setHoverIndex(null)
  }

  return (
    <main className="relative rounded-2xl border bg-white p-4 shadow-md">
      <div className="flex justify-center">
        <div style={{ transform: device === 'mobile' ? 'scale(0.55)' : 'scale(1)', transformOrigin: 'top center', maxWidth: device === 'mobile' ? 400 : 960 }} className="w-full">
          <div
            onDragOver={onDragOver}
            onDrop={onDrop}
            className="relative mx-auto min-h-[300px] max-w-[960px] rounded-2xl border border-dashed border-indigo-300 bg-white/95 p-6 transition-all"
          >
            {elements.length === 0 && (
              <div className="pointer-events-none absolute inset-0 grid place-items-center text-indigo-300">
                <div className="text-center">
                  <div className="mb-1 text-base font-medium">Drag elements here</div>
                  <div className="text-xs">Use the right panel to edit selected block</div>
                </div>
              </div>
            )}

            <div ref={containerRef}>
              {elements.map((el, i) => (
                <React.Fragment key={el.id}>
                  <DropIndicator visible={hoverIndex === i} />
                  <CanvasBlock
                    onMoveUp={() => move(i, Math.max(0, i-1))}
                    onMoveDown={() => move(i, Math.min(elements.length-1, i+1))}
                    el={el}
                    index={i}
                    selected={selectedId === el.id}
                    onSelect={() => setSelectedId(el.id)}
                    onRemove={() => remove(el.id)}
                    onDragStart={(e) => {
                      e.dataTransfer.setData('application/x-move', JSON.stringify({ fromIndex: i, id: el.id }))
                      e.dataTransfer.effectAllowed = 'move'
                    }}
                  />
                </React.Fragment>
              ))}
              <DropIndicator visible={hoverIndex === elements.length} />
            </div>
          </div>
        </div>
      </div>
    </main>
  )
}
