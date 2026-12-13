// These browser activities are independent of model evaluations.
window.homeExamples = function(){
 const activities=[
  ['Arşivde arama','embedding','Bir arşivde aradığınız kelimeler geçmese bile ilgili belgeleri bulmak için Bilge-embedding-1B ile sorguyu ve belgeleri sayısal olarak karşılaştırabilirsiniz. Bu örnek yalnızca kelime eşleştirme ve küçük bir sözlük kullanır.','semantic-search','Arama kodunu inceleyin'],
  ['Metin çevirisi','translation','Bilge-gemma3-27b-translate ile bir makale ya da rapor için çeviri taslağı hazırlayabilirsiniz. Buradaki çeviriler, bağlamın etkisini göstermek için önceden yazıldı.','bilge-nedir','Model ailesini tanıyın'],
  ['Alana uyarlama','base','Bilge-9B-base, izinli alan verileriyle ek eğitim için başlangıç noktası olabilir. Bu deney yalnızca ardışık sözcükleri sayar. BİLGE’yi eğitmez.','base-ve-instruct-farki','Temel model nedir?']
 ];
 const panels=[archiveDemo,translationDemo,adaptationDemo];
 const root=$('examples');
 root.innerHTML=`<div class="demoHeading"><h2 id="demoTitle">BİLGE ile neler yapılabilir?</h2>
 <p>Bu üç örnek, kullanım alanlarını model çalıştırmadan gösterir.</p></div>
 <div class="demoNav" role="group" aria-label="Deney seçin">${activities.map(([title],i)=>`<button type="button" aria-controls="activity-${i}" aria-pressed="false"><span>0${i+1}</span>${title}</button>`).join('')}</div>
 ${activities.map(([title,category,info,guide,label],i)=>{
 const m=db.models.find(m=>m.hfId && m.category===category);
 return `<section id="activity-${i}" aria-label="${title}" hidden><div class="activityBody"></div>
 <div class="application"><p>${e(info)}</p><div><a href="#oku/${guide}">${label} →</a><a href="${e(m.links.huggingface)}" target="_blank" rel="noopener noreferrer">Model kartı ↗</a></div></div></section>`;
 }).join('')}`;
 const controls=[...root.querySelectorAll('.demoNav button')];
 function choose(n){
  controls.forEach((btn,i)=>{
   btn.setAttribute('aria-pressed',String(n===i));
   $('activity-'+i).hidden=i!==n;
  });
  const body=$('activity-'+n).querySelector('.activityBody');
  if(!body.children.length)panels[n](body);
 }
 controls.forEach((btn,i)=>btn.onclick=()=>choose(i));choose(0);
 $('jumpDemo').onclick=ev=>{
  ev.preventDefault();
  root.scrollIntoView({block:'start'});
  if(ev.detail===0) root.querySelector('[aria-pressed="true"]').focus({preventScroll:true});
 };
}

