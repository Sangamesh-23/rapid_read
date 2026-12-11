import {useEffect,useMemo,useState} from 'react'
import type {Tok} from '../types'
import {delay} from '../utils/text'
export function useRsvp(toks:Tok[],wpm:number,smart:boolean,start:number,onIdx:(i:number)=>void){
 const last=toks.length-1
 const [idx,setIdx]=useState(Math.min(start,last))
 const [playing,setPlaying]=useState(false)
 const [elapsed,setElapsed]=useState(0)
 const cum=useMemo(()=>{const c=[0];toks.forEach((t,i)=>c.push(c[i]+delay(t,wpm,smart)));return c},[toks,wpm,smart])
 useEffect(()=>{if(!playing)return;const d=delay(toks[idx],wpm,smart)
  const id=setTimeout(()=>{setElapsed(e=>e+d);if(idx>=last)setPlaying(false);else setIdx(idx+1)},d);return()=>clearTimeout(id)},[playing,idx,wpm,smart,toks,last])
 useEffect(()=>{onIdx(idx)},[idx]) // eslint-disable-line
 const seek=(i:number)=>setIdx(Math.max(0,Math.min(last,i)))
 const toggle=()=>{if(!playing&&idx>=last)setIdx(0);setPlaying(p=>!p)}
 const restart=()=>{setIdx(0);setPlaying(false);setElapsed(0)}
 return{idx,playing,elapsed,cum,seek,toggle,restart}}
