'use strict';
// features.js — Page navigation, Birth Calculator, Angel Numbers, Zodiac, Favorites, Daily Number, Sound

// ── I18N EXTENSION for new features
const I18N_EXT={
tr:{navNums:'🔢 Sayılar',navBirth:'🎂 Doğum',navAngels:'😇 Melekler',navZodiac:'♈ Burçlar',navFavs:'⭐ Favoriler',
  dailyTitle:'Bugünün Kutsal Sayısı',dailyDesc:'Bugünün numerolojik enerjisi:',
  birthTitle:'Doğum Sayısı Hesaplayıcı',birthSub:'Doğum tarihinizi girin ve kişisel Grabovoi sayılarınızı keşfedin',
  birthLabel:'Doğum Tarihi',birthBtn:'Hesapla →',birthLP:'Yaşam Yolu',birthRec:'Önerilen Grabovoi Sayıları',
  angelTitle:'Melek Sayıları',angelSub:'Tekrarlayan sayıların ilahi mesajlarını keşfedin',
  angelRel:'İlgili Grabovoi Sayıları',
  zodTitle:'Burcunuzu Seçin',zodSub:'Burcunuzun enerjisine uygun Grabovoi sayılarını keşfedin',
  zodElem:'Element',zodPlanet:'Gezegen',zodRec:'Önerilen Sayılar',
  favTitle:'Favorilerim',favSub:'Kaydettiğiniz Grabovoi sayıları',favEmpty:'Henüz favori eklemediniz. Bir sayının üzerindeki ⭐ simgesine tıklayın.',
  playFreq:'🎵 Frekans Çal',stopFreq:'⏹ Durdur',freqLabel:'Solfeggio Frekansı',
  addFav:'⭐ Favoriye Ekle',remFav:'💛 Favoriden Çıkar',
},
en:{navNums:'🔢 Numbers',navBirth:'🎂 Birth',navAngels:'😇 Angels',navZodiac:'♈ Zodiac',navFavs:'⭐ Favorites',
  dailyTitle:"Today's Sacred Number",dailyDesc:"Today's numerological energy:",
  birthTitle:'Birth Number Calculator',birthSub:'Enter your birth date and discover your personal Grabovoi numbers',
  birthLabel:'Date of Birth',birthBtn:'Calculate →',birthLP:'Life Path',birthRec:'Recommended Grabovoi Numbers',
  angelTitle:'Angel Numbers',angelSub:'Discover the divine messages of repeating numbers',
  angelRel:'Related Grabovoi Numbers',
  zodTitle:'Choose Your Zodiac Sign',zodSub:"Discover Grabovoi numbers aligned with your sign's energy",
  zodElem:'Element',zodPlanet:'Planet',zodRec:'Recommended Numbers',
  favTitle:'My Favorites',favSub:'Your saved Grabovoi numbers',favEmpty:"You haven't added favorites yet. Click ⭐ on any number card.",
  playFreq:'🎵 Play Frequency',stopFreq:'⏹ Stop',freqLabel:'Solfeggio Frequency',
  addFav:'⭐ Add to Favorites',remFav:'💛 Remove Favorite',
},
es:{navNums:'🔢 Números',navBirth:'🎂 Nacimiento',navAngels:'😇 Ángeles',navZodiac:'♈ Zodiaco',navFavs:'⭐ Favoritos',
  dailyTitle:'Número Sagrado de Hoy',dailyDesc:'La energía numerológica de hoy:',
  birthTitle:'Calculadora de Número de Nacimiento',birthSub:'Ingresa tu fecha de nacimiento y descubre tus números Grabovoi personales',
  birthLabel:'Fecha de Nacimiento',birthBtn:'Calcular →',birthLP:'Camino de Vida',birthRec:'Números Grabovoi Recomendados',
  angelTitle:'Números Angelicales',angelSub:'Descubre los mensajes divinos de los números repetidos',
  angelRel:'Números Grabovoi Relacionados',
  zodTitle:'Elige Tu Signo Zodiacal',zodSub:'Descubre los números Grabovoi alineados con la energía de tu signo',
  zodElem:'Elemento',zodPlanet:'Planeta',zodRec:'Números Recomendados',
  favTitle:'Mis Favoritos',favSub:'Tus números Grabovoi guardados',favEmpty:'Aún no has añadido favoritos. Haz clic en ⭐ en cualquier tarjeta.',
  playFreq:'🎵 Reproducir Frecuencia',stopFreq:'⏹ Detener',freqLabel:'Frecuencia Solfeggio',
  addFav:'⭐ Añadir a Favoritos',remFav:'💛 Quitar Favorito',
},
de:{navNums:'🔢 Zahlen',navBirth:'🎂 Geburts',navAngels:'😇 Engel',navZodiac:'♈ Tierkreis',navFavs:'⭐ Favoriten',
  dailyTitle:'Heutige Heilige Zahl',dailyDesc:'Die numerologische Energie heute:',
  birthTitle:'Geburtszahl-Rechner',birthSub:'Geben Sie Ihr Geburtsdatum ein und entdecken Sie Ihre persönlichen Grabovoi-Zahlen',
  birthLabel:'Geburtsdatum',birthBtn:'Berechnen →',birthLP:'Lebensweg',birthRec:'Empfohlene Grabovoi-Zahlen',
  angelTitle:'Engelszahlen',angelSub:'Entdecken Sie die göttlichen Botschaften der sich wiederholenden Zahlen',
  angelRel:'Verwandte Grabovoi-Zahlen',
  zodTitle:'Wählen Sie Ihr Sternzeichen',zodSub:'Entdecken Sie Grabovoi-Zahlen, die mit Ihrer Energie harmonieren',
  zodElem:'Element',zodPlanet:'Planet',zodRec:'Empfohlene Zahlen',
  favTitle:'Meine Favoriten',favSub:'Ihre gespeicherten Grabovoi-Zahlen',favEmpty:'Sie haben noch keine Favoriten hinzugefügt. Klicken Sie auf ⭐ auf einer Zahlenkarte.',
  playFreq:'🎵 Frequenz Abspielen',stopFreq:'⏹ Stopp',freqLabel:'Solfeggio-Frequenz',
  addFav:'⭐ Zu Favoriten',remFav:'💛 Aus Favoriten',
},
};
const tx=()=>I18N_EXT[LANG];