function archiveDemo(el){
 const prompts=['İki kıtayı birleştiren tren','Kanatlıların mevsimlik seyahati','Telefonumun şarjı çabuk bitiyor','Uzun mesafe koşusu'];
 const groups=['kıta kıtayı kıtalar asya avrupa','tren trenle raylı demiryoluyla marmaray trenler','kanatlıların kuş kuşlar leylek','seyahati yolculuğu göç','telefon telefonumun pil pilin bataryaları şarj şarjı piller','koşu koşusu maraton','deniz denizin denizaltı boğaz','uyku uyuyamıyorum uykusuzluk dinlenme','orman ormanlar ormanların ağaç','web internet bağlantı fiber','bisiklet pedallı bisikletle','ekmek maya mayalı','yağmur yağış bulutlar','basketbol pota','deprem fay','dergi kitap matbaa basımcılığın','çorba mercimek mercimekli'].map(words);
 const docs=db.docs.map(d=>({...d,terms:new Set(words(d.title+' '+d.text))}));
 el.innerHTML=`<div class="try"><h3>Adını bilmediğiniz bir belgeyi bulun</h3><p>“Marmaray” yazmadan ilgili belgeyi nasıl bulduk? “İlişkili kelimeleri de ara” seçimini kaldırıp sonucu karşılaştırın.</p>
 <label for="archiveQ">${docs.length} belgede ara</label><input type="search" id="archiveQ" maxlength="150" autocomplete="off" placeholder="Bir kelime veya soru yazın">
 <label class="withBox"><input id="vocab" type="checkbox" checked> İlişkili kelimeleri de ara</label>
 <div class="samples">${prompts.map(x=>`<button>${e(x)}</button>`).join('')}</div></div>
 <div class="observed" id="found" aria-live="polite"></div>`;
 function update(){
  const terms=new Set(words($('archiveQ').value.normalize('NFC')).filter(w=>w.length>1&&!['bu','bir','ve','ile','için','nasıl','nedir','neden','iki','mi','ne','var','hangi'].includes(w)));
  const expanded=new Set();
  if($('vocab').checked)for(const group of groups)if(group.some(w=>terms.has(w)))group.forEach(w=>{if(!terms.has(w))expanded.add(w)});
  const results=docs.map(d=>{
   const hits=[...terms].filter(w=>d.terms.has(w)),related=[...expanded].filter(w=>d.terms.has(w));
   return {d,hits,related,rank:hits.length*2+related.length};
  }).filter(r=>r.rank).sort((a,b)=>b.rank-a.rank);
  const out=$('found');
  if(!results.length){
   out.innerHTML=`<strong>${terms.size?'Eşleşen belge yok':'Aramak için bir konu yazın'}</strong><p>${terms.size?'Farklı bir sözcük deneyin veya ilişkili kelimeleri açın. Örnek arşiv ve sözlük sınırlıdır.':'Örneğin “Marmaray” veya “bisiklet” yazabilirsiniz.'}</p>`;return;
  }
  const {d,hits,related}=results[0];
  const highlight=s=>s.split(/(\p{L}+)/gu).map(x=>[...hits,...related].includes(x.toLocaleLowerCase('tr'))?`<mark>${e(x)}</mark>`:e(x)).join('');
  out.innerHTML=`<div class="measure">İlk eşleşme · ${results.length} belge bulundu</div><h3>${highlight(d.title)}</h3><p>${highlight(d.text)}</p>
  <div class="explain">Birebir eşleşen kelimeler · ${e(hits.join(', ')||'Yok')}${$('vocab').checked?'<br>Sözlükten gelenler · '+e(related.join(', ')||'Yok'):''}</div>
  ${results.length>1?`<details><summary>Diğer belgeler (${results.length-1})</summary>${results.slice(1).map(r=>`<p><strong>${e(r.d.title)}</strong><br>${e(r.d.text)}</p>`).join('')}</details>`:''}`;
 }
 $('archiveQ').oninput=update;$('vocab').onchange=update;
 el.querySelectorAll('.samples button').forEach((b,i)=>b.onclick=()=>{$('archiveQ').value=prompts[i];$('vocab').checked=true;update()});
 $('archiveQ').value=prompts[0];update();
}

function translationDemo(el){
 const pairs=[
  ['Çay',['İçecek','Kahvaltıda çay demledim.','I brewed tea for breakfast.','tea','demledim'],['Akarsu','Yağmurdan sonra çay taştı.','The stream overflowed after the rain.','stream','taştı']],
  ['Yüz',['Çehre','Kalabalıkta tanıdık bir yüz gördüm.','I saw a familiar face in the crowd.','face','tanıdık'],['Sayı','Salonda yüz kişi vardı.','There were a hundred people in the hall.','hundred','kişi']],
  ['Yaz',['Mevsim','Bu yaz İzmir’e gidiyoruz.','We are going to İzmir this summer.','summer','bu yaz'],['Eylem','Adını buraya yaz.','Write your name here.','Write','adını']],
  ['Bağ',['Tarım','Köyün dışında bir üzüm bağı var.','There is a vineyard outside the village.','vineyard','üzüm'],['İlişki','Aralarında güçlü bir bağ var.','There is a strong bond between them.','bond','aralarında']]
 ];
 el.innerHTML=`<div class="try"><h3>Bağlam çeviriyi nasıl değiştirir?</h3><p>Bir kelime seçin. Cümlenin bağlamını değiştirip İngilizce karşılığını inceleyin.</p>
 <label for="sourceTerm">Türkçe kelime</label><select id="sourceTerm">${options(pairs.map(p=>p[0]))}</select>
 <div class="samples" id="contexts" role="group" aria-label="Bağlam"></div></div>
 <div class="observed" id="parallel" aria-live="polite"></div>`;
 function display(){
  const [term,...examples]=pairs[+$('sourceTerm').value];
  $('contexts').innerHTML=examples.map(([name])=>`<button>${e(name)}</button>`).join('');
  const buttons=[...$('contexts').children];
  function set(i){
   const [,tr,en,word,clue]=examples[i];
   buttons.forEach((b,n)=>b.setAttribute('aria-pressed',String(i===n)));
   const highlight=(text,match)=>e(text).replace(match,'<mark>'+match+'</mark>');
   $('parallel').innerHTML=`<div class="measure">Türkçe</div><p class="phrase">${highlight(tr,term==='Bağ'&&!i?'bağı':term.toLocaleLowerCase('tr'))}</p>
   <div class="measure">İngilizce · Hazır çeviri</div><p lang="en" class="phrase">${highlight(en,word)}</p>
   <div class="explain">“${e(clue)}” ifadesi burada “${e(term.toLocaleLowerCase('tr'))}” sözcüğünün hangi anlamda kullanıldığını gösteriyor.</div>`;
  }
  buttons.forEach((b,i)=>b.onclick=()=>set(i));set(0);
 }
 $('sourceTerm').onchange=display;display();
}

