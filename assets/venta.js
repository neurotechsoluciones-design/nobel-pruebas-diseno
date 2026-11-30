/* Venta: ofertas de ejemplo, solicitud (carrito) con código de descuento, monto mínimo y venta cruzada, temporizador real,
   números que cuentan y cinta que pasa. Todo de ejemplo para la maqueta: los precios son los de lista reales (26/11),
   el descuento, el código y el mínimo son ejemplos que Nobel tiene que definir. */
(() => {
  const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const $ = (s, r = document) => r.querySelector(s), $$ = (s, r = document) => [...r.querySelectorAll(s)];
  const pesos = (n) => '$ ' + n.toLocaleString('es-AR', { minimumFractionDigits: 2, maximumFractionDigits: 2 });
  const flecha = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M5 12h14M13 6l6 6-6 6"/></svg>';
  const MINIMO = 60000, CUPON = 'NOBEL10', CUPON_PCT = 10, OFERTA_PCT = 15;
  /* Fin del ejemplo de Black Friday: siempre 3 días después de hoy (hora de Argentina) a las 23:59, para que la
     muestra se vea con el reloj en marcha el día que se abra (pedido de Vanesa, 2026-11-30). */
  const DIAS_OFERTA = 3;
  const FIN = (() => {
    const hoy = new Intl.DateTimeFormat('en-CA', { timeZone: 'America/Argentina/Buenos_Aires' }).format(new Date());
    const f = new Date(`${hoy}T23:59:59-03:00`);
    f.setTime(f.getTime() + DIAS_OFERTA * 864e5);
    return f;
  })();
  const textoFin = (corto) => {
    const t = new Intl.DateTimeFormat('es-AR', { timeZone: 'America/Argentina/Buenos_Aires', weekday: 'long', day: 'numeric' }).format(FIN).replace(',', '');
    return corto ? `el ${t}` : `el ${t} a las 23:59`;
  };
  $$('[data-fin]').forEach((el) => { el.textContent = textoFin(el.dataset.fin === 'corto'); });

  /* Ofertas: artículos y precios de lista reales; el 15 % es de ejemplo */
  const OF = [
    ['20869', 'Abrelata con perilla 91027 Carol', 'Cocina', 12546.99],
    ['2', 'Abrelata con manija Loek 501D', 'Cocina', 8694.16],
    ['19749', 'Aceitera de vidrio 250 cc 105063 D’Saza', 'Mesa', 2548.86],
    ['1', 'Abrelata 3 en 1 Loek 511D', 'Cocina', 2321.16],
    ['20474', 'Taza y plato café americano 1011', 'Vajilla', 6011.28],
    ['22413', 'Jarro mug 430 ml 439-15', 'Vajilla', 7497.80],
  ];
  const conDesc = (p) => Math.round(p * (100 - OFERTA_PCT)) / 100;
  const buscar = (id) => {
    const o = OF.find((x) => x[0] === id); if (o) return { id, nombre: o[1], precio: conDesc(o[3]) };
    const p = (window.NOBEL_P || []).find((x) => x[0] === id); return p ? { id, nombre: p[1], precio: p[3] ?? null } : null;
  };

  $$('[data-ofertas]').forEach((box) => {
    const n = +box.dataset.ofertas || 3;
    box.innerHTML = OF.slice(0, n).map((o) => `
      <article class="oferta" data-e>
        <div class="oferta__ft">${window.NOBEL_ILU ? NOBEL_ILU(o[0], o[1]) : ''}<span class="oferta__pct">-${OFERTA_PCT}%</span></div>
        <div class="oferta__cu">
          <span class="oferta__cod">${o[2]} · cód. ${o[0]}</span>
          <h3 class="oferta__nom">${o[1]}</h3>
          <p class="oferta__pr"><s aria-label="Antes">${pesos(o[3])}</s> <b>${pesos(conDesc(o[3]))}</b></p>
          <button class="brillo" type="button" data-agregar="${o[0]}" aria-label="Agregar ${o[1]} a la solicitud"><span class="brillo__tx">Agregar</span> ${flecha}<svg class="mas-ico" viewBox="0 0 24 24" aria-hidden="true"><path d="M12 5v14M5 12h14"/></svg></button>
        </div>
      </article>`).join('');
  });

  /* ---------- Solicitud ---------- */
  const items = new Map(); let cupon = false, aviso;
  const dlg = document.createElement('dialog');
  dlg.className = 'carrito'; dlg.setAttribute('aria-label', 'Tu solicitud'); dlg.setAttribute('data-lenis-prevent', '');
  document.body.append(dlg);
  const toast = document.createElement('div'); toast.className = 'toast'; toast.setAttribute('role', 'status'); toast.setAttribute('aria-live', 'polite');
  document.body.append(toast);
  const mini = document.createElement('button'); mini.type = 'button'; mini.className = 'mini'; mini.hidden = true; mini.setAttribute('data-carrito', '');
  document.body.append(mini);

  const pinta = () => {
    const lista = [...items.values()], cant = lista.reduce((a, i) => a + i.cant, 0);
    const conPrecio = lista.filter((i) => i.precio != null), sinPrecio = lista.filter((i) => i.precio == null);
    const sub = conPrecio.reduce((a, i) => a + i.precio * i.cant, 0), desc = cupon ? Math.round(sub * CUPON_PCT) / 100 : 0, total = sub - desc;
    mini.hidden = !cant; document.body.classList.toggle('con-items', !!cant);
    mini.innerHTML = `<span><b>${pesos(total)}</b><small>${cant} artículo${cant === 1 ? '' : 's'}${cupon ? ' · con NOBEL10' : ''}</small></span><i>Ver solicitud ${flecha}</i>`;
    mini.setAttribute('aria-label', `Ver tu solicitud: ${cant} artículo${cant === 1 ? '' : 's'}, ${pesos(total)}`);
    const falta = Math.max(0, MINIMO - total), pct = Math.min(100, Math.round((total / MINIMO) * 100));
    const sugerido = OF.find((o) => !items.has(o[0]));
    $$('[data-cuenta]').forEach((c) => { c.textContent = cant; c.hidden = !cant; });
    dlg.innerHTML = `
      <div class="carrito__cab"><h2>Tu solicitud <span>${cant ? `(${cant})` : ''}</span></h2><button class="menu__cerrar" type="button" data-cerrar aria-label="Cerrar la solicitud"><svg viewBox="0 0 24 24"><path d="M6 6l12 12M18 6 6 18"/></svg></button></div>
      <div class="carrito__cuerpo">
        <div class="minimo"><p>${falta ? `Te faltan <b>${pesos(falta)}</b> para el mínimo mayorista` : '<b>Llegaste al mínimo mayorista</b>: Nobel puede preparar tu pedido'}</p>
          <div class="minimo__barra" role="progressbar" aria-valuemin="0" aria-valuemax="100" aria-valuenow="${pct}" aria-label="Avance hacia el mínimo"><i style="transform:scaleX(${pct / 100})"></i></div>
          <small>Mínimo de ejemplo: ${pesos(MINIMO)}</small></div>
        ${lista.length ? `<ul class="carrito__lista">${lista.map((i) => `
          <li><div><b>${i.nombre}</b><span>${i.precio != null ? pesos(i.precio) + ' c/u' : 'Precio a confirmar'}</span></div>
            <div class="cant"><button type="button" data-menos="${i.id}" aria-label="Uno menos de ${i.nombre}">−</button><output aria-live="polite">${i.cant}</output><button type="button" data-mas="${i.id}" aria-label="Uno más de ${i.nombre}">+</button></div></li>`).join('')}</ul>`
        : `<div class="carrito__vacio"><p>Todavía no agregaste nada.</p><a href="#ofertas" data-cerrar-ir>Ver las ofertas ${flecha}</a></div>`}
        ${sugerido ? `<div class="sugerido"><p>Muchos comercios lo suman:</p><div><b>${sugerido[1]}</b><span><s>${pesos(sugerido[3])}</s> ${pesos(conDesc(sugerido[3]))}</span></div><button type="button" class="brillo" data-agregar="${sugerido[0]}">Sumar ${flecha}</button></div>` : ''}
        <form class="cupon" data-cupon><label for="cupon-in">Código de descuento</label>
          <div><input id="cupon-in" autocomplete="off" placeholder="Ej.: ${CUPON}" value="${cupon ? CUPON : ''}"><button type="submit">${cupon ? 'Aplicado' : 'Aplicar'}</button></div>
          <p class="cupon__msj" role="status">${cupon ? `Código ${CUPON}: ${CUPON_PCT}% menos en los artículos con precio.` : ''}</p></form>
        <dl class="totales"><div><dt>Subtotal</dt><dd>${pesos(sub)}</dd></div>
          ${cupon ? `<div class="ahorro"><dt>Descuento ${CUPON}</dt><dd>−${pesos(desc)}</dd></div>` : ''}
          <div class="total"><dt>Total estimado</dt><dd>${pesos(total)}</dd></div></dl>
        ${sinPrecio.length ? `<p class="carrito__nota">Más ${sinPrecio.length} artículo${sinPrecio.length > 1 ? 's' : ''} con precio a confirmar por Nobel.</p>` : ''}
        <button class="carrito__enviar brillo" type="button" data-enviar ${lista.length ? '' : 'disabled'}>Enviar solicitud por WhatsApp ${flecha}</button>
        <p class="carrito__nota" data-enviar-nota hidden>En esta prueba no se envía. En la página real se abre WhatsApp con tu pedido armado y Nobel te confirma.</p>
      </div>`;
  };
  const agregar = (id, mostrar = true) => {
    const p = buscar(id); if (!p) return;
    const it = items.get(id) || { ...p, cant: 0 }; it.cant++; items.set(id, it); pinta();
    if (mostrar) {
      toast.innerHTML = `<span>Agregaste <b>${p.nombre}</b></span><button type="button" data-carrito>Ver solicitud</button>`;
      toast.classList.add('ve'); clearTimeout(aviso); aviso = setTimeout(() => toast.classList.remove('ve'), 3200);
    }
  };
  const abrir = () => { pinta(); if (!dlg.open) { dlg.showModal(); document.body.style.overflow = 'hidden'; } toast.classList.remove('ve'); };
  dlg.addEventListener('close', () => { document.body.style.overflow = ''; });
  document.addEventListener('click', (e) => {
    const a = e.target.closest('[data-agregar]');
    if (a) { agregar(a.dataset.agregar, !dlg.open); a.classList.add('ok'); setTimeout(() => a.classList.remove('ok'), 700); return; }
    if (e.target.closest('[data-carrito]')) { e.preventDefault(); document.querySelector('dialog.menu[open]')?.close(); abrir(); return; }
    if (!dlg.contains(e.target)) return;
    if (e.target === dlg || e.target.closest('[data-cerrar]')) return dlg.close();
    if (e.target.closest('[data-cerrar-ir]')) return dlg.close();
    const mas = e.target.closest('[data-mas]'), menos = e.target.closest('[data-menos]');
    if (mas) { items.get(mas.dataset.mas).cant++; pinta(); dlg.querySelector(`[data-mas="${mas.dataset.mas}"]`)?.focus(); }
    if (menos) { const it = items.get(menos.dataset.menos); it.cant--; if (!it.cant) items.delete(it.id); pinta(); (dlg.querySelector(`[data-menos="${it.id}"]`) || dlg.querySelector('[data-cerrar]'))?.focus(); }
    if (e.target.closest('[data-enviar]')) dlg.querySelector('[data-enviar-nota]').hidden = false;
  });
  dlg.addEventListener('submit', (e) => {
    if (!e.target.matches('[data-cupon]')) return; e.preventDefault();
    const v = e.target.querySelector('input').value.trim().toUpperCase();
    if (v === CUPON) { cupon = true; pinta(); dlg.querySelector('#cupon-in')?.focus(); }
    else { e.target.querySelector('.cupon__msj').textContent = v ? `El código «${v}» no existe. Probá con ${CUPON}.` : 'Escribí un código.'; }
  });
  pinta();

  /* ---------- Temporizador: cuenta hasta una fecha real (no se reinicia al recargar) ---------- */
  const dos = (n) => String(n).padStart(2, '0');
  const reloj = () => {
    let r = Math.max(0, FIN - Date.now());
    const v = { d: Math.floor(r / 864e5), h: Math.floor(r / 36e5) % 24, m: Math.floor(r / 6e4) % 60, s: Math.floor(r / 1e3) % 60 };
    $$('[data-regresiva]').forEach((t) => {
      if (!r) { t.innerHTML = '<p>La oferta de ejemplo terminó.</p>'; return; }
      for (const u of 'dhms') { const el = t.querySelector(`[data-u="${u}"]`); if (!el) continue; const nv = u === 'd' ? String(v.d) : dos(v[u]);
        if (el.textContent !== nv) { el.textContent = nv; if (!reduce) { el.classList.remove('gira'); void el.offsetWidth; el.classList.add('gira'); } } }
    });
  };
  reloj(); setInterval(reloj, 1000);

  /* ---------- Números que cuentan al aparecer (el valor final ya está escrito: sin JS se ve igual) ---------- */
  const conts = $$('[data-contar]');
  if (!reduce && 'IntersectionObserver' in window) {
    const fmt = (n) => Math.round(n).toLocaleString('es-AR');
    const io = new IntersectionObserver((es) => es.forEach((e) => {
      if (!e.isIntersecting) return; io.unobserve(e.target);
      const el = e.target, fin = +el.dataset.contar, t0 = performance.now(), dur = 1800;
      const paso = (t) => { const p = Math.min(1, (t - t0) / dur), k = p === 1 ? 1 : 1 - Math.pow(2, -10 * p); el.textContent = fmt(fin * k); if (p < 1) requestAnimationFrame(paso); };
      el.textContent = '0'; requestAnimationFrame(paso);
    }), { threshold: 0.5 });
    conts.forEach((c) => io.observe(c));
  }

  /* ---------- Cinta que pasa: se pausa con el botón, al pasar el mouse o al enfocarla ---------- */
  $$('.cinta-mov').forEach((c) => {
    const pista = c.querySelector('.cinta-mov__pista'); pista.innerHTML += pista.innerHTML.replace(/<span/g, '<span aria-hidden="true"');
    const b = c.querySelector('.cinta-mov__pausa');
    b?.addEventListener('click', () => { const p = c.classList.toggle('pausada'); b.setAttribute('aria-pressed', p); b.setAttribute('aria-label', p ? 'Reanudar la cinta' : 'Pausar la cinta'); b.innerHTML = p ? '<svg viewBox="0 0 24 24" aria-hidden="true" width="16" height="16" fill="currentColor"><path d="M8 5v14l11-7z"/></svg>' : '<svg viewBox="0 0 24 24" aria-hidden="true" width="16" height="16" fill="currentColor"><rect x="6" y="5" width="4" height="14" rx="1"/><rect x="14" y="5" width="4" height="14" rx="1"/></svg>'; });
  });
})();
