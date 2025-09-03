import React from 'react'

export default function Navbar({ device, setDevice, undo, redo, canUndo, canRedo, onExportJSON, onImportJSON, onExportHTML, onReset }){
  return (
    <div className="border-b bg-white/80 backdrop-blur sticky top-0 z-20 shadow-sm">
      <div className="mx-auto max-w-7xl px-4 py-3 flex items-center justify-between">
        <div className="flex items-center gap-3">
          <div className="rounded-2xl bg-gradient-to-r from-indigo-500 to-sky-500 px-3 py-1 text-white font-bold shadow">Website Builder</div>
          {/* <h1 className="text-xl font-bold tracking-tight text-slate-800">Website Builder</h1> */}
        </div>
        <div className="flex items-center gap-2">
          <button onClick={undo} disabled={!canUndo} className="px-3 py-1 rounded border text-sm bg-slate-100 hover:bg-slate-200 disabled:opacity-50">Undo</button>
          <button onClick={redo} disabled={!canRedo} className="px-3 py-1 rounded border text-sm bg-slate-100 hover:bg-slate-200 disabled:opacity-50">Redo</button>
          <button onClick={onReset} className="rounded-lg border px-3 py-1 text-sm bg-slate-50 hover:bg-slate-100">Reset</button>
          <button onClick={onExportJSON} className="rounded-lg border px-3 py-1 text-sm bg-slate-50 hover:bg-slate-100">Export JSON</button>
          <label className="rounded-lg border px-3 py-1 text-sm bg-slate-50 hover:bg-slate-100 cursor-pointer">Import JSON<input type="file" accept=".json" onChange={(e)=> onImportJSON && onImportJSON(e.target.files?.[0]||null)} className="hidden" /></label>
          <button onClick={onExportHTML} className="rounded-lg border px-3 py-1 text-sm bg-slate-50 hover:bg-slate-100">Export HTML</button>
          <div className="mx-2 h-6 w-px bg-slate-200" />
          <div className="rounded-xl border p-1 flex bg-slate-50 shadow-inner"> 
            <button onClick={() => setDevice('desktop')} className={`px-3 py-1 rounded transition ${device==='desktop'?'bg-indigo-600 text-white shadow':''} hover:bg-indigo-50`}>Desktop</button>
            <button onClick={() => setDevice('mobile')} className={`px-3 py-1 rounded transition ${device==='mobile'?'bg-indigo-600 text-white shadow':''} hover:bg-indigo-50`}>Mobile</button>
          </div>
        </div>
      </div>
    </div>
  )
}
