/* script.js
   Full single-page site logic for the Jaya birthday experience.
   Password is client-side only and is NOT secure (for fun).
*/

/* ========== CONFIGURATION ========== */
const birthdayData = {
    name: "Jaya",
    dateOfBirth: "2005-08-17",
    birthdayMonth: 7,
    birthdayDay: 17,
    password: "JAYA2005",

    yourName: "Kanchu",

    photos: [
        "jaya1.jpg",
        "jaya2.jpg",
        "jaya3.jpg",
        "jaya4.jpg",
        "jaya5.jpg",
        "jaya6.jpg"
    ],

    videos: [
        {src: "VID-20260816-WA0006.mp4", title: "VID-20260816-WA0006.mp4", desc: ""},
        {src: "VID-20260816-WA0008.mp4", title: "VID-20260816-WA0008.mp4", desc: ""},
        {src: "VID-20260816-WA0007.mp4", title: "VID-20260816-WA0007.mp4", desc: ""}
    ],

    music: "music/birthday-song.mp3"
};

/* ========== UTILITIES ========== */
function $(sel){return document.querySelector(sel)}
function $all(sel){return Array.from(document.querySelectorAll(sel))}

function calcAge(dob){
  const birth = new Date(dob);
  const today = new Date();
  let age = today.getFullYear() - birth.getFullYear();
  const m = today.getMonth() - birth.getMonth();
  if (m < 0 || (m === 0 && today.getDate() < birth.getDate())) age--;
  return age;
}

function nextBirthdayDate(dob){
  const now = new Date();
  const b = new Date(dob);
  const year = now.getMonth() > b.getMonth()-1 || (now.getMonth() === b.getMonth()-1 && now.getDate() > b.getDate()) ? now.getFullYear()+1 : now.getFullYear();
  return new Date(year, b.getMonth(), b.getDate(), 0,0,0,0);
}

/* ========== PAGE INITIALIZATION ========== */
document.addEventListener('DOMContentLoaded', ()=> {
  setupMusic();
  buildFloatingBackground();
  initLockScreen();      // lock overlay will reveal content without redirect
  initCountdown();
  initGallery();
  initLightbox();
  initVideos();
  initMessageCards();
  initWishGenerator();
  initTimeline();
  initLetter();
  initCakeSection();
  initMiniGame();
  initFinalSurprise();
  initFloatingInteractions();
  initEasterEggs();
});

/* ========== LOCK SCREEN ========== */
function initLockScreen(){
  const lock = $('#lock-screen');
  const input = $('#password-input');
  const btn = $('#unlock-btn');
  const skip = $('#skip-lock');
  const fb = $('#lock-feedback');

  function revealSite(){
    // animate overlay away smoothly and remove
    lock.style.transition = 'opacity 520ms ease, transform 600ms cubic-bezier(.2,.9,.2,1)';
    lock.style.opacity = 0;
    lock.style.transform = 'translateY(-30px)';
    setTimeout(()=> lock.remove(), 620);
  }

  function unlock(){
    const val = input.value.trim();
    if(val === birthdayData.password){
      fb.textContent = "Welcome Jaya! Unlocking...";
      // small celebration then reveal
      celebrateShort(() => revealSite());
    } else {
      fb.textContent = "Nice try 😂 Try again!";
      input.value = '';
      input.focus();
    }
  }
  btn.addEventListener('click', unlock);
  input.addEventListener('keydown', (e)=>{ if(e.key === 'Enter') unlock() });
  skip.addEventListener('click', ()=>{ // guest
    $('#lock-feedback').textContent = "Entering as Guest...";
    setTimeout(()=> revealSite(), 300);
  });
}

/* ========== MUSIC PLAYER ========== */
function setupMusic(){
  const audio = $('#bg-music');
  const toggle = $('#music-toggle');
  const vol = $('#music-volume');
  audio.src = birthdayData.music;
  audio.volume = parseFloat(vol.value);
  let playing = false;

  toggle.addEventListener('click', ()=>{
    if(!playing){
      audio.play().catch(()=>{}); // may be blocked without gesture
      playing = true; toggle.textContent = "Pause Jaya's Birthday Song ⏸";
    } else {
      audio.pause(); playing = false; toggle.textContent = "Play Jaya's Birthday Song 🎵";
    }
  });
  vol.addEventListener('input', ()=> audio.volume = vol.valueAsNumber );
}

