'use strict';

// ── UTILS: FUN & INTERACTIVE (Phase 4)
function createParticles(x,y,col){
  for(let i=0;i<12;i++){
    const p=document.createElement('div');
    const shape=['circle','square','triangle'][Math.floor(Math.random()*3)];
    p.className=`particle ${shape}`;
    const size=Math.random()*8+4;
    const angle=Math.random()*Math.PI*2;
    const dist=Math.random()*100+50;
    const destX=Math.cos(angle)*dist;
    const destY=Math.sin(angle)*dist;
    p.style.cssText=`left:${x}px;top:${y}px;width:${size}px;height:${size}px;background:${col||'#fff'};--p-dest:translate(${destX}px,${destY}px) rotate(${Math.random()*360}deg);animation:particleFade 0.8s ease-out forwards`;
    if(shape==='triangle'){
      p.style.background='none';
      p.style.borderLeft=`${size/2}px solid transparent`;
      p.style.borderRight=`${size/2}px solid transparent`;
      p.style.borderBottom=`${size}px solid ${col||'#fff'}`;
    }
    document.body.appendChild(p);
    setTimeout(()=>p.remove(),800);
  }
}

function animateValue(id,start,end,duration){
  const el=document.getElementById(id);
  if(!el)return;
  const range=end-start;
  let current=start;
  const step=range/(duration/16);
  const timer=setInterval(()=>{
    current+=step;
    if((step>0&&current>=end)||(step<0&&current<=end)){
      el.textContent=end;
      el.classList.add('pop');
      setTimeout(()=>el.classList.remove('pop'),300);
      clearInterval(timer);
    }else{
      el.textContent=Math.floor(current);
    }
  },16);
}

// ── STATE
let LANG='tr';

