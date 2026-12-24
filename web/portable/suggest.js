// Build a local draft. Only explicit navigation opens GitHub.
window.suggestScene=function({root,rows,repo,back,escape}){
 const topics=[...new Set(rows.map(row=>row[0]))];
 const normalize=s=>s.normalize('NFC').toLocaleLowerCase('tr').replace(/[’']/g,'').replace(/[^\p{L}\p{N}]+/gu,' ').trim();
 const existing=new Map();
 [['İlk deney',['kedi','kedi','yi'],['köpek','köpeğ','i'],'kovaladı'],...rows].forEach(([,a,b,v],id)=>{
  for(const [x,y] of [[a,b],[b,a]]){
   const obj=y[1]+y[2];
   for(const words of [[x[0],obj],[obj,x[0]]]) existing.set(normalize(words.join(' ')+' '+v),id);
  }
 });
 const sample=['Lale Baran’a haritayı verdi.','Baran Lale’ye haritayı verdi.'];
 root.innerHTML=`<section class="proposal">
 <a class="sceneBack" href="${back}">← Laboratuvara dön</a>
 <h1>Cümle önerin</h1>
 <p>İki kişi ya da varlık seçin. Aynı olayı bir de rolleri değiştirerek yazın.</p>
 <div class="draftLayout"><form id="sceneForm" autocomplete="off">
 <label>Konu<select id="draftTopic"><option>Diğer</option>${topics.map(t=>'<option>'+escape(t)+'</option>').join('')}</select></label>
 <label>İlk cümle<input id="firstLine" required maxlength="100" placeholder="${sample[0]}"></label>
 <label>Roller değişince<input id="secondLine" required maxlength="100" placeholder="${sample[1]}"></label>
 <label>Kısa açıklama (isteğe bağlı)<textarea id="draftNote" rows="2" maxlength="180" placeholder="Hangi ek değişti? Sahne nasıl çizilebilir?"></textarea></label>
 </form>
 <div><div class="draftView">
 <div class="draftLegend"><span id="draftMode">Örnek</span><span id="draftGroup">Kampta</span></div>
 <div id="draftPair" aria-live="polite"></div>
 <button id="tryDraft">Örneği düzenle</button>
 </div>
 <p id="draftInfo" role="status"></p>
 <p class="draftPrivacy">Kendi cümlelerinizi yazın ve kişisel bilgi eklemeyin. Taslağı açınca metin GitHub’a aktarılır. GitHub hesabınızla gönderdiğinizde öneri herkese açık olur. Siteye eklenmesi için ekip incelemesi gerekir.</p>
 <div class="draftActions"><a id="openDraft" class="btn primary" target="_blank" rel="noopener noreferrer" aria-disabled="true">GitHub’da taslağı aç ↗</a>
 <button id="copyDraft" disabled>Metni kopyala</button></div>
 <p id="copyStatus" role="status"></p><textarea id="manualCopy" aria-label="Öneri metni" rows="6" readonly hidden></textarea>
 </div></div>
 <a class="trackDraft" target="_blank" rel="noopener noreferrer" href="${repo}/issues?q=is%3Aissue+in%3Atitle+%22Hareketli+c%C3%BCmle%22">GitHub’da önerileri incele ↗</a>
 </section>`;
 const get=id=>root.querySelector('#'+id);
 const icon=document.querySelector('.gh svg');
 if(icon)get('openDraft').prepend(icon.cloneNode(true));
 const first=get('firstLine'),second=get('secondLine'),topic=get('draftTopic'),link=get('openDraft'),copy=get('copyDraft');
 const clean=s=>s.trim().replace(/\s+/g,' ');
 let draft='';
 function refresh(){
  const lines=[first,second].map(el=>clean(el.value)),note=clean(get('draftNote').value);
  const demo=!lines.some(Boolean)&&!note&&topic.value==='Diğer';
  const pair=demo?sample:lines;
  get('draftMode').textContent=demo?'Örnek':'Önizleme';
  get('draftGroup').textContent=demo?'Kampta':topic.value;
  get('tryDraft').hidden=!demo;
  get('draftPair').innerHTML=pair.map((line,i)=>{
   const other=normalize(pair[1-i]).split(' ');
   const words=line.split(' ').map(w=>{
    const key=normalize(w);
    if(other.includes(key))return escape(w);
    const stem=other.filter(x=>x.length>1&&key.startsWith(x)).sort((a,b)=>b.length-a.length)[0];
    if(stem){
     const start=stem.length+Number(/[’']/.test(w[stem.length]));
     return escape(w.slice(0,start))+'<em>'+escape(w.slice(start))+'</em>';
    }
    return other.some(x=>x.startsWith(key))?escape(w):'<em>'+escape(w)+'</em>';
   });
   return '<p>'+(line?words.join(' '):'…')+'</p>';
  }).join('<span aria-hidden="true">⇅</span>');
  const keys=lines.map(normalize),match=keys.find(k=>existing.has(k));
  const info=get('draftInfo');
  info.textContent='';
  get('copyStatus').textContent='';
  get('manualCopy').hidden=true;
  copy.disabled=true;link.removeAttribute('href');link.setAttribute('aria-disabled','true');
  if(match){
   info.innerHTML='Bu cümle zaten var. <a href="#kovala/'+existing.get(match)+'">Sahneyi gör →</a>';
   return;
  }
  if(keys.every(k=>sample.map(normalize).includes(k))){
   info.textContent='Bu bir başlangıç örneği. Kendi cümlelerinizi yazarak devam edin.';
   return;
  }
  if(keys.some(k=>k.split(' ').length<3)){
   info.textContent='Her cümlede iki adı ve eylemi belirtin.';
   return;
  }
  if(keys[0].split(' ').sort().join(' ')===keys[1].split(' ').sort().join(' ')){
   info.textContent='Yalnızca sıralamayı değiştirmek yetmez. Eylemi yapanı değiştirip ekleri kontrol edin.';
   return;
  }
  const title='[Hareketli cümle] '+lines[0];
  const body=['Konu',topic.value,'','İlk cümle',lines[0],'','Roller değişince',lines[1],...(note?['','Açıklama',note]:[])].join('\n');
  draft=title+'\n\n'+body;
  link.href=repo+'/issues/new?'+new URLSearchParams({title,body});
  link.removeAttribute('aria-disabled');copy.disabled=false;
  info.textContent='Taslak hazır. Son kez kontrol edip GitHub’da açabilirsiniz.';
 }
 get('sceneForm').onsubmit=event=>event.preventDefault();
 get('sceneForm').oninput=refresh;
 get('tryDraft').onclick=()=>{first.value=sample[0];second.value=sample[1];topic.value='Kampta';refresh();first.focus();first.select()};
 copy.onclick=async()=>{
  try{await navigator.clipboard.writeText(draft);get('copyStatus').textContent='Taslak kopyalandı.'}
  catch{const box=get('manualCopy');box.hidden=false;box.value=draft;box.select();get('copyStatus').textContent='Seçili metni kopyalayabilirsiniz.'}
 };
 refresh();
};