/* ========== FLOATING BACKGROUND (hearts & balloons & particles) ========== */
function buildFloatingBackground(){
  const container = $('#floating-elements');
  const colors = ['#ff8ec3','#ffd1f2','#b58cff','#ffb3d7','#ffd7f0','#bde0ff'];
  for(let i=0;i<18;i++){
    const el = document.createElement('div');
    const isBalloon = Math.random() > 0.4;
    const size = Math.floor(28 + Math.random()*80);
    el.className = 'float-el';
    el.style.position = 'absolute';
    el.style.left = Math.random()*100 + '%';
    el.style.top = (80 + Math.random()*40) + '%';
    el.style.pointerEvents = 'auto';
    el.style.opacity = 0.08 + Math.random()*0.22;
    el.style.transform = `translateY(0) scale(${0.6 + Math.random()*1.2})`;
    el.style.zIndex = 1;

    if(isBalloon){
      el.innerHTML = `<svg width="${size}" height="${size*1.3}" viewBox="0 0 100 130" xmlns="http://www.w3.org/2000/svg">
        <defs><linearGradient id="g${i}" x1="0" x2="1"><stop offset="0" stop-color="${colors[i%colors.length]}"/><stop offset="1" stop-color="#fff" stop-opacity="0.2"/></linearGradient></defs>
        <ellipse cx="50" cy="45" rx="40" ry="45" fill="url(#g${i})" />
        <path d="M45 85 C50 100, 50 100, 55 85" fill="${colors[i%colors.length]}"/>
      </svg>`;
      el.classList.add('balloon');
      el.addEventListener('click', ()=>{
        popBalloon(el);
      });
    } else {
      el.innerHTML = `<div class="heart-emoji" style="font-size:${Math.max(18,size/1.5)}px"> ${['❤️','💗','💕','💖','💜'][Math.floor(Math.random()*5)]}</div>`;
      el.classList.add('heart');
      el.addEventListener('click', ()=>showRandomWish(el));
    }
    container.appendChild(el);
    animateFloat(el, 6000 + Math.random()*12000, -120 - Math.random()*220);
  }

  const soft = $('#soft-particles');
  for(let i=0;i<40;i++){
    const s = document.createElement('div');
    s.style.position='absolute';
    s.style.left = Math.random()*100 + '%';
    s.style.top = Math.random()*100 + '%';
    s.style.width = s.style.height = 2 + Math.random()*10 + 'px';
    s.style.borderRadius='50%';
    s.style.background = `rgba(255,255,255,${0.03 + Math.random()*0.06})`;
    s.style.filter = 'blur(6px)';
    soft.appendChild(s);
  }
}

function animateFloat(el, duration, endOffsetY){
  const start = performance.now();
  const startY = parseFloat(el.style.top);
  const distance = endOffsetY - startY;
  const loop = ()=> {
    const t = (performance.now() - start) / duration;
    const y = startY + (distance * t);
    el.style.top = y + '%';
    if(t < 1){
      requestAnimationFrame(loop);
    } else {
      el.style.top = (90 + Math.random()*30) + '%';
      el.style.left = Math.random()*100 + '%';
      setTimeout(()=> animateFloat(el, duration, -100 - Math.random()*240), 200 + Math.random()*1000);
    }
  };
  requestAnimationFrame(loop);
}

/* balloon pop */
function popBalloon(el){
  if(el.dataset.popped) return;
  el.dataset.popped = '1';
  confettiBurstAt(el.getBoundingClientRect().left + 20, el.getBoundingClientRect().top + 50);
  const wish = document.createElement('div');
  wish.className = 'tiny-wish';
  wish.textContent = "Jaya deserves all the happiness in the world. ❤️";
  wish.style.position='fixed';
  wish.style.left = el.getBoundingClientRect().left + 'px';
  wish.style.top = el.getBoundingClientRect().top + 'px';
  wish.style.background='rgba(255,255,255,0.95)';
  wish.style.color='#222';
  wish.style.padding='8px 12px';
  wish.style.borderRadius='10px';
  wish.style.zIndex=300;
  document.body.appendChild(wish);
  setTimeout(()=>{ wish.style.transform='translateY(-30px)'; wish.style.opacity='0';}, 10);
  setTimeout(()=>{ wish.remove(); }, 1400);
  el.style.transition='transform .6s ease, opacity .4s ease';
  el.style.transform='scale(.1)';
  el.style.opacity='0';
  setTimeout(()=>el.remove(), 700);
}

