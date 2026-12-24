const toolList=[
 ['arac/analiz','Metnimi analiz et','M4 19V9m6 10V4m6 15v-7m5 7H2'],
 ['arac/ara','Belgelerimde ara','M13 3H4v18h8M8 7h6M8 11h3M21 21l-4-4M19 14a4 4 0 1 1-8 0 4 4 0 1 1 8 0'],
 ['test','Türkçemi geliştir','M12 6Q7 3 2 5v14q5-2 10 1 5-3 10-1V5q-5-2-10 1v14'],
 ['arac/fark','Metinleri karşılaştır','M3 7h17l-4-4M21 17H4l4 4'],
 ['cihaz','Bilgisayarım BİLGE çalıştırır mı?','M2 4h20v13H2zM12 17v4m-5 0h10'],
 ['arac/kur','Kendi yapay zekâmı kur','M2 7l10-5 10 5-10 5zM2 12l10 5 10-5M2 17l10 5 10-5']
];
window.toolMenu=function(){
 const labels=['Metnimi analiz et','PDF ve Word’de ara','Türkçe testi çöz','Metinleri karşılaştır','BİLGE için bellek','BİLGE kurulum planı'];
 return '<div class="toolMenu" role="group" aria-labelledby="toolHeading">'+toolList.map(([route,,path],i)=>`<a href="#${route}"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linejoin="round" stroke-linecap="round" aria-hidden="true"><path d="${path}"/></svg><span>${labels[i]}</span></a>`).join('')+'</div>';
}
window.openTool=function(id){
 const item=toolList.find(t=>t[0]==='arac/'+id);
 if(!item)return home();
 const descriptions={
  analiz:'Kelime ve cümle sayılarını görün. Okumayı zorlaştırabilecek uzun cümleleri bulun.',
  ara:'Bir belge seçin veya metin yapıştırın. Sorunuzla ilgili cümleleri kaynaklarıyla birlikte bulun.',
  fark:'İki sürümü kelime ve noktalama düzeyinde karşılaştırın. Fazladan boşluklar ve satır sonları göz ardı edilir.',
  kur:'Bir hedef seçin. Hangi BİLGE modelinden başlayacağınızı ve kuruluma nasıl hazırlanacağınızı adım adım görün.'
 };
 main.innerHTML=`<section class="desk stack"><a href="#basla">← Tüm araçlar</a><h1>${item[1]}</h1><p>${descriptions[id]}</p><small>${id==='kur'?'Bu rehber otomatik kurulum yapmaz.':'İşlem cihazınızda yapılır. İçerik dışarıya gönderilmez.'}</small><div class="stack" id="workspace"></div></section>`;
 ({analiz:analysisTool,ara:fileTool,fark:compareTool,kur:setupTool})[id]();
}
const editor=(id,label,limit=50000)=>`<label>${label}<textarea spellcheck="false" autocomplete="off" id="${id}" rows="6" maxlength="${limit}" placeholder="Metni buraya yazın veya yapıştırın…"></textarea></label>`;
function editorActions(ids,samples,renderResult){
 $('workspace').insertAdjacentHTML('beforeend','<div class="actions"><button id="sample">Örnekle dene</button><button id="empty">Temizle</button></div><div id="result" class="panel" role="status"></div>');
 function fill(values){
  ids.forEach((id,i)=>$(id).value=values[i]||'');
  renderResult();
 }
 $('sample').onclick=()=>fill(samples);
 $('empty').onclick=()=>fill([]);
 ids.forEach(id=>$(id).oninput=renderResult);
 renderResult();
}
function analysisTool(){
 $('workspace').innerHTML=editor('passage','Metniniz · en fazla 50.000 karakter');
 const words=s=>s.match(/[\p{L}\p{N}]+(?:['’][\p{L}\p{N}]+)*/gu)||[];
 const segmenter=typeof Intl.Segmenter==='function'?new Intl.Segmenter('tr',{granularity:'sentence'}):null;
 editorActions(['passage'],['Vapur iskeleye yanaştı. Çocuklar martılara simit attı. Sabah erkenden yola çıkan yolcular, Boğaz’ın iki yakasını birleştiren köprünün altından geçerken kıyıdaki renkli evlerin güneşle birlikte nasıl aydınlandığını uzun uzun seyretti.'],()=>{
  const text=$('passage').value.trim(),n=words(text).length;
  const parts=segmenter?Array.from(segmenter.segment(text),x=>x.segment):text.split(/[.!?\n]+/);
  const lines=parts.filter(x=>words(x).length),long=lines.filter(x=>words(x).length>20);
  $('result').innerHTML=`<div class="metrics"><div><b>${n}</b>Kelime</div><div><b>${lines.length}</b>Cümle</div><div><b>${lines.length?(n/lines.length).toLocaleString('tr',{maximumFractionDigits:1}):'—'}</b>Kelime / cümle</div></div>`+
   (!n?'Analiz için metin girin.':`<h3>Okunabilirlik</h3><p>${long.length?long.length+' uzun cümle var. Her birini tek bir düşünce anlatacak şekilde bölmeyi deneyin.':'20 kelimeyi aşan cümle yok.'}</p>${long.slice(0,5).map(x=>'<blockquote>'+e(x)+'</blockquote>').join('')}<small>Cümle uzunluğu tek başına okuma düzeyini belirlemez. İlk beş uzun cümle gösterilir.</small>`);
 });
}
// Extract literal passages so the reader can verify every answer.
async function documentAnswers(question,rows,active){
 const lower=s=>s.normalize().toLocaleLowerCase('tr');
 const tokens=s=>lower(s).match(/[\p{L}\p{N}]+/gu)||[];
 const ignore=new Set(('bu şu bir ve ile veya da de için göre ilgili hakkında belge belgenin belgede belgelerde belgedeki dosyada dosyadaki metinde metindeki bana söyler misin kaç kaçta kaçtır ne nedir nelerdir nerede nereye nereden zaman zamanında hangi tarihte tarihinde saat kim kimdir kimin tarafından nasıl neden kadar mı mi mu mü mıdır midir mudur müdür var yazıyor belirtilen olan olarak oluyor olacak yapılacak yapılır').split(' '));
 const q=lower(question);
 const terms=[...new Set(tokens(q).filter(t=>!ignore.has(t)&&t.length>1))];
 if(!terms.length)return [];
 const groups=['ücret fiyat bedel tutar maliyet','sona bitiş son bitiyor biter bitecek','başlangıç başla','yer konum adres','gerekli gereken','amaç hedef','süre müddet','zaman tarih'].map(g=>g.split(' '));
 function related(a,b){
  if(a===b)return 1;
  if(/\d/.test(a+b))return 0;
  const min=Math.min(a.length,b.length);
  if(min>=4&&(a.startsWith(b)||b.startsWith(a)))return .9;
  if(min>=5&&a.slice(0,5)===b.slice(0,5))return .75;
  if(groups.some(g=>g.some(w=>a.startsWith(w))&&g.some(w=>b.startsWith(w))))return .8;
  return 0;
 }
 const date=/ne zaman|hangi tarih|tarihi ne|hangi gün/.test(q);
 const money=/ücret|fiyat|maliyet|bedel|kaç (tl|lira)/.test(q);
 const quantity=/kaç|ne kadar/.test(q);
 const found=[];
 let tick=0;
 for(const [name,text] of rows){
  for(const part of text.matchAll(/[^\r\n]{1,750}/gu))for(const sentence of part[0].split(/(?<=[.!?])\s+/u)){
   if(++tick%250===0){
    await new Promise(done=>setTimeout(done,0));
    if(!active())return [];
   }
   const quote=sentence.trim();
   if(!quote||quote.endsWith('?'))continue;
   const s=lower(quote);
   if(date&&!/\d|ocak|şubat|mart|nisan|mayıs|haziran|temmuz|ağustos|eylül|ekim|kasım|aralık|pazar|salı|çarşamba|perşembe|cuma|bugün|yarın|hafta|sabah|akşam/.test(s))continue;
   if(money&&!/\d|ücretsiz|bedelsiz|alınma|ödenme|yok/.test(s))continue;
   if(quantity&&!money&&!/\d|bir |iki |üç |dört |beş |altı |yedi |sekiz |dokuz |on /.test(s))continue;
   const words=tokens(s);
   const scores=terms.map(t=>words.reduce((best,w)=>best===1?1:Math.max(best,related(t,w)),0));
   const hits=scores.filter(Boolean).length;
   if(hits<Math.ceil(terms.length*2/3))continue;
   const score=scores.reduce((a,b)=>a+b,0)/terms.length;
   if(score<.58)continue;
   if(found.some(x=>x.quote===quote&&x.name===name))continue;
   found.push({name,quote,score});
   found.sort((a,b)=>b.score-a.score);
   if(found.length>3)found.pop();
  }
 }
 return found;
}

function fileTool(){
 $('workspace').innerHTML=`<h3>Belge ekle</h3><label>PDF, Word (.docx), TXT, MD, CSV veya JSON · toplam 20 MB<input type="file" multiple accept=".pdf,.docx,.txt,.md,.csv,.json" id="files"></label><details><summary>Hangi belgeleri arayabilirim?</summary><small>PDF’de seçilebilir metin, Word’de ana metin ve tablolar aranır. Taranmış görseller okunmaz. Eski .doc belgelerini .docx olarak kaydedin. Düz metin için UTF-8 kullanın. PDF başına sınır 500 sayfadır.</small></details><small id="loaded"  role="status"></small><details id="pasteBox"><summary>Veya metin yapıştırın</summary>${editor('paste','Belge metni yapıştırın · en fazla 50.000 karakter')}</details><form id="askForm" class="stack" autocomplete="off">
 <label>Belgede yanıt ara<input type="text" id="question" maxlength="240" required spellcheck="false" autocomplete="off" placeholder="Örneğin, başvurular ne zaman bitiyor?"></label>
 <small>Arama, sorunuzdaki sözcüklere göre belgeden alıntı yapar. Yapay zekâ modeli çalıştırılmaz.</small>
 <div class="actions"><button class="primary" id="ask" type="submit">İlgili cümleleri bul</button></div>
 <div id="answer" role="status"></div></form><label>Aranacak ifade<input id="term" type="search" spellcheck="false" maxlength="150" autocomplete="off" placeholder="Belgede bir kelime veya ifade arayın"></label>`;
 const demoText='İstanbul vapurları sabah erken kalkar. İstanbul’da ilk sefer saat 06.30’da başlar.';
 let docs=[],generation=0,demo=false,busy=false;
 $('workspace').insertAdjacentHTML('beforeend','<div class="actions"><button id="sample">Örnekle dene</button><button class="primary" id="findText" hidden>Belgede ara</button><button id="empty">Temizle</button></div><div id="result" class="panel" role="status"></div>');
 let request=0;
 function resetAnswer(clear=false){
  request++;
  $('answer').textContent='';
  if(clear)$('question').value='';
 }
 $('question').oninput=()=>resetAnswer();
 $('askForm').onsubmit=async event=>{
  event.preventDefault();
  const question=$('question').value.trim(),answer=$('answer');
  if(!question||busy||(!docs.length&&!$('paste').value.trim()))return;
  resetAnswer();
  const id=++request;
  const active=()=>id===request&&answer===$('answer');
  answer.textContent='Belgede aranıyor…';
  const rows=[...docs,['Yapıştırılan metin',$('paste').value]];
  const matches=await documentAnswers(question,rows,active);
  if(!active())return;
  answer.innerHTML=matches.length?'<h3>Belgeden alıntı</h3>'+matches.map(({name,quote})=>'<blockquote>'+e(quote)+'<small>'+e(name)+'</small></blockquote>').join(''):'Bu soruya yeterince yakın bir bölüm bulamadım. Konuyu veya belgedeki ifadeyi kullanarak tekrar sorun.';
 };
 function searchDocs(){
  const term=$('term').value.trim().normalize().toLocaleLowerCase('tr');
  const hasText=docs.length>0||!!$('paste').value.trim();
  $('ask').disabled=busy||!hasText;
  $('sample').hidden=busy||hasText||!!$('files').files.length;
  $('findText').hidden=!hasText;
  $('findText').textContent=docs.length?'Belgelerde ara':'Metinde ara';
  if(busy){$('result').textContent='Belgeler okunuyor…';return}
  if(!hasText){$('result').textContent='Aramak için bir belge seçin veya metin yapıştırın.';return}
  if(!term){
   const [name,text]=docs[0]||['Yapıştırılan metin',$('paste').value];
   $('result').innerHTML='<strong>Önizleme · '+e(name)+'</strong><p>'+e(text.slice(0,180))+(text.length>180?'…':'')+'</p><p>Aramak istediğiniz ifadeyi yazın.</p>';
   return;
  }
  let total=0,html='';
  for(const [name,text] of [...docs,['Yapıştırılan metin',$('paste').value]]){
   const source=text.normalize(),lower=source.toLocaleLowerCase('tr');
   let at=0;
   while((at=lower.indexOf(term,at))!==-1){
    const end=at+term.length;
    if(++total<=30)html+=`<div><strong>${e(name)}</strong><p>${at>55?'…':''}${e(source.slice(Math.max(0,at-55),at))}<mark>${e(source.slice(at,end))}</mark>${e(source.slice(end,end+75))}${source.length>end+75?'…':''}</p></div>`;
    at=end;
   }
  }
  $('result').innerHTML='<h3>'+total+' eşleşme</h3>'+(total>30?'İlk 30 sonuç gösteriliyor.':'')+html;
 }
 $('term').oninput=searchDocs;
 $('paste').oninput=()=>{resetAnswer();demo=false;searchDocs()};
 $('findText').onclick=()=>{
  searchDocs();
  if(!$('term').value.trim())$('term').focus();
  else $('result').scrollIntoView({block:'nearest'});
 };
 $('sample').onclick=()=>{
  resetAnswer();
  $('question').value='İlk sefer saat kaçta?';
  demo=true;
  $('pasteBox').open=true;
  $('paste').value=demoText;
  $('term').value='istanbul';
  searchDocs();
 };
 $('empty').onclick=()=>{
  resetAnswer(true);
  generation++;
  demo=busy=false;
  docs=[];
  $('pasteBox').open=false;
  for(const id of ['files','paste','term'])$(id).value='';
  $('loaded').textContent='';
  searchDocs();
 };
 searchDocs();
 $('files').onchange=async()=>{
  resetAnswer(true);
  const version=++generation,files=Array.from($('files').files);
  if(demo){
   $('paste').value='';
   $('pasteBox').open=false;
   if($('term').value==='istanbul')$('term').value='';
   demo=false;
  }
  docs=[];
  $('loaded').textContent='';
  busy=false;
  if(files.length>100||files.reduce((n,f)=>n+f.size,0)>20000000){
   $('loaded').textContent='En fazla 100 dosya ve toplam 20 MB seçin.';
   searchDocs();return;
  }
  busy=!!files.length;
  searchDocs();
  if(!busy)return;
  const names=[];
  const skipped=[],items=[],status=$('loaded');
  const active=()=>version===generation&&status===$('loaded');
  let size=0;
  for(const f of files){
   if(!active())return;
   status.textContent=f.name+' okunuyor…';
   try{
    const ext=f.name.split('.').pop().toLowerCase();
    const data=new Uint8Array(await f.arrayBuffer());
    if(!active())return;
    let rows;
    if(ext==='pdf')rows=await window.pdfText(data,f.name,active,(i,n)=>{status.textContent=f.name+' · Sayfa '+i+' / '+n});
    else if(ext==='docx')rows=[[f.name,await window.wordText(data)]];
    else if(/\.(txt|md|csv|json)$/i.test(f.name))rows=[[f.name,new TextDecoder('utf-8',{fatal:true}).decode(data)]];
    else{skipped.push(f.name+' — '+(ext==='doc'?'DOCX olarak kaydedin.':'Biçim desteklenmiyor.'));continue}
    if(!active())return;
    const length=rows.reduce((sum,row)=>sum+row[1].length,0);
    if(!rows.some(row=>row[1].trim())){skipped.push(f.name+' — Metin bulunamadı.');continue}
    if(size+length>20000000){skipped.push(f.name+' — Toplam metin sınırı aşıldı.');continue}
    size+=length;
    items.push(...rows);
    names.push(f.name);
   }catch(err){
    skipped.push(f.name+' — '+(err instanceof FileNotice?err.message:'Dosya okunamadı. Biçimi ve parola korumasını kontrol edin.'));
   }
  }
  if(!active())return;
  docs=items;
  busy=false;
  status.textContent=[names.length?'Aramaya hazır · '+names.join(', '):'',...skipped].filter(Boolean).join('\n');
  searchDocs();
 };
}
function compareTool(){
 $('workspace').innerHTML='<div class="pair">'+editor('beforeText','İlk metin · 10.000 karakter',10000)+editor('afterText','Yeni metin · 10.000 karakter',10000)+'</div>';
 const tokens=s=>s.match(/[\p{L}\p{M}\p{N}]+|[^\s]/gu)||[];
 editorActions(['beforeText','afterText'],['Kedi köpeği kovaladı.','Köpek kediyi yavaşça kovaladı.'],()=>{
  const a=tokens($('beforeText').value),b=tokens($('afterText').value);
  if(!a.length||!b.length){$('result').textContent='İki metni de girin.';return}
  let prefix=0,suffix=0;
  while(prefix<a.length&&a[prefix]===b[prefix])prefix++;
  while(suffix<Math.min(a.length,b.length)-prefix&&a[a.length-1-suffix]===b[b.length-1-suffix])suffix++;
  const head=a.splice(0,prefix),tail=a.splice(a.length-suffix);
  b.splice(0,prefix);b.splice(b.length-suffix);
  if(a.length*b.length>4000000){$('result').textContent='Karşılaştırma için daha kısa bölümler seçin.';return}
  const table=Array.from({length:a.length+1},()=>new Uint16Array(b.length+1));
  for(let i=a.length-1;i>=0;i--)for(let j=b.length-1;j>=0;j--)
   table[i][j]=a[i]===b[j]?table[i+1][j+1]+1:Math.max(table[i+1][j],table[i][j+1]);
  let i=0,j=0,html=e(head.join(' '));
  while(i<a.length||j<b.length){
   if(a[i]===b[j]){html+=' '+e(a[i++]);j++}
   else if(j===b.length||(i<a.length&&table[i+1][j]>=table[i][j+1]))html+=' <del>'+e(a[i++])+'</del>';
   else html+=' <ins>'+e(b[j++])+'</ins>';
  }
  html+=' '+e(tail.join(' '));
  $('result').innerHTML=`<div><del>${a.length-table[0][0]} silinen</del> <ins>${b.length-table[0][0]} eklenen</ins></div><p>${html.replace(/ ([.,!?;:])/g,'$1')}</p>`;
 });
}
function setupTool(){
 $('workspace').innerHTML=`<div class="pair"><label>Amacım<select id="goal">${options(['Belgelerde anlam aramak','Metin çevirmek','Bir modeli alanıma uyarlamak'])}</select></label><label>Bilgisayarım<select id="platform">${options(['Windows','macOS · Apple Silicon','Linux'])}</select></label></div><div id="plan" class="panel" aria-live="polite"></div>`;
 function update(){
  const g=+$('goal').value,p=+$('platform').value;
  const model=db.models.find(m=>m.category===['embedding','translation','base'][g]&&m.hfId);
  const test=[
   'İki kısa belge ve bir soru seçin. Metinleri vektörlere dönüştürüp soruya en yakın belgeyi kontrol edin. <a href="#oku/python-ile-bilge-embedding">Python örneği →</a>',
   'Model kartındaki dil çiftlerinden birini seçin. Karttaki örnekle başlayın, ardından kısa bir çeviride özel adları ve sayıları kontrol edin.',
   'Önce kullanım izniniz olan birkaç örneği eğitim ve değerlendirme için ayırın. Temel model doğrudan sohbet için hazır değildir. Eğitim ek bellek gerektirir. <a href="#oku/base-ve-instruct-farki">Model türlerini inceleyin →</a>'
  ][g];
  $('plan').innerHTML=`<h3>${e(model.name)}</h3>
   <ol><li><strong>Belleği kontrol edin.</strong> ${['Görev Yöneticisi’nde Performans bölümünden ayrılmış GPU belleğine bakın.','Bu Mac Hakkında ekranından birleşik belleğe bakın. <a href="#oku/apple-silicon-uzerinde-calistirma">Apple Silicon rehberi</a>','Ekran kartınızın sistem bilgilerinden VRAM değerini bulun.'][p]} <a href="#cihaz">Belleği karşılaştırın →</a></li>
   <li><strong>Erişimi hazırlayın.</strong> <a href="${e(model.links.huggingface)}" target="_blank" rel="noopener noreferrer">Model kartını ↗</a> ve lisansı inceleyin. Uygun bulursanız erişim talebini kendiniz tamamlayın.</li>
   <li><strong>Python ortamı oluşturun.</strong> Python kuruluysa boş bir klasörde ${p?'terminali':'PowerShell’i'} açın.<pre>${p?'python3 -m venv .venv\nsource .venv/bin/activate':'py -m venv .venv\n.\\.venv\\Scripts\\Activate.ps1'}</pre></li>
   <li><strong>Dosyaları hazırlayın.</strong> <a href="#oku/bilge-nasil-indirilir">İndirme rehberini</a> izleyin. Model kartındaki bağımlılıkları ve özel kodu çalıştırmadan önce inceleyin. Erişim anahtarınızı paylaşmayın.</li>
   <li><strong>İlk deneme.</strong> ${test}</li></ol><small>Modelin bu donanımda çalıştığı doğrulanmadı.</small>`;
 }
 $('goal').onchange=$('platform').onchange=update;
 update();
}