// ── FAVORITES (localStorage)
let FAVORITES=JSON.parse(localStorage.getItem('grabFavs')||'[]');
function saveFavs(){localStorage.setItem('grabFavs',JSON.stringify(FAVORITES));}
function isFav(id){return FAVORITES.includes(id);}
function toggleFav(id){
  if(isFav(id))FAVORITES=FAVORITES.filter(x=>x!==id);
  else FAVORITES.push(id);
  saveFavs();
  updateFavCount();
  document.querySelectorAll(`[data-fav="${id}"]`).forEach(btn=>{
    btn.textContent=isFav(id)?'💛':'⭐';
    btn.title=isFav(id)?tx().remFav:tx().addFav;
  });
  if(currentPage==='favorites')renderFavoritesPage();
}
function updateFavCount(){
  const el=document.getElementById('favCount');
  if(el)el.textContent=FAVORITES.length?FAVORITES.length:'';
}

// ── PAGE NAVIGATION
let currentPage='numbers';
function initNav(){
  buildNav();
  showDailyBanner();
  renderPageContent('numbers');
}

function buildNav(){
  const nav=document.getElementById('pageNav');
  const pages=['numbers','birth','angels','zodiac','favorites'];
  const keys=['navNums','navBirth','navAngels','navZodiac','navFavs'];
  nav.innerHTML='';
  pages.forEach((p,i)=>{
    const btn=document.createElement('button');
    btn.className='nav-tab'+(p===currentPage?' active':'');
    btn.innerHTML=tx()[keys[i]]+(p==='favorites'?` <span class="fav-count" id="favCount"></span>`:'');
    btn.onclick=()=>switchPage(p);
    nav.appendChild(btn);
  });
  updateFavCount();
}

