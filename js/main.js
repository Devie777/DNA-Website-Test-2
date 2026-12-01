/* DNA Bespoke - shared script. Content lives in data/site.js and data/projects.js */
(function () {
  const S = window.DNA_SITE || {}, P = window.DNA_PROJECTS || [], C = S.contact || {};
  const $ = (s, r = document) => r.querySelector(s);
  const esc = t => String(t == null ? '' : t).replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
  const DEF = [{ id: 'kitchens', name: 'Kitchens', intro: 'Where the family gathers.', cover: 'images/site/cat-b.jpg' }, { id: 'bedrooms', name: 'Bedrooms', intro: 'Built-in storage, tailored to the room.', cover: 'images/site/cat-k.jpg' }, { id: 'studio', name: 'Studio & Others', intro: 'Studios, gyms and commercial spaces.', cover: 'images/site/cat-s.jpg' }];
  const CATS = (S.categories && S.categories.length ? S.categories : DEF).map(c => [c.id, c.name, c.intro || '', c.cover || '']);
  const hasProj = c => P.some(p => p.category === c[0] && p.images.length);
  const NAV = [['index.html', 'Home'], ['gallery.html', 'Projects'], ['about.html', 'About'], ['faq.html', 'FAQs'], ['contact.html', 'Contact']];
  const page = location.pathname.split('/').pop() || 'index.html';

  // header + footer
  $('#header').outerHTML = `<header class="top"><div class="wrap"><a href="index.html"><img src="images/site/LOGO_LIGHT.png" alt="DNA Bespoke"></a>
    <nav id="nav"><ul>${NAV.map(n => `<li><a href="${n[0]}" class="${n[0] === page ? 'on' : ''}">${n[1]}</a></li>`).join('')}</ul></nav>
    <button class="burger" aria-label="Menu"><span></span><span></span></button></div></header>`;
  $('.burger').onclick = () => $('#nav').classList.toggle('open');
  $('#footer').outerHTML = `<footer><div class="wrap"><div><img src="images/site/LOGO_LIGHT.png" alt="DNA Bespoke"><p>Premium built-in cabinetry and bespoke joinery.<br>${esc(C.area)}</p></div>
    <div><p class="eyebrow">Contact</p><br><a href="tel:${esc(C.phone)}">${esc(C.phone)}</a><a href="mailto:${esc(C.email)}">${esc(C.email)}</a><a href="https://wa.me/${esc(C.whatsapp)}">WhatsApp us</a><span>${esc(C.address)}</span></div>
    <div><p class="eyebrow">Explore</p><br>${NAV.map(n => `<a href="${n[0]}">${n[1]}</a>`).join('')}</div>
    <div class="copy">&copy; ${new Date().getFullYear()} DNA Bespoke. All rights reserved.</div></div></footer>`;

  // notice board (shown in the homepage hero)
  const nb = $('#board');
  if (nb) {
    const notes = (S.notices || []).filter(n => n.active);
    if (notes.length) nb.innerHTML = `<div class="board">${notes.map(n => `<div class="note"><span class="eyebrow">${esc(n.tag)}${n.date ? ' &middot; ' + esc(n.date) : ''}</span><h3>${esc(n.title)}</h3><p>${esc(n.text)}</p></div>`).join('')}</div>`; else nb.remove();
  }

  // gallery
  const slideHTML = (im, i) => `<div class="slide" data-i="${i}"><img class="bg" src="${esc(im.src)}" alt="" loading="lazy"><img class="fg" src="${esc(im.src)}" alt="${esc(im.alt || '')}" loading="lazy"></div>`;
  const vidHTML = (v, i) => `<div class="slide vid" data-i="${i}">${v.youtube ? `<iframe src="https://www.youtube-nocookie.com/embed/${esc(v.youtube)}?rel=0&modestbranding=1" allowfullscreen loading="lazy"></iframe>` : `<video src="${esc(v.src)}" controls playsinline preload="metadata" ${v.poster ? `poster="${esc(v.poster)}"` : ''}></video>`}</div>`;
  function items(p) { // ordered media list: video first/last
    const list = p.images.map(i => ({ t: 'img', ...i }));
    if (p.video && (p.video.src || p.video.youtube)) list[p.video.position === 'end' ? 'push' : 'unshift']({ t: 'vid', ...p.video });
    return list;
  }
  const g = $('#gallery');
  if (g) {
    g.innerHTML = CATS.filter(hasProj).map((c, ci) => {
      const ps = P.filter(p => p.category === c[0]); if (!ps.length) return '';
      return `<section class="gal-cat" id="${c[0]}"><div class="wrap"><div class="gal-head"><span class="n">${String(ci + 1).padStart(2, '0')}</span><h2>${c[1]}</h2><p>${c[2]}</p></div><div class="grid">
      ${ps.map(p => { const it = items(p); return `<article class="proj fade" data-id="${esc(p.id)}"><div class="slider"><div class="track">${it.map((m, i) => m.t === 'vid' ? vidHTML(m, i) : slideHTML(m, i)).join('')}</div>
        ${it.length > 1 ? '<button class="arr p" aria-label="Previous">&#8592;</button><button class="arr n" aria-label="Next">&#8594;</button>' : ''}<span class="count">1 / ${it.length}</span></div>
        <h3>${esc(p.title)}</h3>${p.description ? `<p>${esc(p.description)}</p>` : ''}</article>`; }).join('')}</div></div></section>`;
    }).join('');
    const secs = CATS.filter(hasProj);
    if (secs.length > 1) g.insertAdjacentHTML('afterbegin', `<div class="wrap jump">${secs.map(c => `<a href="#${esc(c[0])}">${esc(c[1])}</a>`).join('')}</div>`);
    const lb = document.createElement('div'); lb.className = 'lb';
    lb.innerHTML = '<button class="x" aria-label="Close">&times;</button><button class="p" aria-label="Previous">&#8592;</button><button class="n" aria-label="Next">&#8594;</button><div class="m"></div><span class="c"></span>';
    document.body.appendChild(lb);
    let cur = [], k = 0;
    const show = () => { const m = cur[k]; $('.m', lb).innerHTML = m.t === 'vid' ? (m.youtube ? `<iframe src="https://www.youtube-nocookie.com/embed/${esc(m.youtube)}?autoplay=1&rel=0&modestbranding=1" allowfullscreen></iframe>` : `<video src="${esc(m.src)}" controls autoplay playsinline></video>`) : `<img src="${esc(m.src)}" alt="${esc(m.alt || '')}">`; $('.c', lb).textContent = `${k + 1} / ${cur.length}`; };
    const go = d => { k = (k + d + cur.length) % cur.length; show(); };
    const close = () => { lb.classList.remove('open'); $('.m', lb).innerHTML = ''; document.body.style.overflow = ''; };
    $('.x', lb).onclick = close; $('.p', lb).onclick = () => go(-1); $('.n', lb).onclick = () => go(1);
    lb.onclick = e => { if (e.target === lb) close(); };
    document.addEventListener('keydown', e => { if (!lb.classList.contains('open')) return; if (e.key === 'Escape') close(); if (e.key === 'ArrowLeft') go(-1); if (e.key === 'ArrowRight') go(1); });
    let sx = 0; lb.addEventListener('touchstart', e => sx = e.touches[0].clientX, { passive: true });
    lb.addEventListener('touchend', e => { const d = e.changedTouches[0].clientX - sx; if (Math.abs(d) > 50) go(d < 0 ? 1 : -1); });
    g.querySelectorAll('.proj').forEach(el => {
      const p = P.find(x => x.id === el.dataset.id), it = items(p), tr = $('.track', el), cnt = $('.count', el);
      const step = d => tr.scrollBy({ left: d * tr.clientWidth, behavior: 'smooth' });
      el.querySelectorAll('.arr').forEach(b => b.onclick = () => { const i = Math.round(tr.scrollLeft / tr.clientWidth); (b.classList.contains('p') && i === 0) ? tr.scrollTo({ left: tr.scrollWidth, behavior: 'smooth' }) : (b.classList.contains('n') && i === it.length - 1) ? tr.scrollTo({ left: 0, behavior: 'smooth' }) : step(b.classList.contains('p') ? -1 : 1); });
      tr.addEventListener('scroll', () => cnt.textContent = `${Math.round(tr.scrollLeft / tr.clientWidth) + 1} / ${it.length}`, { passive: true });
      el.querySelectorAll('.slide:not(.vid)').forEach(s => s.onclick = () => { cur = it; k = +s.dataset.i; show(); lb.classList.add('open'); document.body.style.overflow = 'hidden'; });
    });
  }

  // home category cards
  const hc = $('#cats');
  if (hc) hc.innerHTML = CATS.map(c => { const f = P.find(p => p.category === c[0] && p.images.length), img = c[3] || (f && f.images[0].src); return img && hasProj(c) ? `<a class="cat fade" href="gallery.html#${esc(c[0])}" style="--img:url('../${esc(img)}')"><h3>${esc(c[1])}</h3><span class="eyebrow">View projects &rarr;</span></a>` : ''; }).join('');

  // contact details + form
  document.querySelectorAll('[data-c]').forEach(el => { const v = C[el.dataset.c]; el.textContent = v; if (el.tagName === 'A') el.href = (el.dataset.c === 'email' ? 'mailto:' : 'tel:') + v; });
  document.querySelectorAll('[data-wa]').forEach(el => el.href = 'https://wa.me/' + C.whatsapp + '?text=' + encodeURIComponent('Hi DNA Bespoke, I would like to enquire about a quote.'));
  const f = $('#contactForm');
  if (f) f.onsubmit = async e => {
    e.preventDefault(); const d = Object.fromEntries(new FormData(f)), out = $('#formMsg');
    if (S.formEndpoint) {
      try { const r = await fetch(S.formEndpoint, { method: 'POST', headers: { 'Content-Type': 'application/json', Accept: 'application/json' }, body: JSON.stringify(d) }); if (!r.ok) throw 0; f.reset(); out.textContent = 'Thank you. We will be in touch shortly.'; } catch (x) { out.textContent = 'Something went wrong. Please email or WhatsApp us instead.'; }
    } else location.href = `mailto:${C.email}?subject=${encodeURIComponent(d.subject)}&body=${encodeURIComponent(`${d.message}\n\n${d.name}\n${d.phone}\n${d.email}`)}`;
  };

  // scroll progress bar + back-to-top
  const bar = document.createElement('div'); bar.className = 'progress'; bar.innerHTML = '<i></i>';
  const top = document.createElement('button'); top.className = 'totop'; top.setAttribute('aria-label', 'Scroll to top'); top.innerHTML = '&#8593;';
  document.body.append(bar, top); top.onclick = () => scrollTo({ top: 0, behavior: 'smooth' });
  let tick = false;
  const upd = () => { tick = false; const h = document.documentElement.scrollHeight - innerHeight, y = scrollY; $('i', bar).style.transform = `scaleX(${h > 0 ? Math.min(1, y / h) : 0})`; top.classList.toggle('show', y > 600); };
  addEventListener('scroll', () => { if (!tick) { tick = true; requestAnimationFrame(upd); } }, { passive: true }); addEventListener('resize', upd); upd();

  // reveal
  const io = new IntersectionObserver(es => es.forEach(e => e.isIntersecting && (e.target.classList.add('in'), io.unobserve(e.target))), { threshold: .12 });
  document.querySelectorAll('.fade').forEach(el => io.observe(el));
  if (location.hash && g) setTimeout(() => { const t = $(location.hash); t && t.scrollIntoView(); }, 100);
})();
