// GymMoni homepage v2: Serenya-style scroll motion + micro-interactions. Motion is always on (user decision 2026-11-28).
(() => {
  const root = document.documentElement;
  root.classList.add('js');
  const OUT = 'cubic-bezier(.22,1,.36,1)';

  /* ---- reels strip (real Instagram clips, see public/assets/home/README.md) ---- */
  const strip = document.querySelector('[data-reels]');
  if (strip) strip.innerHTML = (window.GM_REELS || []).map(r =>
    `<figure class="reel" tabindex="0" role="button" aria-pressed="false" aria-label="${r.label}: Video pausieren oder abspielen"><video data-autoplay muted loop playsinline preload="none" poster="${r.poster}" aria-hidden="true"><source src="${r.src}" type="video/mp4"></video><span aria-hidden="true">${r.tag}</span></figure>`).join('');

  /* ---- reels open centred on the middle clip ---- */
  if (strip) {
    const centre = () => {
      const mid = strip.children[Math.floor(strip.children.length / 2)];
      if (mid) strip.scrollLeft = mid.offsetLeft + mid.offsetWidth / 2 - strip.clientWidth / 2;
    };
    const wrap = strip.parentElement;
    const edges = () => {
      const max = strip.scrollWidth - strip.clientWidth;
      wrap.classList.toggle('more-l', strip.scrollLeft > 4);
      wrap.classList.toggle('more-r', strip.scrollLeft < max - 4);
    };
    centre(); edges();
    strip.addEventListener('scroll', edges, { passive: true });
    addEventListener('resize', edges);
    addEventListener('load', () => { centre(); edges(); });
  }

  /* ---- headings: split into words that rise out of a mask ---- */
  document.querySelectorAll('.h2[data-reveal]').forEach(h => {
    let wi = 0;
    const walk = node => [...node.childNodes].forEach(n => {
      if (n.nodeType === 3) {
        const frag = document.createDocumentFragment();
        n.textContent.split(/(\s+)/).forEach(part => {
          if (!part) return;
          if (/^\s+$/.test(part)) { frag.append(' '); return; }
          const w = document.createElement('span'); w.className = 'w';
          const inner = document.createElement('span'); inner.textContent = part;
          w.style.setProperty('--wi', wi++); w.append(inner); frag.append(w);
        });
        n.replaceWith(frag);
      } else if (n.nodeType === 1 && n.tagName !== 'BR') walk(n);
    });
    h.setAttribute('aria-label', h.textContent.replace(/\s+/g, ' ').trim());
    walk(h);
    h.querySelectorAll('.w').forEach(w => w.setAttribute('aria-hidden', 'true'));
    h.classList.add('split');
  });

  /* ---- line icons: normalise path length so strokes can draw in ---- */
  document.querySelectorAll('.ico *, .facts svg *').forEach(el => el.setAttribute('pathLength', '1'));

  /* ---- entrance ---- */
  addEventListener('load', () => requestAnimationFrame(() => root.classList.add('loaded')));
  setTimeout(() => root.classList.add('loaded'), 1800);

  /* ---- reveal on scroll ---- */
  const io = new IntersectionObserver(es => es.forEach(e => {
    if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target); }
  }), { rootMargin: '0px 0px -12% 0px', threshold: 0.12 });
  document.querySelectorAll('[data-reveal], .band').forEach(el => io.observe(el));

  /* ---- autoplay videos only while visible, with pause controls (WCAG 2.2.2) ---- */
  let allPaused = false;
  const held = new WeakSet();            // reels the visitor paused by hand
  const visible = new WeakSet();
  const sync = v => (visible.has(v) && !allPaused && !held.has(v)) ? v.play().catch(() => {}) : v.pause();
  const vio = new IntersectionObserver(es => es.forEach(e => {
    e.isIntersecting ? visible.add(e.target) : visible.delete(e.target); sync(e.target);
  }), { threshold: 0.2 });
  const vids = [...document.querySelectorAll('video[data-autoplay]')];
  vids.forEach(v => vio.observe(v));

  const vt = document.querySelector('[data-vid-toggle]');
  vt?.addEventListener('click', () => {
    allPaused = !allPaused;
    vt.setAttribute('aria-pressed', allPaused);
    vt.querySelector('span').textContent = allPaused ? 'Videos abspielen' : 'Videos pausieren';
    vids.forEach(sync);
    document.querySelectorAll('.reel').forEach(r => r.classList.toggle('paused', allPaused || held.has(r.querySelector('video'))));
  });
  document.querySelectorAll('.reel').forEach(r => {
    const v = r.querySelector('video');
    const toggle = () => {
      held.has(v) ? held.delete(v) : held.add(v);
      r.classList.toggle('paused', held.has(v));
      r.setAttribute('aria-pressed', held.has(v));
      sync(v);
    };
    r.addEventListener('click', toggle);
    r.addEventListener('keydown', e => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); toggle(); } });
  });

  /* ---- mobile menu ---- */
  const mBtn = document.querySelector('[data-menu-btn]');
  const menu = document.querySelector('[data-menu]');
  const setMenu = open => {
    mBtn.setAttribute('aria-expanded', open);
    document.body.style.overflow = open ? 'hidden' : '';
    document.body.classList.toggle('menu-open', open);
    if (open) { menu.hidden = false; requestAnimationFrame(() => requestAnimationFrame(() => menu.classList.add('open'))); menu.querySelector('a')?.focus({ preventScroll: true }); }
    else { menu.classList.remove('open'); setTimeout(() => { if (!menu.classList.contains('open')) menu.hidden = true; }, 700); }
  };
  mBtn?.addEventListener('click', () => setMenu(mBtn.getAttribute('aria-expanded') !== 'true'));
  menu?.querySelectorAll('a').forEach(a => a.addEventListener('click', () => setMenu(false)));
  addEventListener('keydown', e => { if (e.key === 'Escape' && mBtn?.getAttribute('aria-expanded') === 'true') { setMenu(false); mBtn.focus(); } });

  /* ---- FAQ: smooth height on open AND close ---- */
  document.querySelectorAll('.acc details').forEach(d => {
    const sum = d.querySelector('summary');
    const body = d.querySelector('summary + div');
    let anim = null;
    if (d.open) d.classList.add('is-open');
    const run = (from, to, done) => {
      anim?.cancel();
      anim = body.animate({ height: [from + 'px', to + 'px'] }, { duration: 520, easing: OUT });
      anim.onfinish = () => { anim = null; body.style.height = ''; done?.(); };
    };
    sum.addEventListener('click', e => {
      e.preventDefault();
      const start = body.offsetHeight;
      if (!d.open || !d.classList.contains('is-open')) {
        // close the others for a calmer list
        document.querySelectorAll('.acc details.is-open').forEach(o => o !== d && o.querySelector('summary').click());
        d.open = true;
        requestAnimationFrame(() => d.classList.add('is-open'));
        run(anim ? start : 0, body.scrollHeight);
      } else {
        d.classList.remove('is-open');
        run(start, 0, () => { d.open = false; });
      }
    });
  });

  /* ---- scroll-driven: nav, progress, tilt, parallax, steps ---- */
  const nav = document.querySelector('[data-nav]');
  const mbar = document.querySelector('[data-mbar]');
  const hero = document.querySelector('.hero');
  const close = document.querySelector('.close');
  const tilts = [...document.querySelectorAll('[data-tilt]')];
  const speeds = [...document.querySelectorAll('[data-speed]')];
  const prog = document.querySelector('[data-progress]');
  const stepItems = prog ? [...prog.querySelectorAll('li')] : [];
  const mobileSteps = matchMedia('(max-width: 860px)');
  const clamp = (v, a = 0, b = 1) => Math.min(b, Math.max(a, v));
  const ease = t => 1 - Math.pow(1 - t, 3);

  let lastY = scrollY, ticking = false;
  function frame() {
    ticking = false;
    const vh = innerHeight, y = scrollY;
    const max = document.documentElement.scrollHeight - vh;

    nav.classList.toggle('scrolled', y > 24);
    nav.classList.toggle('hide', y > 400 && y > lastY + 2 && !nav.matches(':focus-within'));
    if (y < lastY - 2) nav.classList.remove('hide');
    lastY = y;
    nav.style.setProperty('--sp', (y / max).toFixed(4));

    if (mbar) {
      const past = hero.getBoundingClientRect().bottom < 80;
      const atEnd = close.getBoundingClientRect().top < vh * 0.9;
      mbar.classList.toggle('show', past && !atEnd);
    }
    // read everything first, then write, so the browser lays out once per frame
    const tiltTops = tilts.map(el => el.getBoundingClientRect().top);
    const speedMids = speeds.map(el => { const r = el.getBoundingClientRect(); return r.top + r.height / 2 - vh / 2 - (el._ty || 0); });
    tilts.forEach((el, k) => {
      const i = +el.style.getPropertyValue('--i') || 0;
      el.style.setProperty('--p', ease(clamp((vh - tiltTops[k] - i * 60) / (vh * 0.55))).toFixed(4));
    });
    speeds.forEach((el, k) => {
      // floating band media stay put on phones so they never drift over the copy
      const f = (mobileSteps.matches && el.classList.contains('fl')) ? 0 : parseFloat(el.dataset.speed);
      el._ty = -speedMids[k] * f;
      el.style.transform = `translate3d(0, ${el._ty.toFixed(1)}px, 0)`;
    });
    if (prog) {
      const r = prog.getBoundingClientRect();
      const p = clamp((vh * 0.85 - r.top) / (r.height + vh * 0.35));
      prog.style.setProperty('--p', p.toFixed(4));
      // light each number when the line reaches it (horizontal on desktop, vertical on mobile)
      stepItems.forEach((li, i) => {
        const at = mobileSteps.matches ? (li.offsetTop + 22) / prog.offsetHeight : i / (stepItems.length - 1);
        li.classList.toggle('on', p >= at - 0.001 && p > 0.02);
      });
    }
  }
  const onScroll = () => { if (!ticking) { ticking = true; requestAnimationFrame(frame); } };
  addEventListener('scroll', onScroll, { passive: true });
  addEventListener('resize', onScroll);
  frame();
})();