function switchPage(page){
  currentPage=page;
  document.querySelectorAll('.page-section').forEach(s=>s.classList.add('hidden'));
  const sec=document.getElementById('page-'+page);
  if(sec)sec.classList.remove('hidden');
  buildNav();
  renderPageContent(page);
  window.scrollTo({top:0,behavior:'smooth'});
}

function renderPageContent(page){
  if(page==='birth')renderBirthPage();
  else if(page==='angels')renderAngelsPage();
  else if(page==='zodiac')renderZodiacPage();
  else if(page==='favorites')renderFavoritesPage();
}

// ── DAILY NUMBER BANNER
function showDailyBanner(){
  const now=new Date();
  const str=`${now.getDate()}${now.getMonth()+1}${now.getFullYear()}`;
  const digits=str.split('').map(Number);
  let root=digits.reduce((a,b)=>a+b,0);
  while(root>9)root=[...String(root)].reduce((a,b)=>a+Number(b),0);
  const candidates=NUMBERS.filter(n=>{
    const d=n.number.replace(/\D/g,'').split('').map(Number);
    let s=d.reduce((a,b)=>a+b,0);while(s>9)s=[...String(s)].reduce((a,b)=>a+Number(b),0);
    return s===root;
  });
  const pick=candidates[now.getDate()%candidates.length]||NUMBERS[now.getDate()%NUMBERS.length];
  const banner=document.getElementById('dailyBanner');
  if(!banner)return;
  const x=tx();
  const day=now.toLocaleDateString(LANG==='tr'?'tr-TR':LANG==='de'?'de-DE':LANG==='es'?'es-ES':'en-US',{day:'numeric',month:'long',year:'numeric'});
  banner.innerHTML=`
    <div class="daily-inner">
      <div class="daily-left">
        <span class="daily-star">✨</span>
        <div><div class="daily-title">${x.dailyTitle}</div><div class="daily-day">${day}</div></div>
      </div>
      <div class="daily-center">
        <div class="daily-num">${pick.number}</div>
        <div class="daily-name">${pick.t[LANG]||pick.t.tr}</div>
      </div>
      <button class="daily-copy" onclick="copyDailyNumber('${pick.number}')">📋</button>
    </div>`;
}
window.copyDailyNumber=function(num){
  navigator.clipboard.writeText(num).catch(()=>{});
  showToast('✨ '+num);
};

// ── BIRTH CALCULATOR PAGE
function renderBirthPage(){
  const el=document.getElementById('page-birth');
  const x=tx();
  el.innerHTML=`
    <div class="feature-hero">
      <h2 class="feature-title">${x.birthTitle}</h2>
      <p class="feature-sub">${x.birthSub}</p>
    </div>
    <div class="birth-calc-wrap">
      <div class="birth-input-row">
        <label class="birth-label">${x.birthLabel}</label>
        <input type="date" id="birthDate" class="birth-date-input" max="${new Date().toISOString().split('T')[0]}"/>
        <button class="birth-btn" onclick="calcBirth()">${x.birthBtn}</button>
      </div>
      <div id="birthResult"></div>
    </div>`;
}

window.calcBirth=function(){
  const val=document.getElementById('birthDate').value;
  if(!val)return;
  const [y,m,d]=val.split('-');
  const str=d+m+y;
  const digits=str.split('').map(Number);
  let sum=digits.reduce((a,b)=>a+b,0);
  const steps=[sum];
  while(sum>9){sum=[...String(sum)].reduce((a,b)=>a+Number(b),0);steps.push(sum);}
  const lp=LIFE_PATHS[sum];
  if(!lp)return;
  const li=LANG==='tr'?0:LANG==='en'?1:LANG==='es'?2:3;
  const x=tx();
  const recNums=lp.ids.map(id=>NUMBERS[id-1]).filter(Boolean);
  document.getElementById('birthResult').innerHTML=`
    <div class="birth-result">
      <div class="birth-lp-header">
        <span class="birth-lp-sym" style="color:${lp.col}">${lp.sym}</span>
        <div>
          <div class="birth-lp-label">${x.birthLP} ${sum}</div>
          <div class="birth-lp-name" style="color:${lp.col}">${lp.name[li]}</div>
        </div>
        <div class="birth-reduction">${steps.join(' → ')}</div>
      </div>
      <p class="birth-lp-desc">${lp.desc[li]}</p>
      <div class="birth-rec-title">${x.birthRec}</div>
      <div class="birth-rec-grid">${recNums.map(n=>miniCard(n)).join('')}</div>
    </div>`;
};