/* ========== COUNTDOWN ========== */
let countdownInterval = null;
function initCountdown(){
  updateCountdown();
  countdownInterval = setInterval(updateCountdown, 1000);
}
function updateCountdown(){
  const cdDays = $('#cd-days'), cdHours = $('#cd-hours'), cdMins = $('#cd-mins'), cdSecs = $('#cd-secs');
  const birthday = nextBirthdayDate(birthdayData.dateOfBirth);
  const now = new Date();
  let delta = Math.max(0, birthday - now);
  const days = Math.floor(delta / (1000*60*60*24)); delta -= days*(1000*60*60*24);
  const hours = Math.floor(delta / (1000*60*60)); delta -= hours*(1000*60*60);
  const mins = Math.floor(delta / (1000*60)); delta -= mins*(1000*60);
  const secs = Math.floor(delta / 1000);
  cdDays.textContent = String(days).padStart(2,'0');
  cdHours.textContent = String(hours).padStart(2,'0');
  cdMins.textContent = String(mins).padStart(2,'0');
  cdSecs.textContent = String(secs).padStart(2,'0');

  if(days===0 && hours===0 && mins===0 && secs===0){
    $('#birthday-message').textContent = `TODAY IS JAYA'S BIRTHDAY! 🎉❤️ — Jaya is ${calcAge(birthdayData.dateOfBirth)} today! 🎂`;
    celebrateComplete();
    clearInterval(countdownInterval);
  } else {
    $('#birthday-message').textContent = '';
  }
}

/* celebrate functions */
function celebrateShort(cb){
  createConfetti(); fireworkPulse();
  setTimeout(() => cb && cb(), 900);
}

function celebrateComplete(){
  createConfetti(300);
  startFireworksBurst();
  const cakeSparkles = $('#cake-sparkles');
  if(cakeSparkles) cakeSparkles.style.opacity = 1;
}

/* confetti utilities */
function createConfetti(count=120){
  const wrap = document.createElement('div');
  wrap.style.position='fixed'; wrap.style.left=0; wrap.style.top=0; wrap.style.width='100%'; wrap.style.height='100%';
  wrap.style.pointerEvents='none'; wrap.style.zIndex = 250;
  document.body.appendChild(wrap);
  const colors = ['#ff8ec3','#ffd1f2','#b58cff','#ffd66b','#bde0ff','#ffb3d7'];
  for(let i=0;i<count;i++){
    const el = document.createElement('div');
    el.style.position='absolute';
    el.style.left = Math.random()*100 + '%';
    el.style.top = (-10 + Math.random()*10) + '%';
    el.style.width = Math.ceil(6 + Math.random()*10) + 'px';
    el.style.height = Math.ceil(8 + Math.random()*14) + 'px';
    el.style.background = colors[Math.floor(Math.random()*colors.length)];
    el.style.opacity = 0.95;
    el.style.transform = `rotate(${Math.random()*360}deg)`;
    el.style.borderRadius = '2px';
    el.style.transition = `transform 3s cubic-bezier(.2,.8,.2,1), top 3s linear, left 3s linear, opacity 1.2s ease`;
    wrap.appendChild(el);
    setTimeout(()=> {
      el.style.top = (70 + Math.random()*30) + '%';
      el.style.left = (Math.random()*100) + '%';
      el.style.transform = `translateY(120vh) rotate(${Math.random()*60}deg)`;
      el.style.opacity = 0.95;
    }, 20+i*2);
    setTimeout(()=> el.remove(), 4200);
  }
  setTimeout(()=> wrap.remove(), 4800);
}

