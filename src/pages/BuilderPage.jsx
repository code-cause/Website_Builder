import React, { useRef, useState, useEffect } from 'react'
import Palette from '../components/builder/Palette'
import Canvas from '../components/builder/Canvas'
import Inspector from '../components/builder/Inspector'
import Navbar from '../components/Navbar'
import useHistory from '../hooks/useHistory'
import { uid, DEFAULT_PROPS } from '../utils/constants'

export default function BuilderPage(){
  // elements stored as array of {id, type, props}
  const history = useHistory([])
  const elements = history.state
  const setElements = history.set

  const [selectedId, setSelectedId] = useState(null)
  const [device, setDevice] = useState('desktop') // or 'mobile'

  // --- Persistence (autosave/load) ---
  useEffect(() => {
    try {
      const saved = localStorage.getItem('wb:elements')
      if (saved) {
        const parsed = JSON.parse(saved)
        history.reset(Array.isArray(parsed) ? parsed : [])
      }
    } catch {}
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [])

  useEffect(() => {
    try { localStorage.setItem('wb:elements', JSON.stringify(elements)) } catch {}
  }, [elements])

  // --- Export / Import ---
  const exportJSON = () => {
    const blob = new Blob([JSON.stringify(elements, null, 2)], { type: 'application/json' })
    const a = document.createElement('a')
    a.href = URL.createObjectURL(blob)
    a.download = 'builder.json'
    a.click()
    URL.revokeObjectURL(a.href)
  }

  const importJSON = (file) => {
    if (!file) return
    const reader = new FileReader()
    reader.onload = () => {
      try {
        const arr = JSON.parse(String(reader.result||'[]'))
        history.reset(Array.isArray(arr) ? arr : [])
        setSelectedId(null)
      } catch (e) {
        alert('Invalid JSON file')
      }
    }
    reader.readAsText(file)
  }

  const generateHTML = () => {
    const esc = (s) => (s||'').replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;')
    const htmlBlocks = elements.map(el => {
      const p = el.props||{}
      switch(el.type){
        case 'heading': return `<h2 style="text-align:${p.align};color:${p.color};font-size:${p.size}px;font-weight:600;margin:0 0 12px">${esc(p.text)}</h2>`
        case 'text': return `<p style="text-align:${p.align};color:${p.color};font-size:${p.size}px;line-height:1.6;margin:0 0 12px">${esc(p.text)}</p>`
        case 'button': return `<div style="text-align:${p.align}"><a href="#" style="display:${p.width==='full'?'block':'inline-block'};background:${p.bg};color:${p.color};padding:10px 16px;border-radius:12px;text-decoration:none;font-weight:500">${esc(p.label)}</a></div>`
        case 'image': return `<div style="text-align:${p.align}"><img src="${esc(p.url)}" alt="${esc(p.alt)}" style="max-width:100%;border-radius:${p.radius}px"/></div>`
        case 'spacer': return `<div style="height:${p.height||24}px"></div>`
        case 'section': return `<div style="background:${p.bg};padding:${p.padding}px;border-radius:${p.radius}px"><div style="font-size:12px;color:#64748b">Section</div></div>`
        default: return ''
      }
    }).join('\n')
    const doc = `<!doctype html>
<html><head><meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1">
<title>Export</title><style>body{font-family:system-ui, -apple-system, Segoe UI, Roboto, Ubuntu, Cantarell, 'Noto Sans', 'Helvetica Neue', Arial, 'Apple Color Emoji', 'Segoe UI Emoji';padding:24px;margin:0;background:#f6f7fb;color:#0f172a} .container{max-width:960px;margin:0 auto;background:#fff;border-radius:16px;box-shadow:0 1px 4px rgba(0,0,0,.06);padding:24px}</style></head>
<body><div class="container">${htmlBlocks}</div></body></html>`
    return doc
  }

  const exportHTML = () => {
    const blob = new Blob([generateHTML()], { type: 'text/html' })
    const a = document.createElement('a')
    a.href = URL.createObjectURL(blob)
    a.download = 'builder.html'
    a.click()
    URL.revokeObjectURL(a.href)
  }

  const resetAll = () => {
    history.reset([])
    setSelectedId(null)
    try { localStorage.removeItem('wb:elements') } catch {}
  }


  const addNew = (type, index = elements.length) => {
    const id = uid()
    const el = { id, type, props: { ...DEFAULT_PROPS[type] } }
    const next = [...elements.slice(0, index), el, ...elements.slice(index)]
    setElements(next)
    setSelectedId(id)
  }

  const move = (fromIndex, toIndex) => {
    if (fromIndex === toIndex) return
    const copy = [...elements]
    const [moving] = copy.splice(fromIndex,1)
    copy.splice(toIndex,0,moving)
    setElements(copy)
  }

  const remove = (id) => {
    setElements(elements.filter(e => e.id !== id))
    if (selectedId === id) setSelectedId(null)
  }

  const updateProps = (id, patch) => {
    setElements(elements.map(e => e.id === id ? {...e, props: {...e.props, ...patch}} : e))
  }

  return (
    <div className="min-h-screen flex flex-col">
      <Navbar
        onExportJSON={exportJSON}
        onImportJSON={importJSON}
        onExportHTML={exportHTML}
        onReset={resetAll}
        device={device}
        setDevice={setDevice}
        undo={history.undo}
        redo={history.redo}
        canUndo={history.canUndo}
        canRedo={history.canRedo}
      />
      <div className="p-4 flex-1 bg-gradient-to-br from-white to-slate-100">
        <div className="grid grid-cols-1 lg:grid-cols-[280px,1fr,320px] gap-4 h-full">
          <Palette onAddNew={addNew} />
          <Canvas
            elements={elements}
            addNew={addNew}
            move={move}
            selectedId={selectedId}
            setSelectedId={setSelectedId}
            remove={remove}
            device={device}
          />
          <Inspector
            selected={elements.find(e => e.id === selectedId) || null}
            updateProps={updateProps}
          />
        </div>
      </div>
    </div>
  )
}
