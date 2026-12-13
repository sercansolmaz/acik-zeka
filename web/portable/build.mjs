import fs from "node:fs";
import matter from "gray-matter";
import { renderMarkdown } from "../src/lib/markdown.ts";
import { fileURLToPath } from "node:url";
process.chdir(fileURLToPath(new URL("../../",import.meta.url)));
const read=p=>fs.readFileSync(p,"utf8");
const json=p=>JSON.parse(read(p));
const lines=p=>read(p).trim().split("\n").map(s=>JSON.parse(s));
const guides=[],recipes=[];
for(const file of fs.readdirSync("content/tr/learn").filter(f=>f.endsWith(".md"))){
 const {data,content}=matter(read("content/tr/learn/"+file));
 const html=(await renderMarkdown(content)).replaceAll('href="/tr/learn/','href="#oku/');
 guides.push({...data,id:file.slice(0,-3),html});
}
for(const id of fs.readdirSync("examples")){
 if(!fs.existsSync("examples/"+id+"/recipe.json"))continue;
 const r=json("examples/"+id+"/recipe.json");
 recipes.push({id,title:r.title.tr,description:r.summary.tr,html:await renderMarkdown(read("examples/"+id+"/README.md"))});
}
const scenes=json("data/lab/scenes.json");
if(scenes.length<999||new Set(scenes.map(r=>JSON.stringify(r.slice(1)))).size!==scenes.length)throw Error("En az 999 farklı cümle bekleniyor");
const db={scenes,guides:guides.sort((a,b)=>a.order-b.order),recipes,models:json("data/models/models.json"),questions:lines("data/meaning/meaning.jsonl"),docs:lines("data/search/corpus.jsonl"),queries:json("data/search/queries.json"),inputs:json("data/lab/tokenizer-inputs.json")};
const groups=new Map();
for (const q of db.questions) groups.set(q.category,1+(groups.get(q.category)||0));
if(groups.size!==10 || [...groups.values()].some(n=>n!==10)) throw Error("Revise the ten-round quiz for the changed dataset.");
for(const item of [...guides,...recipes]) {
 for(const [,slug] of item.html.matchAll(/href="#oku\/([^"]+)"/g)){
  if(!guides.some(g=>g.id===slug)) throw Error("Unknown guide "+slug);
 }
}
const html=read("web/portable/site.html")
 .replace("/*EXAMPLE_STYLES*/",()=>read("web/portable/examples.css")+"\n"+read("web/portable/scenes.css")+"\n"+read("web/portable/suggest.css"))
 .replace("/*EXAMPLE_CODE*/",()=>read("web/portable/examples.js")+"\n"+read("web/portable/scenes.js")+"\n"+read("web/portable/suggest.js"))
 .replace("/*DATA*/",()=>JSON.stringify(db).replaceAll("<","\\u003c"));
fs.mkdirSync("web/out",{recursive:true});
fs.writeFileSync("web/out/index.html",html);