function confettiBurstAt(x,y){
  const count = 24;
  for(let i=0;i<count;i++){
    const el = document.createElement('div');
    el.style.position='fixed';
    el.style.left = x + (Math.random()*40-20) + 'px';
    el.style.top = y + 'px';
    el.style.width='8px'; el.style.height='10px';
    el.style.background = ['#ff8ec3','#ffd1f2','#b58cff','#ffd66b'][Math.floor(Math.random()*4)];
    el.style.borderRadius='2px';
    el.style.zIndex=999;
    el.style.pointerEvents='none';
    document.body.appendChild(el);
    const dx = (Math.random()*200-100);
    const dy = -(Math.random()*200 + 60);
    el.animate([{transform:'translate(0,0) rotate(0)', opacity:1},{transform:`translate(${dx}px, ${dy}px) rotate(${Math.random()*360}deg)`, opacity:0}], {duration:900 + Math.random()*300, easing:'cubic-bezier(.2,.8,.2,1)'});
    setTimeout(()=>el.remove(), 1200);
  }
}

/* ========== LIGHTBOX & GALLERY ========== */
let galleryItems = [];
function initGallery(){
  const g = $('#gallery');
  galleryItems = birthdayData.photos.map((p, i) => ({src:p, caption:`Photo ${i+1}`}));
  galleryItems.forEach((it, idx)=>{
    const img = document.createElement('img');
    img.src = it.src;
    img.loading = 'lazy';
    img.alt = it.caption;
    img.addEventListener('click', ()=>openLightbox(idx));
    g.appendChild(img);
  });
}

function initLightbox(){
  const lb = $('#lightbox'), lbMedia = $('#lb-media'), close = $('#lb-close'), prev = $('#lb-prev'), next = $('#lb-next');
  let index = 0;
  close.addEventListener('click', ()=> lb.classList.add('hidden'));
  prev.addEventListener('click', ()=> show(--index));
  next.addEventListener('click', ()=> show(++index));
  window.addEventListener('keydown', (e)=> { if(lb.classList.contains('hidden')) return; if(e.key==='ArrowLeft') prev.click(); if(e.key==='ArrowRight') next.click(); if(e.key==='Escape') close.click(); });

  window.openLightbox = function(i){
    index = i;
    show(index);
    lb.classList.remove('hidden');
  };
  function show(i){
    if(i < 0) i = galleryItems.length-1;
    if(i >= galleryItems.length) i = 0;
    index = i;
    lbMedia.innerHTML = '';
    const it = galleryItems[i];
    if(it.src.match(/\.(mp4|webm)$/i)){
      const v = document.createElement('video'); v.src = it.src; v.controls = true; v.autoplay = true;
      lbMedia.appendChild(v);
    } else {
      const img = document.createElement('img'); img.src = it.src; lbMedia.appendChild(img);
    }
  }
}

/* ========== VIDEOS ========== */
function initVideos(){
  const list = $('#video-list');
  birthdayData.videos.forEach((v, idx)=>{
    const card = document.createElement('div'); card.className = 'video-card';
    card.innerHTML = `<div class="poster"><button class="btn primary" data-src="${v.src}">▶</button></div>
      <h4>${v.title}</h4><p class="muted small">${v.desc}</p>`;
    list.appendChild(card);
  });
  list.addEventListener('click', (e)=>{
    const btn = e.target.closest('button[data-src]');
    if(!btn) return;
    const src = btn.dataset.src;
    $('#lightbox').classList.remove('hidden');
    $('#lb-media').innerHTML = `<video src="${src}" controls autoplay style="max-width:100%;max-height:80vh;border-radius:8px"></video>`;
  });
}