// ── I18N
const I18N={
tr:{sub:'Sayıların Gücü',badge:'✦ Grigori Grabovoi Sistemi',h1:'Sayılarla',ha:'Dönüşüm',h2:'Başlıyor',
  desc:'Her sayının kendine özgü bir titreşimi ve rengi vardır. Bilincinizde rezonansa girerek arzu ettiğiniz değişimi başlatın.',
  ph:'Amaç veya sayı ile ara… (örn: gelir, başarı)',
  catAll:'🌐 Tümü',
  cats:{genel:'✨ Genel',is:'💼 İş & Ticaret',finans:'💰 Finans',enerji:'⚡ Enerji',zihin:'🧠 Zihin',iliskiler:'❤️ İlişkiler',ruhsal:'🌟 Ruhsal'},
  info:'Sayıyı zihinsel görselleştirin ya da sesli tekrarlayın. <strong>Kopyalayın</strong> → aktivasyon deneyimini yaşayın.',
  copy:'📋 Kopyala',copied:'✅ Kopyalandı',stat:'Sayı',
  rAll:'Tüm sayılar',rFound:'sonuç',emptyT:'Sonuç yok',emptyD:'Farklı terim deneyin.',
  toast:'✨ Kopyalandı',
  actT:'✨ Aktivasyon Başladı',actS:'Sayı bilincine aktarıldı',
  mSub:'Radyonik İmza Mandalası',mathT:'📐 Sayının Matematiği',
  dCount:'Basamak Sayısı',dSum:'Basamak Toplamı',nRoot:'Numerolojik Kök',domD:'Baskın Rakam',chakL:'Çakra Rezonansı',
  howAct:'🔮 Nasıl Aktive Edilir?',closeBtn:'Kapat',
  howtoT:'Grabovoi Sayıları Nasıl Kullanılır?',howtoS:'Sayıların enerjisini günlük hayatınıza entegre edin',
  aboutT:'Grabovoi Sistemi Nedir?',
  aboutX:'Grabovoi kodları, beden ve zihni iyileştiren radyonik imzalardır. Her şey enerjidir; bu sayılar elektromanyetik alanınızdaki dengesizlikleri düzelterek arzu ettiğiniz değişimi manifest etmenizi sağlar.',
  mCopy:'📋 Sayıyı Kopyala',mCopied:'✅ Kopyalandı!',
  chakras:['—','Kök (Kırm.)','Sakral (Tur.)','Solar Pleksus (Sar.)','Kalp (Yeş.)','Boğaz (Mav.)','Üçüncü Göz (İnd.)','Taç (Mor)','Taç+ (Altın)','Evrensel (Byz.)'],
  methods:[
    {i:'✍️',t:'Kağıda Yaz',d:'Cüzdanını­za, yastığınızın altına veya günlüğünüze koyun.'},
    {i:'🧘',t:'Meditasyon & Görselleştirme',d:'Derin nefesle sayıyı zihinsel olarak canlandırın ve enerjisini hissedin.'},
    {i:'🗣️',t:'Sesli Tekrarlama',d:'Gün boyunca bir mantra gibi yüksek sesle söyleyin; affirmasyonlara ekleyin.'},
    {i:'💧',t:'Suyu Aktive Et',d:'Sayıyı su şişenize yazın; niyetle yudumla yudumla için.'},
    {i:'📱',t:'Dijital Varlık',d:'Ekran koruyucu veya kilit şifresi olarak ayarlayın — günde defalarca görün.'},
    {i:'🌙',t:'Uyku Ritüeli',d:'Kağıda yaz ve yastığının altına koy; uyumadan önce meditasyon yap.'},
    {i:'📿',t:'Takı & Aksesuar',d:'Kolye veya bilekliğe oydurun; sürekli dokunuş enerjiyi pekiştirir.'},
    {i:'🎯',t:'369 / 55×5 Yöntemi',d:'Affirmasyonlarınla birlikte bu güçlü manifestasyon yönteminde kullan.'},
  ],
  tips:['🔮 Sayıyı birkaç kez yüksek sesle söyleyin','👁 Gözleri kapatıp sayıyı zihinsel olarak görün','💫 Niyetinizi hissedin ve şüpheyi bırakın','📝 Sayıyı kağıda yazıp üzerinizde taşıyın'],
  footT:'Grigori Grabovoi\'nin evrensel sayı sistemi.',footN:'Sayılar tüm dillerde aynı titreşimi taşır.',
},
en:{sub:'Power of Numbers',badge:'✦ Grigori Grabovoi System',h1:'Transformation',ha:'Through Numbers',h2:'Begins',
  desc:'Every number has its own unique vibration. Enter into resonance with your consciousness and initiate the change you desire.',
  ph:'Search by purpose or number… (e.g. income, love)',
  catAll:'🌐 All',
  cats:{genel:'✨ General',is:'💼 Business',finans:'💰 Finance',enerji:'⚡ Energy',zihin:'🧠 Mind',iliskiler:'❤️ Relationships',ruhsal:'🌟 Spiritual'},
  info:'Visualize the number mentally or repeat it aloud. <strong>Copy it</strong> → experience the activation!',
  copy:'📋 Copy',copied:'✅ Copied',stat:'Numbers',
  rAll:'All numbers',rFound:'results',emptyT:'No results',emptyD:'Try a different term.',
  toast:'✨ Copied',
  actT:'✨ Activation Initiated',actS:'The code has been transmitted to your consciousness',
  mSub:'Radionic Signature Mandala',mathT:'📐 The Mathematics of This Number',
  dCount:'Digit Count',dSum:'Digit Sum',nRoot:'Numerological Root',domD:'Dominant Digit',chakL:'Chakra Resonance',
  howAct:'🔮 How to Activate',closeBtn:'Close',
  howtoT:'How to Use Grabovoi Numbers',howtoS:'Integrate the energy of numbers into your daily life',
  aboutT:'What is the Grabovoi System?',
  aboutX:'Grabovoi codes are radionic signatures that aid in healing body and mind. Everything is energy; these numbers correct imbalances in your electromagnetic field to help you manifest the changes you desire.',
  mCopy:'📋 Copy Number',mCopied:'✅ Copied!',
  chakras:['—','Root (Red)','Sacral (Orange)','Solar Plexus (Yellow)','Heart (Green)','Throat (Blue)','Third Eye (Indigo)','Crown (Violet)','Crown+ (Gold)','Universal (White)'],
  methods:[
    {i:'✍️',t:'Write It Down',d:'Place it in your wallet, under your pillow, or in a journal you read daily.'},
    {i:'🧘',t:'Meditate & Visualize',d:'Breathe deeply and mentally visualize the number, feeling its energy resonate within.'},
    {i:'🗣️',t:'Vocal Repetition',d:'Chant it like a mantra throughout the day or integrate it into your affirmations.'},
    {i:'💧',t:'Activate Your Water',d:'Write the number on your water bottle and drink with intention, sip by sip.'},
    {i:'📱',t:'Digital Presence',d:'Set it as your phone screensaver or passcode — see it dozens of times a day.'},
    {i:'🌙',t:'Bedtime Ritual',d:'Write it on paper and place it under your pillow; meditate on it before sleep.'},
    {i:'📿',t:'Jewelry & Accessories',d:'Engrave it on a necklace or bracelet — constant touch reinforces the energy.'},
    {i:'🎯',t:'369 / 55×5 Method',d:'Use the number alongside your affirmations in this powerful manifestation method.'},
  ],
  tips:['🔮 Say the number aloud several times','👁 Close your eyes and visualize the number','💫 Feel your intention clearly, release all doubt','📝 Write the number on paper and carry it with you'],
  footT:'The universal number system of Grigori Grabovoi.',footN:'Numbers carry the same vibration in all languages.',
},
es:{sub:'El Poder de los Números',badge:'✦ Sistema Grigori Grabovoi',h1:'La Transformación',ha:'con Números',h2:'Comienza',
  desc:'Cada número tiene su propia vibración única. Entra en resonancia con tu conciencia e inicia el cambio que deseas.',
  ph:'Busca por propósito o número… (ej: ingresos, amor)',
  catAll:'🌐 Todos',
  cats:{genel:'✨ General',is:'💼 Negocios',finans:'💰 Finanzas',enerji:'⚡ Energía',zihin:'🧠 Mente',iliskiler:'❤️ Relaciones',ruhsal:'🌟 Espiritual'},
  info:'Visualiza el número mentalmente o repítelo en voz alta. <strong>Cópialo</strong> → ¡vive la activación!',
  copy:'📋 Copiar',copied:'✅ Copiado',stat:'Números',
  rAll:'Todos los números',rFound:'resultados',emptyT:'Sin resultados',emptyD:'Prueba otro término.',
  toast:'✨ Copiado',
  actT:'✨ Activación Iniciada',actS:'El código ha sido transmitido a tu consciencia',
  mSub:'Mandala de Firma Radiónica',mathT:'📐 Las Matemáticas de este Número',
  dCount:'Cantidad de Dígitos',dSum:'Suma de Dígitos',nRoot:'Raíz Numerológica',domD:'Dígito Dominante',chakL:'Resonancia de Chakra',
  howAct:'🔮 Cómo Activar',closeBtn:'Cerrar',
  howtoT:'Cómo Usar los Números Grabovoi',howtoS:'Integra la energía de los números en tu vida diaria',
  aboutT:'¿Qué es el Sistema Grabovoi?',
  aboutX:'Los códigos Grabovoi son firmas radiónicas que ayudan a sanar el cuerpo y la mente. Todo es energía; estos números corrigen desequilibrios en tu campo electromagnético para manifestar los cambios que deseas.',
  mCopy:'📋 Copiar Número',mCopied:'✅ ¡Copiado!',
  chakras:['—','Raíz (Rojo)','Sacral (Naranja)','Plexo Solar (Amarillo)','Corazón (Verde)','Garganta (Azul)','Tercer Ojo (Índigo)','Corona (Violeta)','Corona+ (Dorado)','Universal (Blanco)'],
  methods:[
    {i:'✍️',t:'Escríbelo',d:'Ponlo en tu billetera, bajo la almohada o en un diario que uses a diario.'},
    {i:'🧘',t:'Medita y Visualiza',d:'Respira profundo y visualiza el número mentalmente, sintiendo su energía resonar.'},
    {i:'🗣️',t:'Repetición Vocal',d:'Cántalo como un mantra durante el día o intégralo en tus afirmaciones.'},
    {i:'💧',t:'Activa tu Agua',d:'Escribe el número en tu botella de agua y bébela con intención, sorbo a sorbo.'},
    {i:'📱',t:'Presencia Digital',d:'Configúralo como fondo de pantalla o código de acceso — vélo docenas de veces.'},
    {i:'🌙',t:'Ritual Nocturno',d:'Escríbelo en papel y ponlo bajo tu almohada; medita sobre él antes de dormir.'},
    {i:'📿',t:'Joyería y Accesorios',d:'Grábalo en un collar o pulsera — el contacto constante refuerza la energía.'},
    {i:'🎯',t:'Método 369 / 55×5',d:'Úsalo junto con tus afirmaciones en este poderoso método de manifestación.'},
  ],
  tips:['🔮 Di el número en voz alta varias veces','👁 Cierra los ojos y visualiza el número','💫 Siente tu intención claramente, suelta la duda','📝 Escribe el número en papel y llévalo contigo'],
  footT:'El sistema numérico universal de Grigori Grabovoi.',footN:'Los números llevan la misma vibración en todos los idiomas.',
},
de:{sub:'Die Kraft der Zahlen',badge:'✦ Grigori Grabovoi System',h1:'Transformation',ha:'durch Zahlen',h2:'Beginnt',
  desc:'Jede Zahl hat ihre eigene einzigartige Schwingung. Treten Sie in Resonanz mit Ihrem Bewusstsein und initiieren Sie die gewünschte Veränderung.',
  ph:'Nach Zweck oder Zahl suchen… (z.B. Einkommen, Liebe)',
  catAll:'🌐 Alle',
  cats:{genel:'✨ Allgemein',is:'💼 Geschäft',finans:'💰 Finanzen',enerji:'⚡ Energie',zihin:'🧠 Geist',iliskiler:'❤️ Beziehungen',ruhsal:'🌟 Spirituell'},
  info:'Visualisieren Sie die Zahl mental oder wiederholen Sie sie laut. <strong>Kopieren Sie sie</strong> → erleben Sie die Aktivierung!',
  copy:'📋 Kopieren',copied:'✅ Kopiert',stat:'Zahlen',
  rAll:'Alle Zahlen',rFound:'Ergebnisse',emptyT:'Keine Ergebnisse',emptyD:'Versuchen Sie einen anderen Begriff.',
  toast:'✨ Kopiert',
  actT:'✨ Aktivierung Gestartet',actS:'Der Code wurde auf Ihr Bewusstsein übertragen',
  mSub:'Radionisches Signatur-Mandala',mathT:'📐 Die Mathematik dieser Zahl',
  dCount:'Anzahl Stellen',dSum:'Quersumme',nRoot:'Numerologische Wurzel',domD:'Dominante Ziffer',chakL:'Chakra-Resonanz',
  howAct:'🔮 Wie Aktivieren?',closeBtn:'Schließen',
  howtoT:'Wie man Grabovoi-Zahlen verwendet',howtoS:'Integrieren Sie die Energie der Zahlen in Ihren Alltag',
  aboutT:'Was ist das Grabovoi-System?',
  aboutX:'Grabovoi-Codes sind Radionische Signaturen, die bei der Heilung von Körper und Geist helfen. Alles ist Energie; diese Zahlen korrigieren Ungleichgewichte in Ihrem elektromagnetischen Feld.',
  mCopy:'📋 Zahl Kopieren',mCopied:'✅ Kopiert!',
  chakras:['—','Wurzel (Rot)','Sakral (Orange)','Solarplexus (Gelb)','Herz (Grün)','Kehle (Blau)','Drittes Auge (Indigo)','Krone (Violett)','Krone+ (Gold)','Universal (Weiß)'],
  methods:[
    {i:'✍️',t:'Aufschreiben',d:'Legen Sie es in Ihre Brieftasche, unter das Kissen oder in ein Tagebuch.'},
    {i:'🧘',t:'Meditation & Visualisierung',d:'Atmen Sie tief und visualisieren Sie die Zahl, spüren Sie die Resonanz.'},
    {i:'🗣️',t:'Laute Wiederholung',d:'Chanten Sie es als Mantra oder integrieren Sie es in Ihre Affirmationen.'},
    {i:'💧',t:'Wasser Aktivieren',d:'Schreiben Sie die Zahl auf Ihre Wasserflasche und trinken Sie sie mit Intention.'},
    {i:'📱',t:'Digitale Präsenz',d:'Stellen Sie es als Bildschirmschoner oder Passcode ein — sehen Sie es oft.'},
    {i:'🌙',t:'Abendritual',d:'Schreiben Sie es auf Papier und legen Sie es unter Ihr Kissen; meditieren Sie darüber.'},
    {i:'📿',t:'Schmuck & Accessoires',d:'Gravieren Sie es auf einem Halsband oder Armband — ständige Berührung stärkt.'},
    {i:'🎯',t:'369 / 55×5 Methode',d:'Verwenden Sie die Zahl zusammen mit Ihren Affirmationen für kraftvolle Manifestation.'},
  ],
  tips:['🔮 Sprechen Sie die Zahl laut mehrmals aus','👁 Schließen Sie die Augen und visualisieren Sie die Zahl','💫 Spüren Sie Ihre Absicht klar, lassen Sie Zweifel los','📝 Schreiben Sie die Zahl auf Papier und tragen Sie es bei sich'],
  footT:'Das universelle Zahlensystem von Grigori Grabovoi.',footN:'Zahlen tragen in allen Sprachen dieselbe Schwingung.',
},
};

