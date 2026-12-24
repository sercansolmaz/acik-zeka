// Illustrated grammar activities. No scores or model outputs.
window.sentenceGallery = function sentenceGallery(initial,kit){
 const {rows,root,escape,original}=kit;
 const all=[['İlk deney',['kedi','kedi','yi'],['köpek','köpeğ','i'],'kovaladı','a'],...rows];
 const topics=[...new Set(rows.map(x=>x[0]))];
 const cap=s=>s[0].toLocaleUpperCase('tr')+s.slice(1);
 const ink='#112953',paper='#fff9e8',orange='#f65a33',gold='#ffbd36',teal='#08786c',blue='#2556bb';
 const path=(d,c=ink)=>`<path d="${d}" fill="${c}"/>`;
 const stroke=(d,c=ink,w=5)=>`<path d="${d}" fill="none" stroke="${c}" stroke-linecap="round" stroke-linejoin="round" stroke-width="${w}"/>`;
 const oval=(x,y,r,c=ink,h=r)=>`<ellipse cx="${x}" cy="${y}" rx="${r}" ry="${h}" fill="${c}"/>`;
 const box=(x,y,w,h,c=ink,r=6)=>`<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${r}" fill="${c}"/>`;
 const eye=(x,y)=>oval(x,y,11,paper)+oval(x+3,y,6);
 const many=(n,fn)=>Array.from({length:n},(_,i)=>fn(i)).join('');
 const hash=name=>[...name].reduce((n,v)=>(31*n+v.charCodeAt(0))%10007,7);
 function land(n,c){
  const fur=({'tilki':orange,'ayı':'#925137','geyik':'#b77532','kurt':'#4d6584','tavşan':'#7766ac','sincap':'#be4d25','kirpi':'#783f2b'})[n]||c;
  if(n==='arı')return oval(-24,-10,35,paper,47)+oval(18,-12,31,'#b7e7ff',43)+oval(0,28,64,gold,40)+stroke('M-31 0Q-48 32 -31 55M-3 -6Q-17 28 -4 61',ink,14)+eye(34,18);
  const turtle=n==='kaplumbağa',bunny=n==='tavşan';
  let ears=oval(30,-23,18,fur)+oval(64,-22,17,fur);
  if(bunny)ears=oval(33,-40,14,fur,48)+oval(64,-38,13,fur,46)+oval(34,-41,6,'#ffb6a0',33);
  if(['tilki','kurt'].includes(n))ears=path('M16 0L8 -57 46 -30 75 -54 74 -4Z',fur);
  if(n==='geyik')ears+=stroke('M33 -18L10 -57V-79M11 -56L-10 -64M52 -21L74 -60V-78M74 -58L90 -68','#7d4226',8);
  const tail=n==='sincap'?stroke('M-52 40C-141 -28 -55 -94 -47 -36','#963b25',34):bunny?oval(-65,35,20,paper):path('M-45 26Q-91 20 -103 -19Q-106 49 -49 54Z',fur);
  const legs=stroke('M-44 48L-54 82H-41M22 46L38 82H48',ink,12);
  if(turtle)return legs+oval(-10,36,66,teal,43)+path('M-56 43L-32 7 8 9 36 45Z','#71c884')+oval(60,31,28,'#5eb857')+eye(70,26);
  return tail+legs+(n==='kirpi'?path('M-67 61L-101 20 -77 18 -85 -15 -57 0 -52 -37 -23 -10 -2 -38 23 22Z'):'')+oval(-13,31,60,fur,40)+ears+oval(46,6,40,fur,39)+oval(71,24,30,paper,17)+oval(96,18,8)+eye(60,0);
 }
 function bird(n){
  const c=({'karga':ink,'şahin':'#935338','leylek':paper,'martı':paper,'ördek':teal,'baykuş':'#95532b','kartal':'#5e3723','güvercin':'#70899f','serçe':'#cb8444'})[n];
  if(n==='baykuş')return path('M-59 -54L0 -32 59 -54V42Q0 102 -59 42Z',c)+oval(-24,0,24,gold)+oval(24,0,24,gold)+eye(-24,0)+eye(24,0)+path('M-8 18H8L0 32Z',orange);
  return path('M-42 3L-106 -16 -83 20 -99 32 -33 32Z',c)+oval(-4,18,68,c,35)+oval(51,-5,32,c)+eye(59,-10)+path(n==='leylek'?'M76 -10L132 0 76 5Z':'M74 -12L106 3 74 9Z',orange)+path('M16 24Q-49 24 -80 -60L-41 -41 -53 -67Q8 -53 16 24',n==='karga'?'#364f76':n==='ördek'?gold:ink);
 }
 function fish(n){
  if(n==='ahtapot'||n==='yengeç')return many(6,i=>stroke(`M${i*16-40} 21q${i*12-30} 8 ${i*19-48} 43`,orange,10))+oval(0,0,63,orange,n==='ahtapot'?60:35)+eye(-20,-4)+eye(20,-4)+(n==='yengeç'?stroke('M-45 0L-81 -26M45 0L81 -26',orange,12)+oval(-84,-34,20,orange)+oval(84,-34,20,orange):'');
  const c=n==='yunus'?blue:n==='balık'?orange:n==='fok'?'#777a90':ink;
  return path('M-54 6L-106 -39 -90 8 -104 48Z',c)+(n==='fok'?oval(57,-22,38,c):path('M-30 -16L-43 -64Q-2 -49 19 -16Z',c))+oval(2,7,79,c,n==='balina'?58:39)+oval(14,25,56,paper,16)+eye(50,n==='fok'?-24:-7)+path('M9 10L-26 44 15 32Z',c)+(n==='balina'?stroke('M30 -55Q21 -83 6 -72M31 -55Q43 -83 58 -74',blue,6):'');
 }
 function vehicle(n,c){
  if(['vapur','tekne','feribot','yelkenli'].includes(n))return path('M-109 26H110L76 69H-76Z',c)+(n==='yelkenli'?stroke('M0 -81V26')+path('M-7 -72V18H-86ZM8 -51V19H82Z',orange):box(-72,-20,144,46,paper)+box(-40,-44,80,24,c)+many(n==='tekne'?3:6,i=>box(-60+i*21,-8,15,18,ink,2)))+stroke('M-106 75H110',blue);
  const truck=n==='kamyon'||n==='traktör',bus=n==='otobüs'||n==='minibüs';
  return (truck?box(-100,-38,104,86,n==='kamyon'?ink:teal)+box(10,-19,64,66,c)+box(36,-9,32,29,paper):bus?box(-100,n==='otobüs'?-48:-28,195,n==='otobüs'?100:80,c)+many(5,i=>box(-88+36*i,-16,29,32,paper,3)):path('M-72 14L-40 -33H37L70 17Z',c)+path('M-51 8L-30 -22H25L54 8Z',paper)+stroke('M0 -24V10',c,8))+
  box(-99,14,199,41,c,11)+(n==='taksi'?box(-17,-47,34,15,ink,4):'')+oval(-57,55,n==='traktör'?33:22)+oval(61,55,22)+oval(-57,55,9,paper)+oval(61,55,9,paper)+box(82,22,15,10,paper);
 }
 function tech(n,c){
  if(n==='robot')return stroke('M0 -48V-76')+oval(0,-75,10,orange)+box(-66,-48,132,94,ink,20)+box(-53,-35,106,60,c,14)+eye(-24,-7)+eye(24,-7)+box(-40,51,80,21,c);
  if(n==='uydu')return stroke('M-90 0H90')+box(-103,-41,61,82,blue)+box(42,-41,61,82,blue)+box(-33,-33,66,66,gold)+path('M-33 -42Q0 -11 33 -42Z')+stroke('M0 -33V-68')+oval(0,-68,8);
  if(n==='helikopter')return path('M-16 0L-100 -27V11L-11 32Z',ink)+oval(24,12,68,orange,44)+oval(53,6,26,paper)+stroke('M16 -35V-57M-76 -57H107M-39 69H90M8 50V69M48 48V69',ink,8);
  if(n==='roket')return path('M-36 27L-63 69 -8 54 62 69 32 23Z',ink)+path('M-18 43L0 91 18 43Z',orange)+path('M-27 43Q-52 -23 0 -87Q51 -22 27 43Z',c)+oval(0,-18,18,paper);
  const w=n==='bilgisayar'?165:n==='tablet'?113:73;
  return box(-w/2,-69,w,131)+box(8-w/2,-57,w-16,102,c)+path('M-20 7L-3 21 22 -21 0 2Z',paper)+(n==='bilgisayar'?box(-48,66,96,11):oval(0,53,5,paper));
 }
 function person(n,c,h){
  if(n==="Arda")h=4;
  const skin=['#ffbd8a','#c47946','#ffce96','#e49a67'][h%4];
  const hair=['dede','nine'].includes(n)?'#767d91':h%3?'#36253e':'#7f4127';
  return (h%2?oval(0,-4,61,hair,70):'')+path('M-82 84Q-80 28 0 27Q78 28 82 84Z',c)+box(-16,16,32,35,skin,13)+oval(0,-15,51,skin,55)+path(h%3?'M-51 -6Q-70 -83 -5 -76Q59 -83 52 -16L29 -44Q-5 -22 -38 -34Z':'M-53 -12Q-80 -75 -29 -71Q32 -106 56 -50L38 -29 22 -41 -35 -42Z',hair)+oval(-17,-13,5)+oval(20,-13,5)+stroke('M-10 12Q1 23 14 10',ink,4)+(h%4===0?stroke('M-32 -24h28V-5Q-18 5 -32 -6ZM6 -24H34V-6Q20 3 6 -5ZM-4 -16H6',ink,3):'')+(n==='aşçı'?box(-52,-89,104,49,paper,16):n==='ressam'?oval(-9,-60,61,orange,19):'')+path('M-16 46L0 65 16 46Z',paper);
 }

 function landscape(g,i){
  const base=box(0,213,1000,90,'#c2d9f6',0);
  const clouds=many(3,k=>`<g transform="translate(${64+k*415} ${55-k%2*22})">${oval(0,0,68,'white',9)+oval(-11,-10,24,'white',19)+oval(13,-6,25,'white',14)}</g>`);
  const city=many(21,k=>{const y=105+((k*47)%76);return box(k*50,y,48,120,'#afcbef',1)+many(3,j=>box(k*50+6+13*j,y+10,8,14,'#e3f2ff',0))});
  const hills=path('M0 125Q150 70 392 178T1000 108V300H0Z','#bdd9f7')+path('M0 175Q190 230 600 155T1000 195V300H0Z','#94bdea');
  const water=box(0,177,1000,127,'#82c3fa',0)+many(32,k=>box(k*137%990,189+k*29%104,46,4,'#c4eaff',2));
  const sky=oval(882,59,47,g===2?'#b3e7fa':gold)+clouds;
  switch(g){
   case 0:return sky+hills+many(10,k=>`<g transform="translate(${k<5?24+k*66:968-(k-5)*66} ${218-k%3*12})">${path('M-48 0L0 -134 48 0Z',k%2?'#63b4a4':'#8accb5')}</g>`)+box(0,212,1000,90,'#b8e1cd',0);
   case 1:return sky+hills+`<g transform="translate(0 170) scale(1.3)">${clouds}</g>`;
   case 2:return box(0,0,1000,300,'#c4eafa',0)+many(26,k=>`<circle cx="${k*197%1000}" cy="${k*43%211}" r="${5+k%6}" stroke="white" stroke-width="3" fill="none"/>`)+water+many(8,k=>stroke(`M${k<4?10+k*26:990-(k-4)*26} 305q38 -50 0 -91t0 -90`,'#329ca6',15));
   case 3:return i>36?sky+city+water:sky+city+base+many(10,k=>box(k*106,255,58,6,paper,0));
   case 4:return sky+hills+box(0,160,1000,144,'#9dddc8',0)+stroke('M0 215H1000M500 160V300M70 183H930L1040 294H-40Z',paper,4)+`<ellipse cx="500" cy="219" rx="97" ry="37" stroke="white" stroke-width="4" fill="none"/>`;
   case 5:return box(75,9,850,184,'#86b2b5')+box(84,18,832,166,'#b4dcd9')+box(383,176,48,7,paper)+base;
   case 6:return box(0,210,1000,99,'#f3c3a3')+many(8,k=>box(k<4?k*31:970-(k-4)*31,-62,39,323,k%2?'#ae3943':'#ce5055',19));
   case 8:return many(12,k=>stroke(`M${k*94} 0v75l36 36v189`,'#bed7f3',3)+oval(k*94,74,7,'#9abfe5'))+base;
   case 10:return many(8,k=>box(k*125,4,122,115,'#acd7d4')+box(56+k*125,81,11,20,teal))+box(0,170,1000,130,'#e6c4a0',0);
   case 11:return many(3,j=>many(37,k=>box(k*27,18+68*j+k%4*6,24,58-k%4*6,['#97bacf','#a8ccc9','#f4cb90','#b2bdec'][k%4],2))+box(0,76+68*j,1000,10,'#a18a78',0))+base;
   case 12:return sky+hills+many(16,k=>stroke('M'+k*68+' 240v-60',teal,6)+oval(k*68,175-k%3*6,17,k%2?orange:gold))+box(0,212,1000,90,'#86ceb2',0);
   case 13:return sky+city+many(4,k=>box(k*250+4,0,244,215,'none')+box(k*250,0,12,222,'#7994bd',0))+base+box(0,205,1000,12,'#6381aa',0);
   case 14:return many(5,k=>stroke('M0 '+(44+k*29)+'h1000','#abc2e1',3))+many(6,k=>oval(k*188+32,44+29*(k%5),14,'#819bc4',10)+box(k*188+42,29*(k%5),5,46,'#819bc4'))+base;
   case 15:return sky+path('M0 220L120 44 270 183 400 25 600 200 836 60 1000 202V300H0Z','#a4c1de')+hills+path('M375 300L500 177 625 300Z','#edb860');
   case 16:return sky+city+many(16,k=>box(k*63,-25,64,94,k%2?'#e88774':paper,28))+base;
   case 17:return path('M0 66L500 0 1000 66Z','#a1bbd7')+many(7,k=>box(k*154+20,68,44,172,paper))+base;
   case 18:return sky+hills+stroke('M40 218V43H960V218','#e98255',14)+stroke('M416 43V188H584V43',ink,5)+base;
   case 19:return box(0,28,1000,160,'#f5deba')+many(5,k=>box(30+k*204,41,120,128,paper)+oval(90+k*204,104,42,['#f5af7d','#87cdb5','#9ac3eb'][k%3]))+base;
   case 20:return sky+water+path('M0 247Q500 210 1000 253V300H0Z','#ffd997');
   case 21:return many(12,k=>stroke('M'+k*89+' 21l55 58 -55 80','#99bedc')+oval(k*89,21,14,'#7fadd4')+oval(k*89+55,79,18,'#a6cfce'))+base;
   case 22:return sky+city+base+stroke('M40 90V25H120M880 25H960V90M40 205V275H120M880 275H960V205',paper,10);
   case 23:return many(40,k=>box(k%10*100,Math.floor(k/10)*75,100,75,(k+Math.floor(k/10))%2?'#a9c9ea':'#e2effb',0));
   case 24:return sky+city+base+many(20,k=>path('M'+k*50+' '+(50*Math.sin(k/6.05))+'h50l-25 44Z',[teal,orange,gold,blue][k%4]));
   default:return sky+city+base;
  }
 }
 function symbol(v,g){
  if(g===23)return oval(0,-27,23)+path('M-13 -10H13L27 33H-27Z')+box(-39,31,78,14);
  if(g===14)return oval(-25,29,19,blue,13)+oval(23,17,19,blue,13)+stroke('M-10 28V-28L38 -40V17M-10 -14L38 -26',blue,10);
  if(g===22)return box(-49,-28,98,64)+box(-24,-40,44,17)+oval(0,3,24,paper)+oval(0,3,17,blue)+oval(6,-3,6,paper);
  if(g===21)return stroke('M-17 -43H17M-12 -41V-7L-43 42H43L12 -7V-41',ink,7)+path('M-28 33L-15 12H15L28 33Z',teal);
  if(g===13)return box(-54,-28,108,56,gold)+many(5,k=>box(-19,k*11-24,5,7,ink))+box(-2,-9,39,6,ink)+box(-2,4,22,6,ink);
  if(g===15)return oval(0,0,49,ink)+oval(0,0,41,paper)+path('M-26 27L-8 -8 26 -27 8 8Z',orange)+oval(0,0,6);
  if(g===17)return box(-51,-43,102,86,ink)+box(-43,-35,86,70,paper)+oval(15,-13,11,gold)+path('M-39 29L-8 -14 34 29Z',teal);
  if(g===19)return oval(0,0,48,paper)+oval(-26,6,11,orange)+oval(0,-23,11,blue)+oval(26,5,11,gold)+oval(0,24,9,teal);
  if(g===24)return path('M-24 0L-55 -27V27ZM24 0L55 -27V27Z',orange)+oval(0,0,31,gold)+stroke('M-18 -19L8 24M-4 -25L21 17',paper,7);
  if(g===16)return oval(-16,8,30,orange,35)+oval(16,8,30,orange,35)+stroke('M0 -11V-43',ink,6)+oval(17,-33,20,teal,10);
  if(g===20)return oval(0,0,46,paper)+oval(0,0,30,orange)+oval(0,0,17,blue)+stroke('M0 -44V-31M0 31V44M-44 0H-31M31 0H44',orange,13);
  if(g===18)return path('M0 -48L36 -12 0 40 -36 -12Z',orange)+path('M0 -48L36 -12H0V40L-36 -12H0Z',gold);
  if(g===12)v='çiçek';
  if(g===11)v='kitap';
  if(g===10&&!/çay|su ver/.test(v))return oval(0,0,48,paper)+oval(0,0,35,'#adc8ea')+oval(0,0,30,gold)+oval(-10,-8,6,teal)+oval(10,11,5,teal);
  if(/anahtar/.test(v))return oval(-22,0,26,gold)+oval(-22,0,11,ink)+stroke('M0 0H46V16M28 0V14',gold,13);
  if(/madalya/.test(v))return path('M-41 -46H-15L0 -12 15 -46H41L9 13H-9Z',blue)+oval(0,18,30,gold)+oval(0,18,17,orange);
  if(/bal verdi/.test(v))return box(-33,-30,66,69,gold,15)+box(-36,-39,72,15,ink)+box(-23,-9,46,30,paper);
  if(/fotoğraf/.test(v))return box(-45,-38,90,79,paper)+box(-37,-30,74,55,blue)+oval(14,-13,10,gold)+path('M-37 25L-14 -8 12 25Z',teal);
  if(/topu|pas /.test(v))return oval(0,0,42,orange)+stroke('M-42 0H42M0 -42V42M-25 -33Q1 0 -25 33M25 -33Q-1 0 25 33',ink,4);
  if(/kitap|defter|ödev|şiir/.test(v))return box(-38,-38,76,84,ink)+box(-34,-36,68,74,paper)+box(-36,-42,72,74,blue)+box(-24,-20,46,10,paper);
  if(/mesaj|kart|haber|mektup|yanıt/.test(v))return box(-49,-33,98,66,orange)+path('M-49 -33L0 7 49 -33Z',paper);
  if(/önce|sonra|bekledi/.test(v))return oval(0,0,45,blue)+oval(0,0,38,paper)+stroke('M0 -26V0L19 12',ink,7);
  if(/çay|su ver/.test(v))return stroke('M25 -23Q66 -20 28 9',ink,7)+box(-31,-32,62,65,paper,12)+box(-26,-21,52,48,v.includes('çay')?orange:blue);
  if(/çiçek/.test(v))return stroke('M0 0V45',teal,10)+many(6,k=>oval(22*Math.cos(k*1.047),22*Math.sin(k*1.047)-10,17,orange))+oval(0,-10,17,gold);
  if(/paket|hediye/.test(v))return box(-37,-28,74,63,orange)+box(-44,-37,88,18,orange)+box(-7,-37,14,72,gold);
  if(/kalem|çizdi/.test(v))return path('M-36 35L-29 7 21 -43 41 -23 -8 28Z',gold)+path('M-36 35L-31 18 -19 30Z');
  if(/izledi|gördü|görüntü/.test(v))return path('M-58 0Q0 -67 58 0Q0 67 -58 0Z','white')+oval(0,0,26,blue)+oval(4,0,14)+oval(12,-8,6,paper);
  if(/dinledi|duydu|seslendi|çağırdı|aradı|telefon|konuştu|şarkı|eşlik/.test(v)||g===8)return many(7,k=>box(k*14-47,-[9,22,32,43,30,19,9][k],10,[18,44,64,86,60,38,18][k],blue));
  if(/teşekkür|kutladı|destek|yardım|karşıladı|alkış/.test(v))return path('M0 43C-100 -25 -27 -58 0 -21C29 -58 98 -25 0 43',orange);
  if(/soru|bilgi istedi/.test(v))return oval(0,0,42,blue)+'<text text-anchor="middle" y="22" font-size="65" font-weight="bold" fill="white">?</text>';
  return `<g transform="scale(${v==='uzaklaştı'?-1:1} 1)">${stroke('M-50 0H50L21 -28M50 0L21 28',blue,11)}</g>`;
 }
 function sketch(index){
  const [,a,b,v]=all[index],g=topics.indexOf(all[index][0]);
  function actor(n,k){
   const c=k?orange:blue;
   const figure=([land,bird,fish,vehicle][g]||(g===8?tech:person))(n,c,hash(n));
   return `<g class="actor actor${k}"><g transform="translate(${k?762:238} 0)"><g class="figure"><g transform="translate(0 128)">${figure}</g></g>${box(-153,226,306,60,'#fff',30)}<text x="0" y="268" font-size="38" font-weight="600" fill="${ink}" text-anchor="middle">${escape(cap(n))}</text></g></g>`;
  }
  const mode=/aldı/.test(v)&&all[index][4]==="u"?'receive':/(^| )(attı|verdi|getirdi|uzattı|gönderdi|yolladı|aktardı)$/.test(v)&&v!=='poz verdi'?'send':'pulse';
  return `<svg class="sketch" viewBox="0 0 1000 300" aria-hidden="true">${landscape(g,index)}${actor(a[0],0)}${actor(b[0],1)}<g transform="translate(500 115)"><g class="prop ${mode}">${symbol(v,g)}</g></g></svg>`;
 }


 const get=id=>root.querySelector('#'+id);
 const norm=text=>text.toLocaleLowerCase('tr').replaceAll('ı','i').normalize('NFD').replace(/[\u0300-\u036f’']/g,'');
 const keys=all.map(([t,a,b,v])=>norm([t,a[0],b[0],v,a[1]+a[2],b[1]+b[2]].join(' ')));
 function browse(){
  const size=24;
  const saved=history.state?.catalog || (initial==='don'&&sentenceGallery.last);
  let page=saved?.page||Number(initial)||1;
  // Interleave topics without changing the permanent scene IDs.
  const groups=new Map();
  all.forEach(([t],i)=>{if(!groups.has(t))groups.set(t,[]);groups.get(t).push(i)});
  const order=[];
  for(let n=0;order.length<all.length;n++){
   for(const group of groups.values())if(n<group.length)order.push(group[n]);
  }
  root.innerHTML=`<div class="gallery catalog">
   <div class="catHead"><div><p>Türkçe Anlam Laboratuvarı</p><h1>Cümle galerisi</h1></div><a href="#oner">Cümle önerin →</a></div>
   <div class="catTools">
    <input type="search" id="findScene" placeholder="Galeride ara…" aria-label="Galeride ara" autocomplete="off">
    <select id="topic" aria-label="Konu"><option value="">Tüm konular</option>${topics.map(t=>`<option>${escape(t)}</option>`).join('')}</select>
    <select id="ending" aria-label="Hâl eki"><option value="">Tüm ekler</option><option value="a">Belirtme · kimi?</option><option value="d">Yönelme · kime?</option><option value="u">Ayrılma · kimden?</option></select>
    <button id="surprise">Rastgele</button>
   </div>
   <div class="catBar"><span id="resultCount" role="status"></span><button id="clearSearch" hidden>Temizle</button><div id="topPages"></div></div>
   <div id="sceneGrid"></div>
   <div id="noScenes" hidden>Bu seçimle eşleşen cümle yok. Başka bir sözcük deneyin veya filtreleri temizleyin.</div>
   <div id="bottomPages"></div>
   <p class="catNote">Bu alıştırmalar inceleme aşamasındadır. BİLGE çıktısı değildir.</p>
  </div>`;
  const query=get('findScene'),subject=get('topic'),ending=get('ending'),grid=get('sceneGrid');
  query.value=saved?.query||'';subject.value=saved?.subject||'';ending.value=saved?.ending||'';
  let matches;
  function remember(id){
   const catalog={page,query:query.value,subject:subject.value,ending:ending.value,id,y:window.scrollY};
   sentenceGallery.last=catalog;
   history.replaceState({catalog},'','#galeri/'+page);
  }
  function draw(){
   const terms=norm(query.value.trim()).split(/\s+/);
   matches=order.filter(i=>(!subject.value||all[i][0]===subject.value)&&(!ending.value||all[i][4]===ending.value)&&terms.every(w=>keys[i].includes(w)));
   const count=matches.length,total=Math.ceil(count/size);
   page=Math.max(1,Math.min(Number.isInteger(page)?page:1,total));
   const start=(page-1)*size;
   get('resultCount').textContent=count.toLocaleString('tr-TR')+' örnek';
   get('noScenes').hidden=!!count;
   get('surprise').disabled=!count;
   get('clearSearch').hidden=!(subject.value||query.value||ending.value);
   grid.innerHTML=matches.slice(start,start+size).map(i=>{
    const [t,a,b,v]=all[i];
    const thumb=i?sketch(i).replace('0 0 1000 300','75 0 850 300'):original();
    const motion=['run','fly','swim','drive'][topics.indexOf(t)]||'gesture';
    return `<a class="sceneTile" data-motion="${motion}" data-scene="${i}" href="#kovala/${i}">
     <span class="tileImage" aria-hidden="true">${thumb}</span>
     <span class="tileMeta">${escape(t)}<span aria-hidden="true">↗</span></span>
     <span class="tilePhrase">${escape(cap(a[0])+' '+b[1])}<em>${escape(b[2])}</em> ${escape(v)}.</span>
    </a>`;
   }).join('');
   for(const id of ['topPages','bottomPages']){
    const bar=get(id);
    bar.hidden=total<2;
    bar.innerHTML=`<button aria-label="Önceki sayfa" ${page===1?'disabled':''}>←</button>
     <select aria-label="Sayfaya git">${Array.from({length:total},(_,j)=>`<option value="${j+1}" ${page===j+1?'selected':''}>${j+1} / ${total}</option>`).join('')}</select>
     <button aria-label="Sonraki sayfa" ${page===total?'disabled':''}>→</button>`;
    const jump=n=>{page=n;draw();get('topPages').querySelector('select').focus({preventScroll:true});root.querySelector('.catTools').scrollIntoView({block:'start'})};
    bar.firstElementChild.onclick=()=>jump(page-1);
    bar.lastElementChild.onclick=()=>jump(page+1);
    bar.querySelector('select').onchange=e=>jump(+e.target.value);
   }
   remember();
   queueCenter();
  }
  query.oninput=subject.onchange=ending.onchange=()=>{page=1;draw()};
  get('clearSearch').onclick=()=>{query.value=subject.value=ending.value='';page=1;draw();query.focus()};
  // One preview at a time. Moving between an illustration and its caption
  // must not restart it, and touch taps still open the scene immediately.
  function preview(tile){
   const active=grid.querySelector('.playing');
   if(active===tile)return;
   active?.classList.remove('playing');
   tile?.classList.add('playing');
  }
  // On touch screens, let each card in the central row play once, in order.
  const mobile=matchMedia('(hover: none) and (pointer: coarse) and (prefers-reduced-motion: no-preference)');
  const life=new AbortController();
  const {signal}=life;
  const viewport=window.visualViewport;
  let frame=0,timer=0,row=[],autoTile=null;
  function stopRow(){
   clearTimeout(timer);
   row=[];
   autoTile?.classList.remove('playing');
   autoTile=null;
  }
  function playAt(pos){
   if(!row[pos]?.isConnected||document.hidden||!mobile.matches)return;
   autoTile=row[pos];
   preview(autoTile);
   if(pos+1<row.length)timer=setTimeout(()=>playAt(pos+1),2450);
  }
  function centerRow(){
   frame=0;
   if(!mobile.matches||document.hidden||!grid.isConnected){stopRow();return}
   const height=viewport?.height||innerHeight;
   const middle=(viewport?.offsetTop||0)+height/2;
   let nearest=height*.22;
   let next=[],rowTop;
   for(const tile of grid.children){
    const rect=tile.getBoundingClientRect();
    const delta=Math.abs(rect.top+rect.height/2-middle);
    if(delta<nearest){
     nearest=delta;
     rowTop=rect.top;
     next=[tile];
    }else if(next.length&&rect.top===rowTop){
     next.push(tile);
    }
   }
   if(next[0]===row[0])return;
   stopRow();
   row=next;
   if(row.length)timer=setTimeout(()=>playAt(0),140);
  }
  function queueCenter(){
   if(!frame&&mobile.matches)frame=requestAnimationFrame(centerRow);
  }
  for(const target of [window,viewport]){
   target?.addEventListener('scroll',queueCenter,{passive:true,signal});
   target?.addEventListener('resize',queueCenter,{passive:true,signal});
  }
  mobile.addEventListener('change',()=>{stopRow();queueCenter()},{signal});
  document.addEventListener('visibilitychange',()=>{stopRow();queueCenter()},{signal});
  window.sentenceGallery.dispose=()=>{
   life.abort();
   cancelAnimationFrame(frame);
   stopRow();
  };
  grid.onpointerover=e=>{
   if(e.pointerType!=='touch'){stopRow();preview(e.target.closest('.sceneTile'))}
  };
  grid.onpointerleave=grid.onpointercancel=e=>{if(e.pointerType!=='touch')preview(null)};
  grid.addEventListener('focusin',e=>{
   if(e.target.matches('.sceneTile:focus-visible')){stopRow();preview(e.target)}
  });
  grid.addEventListener('focusout',e=>e.target.classList.remove('playing'));
  grid.onclick=e=>{
   const tile=e.target.closest('[data-scene]');
   if(tile)remember(Number(tile.dataset.scene));
  };
  get('surprise').onclick=()=>{
   const i=matches[Math.floor(Math.random()*matches.length)];
   remember(i);location.hash='#kovala/'+i;
  };
  draw();
  if(saved&&saved.id!==undefined){
   const tile=grid.querySelector('[data-scene="'+Number(saved.id)+'"]');
   tile?.setAttribute('aria-current','true');
   requestAnimationFrame(()=>{
    if(!grid.isConnected)return;
    tile?.focus({preventScroll:true});
    window.scrollTo(0,saved.y);
   });
  }
 }
 if(kit.browse){browse();return}
 const previous=sentenceGallery.last;
 const panel=` <section class="proof" aria-label="Etkileşimli Türkçe örneği">
 <div class="folio">${kit.home?'<h2>Türkçe Anlam Laboratuvarı</h2><div class="sampleNav"><button id="autoSample"></button><button id="nextSample">Başka örnek →</button></div>':'<span id="group"></span><span id="position"></span>'}</div>
 <div id="sentence" class="sentence" aria-live="polite"></div>
 <div id="drawing"></div>
 <div class="caption"><div class="controls"><button id="swap"><svg width="19" height="19" viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="2"><path d="M2 7h19l-5-5M22 17H3l5 5"/></svg><span></span></button>
 <button id="order">Sırayı değiştir</button></div>
 <p id="reading" aria-live="polite"></p></div>
 ${kit.home?`<div class="labFoot"><span>BİLGE çıktısı değildir.</span><a href="#galeri">${all.length.toLocaleString('tr-TR')} örneği keşfet →</a></div>`:'<div class="disclosure">Bu alıştırmalar inceleme aşamasındadır. BİLGE çıktısı değildir.</div>'}</section>`;
 root.innerHTML=kit.home?panel:`<div class="challenge gallery">
 <div class="sceneTitle"><h1>Türkçe Anlam Laboratuvarı</h1><a href="${previous?'#galeri/don':'#galeri'}"><svg viewBox="0 0 16 16" width="16" height="16" fill="currentColor" aria-hidden="true"><path d="M0 0h7v7H0zM9 0h7v7H9zM0 9h7v7H0zM9 9h7v7H9z"/></svg>${previous?'Galeriye dön':'Galeri'}</a></div>
 <p>Önce sözcüklerin sırasını, sonra rolleri değiştirin. Hangi değişiklik anlamı etkiliyor?</p>
 <div class="sceneNav"><select aria-label="Konu" id="topic"><option value="">Tümü (${all.length.toLocaleString('tr-TR')})</option>${topics.map(t=>`<option>${escape(t)}</option>`).join('')}</select>
 <input type="search" id="findScene" aria-label="Örneklerde ara" placeholder="Örnek ara…" autocomplete="off">
 <select aria-label="Cümle" id="choice"></select>
 <button id="mix">Rastgele</button><button id="prevScene" aria-label="Önceki örnek">←</button><button id="nextScene" aria-label="Sonraki örnek">→</button></div>
 <div id="noScenes" hidden role="status">Bu seçimle eşleşen örnek yok. <button id="resetScene">Filtreleri temizle</button></div>
${panel}
 <div class="sceneOffer"><span>Başka bir örnek aklınıza geldi mi?</span><a id="propose" href="#oner">Cümle önerin →</a></div><div class="row readingLinks"><a href="#yuz">← Bir sözcük, üç anlam</a><a href="#test">Türkçe anlam testi →</a></div></div>`;
 const search=get('findScene'),proof=root.querySelector('.proof'),choice=get('choice'),topic=get('topic');
 let list,index,reverse,ordered;
 function options(){
  const words=norm(search.value.trim()).split(/\s+/);
  list=all.map((_,i)=>i).filter(i=>(!topic.value||all[i][0]===topic.value)&&words.every(word=>keys[i].includes(word)));
  proof.hidden=!list.length;
  get('noScenes').hidden=!!list.length;
  for(const id of ['mix','nextScene','prevScene'])get(id).disabled=list.length<2;
  choice.disabled=!list.length;
  choice.innerHTML=list.map(i=>{
   const [,a,b,v]=all[i];
   return `<option value="${i}">${escape(cap(a[0])+' '+b[1]+b[2]+' '+v+'.')}</option>`;
  }).join('');
 }
 function update(moved){
  const [,a,b,v,c]=all[index],s=reverse?b:a,o=reverse?a:b;
  proof.classList.toggle('reversed',reverse);
  const obj=escape(o[1])+'<em>'+escape(o[2])+'</em>',sub=escape(s[0]);
  get('sentence').innerHTML=cap((ordered!==reverse?[obj,sub]:[sub,obj]).join(' '))+' '+escape(v)+'.';
  const type={a:'belirtme',d:'yönelme',u:'ayrılma'}[c];
  const ask=(index>=31&&index<=40||index>=81&&index<=90)?{a:'neyi',d:'neye',u:'neyden'}[c]:{a:'kimi',d:'kime',u:'kimden'}[c];
  const parts=v.split(' ');
  // Keep time comparisons and compound predicates together.
  const last=parts.pop();
  const before=c==='a'||/^(topu|defteri|ödevini|anahtarı) /.test(v)||/(yı|yi|yu|yü|ını|ini|unu|ünü|tı|ti|dı|di|i|ı|u|ü)$/.test(parts.at(-1)||'');
  const question=before&&!/^(önce|sonra|daha) /.test(v)&&!['etti','oldu'].includes(last)?[...parts,ask,last].join(' '):ask+' '+v;
  const actor=v==='kovaladı'?cap(sub)+' kovalıyor.':cap(sub)+' '+question+'? '+escape(cap(o[1]+o[2]))+'.';
  const detail=v==='kovaladı'?'kovalananın '+escape(o[0])+' olduğunu gösteriyor.':type+' hâlini gösteriyor.';
  get('reading').innerHTML=`<strong>${actor}</strong> `+(moved?'Sıra değişti ama ek aynı sözcükte kaldı. Cümlenin anlattığı olay değişmedi.':`“${escape(cap(o[1]+o[2]))}” sözcüğündeki <b>–${escape(o[2])}</b>, ${detail}`);
 }
 function show(i,first=false){
  if(!kit.home)get('propose').href='#oner/'+i;
  index=i;reverse=false;ordered=false;if(choice)choice.value=String(i);
  proof.classList.remove('changed','reversed');
  if(!kit.home)get('group').textContent=all[i][0];
  if(!kit.home)get('position').textContent=(list.indexOf(i)+1).toLocaleString('tr-TR')+' / '+list.length.toLocaleString('tr-TR');
  get('swap').querySelector('span').textContent=all[i][3]==='kovaladı'?'Kovalayanı değiştir':'Rolleri değiştir';
  get('drawing').innerHTML=i?sketch(i):original();
  update(false);
  if(!kit.home&&!first)history.replaceState(null,'',i?'#kovala/'+i:'#kovala');
 }
 function step(n){show(list[(list.indexOf(index)+n+list.length)%list.length])}
 function filter(){options();if(list.length)show(list[0])}
 get('order').onclick=()=>{ordered=!ordered;update(true)};
 get('swap').onclick=()=>{proof.classList.add('changed');reverse=!reverse;update(false)};
 if(kit.home){
  const key='acik-zeka.home.first';
  let previousStart=sentenceGallery.previousStart;
  try{
   const saved=localStorage.getItem(key);
   if(saved!==null)previousStart=Number(saved);
  }catch{ /* Storage may be disabled. */ }
  const remaining=[];
  function nextSample(){
   const first=index===undefined;
   if(!remaining.length){
    for(let i=0;i<all.length;i++)remaining.push(i);
    // Exclude the previous opener or the last scene of the preceding cycle.
    const skip=first?previousStart:index;
    if(Number.isInteger(skip)&&skip>=0&&skip<all.length&&all.length>1){
     remaining[skip]=remaining[all.length-1];
     remaining[all.length-1]=skip;
    }
   }
   const avoid=first?previousStart:index;
   const limit=remaining.length-(remaining.length>1&&remaining.at(-1)===avoid?1:0);
   const slot=Math.floor(Math.random()*limit);
   const chosen=remaining[slot];
   remaining[slot]=remaining.at(-1);
   remaining.pop();
   show(chosen,first);
   if(first){
    sentenceGallery.previousStart=chosen;
    try{localStorage.setItem(key,String(chosen))}catch{ /* In-memory fallback above. */ }
   }
  }
  const toggle=get('autoSample'), motion=matchMedia('(prefers-reduced-motion: reduce)');
  let timer,visible=false,paused=motion.matches;
  function schedule(){
   clearTimeout(timer);
   const play=!paused&&visible&&!document.hidden&&root.isConnected;
   for(const id of ['sentence','reading'])get(id).setAttribute('aria-live',play?'off':'polite');
   if(play)timer=setTimeout(()=>{nextSample();schedule()},8000);
  }
  function setPaused(value){
   paused=value;
   toggle.title=paused?'Otomatik geçişi başlat':'Otomatik geçişi duraklat';
   toggle.setAttribute('aria-label',toggle.title);
   toggle.innerHTML='<svg viewBox="0 0 16 16" width="16" height="16" fill="currentColor" aria-hidden="true"><path d="'+(paused?'M4 2L14 8L4 14Z':'M3 2h4v12H3zM9 2h4v12H9z')+'"/></svg>';
   schedule();
  }
  const observer=new IntersectionObserver(([entry])=>{
   visible=entry.intersectionRatio>=0.45;
   schedule();
  },{threshold:0.45});
  const motionChanged=()=>setPaused(motion.matches);
  observer.observe(root);
  document.addEventListener('visibilitychange',schedule);
  motion.addEventListener('change',motionChanged);
  root.addEventListener('focusin',event=>{
   if(event.target!==toggle&&event.target.matches(':focus-visible'))setPaused(true);
  });
  root.addEventListener('click',schedule);
  toggle.onclick=()=>setPaused(!paused);
  get('nextSample').onclick=nextSample;
  window.sentenceGallery.dispose=()=>{
   visible=false;
   clearTimeout(timer);
   observer.disconnect();
   motion.removeEventListener('change',motionChanged);
   document.removeEventListener('visibilitychange',schedule);
  };
  setPaused(paused);
  nextSample();
  return;
 }
 topic.onchange=filter;
 search.oninput=filter;
 get('resetScene').onclick=()=>{search.value='';topic.value='';filter();search.focus()};
 choice.onchange=()=>show(Number(choice.value));
 get('nextScene').onclick=()=>step(1);
 get('prevScene').onclick=()=>step(-1);
 get('mix').onclick=()=>step(1+Math.floor(Math.random()*(list.length-1)));
 options();show(list.includes(Number(initial))?Number(initial):0,true);
};