/* ========== MESSAGE CARDS ========== */
function initMessageCards(){
  const messages = [
    "You deserve every beautiful thing life has waiting for you.",
    "Never forget how special you are.",
    "May this year give you countless reasons to smile.",
    "Keep shining, Jaya. ✨",
    "Here's to another year of unforgettable memories.",
    "You are loved more than words can say.",
    "Dream big, Jaya — the world awaits.",
    "May you find joy in every new day.",
    "Your smile lights up the room.",
    "Always be kind to yourself and others."
  ];
  const cards = $('#cards');
  messages.forEach((m,i)=>{
    const wrapper = document.createElement('div'); wrapper.className='card';
    wrapper.innerHTML = `<div class="card-inner">
      <div class="card frontside glass"><div style="font-weight:700">Open Me 👀</div><div class="muted small">Card ${i+1}</div></div>
      <div class="card backside glass"><div style="height:100%;display:flex;flex-direction:column;justify-content:center;align-items:center;padding:10px">
      <div contenteditable="true" class="message-text" data-index="${i}">${m}</div></div></div>
    </div>`;
    wrapper.addEventListener('click', ()=> {
      wrapper.classList.toggle('flipped');
    });
    cards.appendChild(wrapper);
  });
}

/* ========== WISH GENERATOR ========== */
function initWishGenerator(){
  const wishes = [
    "May this year be kinder, brighter and happier than the last.",
    "May every dream you're working toward get closer.",
    "May you laugh more than you worry.",
    "May this become one of your favorite years yet.",
    "May joy find you every single day.",
    "Wishing you health, love and big adventures.",
    "A year of growth, magic and sparkling moments."
  ];
  const btn = $('#wish-btn'); const box = $('#wish-text');
  btn.addEventListener('click', ()=>{
    const pick = wishes[Math.floor(Math.random()*wishes.length)];
    box.style.opacity = 0;
    setTimeout(()=> { box.textContent = pick; box.style.opacity = 1; }, 300);
  });
}

/* ========== TIMELINE ANIMATION ========== */
function initTimeline(){
  const items = $all('[data-animate]');
  const obs = new IntersectionObserver(entries=>{
    entries.forEach(e=>{
      if(e.isIntersecting){ e.target.style.transform='translateY(0)'; e.target.style.opacity=1; obs.unobserve(e.target) }
    });
  }, {threshold:0.35});
  items.forEach(it=>obs.observe(it));
}

/* ========== LETTER TYPEWRITER ========== */
const letterContent = `Dear Jaya,

Today is all about celebrating you.

I hope this new chapter brings you happiness, amazing adventures, genuine friendships and memories that you'll remember forever.

Never stop being the person you are.

Keep smiling, keep dreaming and keep making the world a little brighter.

Happiest BIRTDAY
Here's to another amazing year.

With love,
${birthdayData.yourName}`;

function initLetter(){
  const el = $('#letter-text');
  const replay = $('#replay-letter');
  function typeIt(){
    el.textContent = '';
    let i=0;
    const id = setInterval(()=>{
      el.textContent += letterContent[i++] || '';
      if(i>=letterContent.length) clearInterval(id);
    }, 24);
  }
  typeIt();
  replay.addEventListener('click', typeIt);
}