// ── CHAKRA COLORS
const CHAKRA_COLORS=['#aaa','#e53e3e','#ed8936','#ecc94b','#48bb78','#4299e1','#6b46c1','#9f7aea','#f6e05e','#e2e8f0'];
const CAT_COLORS={genel:'#a78bfa',is:'#34d399',finans:'#f0c060',enerji:'#f472b6',zihin:'#22d3ee',iliskiler:'#fb7185',ruhsal:'#c084fc'};

// ── DOM
const $=id=>document.getElementById(id);
const searchInput=$('searchInput'),searchClear=$('searchClear'),categoriesEl=$('categories'),
  gridEl=$('numbersGrid'),emptyEl=$('emptyState'),resultsHdr=$('resultsHeader'),
  totalCount=$('totalCount'),toast=$('toast'),
  modalOverlay=$('modalOverlay'),modalBody=$('modalBody'),modalClose=$('modalClose'),
  actOverlay=$('activationOverlay'),actModal=$('activationModal'),actBody=$('activationBody'),actClose=$('activationClose'),
  floatingNums=$('floatingNumbers'),portalFlash=$('portalFlash');

// ── HELPERS
const t=()=>I18N[LANG];
const title=item=>item.t[LANG]||item.t.tr;

// ── LANG SWITCH
document.querySelectorAll('.lang-btn').forEach(btn=>{
  btn.addEventListener('click',()=>{
    LANG=btn.dataset.lang;
    document.querySelectorAll('.lang-btn').forEach(b=>b.classList.toggle('active',b===btn));
    applyI18N();
    buildCategories();
    buildHowTo();
    render();
  });
});

