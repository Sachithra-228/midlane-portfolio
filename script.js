// Midlane: concept website built by SYNCODE.
// Plain JavaScript, no build step. The drum pads make their sound with the browser's Web Audio (no audio files).
// The booking form never sends anything itself: it prepares a message and opens WhatsApp for the visitor to send.
(() => {
  const $ = (s, el = document) => el.querySelector(s);
  const $$ = (s, el = document) => [...el.querySelectorAll(s)];
  const calm = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const img = n => `assets/img/${n}.jpg`;
  const clamp = (v, a, b) => Math.min(b, Math.max(a, v));

  /* ---------- loader: an equaliser warms up ---------- */
  const loader = $('#loader'), eq = $('#eq');
  eq.innerHTML = '<i></i>'.repeat(18);
  const bars = $$('i', eq);
  const t0 = performance.now(), dur = calm ? 120 : 2200;
  let loaded = false;
  addEventListener('load', () => { loaded = true; });
  setTimeout(() => { loaded = true; }, 5000);
  const words = ['Plugging in', 'Tuning up', 'Soundcheck', 'Doors open'];
  (function tick(now = performance.now()) {
    const t = clamp((now - t0) / dur, 0, 1);
    const pct = Math.round(t * (loaded ? 100 : 92));
    bars.forEach((b, i) => b.style.setProperty('--h', (calm ? .5 : clamp(.12 + Math.abs(Math.sin(now / 160 + i * .7)) * .6 + t * .3, .08, 1)).toFixed(2)));
    $('#loadPct').textContent = pct;
    $('#loadWord').textContent = words[Math.min(3, Math.floor(t * 4))];
    if (t < 1 || !loaded) return requestAnimationFrame(tick);
    loader.classList.add('done'); document.body.classList.remove('loading');
    setTimeout(() => { loader.hidden = true; }, calm ? 50 : 700);
  })();

  /* ---------- menu ---------- */
  const nav = $('#nav'), menuBtn = $('#menuBtn');
  const setMenu = o => { nav.classList.toggle('open', o); menuBtn.setAttribute('aria-expanded', o); };
  menuBtn.addEventListener('click', () => setMenu(!nav.classList.contains('open')));
  nav.addEventListener('click', e => { if (e.target.closest('a')) setMenu(false); });

  /* ---------- hero: slides that strobe in ---------- */
  const slides = [
    ['singer-smoke', 'Live at Ultimate Band Show 2026'], ['drummer-red', 'Live at Ultimate Band Show 2026'], ['singer-blue', 'Live at Ultimate Band Show 2026'],
    ['bass-lights', 'Live at Ultimate Band Show 2026'], ['singer-fire', 'Live at Ultimate Band Show 2026']
  ];
  const hs = $('#heroSlides');
  hs.innerHTML = slides.map(([n]) => `<img src="${img(n)}" alt="" ${n === 'singer-smoke' ? '' : 'loading="lazy"'}>`).join('');
  const hImgs = $$('img', hs); let cur = 0;
  hImgs[0].classList.add('on');
  function flash() { const f = $('#heroFlash'); f.classList.remove('pop'); void f.offsetWidth; f.classList.add('pop'); }
  function goSlide(n) {
    hImgs[cur].classList.remove('on'); cur = n % hImgs.length;
    hImgs[cur].classList.remove('on'); void hImgs[cur].offsetWidth; hImgs[cur].classList.add('on');
    $('#heroCredit').textContent = slides[cur][1]; if (!calm) flash();
  }
  if (!calm) setInterval(() => { if (!document.hidden) goSlide(cur + 1); }, 4200);
  $('#heroTitle').addEventListener('click', () => goSlide(cur + 1));

  const mq = $('#marquee'); mq.innerHTML += mq.innerHTML;

  /* ---------- album ---------- */
  // Track names are the ones announced on Midlane's Instagram. The embed plays the live video from the post.
  const tracks = [
    { n: '02', name: 'Amathaka Kala', sub: 'Live at Ultimate Band Show 2026', code: 'DgulSgmgtFg' },
    { n: '•', name: 'Paweela', sub: 'Live video', code: 'Dgh0JflF1MQ' }
  ];
  $('#tracks').innerHTML = tracks.map((t, i) => `<li><button class="track" data-track="${i}" aria-label="Watch ${t.name} live"><span class="n">${t.n}</span><span class="name">${t.name}<small>${t.sub}</small></span><span class="go" aria-hidden="true">▶</span></button></li>`).join('');

  /* ---------- gigs ---------- */
  const gigs = [
    { d: '19', m: 'DEC', t: 'Jingles Christmas Festival', p: 'Racecourse Colombo 07 · 6:00 PM · Rotaract Clubs of Colombo East and CFPS Law School', b: 'Soon' },
    { d: '31', m: 'DEC', t: 'White Night NYE', p: 'Imperial Court, Cinnamon Lakeside Colombo · 8:00 PM · with Infinity', b: 'Soon' },
    { d: '07', m: 'DEC', t: 'Ultimate Band Show 2026', p: 'Played. "Y\'all were highkey lit!"', b: 'Done' }
  ];
  $('#gigList').innerHTML = gigs.map(g => `<li class="gig reveal"><div class="date"><b>${g.d}</b><span>${g.m}</span></div><div><h3>${g.t}</h3><p>${g.p}</p></div><span class="badge ${g.b === 'Soon' ? 'soon' : ''}">${g.b === 'Soon' ? 'Coming up' : 'Played'}</span></li>`).join('');

  /* ---------- photo wall ---------- */
  const photos = [
    ['singer-smoke', 'The singer on stage in smoke and blue light'], ['stage-bw', 'Black and white shot of the band on a big stage'], ['drummer-red', 'The drummer behind the kit under red light'],
    ['guitar-bw', 'The guitarist in black and white'], ['singer-blue', 'The singer under blue beams'], ['percussion', 'The percussionist at the conga drums'],
    ['bass-lights', 'The bass player leaning into the lights'], ['singer-bw', 'The singer reaching out in black and white'], ['singer-fire', 'The singer in smoke with stage fire'],
    ['guitar-screen', 'A guitarist in front of the big screen'], ['midlane-letters-bw', 'The singer in front of the giant Midlane letters'], ['stage-purple', 'Two guitarists on stage under purple light']
  ];
  const credits = { 'midlane-letters-bw': 'Photo: @vinuja.music', 'stage-purple': 'Photo: @vinuja.music' };
  const wall = $('#wall');
  wall.innerHTML = photos.map(([n, a], i) => `<button data-p="${i}" aria-label="Open photo: ${a}"><img src="${img(n)}" alt="${a}" loading="lazy"></button>`).join('');

  /* ---------- reels + viewer ---------- */
  const reels = [
    { code: 'DgulSgmgtFg', cover: 'reel-amathaka', title: 'Amathaka Kala', sub: 'Live at Ultimate Band Show 2026' },
    { code: 'Dgh0JflF1MQ', cover: 'singer-fire', title: 'Paweela Live', sub: 'Out now' },
    { code: 'Dg7iZiFynKA', cover: 'stage-bw', title: 'Pop Culture Music Festival', sub: 'Exclusive live album act' }
  ];
  const row = $('#reelRow');
  row.innerHTML = reels.map((r, i) => `<button class="reel reveal" data-reel="${i}" aria-label="Play video: ${r.title}"><img src="${img(r.cover)}" alt="" loading="lazy"><span class="play" aria-hidden="true">▶</span><span class="meta"><b>${r.title}</b><span>${r.sub}</span></span></button>`).join('');

  const modal = $('#modal'), box = $('#modalBox');
  let items = [], idx = 0, opener = null;
  function render() {
    const it = items[idx];
    box.innerHTML = it.type === 'img' ? `<img src="${img(it.src)}" alt="${it.cap}"><p>${it.credit || it.cap}</p>` : `<iframe src="https://www.instagram.com/reel/${it.code}/embed/" title="${it.cap}" allow="autoplay; encrypted-media; fullscreen" allowfullscreen></iframe>`;
  }
  function openViewer(list, i, from) {
    items = list; idx = i; opener = from; render();
    modal.classList.toggle('single', list.length < 2);
    modal.hidden = false; document.body.classList.add('locked'); $('.close', modal).focus();
  }
  function closeViewer() {
    if (modal.hidden) return;
    modal.hidden = true; box.innerHTML = ''; document.body.classList.remove('locked');
    if (opener) opener.focus({ preventScroll: true });
  }
  const step = d => { idx = (idx + d + items.length) % items.length; render(); };
  const reelItems = () => reels.map(r => ({ type: 'reel', code: r.code, cap: r.title }));
  row.addEventListener('click', e => { const b = e.target.closest('[data-reel]'); if (b) openViewer(reelItems(), +b.dataset.reel, b); });
  $('#tracks').addEventListener('click', e => { const b = e.target.closest('[data-track]'); if (b) openViewer([{ type: 'reel', code: tracks[+b.dataset.track].code, cap: tracks[+b.dataset.track].name }], 0, b); });
  wall.addEventListener('click', e => { const b = e.target.closest('[data-p]'); if (b) openViewer(photos.map(([n, a]) => ({ type: 'img', src: n, cap: a, credit: credits[n] || a })), +b.dataset.p, b); });
  $('#mPrev').addEventListener('click', () => step(-1)); $('#mNext').addEventListener('click', () => step(1));
  modal.addEventListener('click', e => { if (e.target === modal || e.target.closest('[data-close]')) closeViewer(); });
  addEventListener('keydown', e => {
    if (e.key === 'Escape') { closeViewer(); setMenu(false); }
    if (!modal.hidden && items.length > 1 && e.key === 'ArrowLeft') step(-1);
    if (!modal.hidden && items.length > 1 && e.key === 'ArrowRight') step(1);
  });

  /* ---------- drum pads (Web Audio synth) ---------- */
  let ac = null, master = null, noiseBuf = null;
  const vol = $('#vol');
  function audio() {
    if (!ac) {
      const AC = window.AudioContext || window.webkitAudioContext; if (!AC) return null;
      ac = new AC(); master = ac.createGain(); master.gain.value = vol.value / 100 * .9; master.connect(ac.destination);
      noiseBuf = ac.createBuffer(1, ac.sampleRate, ac.sampleRate);
      const d = noiseBuf.getChannelData(0); for (let i = 0; i < d.length; i++) d[i] = Math.random() * 2 - 1;
    }
    if (ac.state === 'suspended') ac.resume();
    return ac;
  }
  vol.addEventListener('input', () => { if (master) master.gain.value = vol.value / 100 * .9; });
  const env = (g, t, a, d, peak = 1) => { g.gain.setValueAtTime(0.0001, t); g.gain.exponentialRampToValueAtTime(peak, t + a); g.gain.exponentialRampToValueAtTime(0.0001, t + a + d); };
  function noise(t, dur, type, freq, peak) {
    const s = ac.createBufferSource(); s.buffer = noiseBuf; const f = ac.createBiquadFilter(); f.type = type; f.frequency.value = freq; const g = ac.createGain();
    env(g, t, .002, dur, peak); s.connect(f); f.connect(g); g.connect(master); s.start(t); s.stop(t + dur + .05);
  }
  function osc(t, type, f0, f1, dur, peak) {
    const o = ac.createOscillator(), g = ac.createGain(); o.type = type; o.frequency.setValueAtTime(f0, t); o.frequency.exponentialRampToValueAtTime(f1, t + dur);
    env(g, t, .004, dur, peak); o.connect(g); g.connect(master); o.start(t); o.stop(t + dur + .05);
  }
  // Each pad: a name, the keyboard key, a light colour and a tiny synth recipe. Add a pad here and it appears in the grid.
  const pads = [
    { name: 'Kick', key: 'q', color: '#e5202f', play: t => { osc(t, 'sine', 150, 42, .35, 1); noise(t, .02, 'lowpass', 900, .3); } },
    { name: 'Snare', key: 'w', color: '#ff7a45', play: t => { noise(t, .2, 'highpass', 1800, .8); osc(t, 'triangle', 220, 140, .12, .5); } },
    { name: 'Hi-hat', key: 'e', color: '#f4f1ec', play: t => noise(t, .05, 'highpass', 7500, .5) },
    { name: 'Open hat', key: 'r', color: '#2d7bff', play: t => noise(t, .35, 'highpass', 6500, .45) },
    { name: 'Tom', key: 'a', color: '#ffc531', play: t => osc(t, 'sine', 190, 80, .3, .9) },
    { name: 'Crash', key: 's', color: '#b46bff', play: t => { noise(t, 1.2, 'highpass', 3500, .55); noise(t, .6, 'bandpass', 8000, .3); } },
    { name: 'Bass', key: 'd', color: '#17d18b', play: t => { osc(t, 'sawtooth', 55, 54, .55, .6); osc(t, 'sine', 55, 54, .6, .8); } },
    { name: 'Guitar', key: 'f', color: '#ff4fa0', play: t => [196, 247, 294].forEach((f, i) => { const o = ac.createOscillator(), g = ac.createGain(), fl = ac.createBiquadFilter(); o.type = 'sawtooth'; o.frequency.value = f; fl.type = 'lowpass'; fl.frequency.setValueAtTime(3000, t); fl.frequency.exponentialRampToValueAtTime(500, t + .5); env(g, t + i * .012, .005, .7, .28); o.connect(fl); fl.connect(g); g.connect(master); o.start(t + i * .012); o.stop(t + 1); }) }
  ];
  const grid = $('#padGrid'), lights = $$('#stageLights i');
  grid.innerHTML = pads.map((p, i) => `<button type="button" class="pad" data-i="${i}" style="--c:${p.color}" aria-label="${p.name} pad, key ${p.key.toUpperCase()}">${p.name}<small>${p.key.toUpperCase()}</small></button>`).join('');
  lights.forEach((l, i) => l.style.setProperty('--c', ['#e5202f', '#2d7bff', '#f4f1ec', '#b46bff', '#ff7a45'][i]));
  const padEls = $$('.pad', grid);
  let hits = 0;
  function fire(i, quiet) {
    const a = audio(); if (!a) return;
    pads[i].play(a.currentTime + .005); hits++;
    const el = padEls[i]; el.classList.add('hit'); setTimeout(() => el.classList.remove('hit'), 110);
    const l = lights[i % lights.length]; l.style.setProperty('--c', pads[i].color); l.classList.add('on'); setTimeout(() => l.classList.remove('on'), 140);
    if (!quiet) { const h = $('#heroTitle'); h.classList.add('hit'); setTimeout(() => h.classList.remove('hit'), 90); }
    if (rec.on && !quiet) rec.events.push([performance.now() - rec.t0, i]);
  }
  grid.addEventListener('pointerdown', e => { const b = e.target.closest('.pad'); if (b) { e.preventDefault(); fire(+b.dataset.i); } });
  grid.addEventListener('keydown', e => { if ((e.key === 'Enter' || e.key === ' ') && e.target.closest('.pad')) { e.preventDefault(); if (!e.repeat) fire(+e.target.closest('.pad').dataset.i); } });
  addEventListener('keydown', e => {
    if (e.repeat || e.ctrlKey || e.metaKey || e.altKey || /input|textarea/i.test(e.target.tagName)) return;
    const i = pads.findIndex(p => p.key === e.key.toLowerCase()); if (i >= 0) fire(i);
  });

  // record a few seconds, then loop it
  const rec = { on: false, events: [], t0: 0, len: 0, timers: [], loop: null };
  const note = $('#recNote'), recBtn = $('#recBtn'), stopBtn = $('#stopBtn');
  function stopLoop() {
    clearInterval(rec.loop); rec.loop = null; rec.timers.forEach(clearTimeout); rec.timers = [];
    padEls.forEach(p => p.classList.remove('looping')); stopBtn.disabled = true; recBtn.disabled = false;
    note.classList.remove('live'); note.textContent = 'Sound is made right here in your browser.';
  }
  function playLoop() {
    const play = () => rec.events.forEach(([t, i]) => rec.timers.push(setTimeout(() => fire(i, true), t)));
    play(); rec.loop = setInterval(() => { rec.timers = []; play(); }, rec.len);
    [...new Set(rec.events.map(e => e[1]))].forEach(i => padEls[i].classList.add('looping'));
    stopBtn.disabled = false; recBtn.disabled = false; note.classList.add('live'); note.textContent = 'Looping your beat. Hit Stop loop when you are done.';
  }
  function finishRec() {
    rec.on = false; recBtn.textContent = '● Record'; clearTimeout(rec.timer);
    if (!rec.events.length) { note.classList.remove('live'); note.textContent = 'Nothing recorded. Hit a few pads while recording.'; return; }
    rec.len = clamp(Math.ceil((performance.now() - rec.t0) / 250) * 250, 1000, 8000); playLoop();
  }
  recBtn.addEventListener('click', () => {
    if (rec.on) return finishRec();
    stopLoop(); audio(); rec.on = true; rec.events = []; rec.t0 = performance.now();
    recBtn.textContent = '■ Done'; note.classList.add('live'); note.textContent = 'Recording up to 8 seconds. Play the pads, then press Done.';
    rec.timer = setTimeout(() => { if (rec.on) finishRec(); }, 8000);
  });
  stopBtn.addEventListener('click', stopLoop);
  window.__midlaneHits = () => hits;

  /* ---------- booking ---------- */
  const bType = $('#bType'), bDate = $('#bDate');
  const d0 = new Date(); bDate.min = `${d0.getFullYear()}-${String(d0.getMonth() + 1).padStart(2, '0')}-${String(d0.getDate()).padStart(2, '0')}`;
  const sel = () => $('[aria-checked="true"]', bType);
  bType.addEventListener('click', e => {
    const b = e.target.closest('button'); if (!b) return;
    $$('button', bType).forEach(x => x.setAttribute('aria-checked', x === b));
    const call = $('#bCall'); call.href = `tel:+${b.dataset.n}`; call.textContent = `Call ${b.dataset.show}`; call.removeAttribute('aria-disabled');
    $('#bFine').textContent = `This goes to the booking line ${b.dataset.show}. Nothing is stored on this website, your message opens in WhatsApp and you press send.`;
  });
  const niceDate = v => new Date(v + 'T00:00').toLocaleDateString('en-GB', { weekday: 'long', day: 'numeric', month: 'long', year: 'numeric' });
  $('#bookForm').addEventListener('submit', e => {
    e.preventDefault();
    const miss = [], s = sel();
    if (!s) miss.push('the event type');
    if (!$('#bName').value.trim()) miss.push('your name');
    if (!bDate.value) miss.push('the event date'); else if (bDate.value < bDate.min) miss.push('a date from today onwards');
    if (!$('#bPlace').value.trim()) miss.push('the city or venue');
    const err = $('#bErr');
    if (miss.length) { err.hidden = false; err.textContent = `Please add ${miss.join(', ').replace(/, ([^,]*)$/, ' and $1')}.`; return; }
    err.hidden = true;
    const lines = ['Hello Midlane!', "I'd like to ask about booking the band.", '', `Event type: ${s.dataset.v}`, `Name: ${$('#bName').value.trim()}`, `Event date: ${niceDate(bDate.value)}`, `City / venue: ${$('#bPlace').value.trim()}`];
    const n = $('#bNote').value.trim(); if (n) lines.push(`Note: ${n}`);
    lines.push('', 'Could you please share availability and next steps? Thank you!');
    window.open(`https://wa.me/${s.dataset.n}?text=${encodeURIComponent(lines.join('\n'))}`, '_blank', 'noopener');
  });

  /* ---------- reveal on scroll ---------- */
  const io = new IntersectionObserver(es => es.forEach(en => { if (en.isIntersecting) { en.target.classList.add('in'); io.unobserve(en.target); } }), { threshold: .12 });
  $$('.reveal').forEach(el => io.observe(el));
})();
