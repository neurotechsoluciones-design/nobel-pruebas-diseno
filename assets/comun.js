/* Movimiento y búsqueda de las maquetas Nobel v2.
   Sin JS o con «reducir movimiento»: todo se ve quieto y completo; la búsqueda igual funciona (es lo único que no depende de GSAP). */
(() => {
  const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const norm = (s) => s.toLowerCase().normalize('NFD').replace(/[̀-ͯ]/g, '');

  /* Productos de muestra: reales de Corso, con su precio de lista contado (base de pruebas, 27/11); sin foto todavía */
  const P = [
    ['22493', 'Enrulador de manteca 396D', 'Cocina', 1652.29], ['22494', 'Mandolina 870E', 'Cocina', 18036.29],
    ['22490', 'Molde Airfire red 24 cm', 'Repostería', 4746.99], ['22492', 'Termómetro de cocina digital', 'Cocina', 22836.80],
    ['22463', 'Sartén de teflón Attrayant 24 cm', 'Ollas y sartenes', 26291.20], ['22465', 'Sartén de acero inoxidable prof. 20 cm', 'Ollas y sartenes', 53384.10],
    ['20650', 'Cacerola de teflón 18 cm 3718 Carol', 'Ollas y sartenes', 38021.75], ['22314', 'Termo de acero inoxidable 507002 D’Saza', 'Termos y jarras', 24618.20],
    ['368', 'Bañera 099 Baby Cool Colom', 'Bebés', 24527.35], ['370', 'Bañera 125 italiana Colom', 'Bebés', 18302.36],
  ];
  window.NOBEL_P = P;
  document.querySelectorAll('[data-productos]').forEach((box) => {
    /* Misma tarjeta que las ofertas (relieve, destello, aviso). Precio de lista contado; en la app real cada cliente ve el de su lista */
    const n = +box.dataset.productos || P.length;
    const pesos = (v) => '$ ' + v.toLocaleString('es-AR', { minimumFractionDigits: 2, maximumFractionDigits: 2 });
    const candado = '<svg viewBox="0 0 24 24" aria-hidden="true"><rect x="5" y="11" width="14" height="9" rx="2"/><path d="M8 11V8a4 4 0 0 1 8 0v3"/></svg>';
    const fl = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M5 12h14M13 6l6 6-6 6"/></svg>';
    box.innerHTML = P.slice(0, n).map((p, i) => `
      <article class="oferta oferta--prod" data-txt="${norm(p[0] + ' ' + p[1] + ' ' + p[2])}" data-e>
        <div class="oferta__ft">${window.NOBEL_ILU ? NOBEL_ILU(p[0], p[1]) : ''}${i < 3 ? '<span class="oferta__pct oferta__pct--nuevo">Nuevo</span>' : ''}<span class="oferta__rubro">${p[2]}</span></div>
        <div class="oferta__cu">
          <span class="oferta__cod">cód. ${p[0]}</span>
          <h3 class="oferta__nom">${p[1]}</h3>
          <p class="oferta__pr oferta__pr--lista"><b>${pesos(p[3])}</b><small>Lista contado<span class="larga"> · varía según tu zona</span></small></p>
          <button class="brillo" type="button" data-agregar="${p[0]}" aria-label="Agregar ${p[1]} a la solicitud"><span class="brillo__tx">Agregar</span> ${fl}<svg class="mas-ico" viewBox="0 0 24 24" aria-hidden="true"><path d="M12 5v14M5 12h14"/></svg></button>
        </div>
      </article>`).join('');
  });

  /* ---------- Menú: panel de rubros, barra inferior del celular y cambio de colores ---------- */
  const html = document.documentElement, cfg = document.body.dataset;
  const flecha = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M5 12h14M13 6l6 6-6 6"/></svg>';
  const lupa = '<svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="11" cy="11" r="7"/><path d="m20 20-4-4"/></svg>';
  const RUB = [
    ['Ollas y sartenes', 'rubro-ollas.webp'], ['Vajilla', 'rubro-vajilla.webp'], ['Mate', 'rubro-mate.webp'],
    ['Café y té', 'free-milk-pouring-coffee-mug.webp'], ['Termos y jarras', 'rubro-termos.webp'], ['Organización', 'rubro-organizacion.webp'],
    ['Utensilios', 'rubro-utensilios.webp'], ['Cerámica', 'rubro-ceramica.webp'],
  ];
  const nombrePaleta = () => html.dataset.paleta === 'prueba' ? (cfg.paletaNombre || 'de la prueba') : 'Nobel';
  const btnPaleta = () => `<button type="button" class="paleta-btn" data-paleta-btn aria-live="polite"><span class="muestras" aria-hidden="true"><i style="background:var(--c-marca)"></i><i style="background:var(--c-fondo)"></i><i style="background:var(--c-sup)"></i></span><span data-paleta-txt>Colores: ${nombrePaleta()}</span> · cambiar</button>`;
  const ancla = cfg.rubros || '#rubros';
  const dlg = document.createElement('dialog');
  dlg.className = 'menu'; dlg.id = 'menu'; dlg.setAttribute('aria-label', 'Menú'); dlg.setAttribute('data-lenis-prevent', '');
  dlg.innerHTML = `
    <div class="menu__cab"><img src="assets/logo-nobel.webp" alt="Nobel Bazar" width="733" height="493"><button class="menu__cerrar" type="button" data-cerrar aria-label="Cerrar el menú"><svg viewBox="0 0 24 24"><path d="M6 6l12 12M18 6 6 18"/></svg></button></div>
    <div class="menu__cuerpo">
      <form class="menu__busca" role="search" data-busca="${cfg.lista || '#prods'}" data-salida="#resultado" data-ir="#llegados" data-cierra>
        <input type="search" placeholder="Buscar por nombre o código" aria-label="Buscar por nombre o código"><button type="submit" aria-label="Buscar">${lupa}</button>
      </form>
      <nav aria-label="Rubros"><h2>Rubros</h2><ul class="menu__rubros">${RUB.map((r) => `<li><a href="${ancla}" data-cierra><img src="assets/fotos/${r[1].replace(/\.\w+$/, '-w640.webp')}" decoding="async" alt="" width="48" height="48" loading="lazy">${r[0]}${flecha}</a></li>`).join('')}</ul></nav>
      <nav aria-label="Accesos"><ul class="menu__accesos">
        <li><a href="#llegados" data-cierra>Novedades</a></li><li><a href="${cfg.pedir || '#maneras'}" data-cierra>Cómo pedir</a></li>
        <li><a href="${cfg.zonas || '#maneras'}" data-cierra>Zonas</a></li><li><a href="#" data-cierra>WhatsApp</a></li>
        <li><a class="fuerte" href="#comercio" data-cierra>Soy comercio: ingresar</a></li>
      </ul></nav>
      ${cfg.otra ? `<a class="menu__otra" href="${cfg.otra}">${cfg.otraNombre} ${flecha}</a><a class="menu__otra menu__otra--suave" href="index.html">Volver a la portada</a>` : ''}
    </div>`;
  document.body.append(dlg);
  const abrir = (foco) => { if (dlg.open) return; dlg.showModal(); document.body.style.overflow = 'hidden'; if (foco) dlg.querySelector(foco)?.focus(); };
  const cerrar = () => { if (dlg.open) dlg.close(); };
  dlg.addEventListener('close', () => { document.body.style.overflow = ''; });
  dlg.addEventListener('click', (e) => { if (e.target === dlg || e.target.closest('[data-cerrar]')) cerrar(); else if (e.target.closest('a[data-cierra]')) cerrar(); });
  dlg.querySelector('form').addEventListener('submit', () => setTimeout(cerrar, 0));
  document.addEventListener('click', (e) => { const m = e.target.closest('[data-menu]'); if (!m) return; e.preventDefault(); abrir(m.dataset.menu === 'buscar' ? 'input' : null); });

  /* Barra inferior (solo celular, por CSS) */
  const barra = document.createElement('nav');
  barra.className = 'barra'; barra.setAttribute('aria-label', 'Accesos rápidos');
  barra.innerHTML = `
    <a href="#principal" class="actual"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M3 11 12 4l9 7v9h-6v-6H9v6H3z"/></svg>Inicio</a>
    <button type="button" data-menu><svg viewBox="0 0 24 24" aria-hidden="true"><rect x="3" y="3" width="7" height="7" rx="1.5"/><rect x="14" y="3" width="7" height="7" rx="1.5"/><rect x="3" y="14" width="7" height="7" rx="1.5"/><rect x="14" y="14" width="7" height="7" rx="1.5"/></svg>Rubros</button>
    <button type="button" data-menu="buscar">${lupa}Buscar</button>
    <button type="button" data-carrito><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M6 7h12l-1 13H7z"/><path d="M9 7a3 3 0 0 1 6 0"/></svg>Solicitud<b data-cuenta hidden>0</b></button>
    <a href="#comercio"><svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="8" r="4"/><path d="M4 21c1.5-4 4.5-6 8-6s6.5 2 8 6"/></svg>Cuenta</a>`;
  document.body.append(barra);
  const marcarBarra = () => {
    const y = scrollY + innerHeight / 3, c = document.querySelector('#comercio'), l = document.querySelector('#llegados');
    const sec = c && y > c.offsetTop && y < c.offsetTop + c.offsetHeight ? 4 : l && y > l.offsetTop && y < l.offsetTop + l.offsetHeight ? 3 : 0;
    barra.querySelectorAll('a,button').forEach((el, i) => el.classList.toggle('actual', i === sec));
  };

  /* Las dos pruebas usan solo la paleta aprobada por Nobel (Ruta B «Nobel Descubre»); el cambio de colores quedó fuera */
    document.querySelector('.nota')?.insertAdjacentHTML('beforeend', (cfg.otra ? `<a class="nota__ir" href="index.html">Portada</a><a class="nota__ir nota__ir--fuerte" href="${cfg.otra}">${cfg.otraNombre} ${flecha}</a>` : ''));
  document.addEventListener('click', (e) => {
    if (!e.target.closest('[data-paleta-btn]')) return;
    html.dataset.paleta = html.dataset.paleta === 'prueba' ? 'nobel' : 'prueba';
    try { localStorage.setItem('nobel-paleta', html.dataset.paleta); } catch {}
    document.querySelectorAll('[data-paleta-txt]').forEach((t) => { t.textContent = 'Colores: ' + nombrePaleta(); });
    document.querySelectorAll('[data-paleta-corto]').forEach((t) => { t.textContent = nombrePaleta(); });
  });

  /* Cabecera del celular: se esconde al bajar, vuelve al subir */
  const cab = document.querySelector('header.cabecera'); let yAnt = scrollY, tic = false;
  addEventListener('scroll', () => {
    if (tic) return; tic = true;
    requestAnimationFrame(() => {
      const y = scrollY, cel = innerWidth < 1000;
      if (cab) cab.classList.toggle('oculta', cel && y > 160 && y > yAnt + 4 ? true : y < yAnt - 4 || y < 160 ? false : cab.classList.contains('oculta'));
      yAnt = y; marcarBarra(); tic = false;
    });
  }, { passive: true });

  /* Búsqueda en vivo: filtra los productos de la página por nombre, rubro o código */
  document.querySelectorAll('form[data-busca]').forEach((f) => {
    const inp = f.querySelector('input'), box = document.querySelector(f.dataset.busca), out = document.querySelector(f.dataset.salida);
    const run = () => {
      const q = norm(inp.value.trim()); let n = 0;
      box.querySelectorAll('[data-txt]').forEach((c) => { const ok = !q || c.dataset.txt.includes(q); c.hidden = !ok; if (ok) n++; });
      if (out) out.textContent = !q ? '' : n ? `${n} artículo${n > 1 ? 's' : ''} con «${inp.value.trim()}»` : `Ningún artículo con «${inp.value.trim()}» en esta muestra. Probá con «sartén» o «22490».`;
    };
    inp.addEventListener('input', run);
    f.addEventListener('submit', (e) => { e.preventDefault(); run(); (document.querySelector(f.dataset.ir || f.dataset.busca)).scrollIntoView({ behavior: reduce ? 'auto' : 'smooth', block: 'start' }); });
  });


  if (!window.gsap || !window.ScrollTrigger || reduce) return;
  gsap.registerPlugin(ScrollTrigger);
  document.documentElement.classList.add('mov');

  if (window.Lenis && !matchMedia('(pointer: coarse)').matches) {
    const l = new Lenis({ lerp: 0.12, smoothWheel: true, anchors: true, autoRaf: false });
    l.on('scroll', ScrollTrigger.update); gsap.ticker.add((t) => l.raf(t * 1000)); gsap.ticker.lagSmoothing(0);
  }

  /* Título del héroe: las palabras suben desde su renglón */
  document.querySelectorAll('[data-titulo]').forEach((h) => {
    let parts = [h];
    if (window.SplitText) { gsap.registerPlugin(SplitText); parts = SplitText.create(h, { type: 'lines,words', mask: 'lines', aria: 'auto' }).words; }
    gsap.from(parts, { yPercent: 110, duration: 1, stagger: 0.07, ease: 'power4.out', delay: 0.1 });
  });
  document.querySelectorAll('[data-sube]').forEach((el, i) => gsap.from(el, { y: 24, opacity: 0, duration: 0.8, ease: 'power3.out', delay: 0.45 + i * 0.1 }));

  /* Foto del héroe: acercamiento lento al cargar */
  document.querySelectorAll('[data-kb]').forEach((i) => gsap.fromTo(i, { scale: 1.14 }, { scale: 1, duration: 2.6, ease: 'power2.out' }));

  /* Parallax suave: la foto se mueve más lento que su marco (solo fotos, nunca texto) */
  /* En celular, las fotos de rubros e ideas usan el alejamiento de abajo, no el parallax */
  const ALEJA = '.rubro__ft img, .fav__ft img, .mos img, .trip__ft img';
  const ALEJA_GRANDE = '.mos a:first-child img, .trip__ft img';
  const mmP = gsap.matchMedia();
  document.querySelectorAll('[data-parallax]').forEach((img) => {
    const d = +img.dataset.parallax || 8;
    mmP.add(img.matches(ALEJA) ? '(min-width: 900px)' : 'all', () => {
      gsap.set(img, { scale: 1 + d / 40 });
      gsap.fromTo(img, { yPercent: -d }, { yPercent: d, ease: 'none', scrollTrigger: { trigger: img.parentElement, start: 'top bottom', end: 'bottom top', scrub: true } });
    });
  });

  /* Celular (pedido de Vanesa, 2026-11-28): cada foto entra con zoom y se aleja a medida que se baja.
     Las grandes («Equipá la cocina», las ideas por ambiente) además se abren desde un marco más chico. */
  mmP.add('(max-width: 899px)', () => {
    document.querySelectorAll(ALEJA).forEach((img) => {
      const grande = img.matches(ALEJA_GRANDE);
      const tarjeta = img.closest('a') || img.parentElement;
      // el recorte va sobre el marco de la foto (no sobre la tarjeta) para no tapar el texto
      const enTrip = img.parentElement.matches('.trip__ft');
      const marco = enTrip ? img.parentElement : tarjeta;
      const r = getComputedStyle(tarjeta).borderTopLeftRadius || '0px';
      const desde = enTrip ? `inset(8% 7% 8% 7% round ${r})` : `inset(10% 5% 0% 5% round ${r})`; // abajo va el título: no se recorta
      const tl = gsap.timeline({ scrollTrigger: { trigger: tarjeta, start: 'top bottom', end: grande ? 'center 45%' : 'center 55%', scrub: 0.5 } });
      tl.fromTo(img, { scale: grande ? 1.45 : 1.35 }, { scale: 1, ease: 'none' }, 0);
      if (grande) tl.fromTo(marco, { clipPath: desde }, { clipPath: `inset(0% 0% 0% 0% round ${r})`, ease: 'none' }, 0);
    });
  });

  /* Seguinos en Instagram: cada foto se desplaza a distinta velocidad al bajar (profundidad) */
  document.querySelectorAll('[data-insta]').forEach((sec) => {
    sec.querySelectorAll('[data-vel]').forEach((f) => {
      const v = +f.dataset.vel;
      gsap.fromTo(f, { yPercent: -v }, { yPercent: v, ease: 'none', scrollTrigger: { trigger: sec, start: 'top bottom', end: 'bottom top', scrub: 0.4 } });
    });
  });

  /* Entradas: título, texto y fotos de cada sección, escalonados */
  document.querySelectorAll('[data-entra]').forEach((sec) => {
    const items = sec.querySelectorAll('[data-e]'); if (!items.length) return;
    gsap.from(items, { y: 28, opacity: 0, duration: 0.75, stagger: 0.08, ease: 'power3.out', scrollTrigger: { trigger: sec, start: 'top 82%', once: true } });
  });

  /* Carril de rubros (solo compu): la fila avanza de costado mientras se baja */
  const mm = gsap.matchMedia();
  mm.add('(min-width: 900px)', () => {
    document.querySelectorAll('[data-carril]').forEach((sec) => {
      const pista = sec.querySelector('.carril__pista');
      const dist = () => Math.max(0, pista.scrollWidth - pista.parentElement.clientWidth);
      if (dist() < 40) return;
      gsap.to(pista, { x: () => -dist(), ease: 'none', scrollTrigger: { trigger: sec, start: 'top top', end: () => '+=' + dist(), pin: true, scrub: 0.6, invalidateOnRefresh: true } });
    });
  });

  /* Ruta del viajante: la línea se dibuja con el scroll y cada ciudad se enciende al llegar */
  document.querySelectorAll('[data-ruta]').forEach((sec) => {
    const path = sec.querySelector('.ruta__linea'), pts = sec.querySelectorAll('.ruta__punto');
    const L = path.getTotalLength(); gsap.set(path, { strokeDasharray: L, strokeDashoffset: L });
    const tl = gsap.timeline({ scrollTrigger: { trigger: sec, start: 'top 75%', end: 'center 50%', scrub: 0.6 } });
    tl.to(path, { strokeDashoffset: 0, ease: 'none', duration: 1 }, 0);
    pts.forEach((p, i) => tl.from(p, { scale: 0, opacity: 0, transformOrigin: 'center', duration: 0.12 }, (i / Math.max(pts.length - 1, 1)) * 0.9));
  });

  addEventListener('load', () => ScrollTrigger.refresh());
})();