function applyI18N(){
  const x=t();
  $('appSubTitle').textContent=x.sub;
  $('heroBadge').textContent=x.badge;
  $('heroT1').textContent=x.h1+' ';
  $('heroAccent').textContent=x.ha;
  $('heroTitle2').textContent=x.h2;
  $('heroDesc').textContent=x.desc;
  searchInput.placeholder=x.ph;
  $('infoText').innerHTML=x.info;
  $('statLabel').textContent=x.stat;
  $('howtoTitle').textContent=x.howtoT;
  $('howtoSubtitle').textContent=x.howtoS;
  $('howtoAbout').innerHTML=`<strong>${x.aboutT}</strong><br>${x.aboutX}`;
  $('footerTagline').textContent=x.footT;
  $('footerNote').textContent=x.footN;
  $('emptyTitle').textContent=x.emptyT;
  $('emptyDesc').textContent=x.emptyD;
}

// ── STATE
let activeCat='all',searchQuery='';

// ── INIT
function init(){
  animateCounter();
  buildCategories();
  buildHowTo();
  buildFloatingNums();
  applyI18N();
  render();
}

function animateCounter(){
  const end=NUMBERS.length;let n=0;
  const tm=setInterval(()=>{totalCount.textContent=Math.min(n+=2,end);if(n>=end)clearInterval(tm);},20);
}