// ── ANGEL NUMBERS PAGE
function renderAngelsPage(){
  const el=document.getElementById('page-angels');
  const x=tx();
  const li=LANG==='tr'?0:LANG==='en'?1:LANG==='es'?2:3;
  el.innerHTML=`
    <div class="feature-hero">
      <h2 class="feature-title">${x.angelTitle}</h2>
      <p class="feature-sub">${x.angelSub}</p>
    </div>
    <div class="angel-grid">${ANGEL_NUMBERS.map(a=>angelCard(a,li,x)).join('')}</div>`;
}

function angelCard(a,li,x){
  const rel=a.ids.map(id=>NUMBERS[id-1]).filter(Boolean);
  return`<div class="angel-card" style="border-color:${a.col}22">
    <div class="angel-num-header">
      <span class="angel-sym" style="color:${a.col}">${a.sym}</span>
      <span class="angel-num" style="color:${a.col}">${a.n}</span>
      <span class="angel-label">${a.title[li]}</span>
    </div>
    <p class="angel-msg">${a.msg[li]}</p>
    <div class="angel-rel-title">${x.angelRel}</div>
    <div class="angel-rel">${rel.map(n=>`<span class="angel-tag" onclick="copyTag('${n.number}')">${n.number}</span>`).join('')}</div>
  </div>`;
}
window.copyTag=function(num){
  navigator.clipboard.writeText(num).catch(()=>{});
  showToast('✨ '+num);
};

// ── ZODIAC PAGE
function renderZodiacPage(){
  const el=document.getElementById('page-zodiac');
  const x=tx();
  const li=LANG==='tr'?0:LANG==='en'?1:LANG==='es'?2:3;
  el.innerHTML=`
    <div class="feature-hero">
      <h2 class="feature-title">${x.zodTitle}</h2>
      <p class="feature-sub">${x.zodSub}</p>
    </div>
    <div class="zodiac-grid">${ZODIAC.map(z=>zodCard(z,li,x)).join('')}</div>`;
}

function zodCard(z,li,x){
  const rec=z.ids.map(id=>NUMBERS[id-1]).filter(Boolean);
  return`<div class="zod-card" style="--zc:${z.col}">
    <div class="zod-header">
      <span class="zod-sym" style="color:${z.col}">${z.sym}</span>
      <div>
        <div class="zod-name">${z.name[li]}</div>
        <div class="zod-dates">${z.dates[0]} – ${z.dates[1]}</div>
      </div>
    </div>
    <div class="zod-meta">
      <span>${x.zodElem} ${z.elem}</span>
      <span>${x.zodPlanet} ${z.planet}</span>
    </div>
    <p class="zod-desc">${z.desc[li]}</p>
    <div class="zod-rec-title">${x.zodRec}</div>
    <div class="zod-rec">${rec.map(n=>`<div class="zod-num-chip" onclick="copyTag('${n.number}')" title="${n.t[LANG]||n.t.tr}">${n.number}</div>`).join('')}</div>
  </div>`;
}

// ── FAVORITES PAGE
function renderFavoritesPage(){
  const el=document.getElementById('page-favorites');
  const x=tx();
  el.innerHTML=`
    <div class="feature-hero">
      <h2 class="feature-title">${x.favTitle}</h2>
      <p class="feature-sub">${x.favSub}</p>
    </div>
    <div id="favGrid" class="grid"></div>
    <div id="favEmpty" class="empty-state" style="display:${FAVORITES.length?'none':'block'}">
      <span class="empty-icon">⭐</span><h3>${x.favTitle}</h3><p>${x.favEmpty}</p>
    </div>`;
  const grid=document.getElementById('favGrid');
  FAVORITES.forEach((id,idx)=>{
    const item=NUMBERS.find(n=>n.id===id);
    if(item)grid.appendChild(buildCard(item,idx));
  });
}

