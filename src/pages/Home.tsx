import {useRef,useState} from 'react'
import {Upload,Trash2,Loader2,FileText,Eye,Gauge,Lock} from 'lucide-react'
import type {Doc} from '../types'
import {readFile} from '../services/pdf'
import {clean,fmtSize,tokenize} from '../utils/text'
const SAMPLE='Speed reading works by removing the need for your eyes to travel across the page. Each word appears in the same place, so your brain can focus on understanding. Try it now, and raise the speed when it feels easy.'
const card='rounded-2xl border border-slate-200 bg-white shadow-sm dark:border-slate-800 dark:bg-slate-900'
export default function Home({docs,onOpen,onDelete}:{docs:Doc[];onOpen:(d:Doc)=>void;onDelete:(id:string)=>void}){
 const [text,setText]=useState(''),[err,setErr]=useState(''),[prog,setProg]=useState<number|null>(null),[label,setLabel]=useState(''),[drag,setDrag]=useState(false)
 const sig=useRef({cancelled:false})
 const make=(name:string,size:number,pages:string[])=>{
  if(!tokenize(pages).length){setErr('No readable text could be found, even with OCR. The file may be blank or the scan quality too low.');return}
  onOpen({id:crypto.randomUUID(),name,size,pages:pages.map(clean),idx:0,updated:Date.now()})}
 const upload=async(f?:File)=>{if(!f)return;setErr('');sig.current={cancelled:false};setProg(0);setLabel('Extracting text')
  try{if(!f.size)throw new Error('This file is empty.');make(f.name,f.size,await readFile(f,(p,l)=>{setProg(p);if(l)setLabel(l)},sig.current))}catch(e){setErr((e as Error).message)}finally{setProg(null)}}
 return <main className="mx-auto max-w-4xl space-y-10 px-4 py-10 sm:py-14">
  <header className="space-y-4 text-center">
   <h1 className="text-4xl font-extrabold tracking-tight sm:text-6xl">Read faster.<br/><span className="text-brand">One word at a time.</span></h1>
   <p className="mx-auto max-w-xl text-lg text-slate-600 dark:text-slate-400">Words flash in one fixed spot with the key letter highlighted, so your eyes stay still and your speed climbs.</p>
   <ul className="flex flex-wrap justify-center gap-2 text-sm text-slate-600 dark:text-slate-300">
    {[[Eye,'Focus letter alignment'],[Gauge,'50–1000 WPM'],[Lock,'100% private, in your browser']].map(([I,t])=>{const Icon=I as typeof Eye;return <li key={t as string} className="flex items-center gap-2 rounded-full border border-slate-200 bg-white px-3 py-1.5 dark:border-slate-700 dark:bg-slate-900"><Icon size={15} className="text-brand"/>{t as string}</li>})}</ul></header>
  <section className="grid gap-4 md:grid-cols-2">
   <label onDragOver={e=>{e.preventDefault();setDrag(true)}} onDragLeave={()=>setDrag(false)} onDrop={e=>{e.preventDefault();setDrag(false);upload(e.dataTransfer.files[0])}}
    className={card+' flex min-h-[16rem] cursor-pointer flex-col items-center justify-center gap-3 border-2 border-dashed p-6 text-center transition '+(drag?'!border-brand bg-indigo-50 dark:bg-indigo-950':'hover:border-brand')}>
    {prog===null?<><span className="grid h-14 w-14 place-items-center rounded-full bg-indigo-100 text-brand dark:bg-indigo-950"><Upload/></span>
     <span className="text-lg font-semibold">Upload a document</span><span className="text-sm text-slate-500">Drag and drop or click to browse<br/>PDF (including scanned) or TXT</span></>
    :<><Loader2 className="animate-spin text-brand" size={32}/><span className="font-semibold">{label}</span>
     <div className="h-2 w-full max-w-xs overflow-hidden rounded-full bg-slate-200 dark:bg-slate-700"><div className="h-full bg-brand transition-all" style={{width:`${Math.round(prog*100)}%`}}/></div>
     <button type="button" className="rounded-full border border-slate-300 px-4 py-1.5 text-sm hover:bg-slate-100 dark:border-slate-600 dark:hover:bg-slate-800" onClick={e=>{e.preventDefault();sig.current.cancelled=true}}>Cancel</button></>}
    <input type="file" accept=".pdf,.txt,text/plain,application/pdf" className="hidden" onChange={e=>{upload(e.target.files?.[0]);e.target.value=''}}/></label>
   <div className={card+' flex flex-col gap-3 p-5'}><h2 className="font-semibold">Or paste text</h2>
    <textarea value={text} onChange={e=>setText(e.target.value)} placeholder="Paste an article, email or chapter…" className="min-h-[8rem] flex-1 resize-none rounded-xl border border-slate-200 bg-slate-50 p-3 text-sm dark:border-slate-700 dark:bg-slate-950"/>
    <div className="flex gap-2"><button disabled={!text.trim()} onClick={()=>{setErr('');make('Pasted text',text.length,[text])}} className="flex-1 rounded-xl bg-brand px-4 py-2.5 font-semibold text-white shadow-sm transition hover:bg-indigo-500 disabled:opacity-40">Start reading</button>
     <button onClick={()=>make('Sample',SAMPLE.length,[SAMPLE])} className="rounded-xl border border-slate-300 px-4 py-2.5 font-medium hover:bg-slate-100 dark:border-slate-700 dark:hover:bg-slate-800">Try sample</button></div></div></section>
  {err&&<p role="alert" className="rounded-xl border border-red-200 bg-red-50 p-3 text-sm text-red-700 dark:border-red-900 dark:bg-red-950 dark:text-red-300">{err}</p>}
  <section><h2 className="mb-3 text-lg font-semibold">Recent documents</h2>
   {!docs.length?<p className={card+' p-6 text-center text-sm text-slate-500'}>Nothing here yet. Documents you read are saved on this device with your place.</p>:
   <ul className="grid gap-3 sm:grid-cols-2">{[...docs].sort((a,b)=>b.updated-a.updated).map(d=><li key={d.id} className={card+' flex items-center gap-3 p-3 transition hover:border-brand'}>
    <span className="grid h-10 w-10 shrink-0 place-items-center rounded-lg bg-indigo-100 text-brand dark:bg-indigo-950"><FileText size={18}/></span>
    <button onClick={()=>onOpen(d)} className="min-w-0 flex-1 text-left"><div className="truncate font-medium">{d.name}</div><div className="text-xs text-slate-500">{fmtSize(d.size)} · resume at word {d.idx+1}</div></button>
    <button aria-label={`Delete ${d.name}`} onClick={()=>onDelete(d.id)} className="rounded-lg p-2 text-slate-400 hover:bg-red-50 hover:text-red-500 dark:hover:bg-red-950"><Trash2 size={16}/></button></li>)}</ul>}</section></main>}