function buildFloatingNums(){
  NUMBERS.slice(0,16).sort(()=>.5-Math.random()).forEach(item=>{
    const el=document.createElement('div');el.className='float-num';
    el.textContent=item.number.replace(/\s/g,'');
    el.style.cssText=`left:${Math.random()*93}%;animation-duration:${18+Math.random()*18}s;animation-delay:${-Math.random()*20}s;font-size:${10+Math.random()*7}px;opacity:${.04+Math.random()*.07}`;
    floatingNums.appendChild(el);
  });
}

// ── CATEGORIES
function buildCategories(){
  categoriesEl.innerHTML='';
  const all=document.createElement('button');
  all.className='cat-chip'+(activeCat==='all'?' active':'');
  all.textContent=t().catAll;all.dataset.cat='all';
  all.onclick=()=>selectCat('all');
  categoriesEl.appendChild(all);
  Object.entries(t().cats).forEach(([k,v])=>{
    const c=document.createElement('button');
    c.className='cat-chip'+(activeCat===k?' active':'');
    c.textContent=v;c.dataset.cat=k;
    c.onclick=()=>selectCat(k);
    categoriesEl.appendChild(c);
  });
}
function selectCat(k){activeCat=k;buildCategories();render();}

// ── HOWTO SECTION
function buildHowTo(){
  const grid=$('howtoGrid');grid.innerHTML='';
  $('howtoAbout').innerHTML=`<strong>${t().aboutT}</strong><br>${t().aboutX}`;
  t().methods.forEach(m=>{
    const c=document.createElement('div');c.className='howto-card';
    c.innerHTML=`<span class="howto-icon">${m.i}</span><div class="howto-card-title">${m.t}</div><div class="howto-card-desc">${m.d}</div>`;
    grid.appendChild(c);
  });
}

// ── SEARCH
searchInput.addEventListener('input',()=>{
  searchQuery=searchInput.value.trim().toLowerCase();
  searchClear.classList.toggle('visible',searchQuery.length>0);
  render();
});
searchClear.addEventListener('click',()=>{
  searchInput.value='';searchQuery='';
  searchClear.classList.remove('visible');
  searchInput.focus();render();
});
document.addEventListener('keydown',e=>{
  if(e.key==='/'&&document.activeElement!==searchInput){e.preventDefault();searchInput.focus();}
  if(e.key==='Escape'){closeModal();closeActivation();}
});

// ── FILTER
function filtered(){
  return NUMBERS.filter(n=>{
    const catOk=activeCat==='all'||n.category===activeCat;
    const q=searchQuery;
    const textOk=!q||title(n).toLowerCase().includes(q)||n.number.replace(/\s/g,'').includes(q.replace(/\s/g,''));
    return catOk&&textOk;
  });
}

// ── RENDER
function render(){
  const list=filtered();gridEl.innerHTML='';
  if(!list.length){emptyEl.style.display='block';resultsHdr.innerHTML='';return;}
  emptyEl.style.display='none';
  const x=t();
  resultsHdr.innerHTML=(searchQuery||activeCat!=='all')
    ?`<strong>${list.length}</strong> ${x.rFound}`
    :`${x.rAll} — <strong>${list.length}</strong>`;
  list.forEach((item,idx)=>{gridEl.appendChild(buildCard(item,idx));});
}

