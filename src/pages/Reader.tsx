import {useMemo,useRef,useState} from 'react'
import {ArrowLeft,Play,Pause,RotateCcw,SkipBack,SkipForward,Maximize,Settings} from 'lucide-react'
import type {Doc,Prefs} from '../types'
import {fmtSize,fmtTime,tokenize} from '../utils/text'
import {useRsvp} from '../hooks/useRsvp'
import {useShortcuts} from '../hooks/useShortcuts'
import Word from '../components/Word'
import SettingsPanel from '../components/SettingsPanel'
const ib='grid h-11 w-11 place-items-center rounded-full text-slate-300 transition hover:bg-white/10 hover:text-white'
const clamp=(n:number)=>Math.max(50,Math.min(1000,n))
export default function Reader({doc,prefs,setPrefs,onProgress,onClear,onBack}:{doc:Doc;prefs:Prefs;setPrefs:(p:Prefs)=>void;onProgress:(i:number)=>void;onClear:()=>void;onBack:()=>void}){
 const toks=useMemo(()=>tokenize(doc.pages),[doc])
 const r=useRsvp(toks,prefs.wpm,prefs.smart,doc.idx,onProgress)
 const [open,setOpen]=useState(false)
 const box=useRef<HTMLDivElement>(null)
 const setWpm=(n:number)=>setPrefs({...prefs,wpm:clamp(n)})
 const fs=()=>document.fullscreenElement?document.exitFullscreen():box.current?.requestFullscreen()
 useShortcuts({' ':r.toggle,ArrowLeft:()=>r.seek(r.idx-10),ArrowRight:()=>r.seek(r.idx+10),ArrowUp:()=>setWpm(prefs.wpm+25),ArrowDown:()=>setWpm(prefs.wpm-25),r:r.restart,f:fs,Escape:()=>{if(document.fullscreenElement)document.exitFullscreen()}})
 const total=toks.length,done=r.idx+1,pct=Math.round(done/total*100),page=toks[r.idx].page
 const stats:[string,string][]=[['Total words',String(total)],['Completed',String(done)],['Remaining',String(total-done)],['Progress',`${pct}%`],['Speed',`${prefs.wpm} WPM`],['Time spent',fmtTime(r.elapsed)],['Time left',fmtTime(r.cum[total]-r.cum[r.idx])],['Page',`${page} / ${doc.pages.length}`]]
 const from=Math.max(0,r.idx-40)
 return <div className="mx-auto max-w-6xl space-y-4 p-4 sm:p-6">
  <div className="flex flex-wrap items-center gap-3">
   <button onClick={onBack} className="inline-flex items-center gap-2 rounded-full border border-slate-200 bg-white px-4 py-2 text-sm font-medium shadow-sm transition hover:border-brand hover:text-brand dark:border-slate-700 dark:bg-slate-900"><ArrowLeft size={16}/>Back to home</button>
   <div className="min-w-0"><h1 className="truncate font-semibold">{doc.name}</h1><p className="text-xs text-slate-500">{fmtSize(doc.size)} · {doc.pages.length} {doc.pages.length===1?'page':'pages'} · {total} words · about {Math.ceil(total/prefs.wpm)} min at {prefs.wpm} WPM</p></div></div>
  <div className="grid gap-4 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.7fr)]">
   <aside className="hidden max-h-[40rem] overflow-auto rounded-2xl border border-slate-200 bg-white p-5 text-sm leading-7 shadow-sm dark:border-slate-800 dark:bg-slate-900 lg:block" aria-label="Document preview">
    <h2 className="mb-3 text-xs font-semibold uppercase tracking-wider text-slate-500">Preview</h2>
    {toks.slice(from,r.idx+160).map((t,i)=><span key={from+i} onClick={()=>r.seek(from+i)} className={'cursor-pointer rounded px-px '+(from+i===r.idx?'bg-brand text-white':'hover:bg-slate-100 dark:hover:bg-slate-800')}>{t.w+' '}</span>)}</aside>
   <section ref={box} className="flex flex-col gap-5 rounded-3xl bg-reader p-5 text-slate-100 shadow-xl ring-1 ring-white/5 sm:p-8">
    <div className="space-y-2"><div className="flex justify-between text-xs text-slate-400"><span>Page {page} of {doc.pages.length}</span><span>{pct}%</span></div>
     <input type="range" min={0} max={total-1} value={r.idx} onChange={e=>r.seek(+e.target.value)} className="w-full accent-indigo-500" aria-label="Reading progress"/></div>
    <div className="flex min-h-[16rem] flex-1 items-center justify-center"><Word w={toks[r.idx].w} color={prefs.color} markers={prefs.markers} size={prefs.size}/></div>
    <div className="flex items-center justify-center gap-1 sm:gap-3">
     <button className={ib} title="Restart (R)" aria-label="Restart" onClick={r.restart}><RotateCcw size={18}/></button>
     <button className={ib} title="Back 10 words (←)" aria-label="Back 10 words" onClick={()=>r.seek(r.idx-10)}><SkipBack size={20}/></button>
     <button className="grid h-16 w-16 place-items-center rounded-full bg-brand text-white shadow-lg shadow-indigo-500/30 transition hover:scale-105 hover:bg-indigo-500" title="Play / pause (Space)" aria-label={r.playing?'Pause':'Play'} onClick={r.toggle}>{r.playing?<Pause size={26}/>:<Play size={26} className="translate-x-0.5"/>}</button>
     <button className={ib} title="Forward 10 words (→)" aria-label="Forward 10 words" onClick={()=>r.seek(r.idx+10)}><SkipForward size={20}/></button>
     <button className={ib} title="Full screen (F)" aria-label="Full screen" onClick={fs}><Maximize size={18}/></button>
     <button className={ib+(open?' !bg-white/10 !text-white':'')} title="Settings" aria-label="Settings" onClick={()=>setOpen(o=>!o)}><Settings size={18}/></button></div>
    <div className="space-y-3 rounded-2xl bg-white/5 p-4">
     <div className="flex items-center gap-3 text-sm"><span className="text-slate-400">Speed</span>
      <input type="range" min={50} max={1000} step={10} value={prefs.wpm} onChange={e=>setWpm(+e.target.value)} className="min-w-0 flex-1 accent-indigo-500" aria-label="Words per minute"/>
      <input type="number" min={50} max={1000} value={prefs.wpm} onChange={e=>setWpm(+e.target.value||300)} className="w-20 rounded-lg bg-white/10 px-2 py-1 text-center" aria-label="WPM value"/><span className="text-slate-400">WPM</span></div>
     <div className="flex flex-wrap items-center justify-between gap-2"><div className="flex flex-wrap gap-2">{[150,250,350,500,750,1000].map(p=><button key={p} onClick={()=>setWpm(p)} className={'rounded-full px-3 py-1 text-xs transition '+(prefs.wpm===p?'bg-brand text-white':'bg-white/10 text-slate-300 hover:bg-white/20')}>{p}</button>)}</div>
      <label className="flex items-center gap-2 text-xs text-slate-400">Go to page<input type="number" min={1} max={doc.pages.length} value={page} onChange={e=>{const i=toks.findIndex(t=>t.page>=+e.target.value);if(i>=0)r.seek(i)}} className="w-16 rounded-lg bg-white/10 px-2 py-1 text-center text-slate-100"/></label></div></div>
    {open&&<SettingsPanel prefs={prefs} setPrefs={setPrefs} onClear={onClear}/>}</section></div>
  <dl className="grid grid-cols-2 gap-3 sm:grid-cols-4 lg:grid-cols-8">{stats.map(([k,v])=><div key={k} className="rounded-xl border border-slate-200 bg-white p-3 shadow-sm dark:border-slate-800 dark:bg-slate-900"><dt className="text-xs text-slate-500">{k}</dt><dd className="text-lg font-semibold">{v}</dd></div>)}</dl></div>}