// ── MINI CARD (used in birth result)
function miniCard(item){
  return`<div class="mini-card" onclick="copyTag('${item.number}')">
    <div class="mini-num">${item.number}</div>
    <div class="mini-title">${item.t[LANG]||item.t.tr}</div>
  </div>`;
}

// ── SOUND PLAYER (Web Audio API)
let audioCtx=null,gainNode=null,osc=null,isPlaying=false;
function playFrequency(hz){
  stopFrequency();
  if(!hz)return;
  audioCtx=new (window.AudioContext||window.webkitAudioContext)();
  gainNode=audioCtx.createGain();
  osc=audioCtx.createOscillator();
  osc.type='sine';
  osc.frequency.setValueAtTime(hz,audioCtx.currentTime);
  gainNode.gain.setValueAtTime(0,audioCtx.currentTime);
  gainNode.gain.linearRampToValueAtTime(0.18,audioCtx.currentTime+0.5);
  gainNode.gain.linearRampToValueAtTime(0,audioCtx.currentTime+8);
  osc.connect(gainNode);gainNode.connect(audioCtx.destination);
  osc.start();osc.stop(audioCtx.currentTime+8.5);
  isPlaying=true;
  osc.onended=()=>{isPlaying=false;updateSoundBtn();};
  updateSoundBtn();
}
function stopFrequency(){
  if(osc){try{osc.stop();}catch(e){}osc=null;}
  if(audioCtx){audioCtx.close();audioCtx=null;}
  isPlaying=false;updateSoundBtn();
}
function updateSoundBtn(){
  const btn=document.getElementById('freqPlayBtn');
  if(btn)btn.textContent=isPlaying?tx().stopFreq:tx().playFreq;
}
window.toggleFrequency=function(hz){isPlaying?stopFrequency():playFrequency(hz);};

// ── PATCH ACTIVATION MODAL to add sound button + fav button
const _origOpenActivation=window._origOpenActivation||null;
// Extend display of frequency info in activation modal
function patchActivationForSound(item,root){
  const actBody=document.getElementById('activationBody');
  if(!actBody)return;
  const hz=SOLFEGGIO[Math.min(root,9)];
  const x=tx();
  // Add sound + fav section at the bottom
  const ext=document.createElement('div');
  ext.className='act-extra';
  ext.innerHTML=`
    <div class="act-extras-row">
      <button class="freq-btn" id="freqPlayBtn" onclick="toggleFrequency(${hz})">
        ${x.playFreq}
      </button>
      <span class="freq-label">${x.freqLabel}: <strong>${hz} Hz</strong></span>
      <button class="fav-btn-lg ${isFav(item.id)?'active':''}" data-fav="${item.id}" onclick="toggleFav(${item.id})">
        ${isFav(item.id)?'💛':'⭐'}
      </button>
    </div>`;
  actBody.appendChild(ext);
}

// ── LANG REFRESH for feature pages
function refreshFeatureI18N(){
  buildNav();
  showDailyBanner();
  renderPageContent(currentPage);
}

// ── INIT FEATURES
function initFeatures(){
  initNav();
  // Patch the original language buttons to also refresh features
  document.querySelectorAll('.lang-btn').forEach(btn=>{
    btn.addEventListener('click',()=>{setTimeout(refreshFeatureI18N,0);});
  });
  // Overload openActivation to also add sound/fav
  const origOpen=window.openActivation;
  if(origOpen){
    window.openActivation=function(item){
      stopFrequency();
      origOpen(item);
      const math=analyzeNumber(item.number);
      patchActivationForSound(item,math.root);
    };
  }
}

document.addEventListener('DOMContentLoaded',initFeatures);
