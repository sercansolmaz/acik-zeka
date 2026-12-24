// Only local, build-time resources are imported. No document URL is created.
const readerSources=/*READERS*/{};
const libraries=new Map();
async function readerUrl(key){
 const bytes=Uint8Array.from(atob(readerSources[key]),c=>c.charCodeAt(0));
 const stream=new Blob([bytes]).stream().pipeThrough(new DecompressionStream('gzip'));
 return URL.createObjectURL(new Blob([await new Response(stream).arrayBuffer()],{type:'text/javascript'}));
}
function reader(key){
 if(!libraries.has(key))libraries.set(key,(async()=>{
  const url=await readerUrl(key);
  try{
   const lib=await import(url);
   if(key==='pdf')lib.GlobalWorkerOptions.workerSrc=await readerUrl('worker');
   return lib;
  }finally{URL.revokeObjectURL(url)}
 })());
 return libraries.get(key);
}
class FileNotice extends Error{}
window.wordText=async function(data){
 const {unzipSync}=await reader('zip');
 const path='word/document.xml';
 let bytes=0;
 const content=unzipSync(data,{filter:entry=>{
  if(entry.name!==path)return false;
  bytes+=entry.originalSize;
  if(bytes>12000000)throw new FileNotice('Word metni çok büyük.');
  return true;
 }})[path];
 if(!content)throw new FileNotice('Geçerli bir DOCX dosyası seçin.');
 const xml=new TextDecoder('utf-8',{fatal:true}).decode(content);
 if(/<!DOCTYPE|<!ENTITY|<\?xml-stylesheet/i.test(xml))throw new FileNotice('Desteklenmeyen XML içeriği.');
 const doc=new DOMParser().parseFromString(xml,'application/xml');
 if(doc.documentElement.localName!=='document'||doc.querySelector('parsererror'))throw new FileNotice('Word içeriği okunamadı.');
 const parts=[];
 const walk=doc.createTreeWalker(doc.documentElement,NodeFilter.SHOW_ELEMENT);
 for(let node=walk.nextNode();node;node=walk.nextNode()){
  if(node.namespaceURI!==doc.documentElement.namespaceURI)continue;
  switch(node.localName){
   case 't':parts.push(node.textContent);break;
   case 'p':case 'br':case 'tab':case 'cr':parts.push(' ');break;
  }
 }
 const text=parts.join('').replace(/\s+/g,' ').trim();
 if(!text)throw new FileNotice('Belgenin gövdesinde metin bulunamadı.');
 return text;
}
window.pdfText=async function(data,name,active,progress){
 const pdf=await reader('pdf');
 const job=pdf.getDocument({data,useWorkerFetch:false,useWasm:false,disableFontFace:true,isEvalSupported:false,enableXfa:false,verbosity:0});
 const rows=[];
 let length=0;
 try{
  const doc=await job.promise;
  if(doc.numPages>500)throw new FileNotice('PDF başına en fazla 500 sayfa okunabilir.');
  for(let i=1;i<=doc.numPages;i++){
   if(!active())return [];
   progress(i,doc.numPages);
   const page=await doc.getPage(i);
   const {items}=await page.getTextContent();
   const text=items.map(x=>(x.str||'')+(x.hasEOL?' ':'')).join('').replace(/\s+/g,' ').trim();
   page.cleanup();
   if((length+=text.length)>5000000)throw new FileNotice('PDF metni çok büyük.');
   if(text)rows.push([name+' · Sayfa '+i,text]);
  }
  if(!rows.length)throw new FileNotice('Seçilebilir metin bulunamadı. Görüntülerdeki yazılar okunmuyor.');
  return rows;
 }catch(err){
  if(err.name==='PasswordException')throw new FileNotice('Parola korumalı PDF açılamıyor.');
  throw err;
 }finally{await job.destroy()}
}