// ── CARD
function buildCard(item,idx){
  const color=CAT_COLORS[item.category]||'#a78bfa';
  const catLabel=t().cats[item.category]||'';
  const el=document.createElement('div');
  el.className='card';el.style.animationDelay=`${idx*35}ms`;
  el.innerHTML=`<div class="card-accent"></div>
    <div class="card-category"><span class="card-category-dot" style="background:${color}"></span>${catLabel}</div>
    <div class="card-title">${title(item)}</div>
    <div class="card-number">${item.number}</div>
    <div class="card-actions">
      <button class="copy-btn" id="cb${item.id}">${t().copy}</button>
      <div style="display:flex;gap:6px">
        <button class="fav-btn ${typeof isFav==='function'&&isFav(item.id)?'active':''}" data-fav="${item.id}" title="Favori">${typeof isFav==='function'&&isFav(item.id)?'💛':'⭐'}</button>
        <button class="detail-btn" title="Info">ℹ</button>
      </div>
    </div>`;
  el.querySelector('.copy-btn').addEventListener('click',e=>{
    e.stopPropagation();addRipple(el,e);
    createParticles(e.clientX,e.clientY,getComputedStyle(document.documentElement).getPropertyValue('--violet'));
    copyAndActivate(item,el.querySelector('.copy-btn'));
  });
  el.querySelector('.detail-btn').addEventListener('click',e=>{e.stopPropagation();openDetail(item);});
  const favBtn=el.querySelector('.fav-btn');
  if(favBtn)favBtn.addEventListener('click',e=>{e.stopPropagation();if(typeof toggleFav==='function')toggleFav(item.id);});
  return el;
}

// ── RIPPLE
function addRipple(el,e){
  const r=el.getBoundingClientRect(),s=Math.max(r.width,r.height);
  const rp=document.createElement('span');rp.className='ripple';
  rp.style.cssText=`width:${s}px;height:${s}px;left:${e.clientX-r.left-s/2}px;top:${e.clientY-r.top-s/2}px`;
  el.appendChild(rp);rp.addEventListener('animationend',()=>rp.remove());
}

// ── TOAST
let toastTm;
function showToast(msg){
  toast.textContent=msg;toast.classList.add('show');
  clearTimeout(toastTm);toastTm=setTimeout(()=>toast.classList.remove('show'),2400);
}

// ── COPY + ACTIVATE
function copyAndActivate(item,btn){
  const num=item.number.trim();
  navigator.clipboard.writeText(num).catch(()=>{
    const ta=document.createElement('textarea');ta.value=num;ta.style.cssText='position:fixed;opacity:0';
    document.body.appendChild(ta);ta.select();document.execCommand('copy');document.body.removeChild(ta);
  });
  if(btn){btn.textContent=t().copied;btn.classList.add('copied');
    setTimeout(()=>{btn.textContent=t().copy;btn.classList.remove('copied');},2200);}
  showToast(`${t().toast}: ${num}`);
  openActivation(item);
}

// ── DETAIL MODAL
function openDetail(item){
  const color=CAT_COLORS[item.category]||'#a78bfa';
  modalBody.innerHTML=`
    <div class="modal-category">${t().cats[item.category]||''}</div>
    <h2 class="modal-title">${title(item)}</h2>
    <div class="modal-number-display"><div class="modal-number">${item.number}</div></div>
    <button class="modal-copy-btn" id="mCopyBtn">${t().mCopy}</button>`;
  document.getElementById('mCopyBtn').addEventListener('click',()=>{
    copyAndActivate(item,null);
    const b=document.getElementById('mCopyBtn');
    b.textContent=t().mCopied;setTimeout(()=>{b.textContent=t().mCopy;},2000);
    closeModal();
  });
  modalOverlay.classList.add('open');document.body.style.overflow='hidden';
}
function closeModal(){modalOverlay.classList.remove('open');document.body.style.overflow='';}
modalClose.addEventListener('click',closeModal);
modalOverlay.addEventListener('click',e=>{if(e.target===modalOverlay)closeModal();});

// ── MATH ANALYSIS
function analyzeNumber(numStr){
  const digits=numStr.replace(/\D/g,'').split('').map(Number);
  const count=digits.length;
  const sum=digits.reduce((a,b)=>a+b,0);
  // Numerological reduction
  let root=sum,steps=[sum];
  while(root>9){root=[...String(root)].reduce((a,b)=>a+Number(b),0);steps.push(root);}
  // Dominant digit
  const freq=Array(10).fill(0);digits.forEach(d=>freq[d]++);
  const domD=freq.indexOf(Math.max(...freq));
  return{count,sum,root,steps,domD,digits};
}