/* ========== CAKE SECTION (CRITICAL) ========== */
let cakeTimer = null;
let cakeBlown = false;
function initCakeSection(){
  const cakeSection = $('#cake');
  const cakeTimerEl = $('#cake-timer');
  const candles = $('#candles');
  const flameEls = Array.from(candles.querySelectorAll('.flame'));
  const cakeEl = $('.cake');

  // IntersectionObserver: start 3-second countdown when visible
  const obs = new IntersectionObserver(entries=>{
    entries.forEach(entry=>{
      if(entry.isIntersecting && !cakeBlown){
        startCakeCountdown();
      } else {
        // if leaving early and countdown in progress, stop it
        if(!entry.isIntersecting && cakeTimer){
          clearInterval(cakeTimer);
          cakeTimer = null;
          cakeTimerEl.textContent = '3';
          flameEls.forEach(f => f.style.opacity = 1);
        }
      }
    });
  }, {threshold:0.6});
  obs.observe(cakeSection);

  function startCakeCountdown(){
    if(cakeTimer || cakeBlown) return;
    let count = 3;
    cakeTimerEl.textContent = String(count);
    cakeTimer = setInterval(()=>{
      count--;
      cakeTimerEl.textContent = String(count);
      cakeEl.style.transform = 'translateY(-6px) rotate(-1deg)';
      setTimeout(()=> cakeEl.style.transform = '', 220);
      if(count <= 0){
        clearInterval(cakeTimer);
        cakeTimer = null;
        blowOutCandles();
      }
    }, 1000);
  }

  function blowOutCandles(){
    if(cakeBlown) return;
    cakeBlown = true;
    flameEls.forEach((f, idx)=>{
      f.style.transition = 'transform 400ms ease, opacity 600ms ease, width 350ms ease, height 350ms ease';
      f.style.transform = 'scaleY(0.4) translateY(6px)';
      f.style.opacity = 0.4;
      setTimeout(()=> {
        f.style.opacity = 0;
      }, 420 + idx*30);
    });

    createSmokeOverCandles();

    const cake = document.querySelector('.cake');
    cake.style.transition = 'transform 600ms cubic-bezier(.2,.8,.2,1)';
    cake.style.transform = 'translateY(-6px) rotate(-1deg)';
    setTimeout(()=> cake.style.transform = 'translateY(6px) rotate(1.2deg)', 120);
    setTimeout(()=> cake.style.transform = '', 420);

    setTimeout(()=> {
      createConfetti(220);
      startFireworksBurst();
      createFloatingHeartsAround(cake);
    }, 500);

    setTimeout(()=> {
      $('#wish-made').classList.remove('hidden');
      $('#cake-timer').textContent = '';
      $('#wish-made').scrollIntoView({behavior:'smooth', block:'center'});
    }, 900);
  }
}

/* smoke */
function createSmokeOverCandles(){
  const cand = $('#candles');
  const rect = cand.getBoundingClientRect();
  const x = rect.left + rect.width/2;
  const y = rect.top;
  for(let i=0;i<6;i++){
    const s = document.createElement('div');
    s.className = 'smoke';
    s.style.left = (x + (Math.random()*140 - 70)) + 'px';
    s.style.top = (y + (Math.random()*10)) + 'px';
    s.style.opacity = 0.8;
    document.body.appendChild(s);
    s.animate([{transform:'translateY(0) scale(0.6)', opacity:0.7},{transform:'translateY(-120px) scale(1.6)', opacity:0}], {duration:1100 + i*200, easing:'cubic-bezier(.2,.8,.2,1)'});
    setTimeout(()=> s.remove(), 1500 + i*250);
  }
}

/* hearts around cake */
function createFloatingHeartsAround(element){
  for(let i=0;i<12;i++){
    const h = document.createElement('div');
    h.textContent = ['❤️','💗','💕','💖','💜'][Math.floor(Math.random()*5)];
    h.style.position='fixed';
    const rect = element.getBoundingClientRect();
    h.style.left = (rect.left + rect.width/2 + (Math.random()*200-100)) + 'px';
    h.style.top = (rect.top + rect.height/2 + (Math.random()*80-40)) + 'px';
    h.style.fontSize = (14+Math.random()*30) + 'px';
    h.style.opacity = 0.95;
    h.style.zIndex = 300;
    document.body.appendChild(h);
    h.animate([{transform:'translateY(0) scale(0.8)', opacity:1},{transform:'translateY(-180px) scale(1.2)', opacity:0}], {duration:1600 + Math.random()*600, easing:'cubic-bezier(.2,.8,.2,1)'});
    setTimeout(()=>h.remove(), 2200);
  }
}

/* ========== FIREWORKS (Canvas) ========== */
function startFireworksBurst(){
  const c = $('#fireworks-canvas');
  c.width = innerWidth; c.height = innerHeight;
  c.style.position='fixed'; c.style.left=0; c.style.top=0; c.style.zIndex=120; c.style.pointerEvents='none';
  const ctx = c.getContext('2d');
  let particles = [];
  function spawn(){
    const cx = Math.random()*innerWidth;
    const cy = Math.random()*innerHeight*0.6;
    const color = `hsl(${Math.random()*360}, 80%, 65%)`;
    for(let i=0;i<60;i++){
      particles.push({
        x:cx, y:cy,
        vx:(Math.random()-0.5)*6,
        vy:(Math.random()-0.5)*6 - (Math.random()*3),
        life:50 + Math.random()*40,
        color,
        size: 2+Math.random()*3
      });
    }
  }
  let frames = 0;
  const raf = setInterval(()=>{
    frames++;
    ctx.clearRect(0,0,c.width,c.height);
    if(Math.random() < 0.12) spawn();
    particles.forEach(p=>{
      p.x += p.vx;
      p.y += p.vy;
      p.vy += 0.06;
      p.life--;
      ctx.globalCompositeOperation = 'lighter';
      ctx.fillStyle = p.color;
      ctx.beginPath();
      ctx.arc(p.x, p.y, p.size*Math.max(0, p.life/60), 0, Math.PI*2);
      ctx.fill();
    });
    particles = particles.filter(p=>p.life>0);
    if(frames > 280){ clearInterval(raf); ctx.clearRect(0,0,c.width,c.height); c.remove(); }
  }, 35);
}

