import type {Prefs} from '../types'
export default function SettingsPanel({prefs,setPrefs,onClear}:{prefs:Prefs;setPrefs:(p:Prefs)=>void;onClear:()=>void}){
 const set=<K extends keyof Prefs>(k:K,v:Prefs[K])=>setPrefs({...prefs,[k]:v})
 const row='flex items-center justify-between gap-3 text-sm'
 return <div className="grid gap-3 rounded-xl bg-white/5 p-4">
  <label className={row}>Theme<select value={prefs.theme} onChange={e=>set('theme',e.target.value as Prefs['theme'])} className="rounded bg-white/10 px-2 py-1"><option className="text-black">system</option><option className="text-black">light</option><option className="text-black">dark</option></select></label>
  <label className={row}>Font size {prefs.size}px<input type="range" min={32} max={120} value={prefs.size} onChange={e=>set('size',+e.target.value)}/></label>
  <label className={row}>Focus letter color<input type="color" value={prefs.color} onChange={e=>set('color',e.target.value)}/></label>
  <label className={row}>Focus markers<input type="checkbox" checked={prefs.markers} onChange={e=>set('markers',e.target.checked)}/></label>
  <label className={row}>Smart pauses<input type="checkbox" checked={prefs.smart} onChange={e=>set('smart',e.target.checked)}/></label>
  <p className="text-xs text-slate-400">Shortcuts: Space play/pause · ←/→ ±10 words · ↑/↓ speed · R restart · F full screen · Esc exit</p>
  <button onClick={()=>{if(confirm('Delete all documents and settings stored in this browser?'))onClear()}} className="rounded-lg bg-red-500/20 py-2 text-sm text-red-300 hover:bg-red-500/30">Clear all local data</button></div>}