// ── CANVAS MANDALA
function drawMandala(canvas,numStr){
  const ctx=canvas.getContext('2d');
  const W=canvas.width,H=canvas.height,cx=W/2,cy=H/2,R=W*.36;
  const digits=numStr.replace(/\D/g,'').split('').map(Number);
  let time=0,raf;
  let mouseX=cx,mouseY=cy;

  canvas.onmousemove=(e)=>{
    const r=canvas.getBoundingClientRect();
    mouseX=e.clientX-r.left;mouseY=e.clientY-r.top;
  };

  function ptFor(d,r){
    const a=(d/10)*Math.PI*2-Math.PI/2;
    // Mouse interaction drift
    const dx=mouseX-cx,dy=mouseY-cy;
    const dist=Math.sqrt(dx*dx+dy*dy)/cx;
    const offX=dx*dist*0.08,offY=dy*dist*0.08;
    return{x:cx+r*Math.cos(a)+offX,y:cy+r*Math.sin(a)+offY};
  }

  const LINE_COLORS=['#f0c060','#a78bfa','#22d3ee','#34d399','#f472b6','#fb923c','#60a5fa','#e879f9','#86efac','#fbbf24'];

  function draw(){
    ctx.clearRect(0,0,W,H);
    const dx=mouseX-cx,dy=mouseY-cy;
    const dist=Math.sqrt(dx*dx+dy*dy)/cx;
    const offX=dx*dist*0.08,offY=dy*dist*0.08;

    // Outer glow ring
    const grad=ctx.createRadialGradient(cx+offX,cy+offY,R*.8,cx+offX,cy+offY,R*1.1);
    grad.addColorStop(0,'rgba(139,92,246,0)');grad.addColorStop(1,'rgba(139,92,246,0.06)');
    ctx.beginPath();ctx.arc(cx+offX,cy+offY,R*1.05,0,Math.PI*2);ctx.fillStyle=grad;ctx.fill();

    // Draw circle
    ctx.beginPath();ctx.arc(cx+offX,cy+offY,R,0,Math.PI*2);
    ctx.strokeStyle='rgba(139,92,246,0.25)';ctx.lineWidth=1;ctx.stroke();

    // Draw digit nodes
    for(let d=0;d<10;d++){
      const p=ptFor(d,R);
      ctx.beginPath();ctx.arc(p.x,p.y,5,0,Math.PI*2);
      ctx.fillStyle=LINE_COLORS[d];ctx.fill();
      ctx.font=`bold 11px 'DM Mono',monospace`;
      ctx.fillStyle='rgba(240,245,255,0.7)';ctx.textAlign='center';ctx.textBaseline='middle';
      const lp=ptFor(d,R*1.15);ctx.fillText(d,lp.x,lp.y);
    }

    // Draw connections between consecutive digits
    for(let i=0;i<digits.length-1;i++){
      const a=digits[i],b=digits[i+1];
      const pa=ptFor(a,R),pb=ptFor(b,R);
      const alpha=0.3+0.2*Math.sin(time+i*.5);
      ctx.beginPath();ctx.moveTo(pa.x,pa.y);ctx.lineTo(pb.x,pb.y);
      ctx.strokeStyle=`rgba(167,139,250,${alpha})`;
      ctx.lineWidth=1.5;ctx.stroke();
    }

    // Pulsing center
    const pulse=0.5+0.5*Math.sin(time*1.5);
    const cg=ctx.createRadialGradient(cx+offX,cy+offY,0,cx+offX,cy+offY,R*.25);
    cg.addColorStop(0,`rgba(139,92,246,${.15+.1*pulse})`);
    cg.addColorStop(1,'rgba(139,92,246,0)');
    ctx.beginPath();ctx.arc(cx+offX,cy+offY,R*.25,0,Math.PI*2);ctx.fillStyle=cg;ctx.fill();

    // Animated particle along path
    const pIdx=Math.floor(time*2)%(digits.length-1);
    const frac=(time*2)%1;
    if(pIdx<digits.length-1){
      const pa=ptFor(digits[pIdx],R),pb=ptFor(digits[pIdx+1],R);
      const px=pa.x+(pb.x-pa.x)*frac,py=pa.y+(pb.y-pa.y)*frac;
      const pg=ctx.createRadialGradient(px,py,0,px,py,8);
      pg.addColorStop(0,'rgba(240,192,96,0.9)');pg.addColorStop(1,'rgba(240,192,96,0)');
      ctx.beginPath();ctx.arc(px,py,8,0,Math.PI*2);ctx.fillStyle=pg;ctx.fill();
    }

    time+=0.018;
    raf=requestAnimationFrame(draw);
  }
  draw();
  return()=>cancelAnimationFrame(raf);
}