function fireworkPulse(){
  createConfetti(60);
  startFireworksBurst();
}

/* ========== FLOATING INTERACTIONS & HEART CLICK WISHES ========== */
function showRandomWish(el){
  const wishes = [
    "May this year be your brightest yet.",
    "Wishing you endless smiles, Jaya.",
    "You are capable of magic."
  ];
  const pick = wishes[Math.floor(Math.random()*wishes.length)];
  const popup = document.createElement('div');
  popup.className = 'tiny-wish';
  popup.style.position='fixed';
  const rect = el.getBoundingClientRect();
  popup.style.left = rect.left + 'px';
  popup.style.top = rect.top + 'px';
  popup.style.background = 'rgba(255,255,255,0.95)';
  popup.style.color='#222';
  popup.style.padding='8px 12px';
  popup.style.borderRadius='10px';
  popup.style.zIndex = 999;
  popup.textContent = pick;
  document.body.appendChild(popup);
  setTimeout(()=> { popup.style.transform='translateY(-28px)'; popup.style.opacity = 0; }, 20);
  setTimeout(()=> popup.remove(), 1500);
}

/* ========== EASTER EGGS ========== */
function initEasterEggs(){
  const logo = $('#logo');
  let clicks=0;
  logo.addEventListener('click', ()=>{
    clicks++;
    if(clicks >= 7){
      const msg = document.createElement('div'); msg.className='tiny-wish';
      msg.textContent = "You found an Easter egg! 🐣";
      msg.style.position='fixed';
      msg.style.left = (logo.getBoundingClientRect().left + 10) + 'px';
      msg.style.top = (logo.getBoundingClientRect().top + 30) + 'px';
      msg.style.background='rgba(255,255,255,0.95)'; msg.style.color='#222'; msg.style.padding='6px 10px'; msg.style.borderRadius='8px'; msg.style.zIndex=999;
      document.body.appendChild(msg);
      setTimeout(()=> msg.remove(), 1600);
      clicks=0;
    }
  });

  const items = [
    {icon:'⭐',msg:'Shhhh... a secret wish for Jaya.'},
    {icon:'🎁',msg:"Surprise! Here's a hug for Jaya."},
    {icon:'🔔',msg:'Ding! You woke the memories.'},
    {icon:'🌟',msg:"A sparkle for Jaya's day."}
  ];
  items.forEach((it, idx)=>{
    const el = document.createElement('div');
    el.textContent = it.icon;
    el.style.position='fixed';
    el.style.left = (10 + idx*80) + 'px';
    el.style.top = (innerHeight - 80 - idx*20) + 'px';
    el.style.opacity = 0.06; el.style.fontSize='28px'; el.style.zIndex=10; el.style.cursor='pointer';
    el.addEventListener('click', ()=>{
      const msg = document.createElement('div');
      msg.textContent = it.msg;
      msg.style.position='fixed'; msg.style.left=el.getBoundingClientRect().left + 'px'; msg.style.top = el.getBoundingClientRect().top - 30 + 'px'; msg.style.background='rgba(255,255,255,0.95)'; msg.style.color='#222'; msg.style.padding='6px 10px'; msg.style.borderRadius='8px'; msg.style.zIndex=999;
      document.body.appendChild(msg);
      setTimeout(()=>msg.remove(),1600);
    });
    document.body.appendChild(el);
  });
}

