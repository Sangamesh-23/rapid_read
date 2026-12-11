import {describe,expect,it} from 'vitest'
import {clean,delay,orp,tokenize} from '../src/utils/text'
describe('text',()=>{
 it('cleans whitespace and hyphenation',()=>{expect(clean('a  b\nc\n\nd-\ne')).toBe('a b c\n\nde')})
 it('tokenizes with pages and paragraph ends',()=>{const t=tokenize(['one two\n\nthree','four']);expect(t.map(x=>x.w)).toEqual(['one','two','three','four']);expect(t[1].para).toBe(true);expect(t[3].page).toBe(2)})
 it('returns empty for blank input',()=>{expect(tokenize(['  \n '])).toEqual([])})
 it('orp grows with word length',()=>{expect([1,3,7,11,20].map(orp)).toEqual([0,1,2,3,4])})
 it('base delay is 60000/wpm',()=>{expect(delay({w:'hi',page:1,para:false},300,false)).toBe(200)})
 it('smart pauses extend punctuation and long words',()=>{const b=delay({w:'hi',page:1,para:false},300,true);expect(delay({w:'hi,',page:1,para:false},300,true)).toBeGreaterThan(b);expect(delay({w:'hi.',page:1,para:false},300,true)).toBeGreaterThan(delay({w:'hi,',page:1,para:false},300,true));expect(delay({w:'extraordinarily',page:1,para:false},300,true)).toBeGreaterThan(b)})
})