// ── ACTIVATION MODAL
let stopMandala=null;
function openActivation(item){
  const x=t();
  const math=analyzeNumber(item.number);
  const chakra=x.chakras[Math.min(math.root,9)]||'—';
  const chakColor=CHAKRA_COLORS[Math.min(math.root,9)];
  const reduction=math.steps.join(' → ');

  // Portal Flash Effect (Phase 4)
  portalFlash.classList.remove('active');
  void portalFlash.offsetWidth; // Trigger reflow
  portalFlash.classList.add('active');

  actBody.innerHTML=`
    <div class="act-header" style="text-align:center;margin-bottom:25px">
      <div class="badge" style="background:var(--violet);color:#fff;margin-bottom:10px;padding:4px 12px;font-size:10px;letter-spacing:1px">${item.category.toUpperCase()} ACTIVATION</div>
      <h2 class="act-title" style="font-size:24px;margin-bottom:4px;background:linear-gradient(to right, #fff, var(--violet-light));-webkit-background-clip:text;-webkit-text-fill-color:transparent">${item.t[LANG]||item.t.tr}</h2>
      <div id="syncLabelText" style="font-family:var(--font-mono);font-size:11px;color:var(--cyan);letter-spacing:2px;font-weight:bold;margin-top:8px">ANALYZING FREQUENCY...</div>
    </div>

    <!-- Sync Bar (Phase 4) -->
    <div class="sync-container" style="background:rgba(255,255,255,0.02);border-radius:12px;padding:15px;margin-bottom:25px;border:1px solid rgba(139,92,246,0.1)">
      <div class="sync-label-row">
        <span class="sync-label" style="opacity:0.7">Energy Synchronization</span>
        <span class="sync-percent" id="syncPercent">0%</span>
      </div>
      <div class="sync-bar-bg"><div class="sync-bar-fill" id="syncFill"></div></div>
    </div>

    <div class="act-number-display">${item.number}</div>
    <div class="act-layout">
      <div class="mandala-wrap">
        <canvas class="mandala" id="mandalaCanvas" width="220" height="220"></canvas>
        <div class="mandala-sub">${x.mSub}</div>
      </div>
      <div class="math-panel">
        <div class="math-title">${x.mathT}</div>
        <div class="math-row"><span class="math-label">${x.dCount}</span><span class="math-value" id="valDigits">0</span></div>
        <div class="math-row"><span class="math-label">${x.dSum}</span><span class="math-value" id="valSum">0</span></div>
        <div class="math-row" style="flex-direction:column;align-items:flex-start;gap:4px">
          <div style="display:flex;justify-content:space-between;width:100%"><span class="math-label">${x.nRoot}</span><span class="math-value" id="valRoot">0</span></div>
          <div class="math-root-steps">${reduction}</div>
        </div>
        <div class="math-row"><span class="math-label">${x.domD}</span><span class="math-value" id="valDom">0</span></div>
        <div class="math-row"><span class="math-label">${x.chakL}</span>
          <span class="chakra-badge" style="background:${chakColor}22;color:${chakColor};border:1px solid ${chakColor}55">${chakra}</span></div>
      </div>
    </div>
    <h3 class="act-tips-title">✨ ${x.actTipsTitle}</h3>
    <div class="act-tips">
      ${x.actTips.map(tip=>`<div class="act-tip-item">${tip}</div>`).join('')}
    </div>

    <!-- Activation Extras (Phase 2+4) -->
    <div class="act-extra">
      <div class="act-extras-row">
        <button class="freq-btn" id="freqPlayBtn" onclick="toggleFrequency(${SOLFEGGIO[math.root]})">
          ${I18N_EXT[LANG].playFreq}
        </button>
        <button class="fav-btn-lg ${isFav(item.id)?'active':''}" data-fav="${item.id}" onclick="toggleFav(${item.id})">
          ${isFav(item.id)?'💛':'⭐'}
        </button>
      </div>
      <div class="freq-label" style="margin-top:10px">${I18N_EXT[LANG].freqLabel}: <strong>${SOLFEGGIO[math.root]} Hz</strong></div>
    </div>
  `;

  actOverlay.classList.add('open');document.body.style.overflow='hidden';
  if(stopMandala)stopMandala();
  stopMandala=drawMandala(document.getElementById('mandalaCanvas'),item.number);

  // Trigger Fun Animations (Phase 4)
  setTimeout(()=>{
    const fill=document.getElementById('syncFill');
    if(!fill)return;
    fill.style.width='100%';
    let p=0;
    const pTimer=setInterval(()=>{
      p+=2;
      const pct=document.getElementById('syncPercent');
      if(pct)pct.textContent=p+'%';
      if(p>=100){
        clearInterval(pTimer);
        const sl=document.getElementById('syncLabelText');
        if(sl)sl.textContent='FREQUENCY ESTABLISHED';
        animateValue('valDigits',0,math.count,600);
        animateValue('valSum',0,math.sum,800);
        animateValue('valRoot',0,math.root,1000);
        animateValue('valDom',0,math.domD,1200);
      }
    },20);
  },100);
}

function closeActivation(){
  actOverlay.classList.remove('open');document.body.style.overflow='';
  if(stopMandala){stopMandala();stopMandala=null;}
}
actClose.addEventListener('click',closeActivation);
actOverlay.addEventListener('click',e=>{if(e.target===actOverlay)closeActivation();});

// ── START
init();
