import {orp} from '../utils/text'
export default function Word({w,color,markers,size}:{w:string;color:string;markers:boolean;size:number}){
 const c=[...w],o=orp(c.length),tick='absolute left-1/2 w-px h-4 -translate-x-1/2 bg-slate-500/60'
 return <div className="relative w-full py-8" aria-live="off">
  {markers&&<><i className={tick+' top-0'}/><i className={tick+' bottom-0'}/></>}
  <div className="grid w-full items-center font-mono font-medium text-slate-100" style={{gridTemplateColumns:'1fr auto 1fr',fontSize:`min(${size}px,${(140/Math.max(c.length,8)).toFixed(1)}vw)`}}>
   <span className="overflow-hidden whitespace-nowrap text-right">{c.slice(0,o).join('')}</span>
   <span className="font-bold" style={{color}}>{c[o]}</span>
   <span className="overflow-hidden whitespace-nowrap text-left">{c.slice(o+1).join('')}</span></div></div>}
