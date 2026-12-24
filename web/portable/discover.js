;(function(){
const pages={
 turkce:['Türkçenin zekâsını keşfet','“Yalnız” sözcüğünü taşıyın, cümlenin anlamını değiştirin.','M2 9h12m4 0h20M2 19h25m4 0h7M2 29h11m5 0h20M14 24l-5 5 5 5'],
 simulasyon:['Yapay zekâ Türkçeyi nasıl anlıyor?','Bir sonraki kelimeyi tahmin edin, hatanın izini sürün.','M4 32V22m10 10V8m10 24V15m10 17V4'],
 meslek:['BİLGE benim mesleğimde ne işe yarar?','Mesleğinizi seçin, örnek bir uygulamayı inceleyin.','M3 12h34v21H3zM14 12V6h12v6M3 19l17 4 17-4M20 20v6']
};
window.discoveryLinks=()=>`<section class="dxLinks" aria-label="Etkileşimli rehberler">${Object.entries(pages).map(([key,[title,desc,path]])=>`<a href="#${key}"><svg viewBox="0 0 40 40" aria-hidden="true"><path d="${path}" fill="none" stroke="currentColor" stroke-width="3"/></svg><strong>${title} →</strong><span>${desc}</span></a>`).join('')}</section>`;

const quizzes=[
 ['Deyim','Müdür öneriye kulak verdi.','Müdür ne yaptı?',['Öneriyi kabul etti.','Öneriyi dikkatle dinledi.'],1,'“Kulak vermek” dikkatle dinlemektir. Müdürün kararı henüz belli değil.'],
 ['İroni','Otobüs gözümüzün önünde kaçtı. “Ne güzel, tam zamanında geldik!”','Konuşan kişi ne demek istiyor?',['Geç kaldık.','Erken geldik.'],0,'İlk cümle bir ipucu veriyor. Konuşan kişi hayal kırıklığını tersini söyleyerek anlatıyor.'],
 ['Vurgu','Dosyayı BEN gönderdim.','Büyük harfle yazılan kelime vurgulanırsa hangi soru yanıtlanır?',['Hangi dosyayı gönderdin?','Dosyayı kim gönderdi?'],1,'Vurgu işi yapan kişiyi öne çıkarıyor. “DOSYAYI ben gönderdim” ise gönderilen şeyi öne çıkarır.'],
 ['Çok anlamlılık','Bahçedeki gül açtı. Sen de biraz gül.','İkinci “gül” ne anlatıyor?',['Bir çiçeği','Bir eylemi'],1,'İlki çiçeğin adı. İkincisi “gülmek” fiilinin emir biçimi. Yazılış aynı, görevi farklı.'],
 ['Gündelik dil','Yemeği bitirip ev sahibine “Eline sağlık” dedim.','Burada hangi niyet öne çıkıyor?',['Emeğine teşekkür etmek','Sağlık durumunu sormak'],0,'Sofrada bu söz, yemeği hazırlayan kişiye beğeni ve teşekkür iletir.']
];
const jobs=[
 ['Öğretmen','Ders arşivi','Kesirleri mutfakta nasıl anlatırım?','Bir elmayı dört eş parçaya bölüp üç parçayı tabağa koyun.','Sınıf düzeyi ve kazanıma göre etkinlikleri ayırın.','Örneklerin yaş grubuna uygunluğunu kontrol edin.','Veli toplantısı cuma günü.','The parent meeting is on Friday.'],
 ['Avukat','Büro arşivi','Hangi toplantıda teslim günü değişti?','12 Mayıs tutanağı — Dosyanın teslimi perşembeye alındı.','Kurgusal tutanakları tarih ve dosya koduyla ayırın.','Tarihi asıl tutanakla karşılaştırın.','Toplantı odası değişti.','The meeting room has changed.'],
 ['Doktor','Hastane danışması','Hasta yakınları arabayı nereye bırakabilir?','Ziyaretçi otoparkı B kapısının karşısındadır.','Yayımlanmış ziyaretçi rehberlerini bina bazında ayırın.','Bina planının güncelliğini danışmayla doğrulayın. Hasta bilgisi kullanmayın.','Danışma giriş katında.','The information desk is on the ground floor.'],
 ['Çiftçi','Kooperatif duyuruları','Ürünü hangi gün götüreyim?','Zeytin alımı salı sabahı merkez depoda yapılacak.','Duyuruları sezon, ürün ve köye göre ayırın.','Güncel alım takvimini kooperatiften doğrulayın.','Kasa başına bir etiket kullanın.','Use one label per crate.'],
 ['Öğrenci','Ders notları','Bitkiler besinlerini nasıl üretir?','Fotosentez sırasında ışık enerjisiyle şeker üretilir.','Notları konu ve sayfa numarasıyla bölün.','Bulduğunuz pasajı ders kitabıyla karşılaştırın.','Ödev pazartesi teslim edilecek.','The assignment is due on Monday.'],
 ['Yazılımcı','Teknik destek','Çevrimdışı kullanabilir miyim?','Yerel önbellek sayesinde kayıtlar internet olmadan okunabilir.','Yardım metinlerini sürüme göre ayırın.','İlgili sürümde bağlantıyı keserek özelliği sınayın.','Dosya kaydedilemedi.','The file could not be saved.'],
 ['Gazeteci','Haber arşivi','İlçeye ilk tren ne zaman geldi?','İstasyonun açılışında ilk sefer 5 Nisan 1962’de yapıldı.','Örnek haberleri yayın tarihi ve kaynakla etiketleyin.','Olay tarihini ikinci bir kaynaktan teyit edin.','Basın toplantısı ertelendi.','The press conference has been postponed.'],
 ['Kamu çalışanı','Belediye hizmetleri','Eskimiş kanepeyi kim alır?','Hacimli ev eşyaları için belediyeden toplama randevusu alınabilir.','Hizmet sayfalarını ilçe ve birime göre ayırın.','Sorumlu birimden sürecin hâlâ geçerli olduğunu öğrenin.','Başvurular ücretsizdir.','Applications are free of charge.']
];
const row=items=>`<div class="dxRow">${items.map((s,i)=>`<button data-choice="${i}">${s}</button>`).join('')}</div>`;
const stage=s=>`<div class="dxStage">${s}</div>`;
function quiz([,line,prompt,answers,right,why],next){
 $('dxBody').innerHTML=stage(line)+`<h2>${prompt}</h2>`+row(answers)+'<div role="status" id="dxResult"></div>';
 $('dxBody').querySelectorAll('button').forEach((b,i)=>b.onclick=()=>{
  $('dxResult').innerHTML=`<strong>${right===i?'Doğru.':'Bir daha düşünün.'}</strong> ${why} <a href="${next}">Devam →</a>`;
 });
}
function moveWord(){
 const meanings=['Ahmet dışında kimse gelmedi. “Yalnız” burada “sadece” anlamında.','Ahmet tek başına geldi. Başkaları ayrı ayrı gelmiş olabilir.','Ahmet geldi ama geç kaldı. “Yalnız” iki yargıyı birbirine bağlıyor.'];
 const body=$('dxBody');
 body.innerHTML='<p>“Yalnız” sözcüğünü bir boşluğa sürükleyin veya konumunu seçin.</p>'+stage('<div id="dxLine"></div>')+row(['Başta','Ortada','İkinci cümlede'])+'<p id="dxResult" role="status"></p>';
 const line=$('dxLine'),buttons=body.querySelectorAll('[data-choice]');
 function place(pos){
  buttons.forEach((b,i)=>b.setAttribute('aria-pressed',i===pos));
  const slot=i=>i===pos?`<button id="dxWord" aria-label="Yalnız, sonraki konuma taşı">${i?'yalnız':'Yalnız'}</button>`:`<button class="dxSlot" data-slot="${i}" aria-label="${buttons[i].textContent} konumuna taşı">⋯</button>`;
  line.innerHTML=`${slot(0)} Ahmet ${slot(1)} geldi${pos===2?',':'.'} ${slot(2)}${pos===2?' geç kaldı.':''}`;
  $('dxResult').textContent=meanings[pos];
  const word=$('dxWord');
  const change=i=>{place(i);$('dxWord').focus({preventScroll:true})};
  line.querySelectorAll('[data-slot]').forEach(b=>b.onclick=()=>change(+b.dataset.slot));
  word.onclick=()=>change((pos+1)%3);
  word.onpointerdown=ev=>{
   if(ev.button!==0||!ev.isPrimary)return;
   word.setPointerCapture(ev.pointerId);
   let target;
   word.onpointermove=m=>{
    word.style.transform=`translate(${m.clientX-ev.clientX}px,${m.clientY-ev.clientY}px)`;
    target?.classList.remove('dxOver');
    target=document.elementsFromPoint(m.clientX,m.clientY).find(el=>el.hasAttribute('data-slot'));
    target?.classList.add('dxOver');
   };
   word.onpointercancel=()=>place(pos);
   word.onpointerup=u=>{
    word.onpointermove=null;
    word.style.transform='';
    if(target)change(+target.dataset.slot);
    else if(Math.hypot(u.clientX-ev.clientX,u.clientY-ev.clientY)>6)place(pos);
   };
  };
 }
 buttons.forEach((b,i)=>b.onclick=()=>place(i));place(0);
}
function simulation(i){
 const box=$('dxBody');
 if(i===3)return quiz(['','Duyuru • Sergi cumartesi açılıyor.','“Sergi saat kaçta açılıyor?” sorusuna hangi yanıt kaynağa dayanıyor?',['Saat 10.00’da açılıyor.','Açılış saati belirtilmemiş.'],1,'10.00 kulağa makul gelse de duyuruda yok. Bir dil modeli eksik bilgiyi akıcı bir tahminle doldurabilir. Saat için kaynağı kontrol edin.'],'#simulasyon/0');
 const demos=[
  ['Bir kelime kaç parçaya ayrılır?',['Ev','Evlerimizden','Kitaplarımızda'],['Ev','Ev|ler|imiz|den','Kitap|lar|ımız|da']],
  ['Sonraki kelime ne olabilir?',['Sabah','Akşam'],['Sabah çay içtim.','Sabah çay demledim.','Sabah kahve yaptım.','Akşam kitap okudum.','Akşam çay içtim.','Akşam kitap aldım.']],
  ['Aynı şeyi farklı kelimelerle arayın',['Fiyat','Ücret','Bedel'],['Giriş ücreti 20 TL.','Kapılar dokuzda açılır.']]
 ];
 const [question,choices,data]=demos[i];
 box.innerHTML=`<h2>${question}</h2>`+row(choices)+'<div class="stack" role="status" id="dxResult"></div>';
 const buttons=box.querySelectorAll('button');
 function show(k){
  buttons.forEach((b,j)=>b.setAttribute('aria-pressed',j===k));
  const choice=choices[k],out=$('dxResult');
  if(i===0){
   const parts=data[k].split('|');
   out.innerHTML=stage(parts.map(p=>`<span>${p}</span>`).join(' '))+`<p>${parts.length} parça · Burada kök ve ekleri ayırıyoruz. Dil modelleri metni sözlüklerindeki birimlere (token) böler. Bu sınırlar eklerle örtüşmeyebilir. BİLGE’nin gerçek parçaları gösterilmiyor.</p><a href="#parca">Kendi cümlenizi inceleyin →</a>`;
  }else if(i===1){
   const samples=data.filter(s=>s.startsWith(choice)),counts=new Map();
   samples.forEach(s=>{const w=s.split(' ')[1]; counts.set(w,(counts.get(w)||0)+1)});
   out.innerHTML=stage(choice+' …')+'<p>Bu örneklerde hangi kelime daha sık geliyor?</p>'+row(['çay','kitap','kahve'])+'<div id="dxGuess" class="stack"></div>';
   out.querySelectorAll('button').forEach(b=>b.onclick=()=>{
    const n=counts.get(b.textContent)||0;
    out.querySelectorAll('button').forEach(other=>other.setAttribute('aria-pressed',other===b));
    $('dxGuess').innerHTML=`<strong>${n===Math.max(...counts.values())?'Bildiniz!':'Başka bir kelime daha sık geçiyor.'} “${b.textContent}” üç örnekte ${n} kez geçiyor.</strong>`+[...counts].sort((a,b)=>b[1]-a[1]).map(([w,n])=>`<label>${w} · ${n}/${samples.length}<progress value="${n}" max="${samples.length}"></progress></label>`).join('')+`<p>${samples.join(' ')}</p><p>Yalnızca bu üç cümlede ikinci kelimeyi sayıyoruz. Sık geçen kelime her zaman doğru devam değildir. Gerçek modeller daha geniş bağlamı kullanır.</p>`;
   });
  }else{
   const exact=data.filter(s=>s.includes(choice.toLocaleLowerCase('tr')));
   out.innerHTML=stage('“'+choice+'”')+`<p>Kaynak metin · ${data.join(' ')}</p><p><b>Birebir eşleşme</b> — ${exact[0]||'Sonuç yok.'}</p><p><b>Kavram eşleşmesi</b> — ${data[0]}</p><p>Burada fiyat, ücret ve bedeli elle eşleştirdik. Anlamsal aramada bir model, sorgu ve metinlerin sayısal gösterimlerini karşılaştırmayı mümkün kılar.</p><a href="#ara">20 sorguyu inceleyin →</a>`;
  }
 }
 buttons.forEach((b,j)=>b.onclick=()=>show(j));show(0);
}
function profession(k){
 const [,name,query,excerpt,prepare,check,tr,en]=jobs[k];
 const box=$('dxBody');
 box.innerHTML=row([name+' · Ara','İngilizceye çevir'])+'<div class="stack" id="dxResult" aria-live="polite"></div>';
 const buttons=box.querySelectorAll('button');
 function show(translate){
  buttons.forEach((b,j)=>b.setAttribute('aria-pressed',j===translate));
  const model=db.models.find(m=>m.hfId&&m.category===(translate?'translation':'embedding'));
  const steps=translate?['Kısa duyuruları ve terim listesini hazırlayın.','Türkçe metinleri ayrı ayrı çevirip asıllarıyla yan yana gösterin.','Yayımdan önce terimleri, tarihleri ve anlamı iki dili bilen birine kontrol ettirin.']:[prepare,'Sorguyu ve parçaları modelle sayılara dönüştürün. En yakın parçaları kaynaklarıyla listeleyin.',check];
  $('dxResult').innerHTML=stage(translate?tr:query)+`<p><strong>${translate?'Örnek çeviri':'Bulunması beklenen pasaj'}</strong> · ${translate?en:excerpt}</p><h2>Nasıl geliştirilir?</h2><p><a href="#modeller">${e(model.name)}</a> ${translate?'metni başka bir dile çevirmek':'soruyla benzer anlam taşıyan parçaları bulmak'} için kullanılabilir.</p><ol>${steps.map(s=>`<li>${s}</li>`).join('')}</ol><small>Gerçek uygulama için modele erişim, lisans koşullarının incelenmesi ve uygun donanım gerekir.</small>`;
 }
 buttons.forEach((b,j)=>b.onclick=()=>show(j));show(0);
}
function openPage(key,id){
 const job=key==='meslek',lang=key==='turkce';
 const labels=job?jobs.map(j=>j[0]):lang?['Sözcüğü taşı',...quizzes.map(q=>q[0])]:['Parçalama','Tahmin','Anlam arama','Hata avı'];
 const index=Object.hasOwn(labels,id)&&/^\d+$/.test(id)?Number(id):0;
 main.innerHTML=`<section class="desk stack dx"><a href="#basla">← Ana sayfa</a><h1>${pages[key][0]}</h1><p>${job?'Kurgusal çalışma örnekleri ve elle hazırlanmış çeviriler. Bu sayfada model çalışmaz.':lang?'Sözcüklerin yerini, vurguyu ve bağlamı inceleyin.':'Eğitim simülasyonu · Hazır örneklerle çalışır. BİLGE çıktısı değildir.'}</p>${job?`<label>Mesleğiniz<select id="dxJob">${options(labels)}</select></label>`:`<div class="dxRow">${labels.map((s,i)=>`<a href="#${key}/${i}" ${i===index?'aria-current="page"':''}>${s}</a>`).join('')}</div>`}<div id="dxBody" class="panel"></div><div class="dxRow">${job?'<a href="#fikir">30 proje fikri →</a><a href="#cihaz">Donanımı incele →</a>':lang?'<a href="#galeri">1.000 örneği keşfet →</a><a href="#simulasyon">Simülasyonlara geç →</a>':'<a href="#meslek">Mesleğinizde BİLGE →</a>'}</div></section>`;
 if(job){
  $('dxJob').value=index;
  $('dxJob').onchange=ev=>{const k=+ev.target.value;history.replaceState(null,'','#meslek/'+k);profession(k)};
  profession(index);
 }else if(!lang)simulation(index);
 else if(index)quiz(quizzes[index-1],'#turkce/'+((index+1)%labels.length));
 else moveWord();
}
window.discoveryRoutes=id=>Object.fromEntries(Object.keys(pages).map(key=>[key,()=>openPage(key,id)]));
})();
