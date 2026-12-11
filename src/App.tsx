import {useEffect,useRef,useState} from 'react'
import {Zap,ArrowLeft,Sun,Moon} from 'lucide-react'
import type {Doc} from './types'
import {clearAll,deleteDoc,listDocs,loadPrefs,saveDoc,savePrefs} from './services/storage'
import Home from './pages/Home'
import Reader from './pages/Reader'
export default function App(){
 const [prefs,setPrefs]=useState(loadPrefs),[docs,setDocs]=useState<Doc[]>([]),[doc,setDoc]=useState<Doc|null>(null)
 const timer=useRef<number>()
 const refresh=()=>listDocs().then(setDocs).catch(()=>setDocs([]))
 useEffect(()=>{refresh()},[])
 useEffect(()=>{savePrefs(prefs);const mq=matchMedia('(prefers-color-scheme: dark)')
  const apply=()=>document.documentElement.classList.toggle('dark',prefs.theme==='dark'||(prefs.theme==='system'&&mq.matches))
  apply();mq.addEventListener('change',apply);return()=>mq.removeEventListener('change',apply)},[prefs])
 const open=(d:Doc)=>{setDoc(d);saveDoc(d).then(refresh).catch(()=>{})}
 const progress=(i:number)=>{if(!doc)return;clearTimeout(timer.current);timer.current=window.setTimeout(()=>{saveDoc({...doc,idx:i,updated:Date.now()}).catch(()=>{})},400)}
 const close=()=>{setDoc(null);refresh()}
 const dark=document.documentElement.classList.contains('dark')
 return <div className="hero-glow min-h-screen"><nav className="sticky top-0 z-10 flex items-center justify-between border-b border-slate-200/70 bg-white/70 px-4 py-3 backdrop-blur dark:border-slate-800 dark:bg-slate-950/70 sm:px-8">
  <button onClick={close} className="flex items-center gap-2 text-lg font-bold tracking-tight"><span className="grid h-8 w-8 place-items-center rounded-lg bg-brand text-white"><Zap size={18}/></span>RapidRead</button>
  <div className="flex items-center gap-2">
   {doc&&<button onClick={close} className="flex items-center gap-1.5 rounded-lg px-3 py-1.5 text-sm font-medium text-slate-600 hover:bg-slate-100 dark:text-slate-300 dark:hover:bg-slate-800"><ArrowLeft size={16}/>Back to home</button>}
   <button aria-label="Toggle theme" title="Toggle theme" onClick={()=>setPrefs({...prefs,theme:dark?'light':'dark'})} className="grid h-9 w-9 place-items-center rounded-lg text-slate-600 hover:bg-slate-100 dark:text-slate-300 dark:hover:bg-slate-800">{dark?<Sun size={18}/>:<Moon size={18}/>}</button></div></nav>
  {doc?<Reader key={doc.id} doc={doc} prefs={prefs} setPrefs={setPrefs} onBack={close} onProgress={progress} onClear={()=>clearAll().then(()=>{setDoc(null);setDocs([]);setPrefs(loadPrefs())})}/>
  :<Home docs={docs} onOpen={open} onDelete={id=>deleteDoc(id).then(refresh)}/>}</div>}