function adaptationDemo(el){
 const examples=[
  ['Ulaşım','Hat numarası değişti. Hat numarası durakta yazıyor. Hat boyunca yeni duraklar açıldı. Hat numarası bilette belirtilir.'],
  ['İletişim','Hat kalitesi ölçüldü. Hat kalitesi bölgeye göre değişir. Hat arızası giderildi. Hat kalitesi iyileşti.'],
  ['Üretim','Hat hızı artırıldı. Hat hızı üretimi etkiler. Hat bakımı tamamlandı. Hat hızı yeniden ayarlandı.']
 ];
 el.innerHTML=`<div class="try"><h3>“Hat” kelimesinden sonra ne gelir?</h3><p>Bir alan seçin veya metni düzenleyin. Örneklerdeki kelimelerin sıklığı değiştikçe tahmin de değişir.</p>
 <div class="samples" role="group" aria-label="Örnek metinler">${examples.map(([t])=>`<button>${t}</button>`).join('')}</div>
 <label for="miniText">Örnek metin</label><textarea id="miniText" maxlength="2500" rows="4"></textarea>
 <label for="prefix">Başlangıç kelimesi</label><input id="prefix" value="Hat" maxlength="40" autocomplete="off"></div>
 <div class="observed" id="prediction" aria-live="polite"></div>`;
 const buttons=[...el.querySelectorAll('.samples button')];
 function recalc(){
  const starts=words($('prefix').value.normalize('NFC')),prefix=starts[0],counts=new Map();
  let total=0;
  for(const line of $('miniText').value.normalize('NFC').split(/[.!?;:\n]+/)){
   const a=words(line);
   for(let i=0;i<a.length-1;i++)if(a[i]===prefix){counts.set(a[i+1],(counts.get(a[i+1])||0)+1);total++}
  }
  const ranks=[...counts].sort((a,b)=>b[1]-a[1]);
  if(!total||starts.length!==1){$('prediction').innerHTML=starts.length!==1?'Başlangıç için tek kelime girin.':'Metinde bu kelimeden sonra gelen bir sözcük bulunamadı. Örneğin “Hat kalitesi arttı.” yazıp “Hat” kelimesini deneyin.';return}
  const top=ranks.filter(x=>x[1]===ranks[0][1]);
  $('prediction').innerHTML=`<div class="measure">Yerel kelime sayımı · ${total} örnek</div>
   <p class="phrase">${top.length===1?e($('prefix').value.trim())+' <mark>'+e(top[0][0])+'</mark>…':'Birden fazla kelime eşit sıklıkta.'}</p>
   ${ranks.slice(0,6).map(([w,n])=>`<div class="wordBar"><span>${e(w)}</span><meter aria-label="${e(w)}" min="0" max="${total}" value="${n}"></meter><strong>${n} kez</strong></div>`).join('')}
   <div class="explain">“${e(prefix)}” sözcüğünün hemen ardından gelen kelimeler sayıldı. ${ranks.length>6?'En sık geçen altı kelime gösteriliyor. ':''}Bu sayılar model puanı değildir.</div>`;
 }
 buttons.forEach((b,i)=>b.onclick=()=>{
  buttons.forEach((other,j)=>other.setAttribute('aria-pressed',String(j===i)));
  $('miniText').value=examples[i][1];$('prefix').value='Hat';recalc()
 });
 $('miniText').oninput=()=>{buttons.forEach(b=>b.setAttribute('aria-pressed','false'));recalc()};$('prefix').oninput=recalc;buttons[0].click();
}
