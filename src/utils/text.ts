import type {Tok} from '../types'
export const clean=(s:string)=>s.replace(/\r/g,'').replace(/-\n(?=[a-z])/g,'').replace(/[ \t\u00a0]+/g,' ').replace(/ ?\n ?/g,'\n').replace(/\n{2,}/g,'\u0001').replace(/\n/g,' ').replace(/\u0001/g,'\n\n').trim()
export function tokenize(pages:string[]):Tok[]{const out:Tok[]=[];pages.forEach((p,pi)=>clean(p).split(/\n\n/).forEach(par=>{const ws=par.split(/\s+/).filter(Boolean);ws.forEach((w,i)=>out.push({w,page:pi+1,para:i===ws.length-1}))}));return out}
export const orp=(len:number)=>len<=1?0:len<=5?1:len<=9?2:len<=13?3:4
export function delay(t:Tok,wpm:number,smart:boolean){const base=60000/wpm;if(!smart)return base;let m=1;if(t.w.length>12)m+=.6;else if(t.w.length>8)m+=.3
if(/[,;:]["')\]]*$/.test(t.w))m+=.5;if(/[.!?…]["')\]]*$/.test(t.w))m+=1.2;if(t.para)m+=1;return base*m}
export const fmtTime=(ms:number)=>{const s=Math.round(ms/1000);return `${Math.floor(s/60)}:${String(s%60).padStart(2,'0')}`}
export const fmtSize=(b:number)=>b>1e6?`${(b/1e6).toFixed(1)} MB`:`${Math.max(1,Math.round(b/1e3))} KB`
