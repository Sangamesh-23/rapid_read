export interface Tok{w:string;page:number;para:boolean}
export interface Doc{id:string;name:string;size:number;pages:string[];idx:number;updated:number}
export interface Prefs{theme:'light'|'dark'|'system';size:number;color:string;markers:boolean;smart:boolean;wpm:number}
export const DEFAULT_PREFS:Prefs={theme:'system',size:64,color:'#EF4444',markers:true,smart:true,wpm:300}
