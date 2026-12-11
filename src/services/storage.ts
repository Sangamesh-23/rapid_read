import type {Doc,Prefs} from '../types'
import {DEFAULT_PREFS} from '../types'
export const loadPrefs=():Prefs=>{try{return{...DEFAULT_PREFS,...JSON.parse(localStorage.getItem('rr:prefs')||'{}')}}catch{return DEFAULT_PREFS}}
export const savePrefs=(p:Prefs)=>{try{localStorage.setItem('rr:prefs',JSON.stringify(p))}catch{/* storage unavailable */}}
const open=()=>new Promise<IDBDatabase>((res,rej)=>{const r=indexedDB.open('rapidread',1);r.onupgradeneeded=()=>r.result.createObjectStore('docs',{keyPath:'id'});r.onsuccess=()=>res(r.result);r.onerror=()=>rej(r.error)})
async function tx<T>(m:IDBTransactionMode,f:(s:IDBObjectStore)=>IDBRequest<T>){const db=await open();return new Promise<T>((res,rej)=>{const r=f(db.transaction('docs',m).objectStore('docs'));r.onsuccess=()=>res(r.result);r.onerror=()=>rej(r.error)})}
export const saveDoc=(d:Doc)=>tx('readwrite',s=>s.put(d))
export const listDocs=()=>tx<Doc[]>('readonly',s=>s.getAll())
export const deleteDoc=(id:string)=>tx('readwrite',s=>s.delete(id))
export const clearAll=async()=>{await tx('readwrite',s=>s.clear());localStorage.removeItem('rr:prefs')}
