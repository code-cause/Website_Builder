import React from 'react'
import HeadingBlock from './blocks/HeadingBlock'
import TextBlock from './blocks/TextBlock'
import ButtonBlock from './blocks/ButtonBlock'
import ImageBlock from './blocks/ImageBlock'
import SpacerBlock from './blocks/SpacerBlock'

function renderBlock(el){
  const { type, props } = el
  switch(type){
    case 'heading': return <HeadingBlock {...props} />
    case 'text': return <TextBlock {...props} />
    case 'button': return <ButtonBlock {...props} />
    case 'image': return <ImageBlock {...props} />
    case 'spacer': return <SpacerBlock {...props} />
    case 'section': return (
      <div style={{ background: props.bg, padding: props.padding, borderRadius: props.radius }} className="border border-slate-200">
        <div className="text-xs text-slate-500">Section (container)</div>
      </div>
    )

    default: return null
  }
}

export default function CanvasBlock({ el, index, selected, onSelect, onRemove, onDragStart, onMoveUp, onMoveDown }){
  const wrapperCls = `group relative rounded-2xl border p-3 mb-3 ${selected ? 'border-indigo-500 ring-2 ring-indigo-200' : 'border-slate-200'}`
  return (
    <div draggable onDragStart={onDragStart} onClick={onSelect} tabIndex={0} onKeyDown={(e)=>{ if(e.key==="Delete"){e.preventDefault();onRemove&&onRemove()} if(e.key==="ArrowUp"){e.preventDefault();onMoveUp&&onMoveUp()} if(e.key==="ArrowDown"){e.preventDefault();onMoveDown&&onMoveDown()} }} className={wrapperCls} title="Drag to reorder. Click to edit.">
      <div className="absolute -left-2 -top-2 rounded-md bg-white/90 px-2 py-0.5 text-[10px] font-medium text-slate-500 shadow">{el.type}</div>
      <button onClick={(e) => { e.stopPropagation(); onRemove && onRemove(); }} className="absolute -right-2 -top-2 hidden rounded-md bg-white/90 px-2 py-0.5 text-[10px] text-red-600 shadow group-hover:block">Remove</button>
      <div className="absolute right-2 top-2 hidden gap-1 group-hover:flex">
        <button onClick={(e)=>{e.stopPropagation();onMoveUp&&onMoveUp()}} className="rounded-md border px-2 py-1 text-[10px] text-slate-700 bg-white/80 hover:bg-slate-100 shadow">Up</button>
        <button onClick={(e)=>{e.stopPropagation();onMoveDown&&onMoveDown()}} className="rounded-md border px-2 py-1 text-[10px] text-slate-700 bg-white/80 hover:bg-slate-100 shadow">Down</button>
      </div>
      {renderBlock(el)}
      
    </div>
  )
}