/* ========== MINI GAME ========== */
function initMiniGame(){
  const stage = $('#game-stage');
  const scoreEl = $('#game-score');
  const status = $('#game-status');
  const reset = $('#game-reset');
  let score = 0;
  let running = true;
  function spawnHeart(){
    if(!running) return;
    const h = document.createElement('div');
    h.className = 'falling-heart';
    h.textContent = ['❤️','💗','💕','💖','💜'][Math.floor(Math.random()*5)];
    const width = stage.getBoundingClientRect().width;
    const x = Math.random() * (width - 60);
    h.style.left = x + 'px';
    h.style.top = '-40px';
    h.style.zIndex = 60;
    stage.appendChild(h);
    const duration = 4000 + Math.random()*2600;
    const anim = h.animate([{transform:'translateY(0)'},{transform:`translateY(${stage.clientHeight + 120}px)`}], {duration, easing:'linear'});
    anim.onfinish = ()=> { if(h) h.remove(); };
    h.addEventListener('click', ()=>{
      if(!running) return;
      score++;
      scoreEl.textContent = String(score);
      h.remove();
      confettiBurstAt(h.getBoundingClientRect().left, h.getBoundingClientRect().top);
      if(score >= 10){
        running = false;
        status.textContent = 'YOU WON! 🎉 Your prize: another birthday wish for Jaya! ❤️';
      }
    });
    setTimeout(()=> spawnHeart(), 600 + Math.random()*900);
  }
  spawnHeart();
  reset.addEventListener('click', ()=> {
    score = 0; scoreEl.textContent = '0'; status.textContent = 'Catch 10 hearts to win!'; running = true;
    stage.querySelectorAll('.falling-heart').forEach(h=>h.remove());
    spawnHeart();
  });
}

/* ========== FINAL SURPRISE ========== */
function initFinalSurprise(){
  const btn = $('#final-btn'), overlay = $('#final-overlay'), close = $('#final-close');
  btn.addEventListener('click', ()=>{
    overlay.classList.remove('hidden'); overlay.style.zIndex = 500;
    createConfetti(260);
    startFireworksBurst();
  });
  close.addEventListener('click', ()=> overlay.classList.add('hidden'));
}

/* ========== SMALL HELPERS ========== */
function createFloatingHeartsAround(node){
  createConfetti(80);
}

/* ========== SMALL FIREWORKS TRIGGER ========== */
function startFireworksBurst(){ startFireworksBurst = startFireworksBurstInner; startFireworksBurst(); }
function startFireworksBurstInner(){
  startFireworksBurst = ()=>{};
  const c = document.createElement('canvas');
  c.id='fireworks-canvas';
  c.width = innerWidth; c.height = innerHeight;
  document.body.appendChild(c);
  const ctx = c.getContext('2d');
  let particles = [];
  function spawn(){
    const cx = Math.random()*innerWidth;
    const cy = Math.random()*innerHeight*0.6;
    const color = `hsl(${Math.random()*360}, 80%, 65%)`;
    for(let i=0;i<60;i++){
      particles.push({
        x:cx, y:cy,
        vx:(Math.random()-0.5)*8,
        vy:(Math.random()-0.5)*8 - (Math.random()*2),
        life:40 + Math.random()*60,
        color,
        size: 2+Math.random()*3
      });
    }
  }
  let frames = 0;
  const raf = setInterval(()=>{
    frames++;
    ctx.clearRect(0,0,c.width,c.height);
    if(Math.random() < 0.12) spawn();
    particles.forEach(p=>{
      p.x += p.vx;
      p.y += p.vy;
      p.vy += 0.08;
      p.life--;
      ctx.globalCompositeOperation = 'lighter';
      ctx.fillStyle = p.color;
      ctx.beginPath();
      ctx.arc(p.x, p.y, p.size*Math.max(0,p.life/60), 0, Math.PI*2);
      ctx.fill();
    });
    particles = particles.filter(p=>p.life>0);
    if(frames > 340){ clearInterval(raf); ctx.clearRect(0,0,c.width,c.height); c.remove(); }
  }, 30);
}

/* END OF SCRIPT */