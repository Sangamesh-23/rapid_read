import * as pdfjs from 'pdfjs-dist'
import worker from 'pdfjs-dist/build/pdf.worker.min.mjs?url'
pdfjs.GlobalWorkerOptions.workerSrc=worker
type Progress=(p:number,label?:string)=>void
type Signal={cancelled:boolean}
const CANCELLED='Extraction cancelled.'
export async function extractPdf(file:File,onProgress:Progress,signal:Signal){
 let pdf;try{pdf=await pdfjs.getDocument({data:new Uint8Array(await file.arrayBuffer())}).promise}
 catch(e){throw new Error((e as Error)?.name==='PasswordException'?'This PDF is password-protected. Remove the password and try again.':'This PDF is corrupted or unsupported.')}
 const pages:string[]=[]
 for(let i=1;i<=pdf.numPages;i++){if(signal.cancelled){await pdf.destroy();throw new Error(CANCELLED)}
  const c=await(await pdf.getPage(i)).getTextContent();pages.push(c.items.map(it=>'str' in it?it.str+(it.hasEOL?'\n':''):'').join(' '));onProgress(i/pdf.numPages,'Extracting text')}
 if(pages.join('').replace(/\s/g,'').length>=20)return pages
 return ocrPdf(pdf,onProgress,signal)}
/** Scanned PDF fallback: render each page to a canvas and run OCR in the browser. */
async function ocrPdf(pdf:pdfjs.PDFDocumentProxy,onProgress:Progress,signal:Signal){
 onProgress(0,'Scanned PDF detected. Preparing OCR (first run downloads language data)')
 const {createWorker}=await import('tesseract.js')
 const w=await createWorker('eng');const pages:string[]=[]
 try{for(let i=1;i<=pdf.numPages;i++){if(signal.cancelled)throw new Error(CANCELLED)
  const page=await pdf.getPage(i),vp=page.getViewport({scale:2}),cv=document.createElement('canvas')
  cv.width=vp.width;cv.height=vp.height
  await page.render({canvasContext:cv.getContext('2d')!,viewport:vp}).promise
  pages.push((await w.recognize(cv)).data.text);cv.width=cv.height=0
  onProgress(i/pdf.numPages,`Reading scanned page ${i} of ${pdf.numPages} (OCR)`)}}
 finally{await w.terminate();await pdf.destroy()}
 return pages}
export async function readFile(file:File,onProgress:Progress,signal:Signal){
 const n=file.name.toLowerCase()
 if(n.endsWith('.pdf'))return extractPdf(file,onProgress,signal)
 if(n.endsWith('.txt')||file.type==='text/plain')return [await file.text()]
 throw new Error('Unsupported file type. Upload a PDF or TXT file.')}
