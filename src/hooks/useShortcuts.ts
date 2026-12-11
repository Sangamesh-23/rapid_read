import {useEffect} from 'react'
export function useShortcuts(map:Record<string,()=>void>){
 useEffect(()=>{const h=(e:KeyboardEvent)=>{const t=e.target as HTMLElement;if(/INPUT|TEXTAREA|SELECT/.test(t.tagName)||t.isContentEditable)return
  const k=e.key.length===1?e.key.toLowerCase():e.key;const f=map[k];if(f){e.preventDefault();f()}}
  window.addEventListener('keydown',h);return()=>window.removeEventListener('keydown',h)})}
