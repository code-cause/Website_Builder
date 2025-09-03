import React from 'react'
import TextInput from '../ui/TextInput'
import TextArea from '../ui/TextArea'
import ColorInput from '../ui/ColorInput'
import RangeInput from '../ui/RangeInput'
import SelectInput from '../ui/SelectInput'

export default function Inspector({ selected, updateProps }){
  if (!selected) return (
    <aside className="rounded-2xl border bg-white p-4 shadow-md">
      <h2 className="mb-3 text-base font-semibold text-slate-700">Inspector</h2>
      <div className="rounded-xl bg-slate-50 p-4 text-sm text-slate-600">Select a block on the canvas to edit its properties.</div>
    </aside>
  )

  const { type, props } = selected

  return (
    <aside className="rounded-2xl border bg-white p-4 shadow-md">
      <h2 className="mb-3 text-base font-semibold text-slate-700">Inspector  {type}</h2>
      <div className="space-y-4">
        {type === 'heading' && (
          <>
            <TextInput label="Text" value={props.text} onChange={(v) => updateProps(selected.id, { text: v })} />
            <RangeInput label="Font size" min={18} max={60} value={props.size} onChange={(v) => updateProps(selected.id, { size: v })} />
            <ColorInput label="Color" value={props.color} onChange={(v) => updateProps(selected.id, { color: v })} />
            <SelectInput label="Align" value={props.align} options={["left","center","right"]} onChange={(v) => updateProps(selected.id, { align: v })} />
          </>
        )}
        {type === 'text' && (
          <>
            <TextArea label="Text" value={props.text} onChange={(v) => updateProps(selected.id, { text: v })} />
            <RangeInput label="Font size" min={12} max={28} value={props.size} onChange={(v) => updateProps(selected.id, { size: v })} />
            <ColorInput label="Color" value={props.color} onChange={(v) => updateProps(selected.id, { color: v })} />
            <SelectInput label="Align" value={props.align} options={["left","center","right"]} onChange={(v) => updateProps(selected.id, { align: v })} />
          </>
        )}
        {type === 'button' && (
          <>
            <TextInput label="Label" value={props.label} onChange={(v) => updateProps(selected.id, { label: v })} />
            <ColorInput label="Text color" value={props.color} onChange={(v) => updateProps(selected.id, { color: v })} />
            <ColorInput label="Background" value={props.bg} onChange={(v) => updateProps(selected.id, { bg: v })} />
            <SelectInput label="Width" value={props.width} options={["auto","full"]} onChange={(v) => updateProps(selected.id, { width: v })} />
            <SelectInput label="Align" value={props.align} options={["left","center","right"]} onChange={(v) => updateProps(selected.id, { align: v })} />
          </>
        )}
        {type === 'image' && (
          <>
            <TextInput label="Image URL" value={props.url} onChange={(v) => updateProps(selected.id, { url: v })} />
            <TextInput label="Alt text" value={props.alt} onChange={(v) => updateProps(selected.id, { alt: v })} />
            <RangeInput label="Corner radius" min={0} max={48} value={props.radius} onChange={(v) => updateProps(selected.id, { radius: v })} />
            <SelectInput label="Align" value={props.align} options={["left","center","right"]} onChange={(v) => updateProps(selected.id, { align: v })} />
          </>
        )}
        {type === 'spacer' && (
          <RangeInput label="Height" min={8} max={96} value={props.height} onChange={(v) => updateProps(selected.id, { height: v })} />
        )}
        {type === 'section' && (
          <>
            <ColorInput label="Background" value={props.bg} onChange={(v) => updateProps(selected.id, { bg: v })} />
            <RangeInput label="Padding" min={8} max={64} value={props.padding} onChange={(v) => updateProps(selected.id, { padding: v })} />
            <RangeInput label="Corner radius" min={0} max={40} value={props.radius} onChange={(v) => updateProps(selected.id, { radius: v })} />
          </>
        )}
      </div>
    </aside>
  )
}
