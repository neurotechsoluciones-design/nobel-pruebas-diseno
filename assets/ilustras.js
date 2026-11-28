/* Fotos ilustrativas libres (créditos en creditos.html) y, si falta, ilustración provisoria de los productos, todas en el mismo estilo (hasta tener las fotos reales de Nobel).
   Toman los colores de la paleta activa (--c-marca), así cambian con el botón de colores. */
(() => {
  const S = '<ellipse class="s" cx="80" cy="104" rx="54" ry="6"/>';
  const sarten = (cuerpo) => `${S}
    <path class="${cuerpo}" d="M24 60q0 30 46 30t46-30z"/>
    <ellipse class="${cuerpo}2" cx="70" cy="60" rx="46" ry="14"/>
    <ellipse class="k" cx="70" cy="61" rx="40" ry="10"/>
    <ellipse class="hl" cx="56" cy="58" rx="14" ry="3"/>
    <path class="k" d="M112 56l38-13a5 5 0 0 1 3 9l-38 13z"/>`;
  const banera = (c) => `${S}
    <path class="${c}" d="M22 50h116q-2 44-44 46H66q-42-2-44-46z"/>
    <rect class="${c}2" x="14" y="42" width="132" height="12" rx="6"/>
    <path class="hl" d="M34 58h30q-2 20 10 30Q38 84 34 58z"/>
    <circle class="m2" cx="112" cy="78" r="4"/>`;
  const abrelatas = (c) => `${S}
    <path class="${c}" d="M74 50 40 98a6 6 0 0 0 10 6l32-48z"/>
    <path class="${c}2" d="M86 50l34 48a6 6 0 0 1-10 6L78 56z"/>
    <rect class="m" x="60" y="26" width="40" height="30" rx="9"/>
    <circle class="m2" cx="80" cy="41" r="8"/>
    <rect class="m" x="96" y="34" width="22" height="12" rx="6"/>
    <circle class="${c}" cx="122" cy="40" r="10"/>`;
  const I = {
    sarten: sarten('a'), sartenAcero: sarten('m'),
    banera: banera('a'), banera2: banera('b'),
    asiento: `${S}
      <rect class="m" x="46" y="92" width="68" height="10" rx="5"/>
      <circle class="m2" cx="54" cy="100" r="5"/><circle class="m2" cx="80" cy="100" r="5"/><circle class="m2" cx="106" cy="100" r="5"/>
      <rect class="a2" x="72" y="70" width="16" height="24" rx="4"/>
      <rect class="a" x="38" y="26" width="84" height="52" rx="26"/>
      <rect class="b" x="54" y="38" width="52" height="28" rx="14"/>
      <rect class="a2" x="74" y="40" width="12" height="38" rx="6"/>`,
    abrelatas: abrelatas('a'), abrelatas2: abrelatas('k'), abrelatas3: abrelatas('b'),
    aceitera: `${S}
      <rect class="m" x="72" y="10" width="16" height="8" rx="3"/><path class="m" d="M86 14l22-8 2 5-22 8z"/>
      <rect class="v" x="70" y="18" width="20" height="18" rx="4"/>
      <path class="v" d="M56 40q0-6 14-6h20q14 0 14 6v52q0 10-10 10H66q-10 0-10-10z"/>
      <path class="o" d="M58 58h44v34q0 8-8 8H66q-8 0-8-8z"/>
      <rect class="hl" x="62" y="44" width="6" height="48" rx="3"/>`,
    spray: `${S}
      <rect class="k" x="68" y="8" width="24" height="10" rx="4"/><rect class="k" x="88" y="10" width="14" height="5" rx="2"/>
      <rect class="m" x="66" y="18" width="28" height="12" rx="3"/>
      <rect class="v" x="60" y="30" width="40" height="72" rx="8"/>
      <rect class="o" x="62" y="56" width="36" height="44" rx="6"/>
      <rect class="m2" x="78" y="30" width="3" height="66"/>
      <rect class="hl" x="65" y="36" width="6" height="58" rx="3"/>`,
    clip: `${S}
      <rect class="a" x="18" y="48" width="118" height="14" rx="7"/>
      <rect class="a2" x="18" y="64" width="118" height="12" rx="6"/>
      <rect class="b" x="130" y="44" width="18" height="36" rx="8"/>
      <rect class="hl" x="26" y="51" width="80" height="4" rx="2"/>`,
    enrulador: `${S}
      <rect class="w" x="22" y="64" width="64" height="16" rx="8"/>
      <rect class="a" x="80" y="62" width="10" height="20" rx="3"/>
      <path class="m" d="M90 66h26q22 0 22 18t-22 18h-6v-8h6q14 0 14-10t-14-10H90z"/>
      <path class="m2" d="M120 94l-4 4 4 4"/>`,
    mandolina: `${S}
      <path class="a" d="M16 86 128 34a6 6 0 0 1 8 4l2 6L26 98z"/>
      <path class="m" d="M60 68l30-14 2 4-30 14z"/>
      <path class="k" d="M40 80l14-6 1 3-14 6zm56-26 14-6 1 3-14 6z"/>
      <path class="a2" d="M112 52l14 50h-8l-14-46z"/>
      <rect class="b" x="18" y="86" width="14" height="14" rx="4"/>`,
    molde: `${S}
      <path class="r" d="M30 50v34q0 16 50 16t50-16V50z"/>
      <g class="r2"><rect x="41" y="58" width="4" height="34" rx="2"/><rect x="57" y="60" width="4" height="36" rx="2"/><rect x="75" y="60" width="4" height="38" rx="2"/><rect x="93" y="60" width="4" height="36" rx="2"/><rect x="111" y="58" width="4" height="34" rx="2"/></g>
      <ellipse class="r" cx="80" cy="50" rx="50" ry="14"/>
      <ellipse class="k" cx="80" cy="51" rx="42" ry="9"/>
      <ellipse class="r2" cx="80" cy="51" rx="12" ry="3"/>`,
    termometro: `${S}
      <rect class="m" x="76" y="62" width="6" height="44" rx="3"/>
      <rect class="a" x="56" y="10" width="46" height="58" rx="14"/>
      <rect class="k" x="64" y="20" width="30" height="18" rx="4"/>
      <path class="hl" d="M68 25h4v8h-4zm8 0h4v8h-4zm8 0h4v8h-4z"/>
      <circle class="b" cx="79" cy="52" r="7"/>`,
    pinza: `${S}
      <path class="m" d="M24 50 126 28l2 7L27 58z"/>
      <path class="m" d="M27 60l101 23-2 7L24 68z"/>
      <path class="a" d="M108 30l30-7 3 11-30 7z"/>
      <path class="a" d="M108 86l30 7 3-11-30-7z"/>
      <circle class="m2" cx="22" cy="59" r="11"/><circle class="k2" cx="22" cy="59" r="4"/>`,
  };
  /* Qué dibujo lleva cada código */
  const COD = {
    '22463': 'sarten', '22465': 'sartenAcero', '368': 'banera', '370': 'banera2', '206': 'asiento',
    '20869': 'abrelatas', '2': 'abrelatas2', '1': 'abrelatas3', '19749': 'aceitera', '21811': 'spray', '17781': 'clip',
    '22493': 'enrulador', '22494': 'mandolina', '22490': 'molde', '22492': 'termometro', '22462': 'pinza',
  };
  const FOTOS = ['1', '2', '20869', '19749', '20474', '22413', '22493', '22494', '22490', '22492', '22463', '22465', '368', '370', '22314', '20650'];
  /* Fotos de fondo blanco: toman el beige cálido de la tarjeta, como las fotos de producto de «Nobel Descubre» */
  const BLANCAS = ['1', '2', '20869', '22463', '22465', '22492', '22493', '22494', '22490', '20650'];
  window.NOBEL_ILU = (cod, nombre) => {
    if (FOTOS.includes(cod)) return `<img class="foto${BLANCAS.includes(cod) ? ' foto--blanca' : ''}" src="assets/fotos/prod-${cod}.s400.webp" srcset="assets/fotos/prod-${cod}.s400.webp 400w, assets/fotos/prod-${cod}.sq.webp 800w" sizes="(min-width: 1100px) 260px, 50vw" alt="${nombre} (foto ilustrativa)" width="800" height="800" loading="lazy" decoding="async">`;
    const d = I[COD[cod]];
    return d ? `<svg class="ilu" viewBox="0 0 160 112" role="img" aria-label="Ilustración: ${nombre}">${d}</svg>` : '<img src="assets/logo-nobel.webp" alt="" width="733" height="493" loading="lazy">';
  };
})();
