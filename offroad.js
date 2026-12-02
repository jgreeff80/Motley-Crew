/* Tilt and gradient on the phone: the same look as the gauge's Off-road screen (two dials side by side),
   with the Cayenne outlines traced from Johan's own drawing. Fed by the phone's motion sensor through the
   recording's motion state (m.up = "up" in the phone's frame, m.fwd = the car's forward once learnt). */
const OffRoad = (() => {
  const REAR = "<g transform=\"translate(-56.0 -54.2) scale(0.3128)\"><path d=\"M9 81 L10 87 L16 91 L22 92 L24 97 L20 104 L17 116 L13 122 L12 128 L7 136 L8 160 L2 172 L0 229 L3 244 L10 255 L20 263 L29 266 L30 268 L48 268 L49 266 L58 263 L68 255 L77 240 L85 241 L110 234 L123 235 L134 233 L169 233 L175 236 L189 233 L222 233 L233 235 L247 234 L276 242 L281 240 L293 258 L300 263 L309 266 L310 268 L328 268 L329 266 L338 263 L348 255 L355 244 L357 237 L356 192 L354 187 L355 179 L353 168 L348 159 L348 135 L344 129 L343 122 L338 114 L337 107 L332 97 L332 94 L335 91 L343 87 L344 81 L338 73 L332 70 L320 67 L309 69 L307 67 L301 50 L287 22 L283 17 L272 11 L271 5 L267 1 L239 2 L149 0 L96 2 L91 0 L86 3 L85 8 L79 14 L74 16 L69 21 L46 70 L39 67 L28 68 L15 73 Z\" fill=\"none\" stroke=\"#F2F4F6\" stroke-width=\"8.3\" stroke-linejoin=\"round\"/><g transform=\"translate(-7 -3)\"><path d=\"M86 26 Q186 20 288 26 Q293 28 293 34 L292 76 Q291 81 285 81 L87 81 Q81 81 80 76 L80 34 Q80 28 86 26 Z\" fill=\"none\" stroke=\"#F2F4F6\" stroke-width=\"4.8\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/><path d=\"M80 81 Q76 118 80 145 Q82 153 92 153 L282 153 Q292 153 294 145 Q298 118 293 81\" fill=\"none\" stroke=\"#F2F4F6\" stroke-width=\"4.8\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/><path d=\"M38 96 Q56 89 80 90 Q100 92 106 108 Q108 120 98 122 L44 122 Q34 121 34 112 Q34 101 38 96 Z\" fill=\"none\" stroke=\"#F2F4F6\" stroke-width=\"4.8\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/><path d=\"M336 96 Q318 89 294 90 Q274 92 268 108 Q266 120 276 122 L330 122 Q340 121 340 112 Q340 101 336 96 Z\" fill=\"none\" stroke=\"#F2F4F6\" stroke-width=\"4.8\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/><path d=\"M136 108 L238 108 L236 134 Q235 140 228 140 L146 140 Q139 140 138 134 Z\" fill=\"none\" stroke=\"#F2F4F6\" stroke-width=\"4.8\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/><path d=\"M48 176 L97 176\" fill=\"none\" stroke=\"#F2F4F6\" stroke-width=\"4.8\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/><path d=\"M277 176 L326 176\" fill=\"none\" stroke=\"#F2F4F6\" stroke-width=\"4.8\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/><path d=\"M24 182 L350 182\" fill=\"none\" stroke=\"#F2F4F6\" stroke-width=\"4.8\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/><path d=\"M80 220 L294 220\" fill=\"none\" stroke=\"#F2F4F6\" stroke-width=\"4.8\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/><path d=\"M52 197 a9 9 0 1 0 18 0 a9 9 0 1 0 -18 0 Z\" fill=\"none\" stroke=\"#F2F4F6\" stroke-width=\"4.8\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/><path d=\"M73 197 a9 9 0 1 0 18 0 a9 9 0 1 0 -18 0 Z\" fill=\"none\" stroke=\"#F2F4F6\" stroke-width=\"4.8\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/><path d=\"M281 197 a9 9 0 1 0 18 0 a9 9 0 1 0 -18 0 Z\" fill=\"none\" stroke=\"#F2F4F6\" stroke-width=\"4.8\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/><path d=\"M302 197 a9 9 0 1 0 18 0 a9 9 0 1 0 -18 0 Z\" fill=\"none\" stroke=\"#F2F4F6\" stroke-width=\"4.8\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/><path d=\"M54 186 L92 186 Q99 186 99 193 L99 203 Q99 210 92 210 L54 210 Q47 210 47 203 L47 193 Q47 186 54 186 Z\" fill=\"none\" stroke=\"#F2F4F6\" stroke-width=\"4.8\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/><path d=\"M283 186 L321 186 Q328 186 328 193 L328 203 Q328 210 321 210 L283 210 Q276 210 276 203 L276 193 Q276 186 283 186 Z\" fill=\"none\" stroke=\"#F2F4F6\" stroke-width=\"4.8\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/><path d=\"M181 207 L194 207 L194 222 L181 222 Z\" fill=\"none\" stroke=\"#F2F4F6\" stroke-width=\"4.8\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/><path d=\"M184 222 L184 234 L191 234 L191 222\" fill=\"none\" stroke=\"#F2F4F6\" stroke-width=\"4.8\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/><path d=\"M80 216 L80 248\" fill=\"none\" stroke=\"#F2F4F6\" stroke-width=\"4.8\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/><path d=\"M292 216 L292 248\" fill=\"none\" stroke=\"#F2F4F6\" stroke-width=\"4.8\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/></g></g>";
  const SIDE = "<g transform=\"translate(73.0 -29.4) scale(-0.1929 0.1929)\"><path d=\"M1 162 L1 191 L7 196 L11 196 L26 210 L42 216 L62 230 L74 235 L84 233 L92 238 L116 238 L128 254 L137 262 L148 269 L166 276 L190 276 L210 268 L224 258 L240 238 L303 238 L363 233 L474 234 L483 238 L506 239 L548 238 L565 259 L581 270 L591 273 L594 276 L628 276 L631 273 L643 269 L657 259 L672 239 L684 238 L687 234 L704 230 L720 221 L744 216 L751 208 L756 189 L756 185 L752 180 L752 165 L743 158 L739 145 L739 127 L741 123 L740 107 L734 96 L717 81 L715 75 L704 72 L693 63 L666 46 L662 42 L668 33 L666 29 L636 25 L628 18 L629 9 L625 5 L563 2 L366 0 L361 5 L361 20 L359 22 L339 28 L301 46 L244 80 L239 80 L233 83 L220 81 L151 89 L99 102 L54 123 L37 135 L30 143 L24 141 L16 142 L13 146 L12 153 L4 156 Z\" fill=\"none\" stroke=\"#F2F4F6\" stroke-width=\"13.5\" stroke-linejoin=\"round\"/><g transform=\"translate(0 0)\"><path d=\"M138 208 a40 40 0 1 0 80 0 a40 40 0 1 0 -80 0 Z\" fill=\"none\" stroke=\"#F2F4F6\" stroke-width=\"7.8\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/><path d=\"M110 208 a68 68 0 1 0 136 0 a68 68 0 1 0 -136 0 Z\" fill=\"none\" stroke=\"#F2F4F6\" stroke-width=\"7.8\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/><path d=\"M571 209 a40 40 0 1 0 80 0 a40 40 0 1 0 -80 0 Z\" fill=\"none\" stroke=\"#F2F4F6\" stroke-width=\"7.8\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/><path d=\"M543 209 a68 68 0 1 0 136 0 a68 68 0 1 0 -136 0 Z\" fill=\"none\" stroke=\"#F2F4F6\" stroke-width=\"7.8\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/></g></g>";
  const LIM = { tilt: [25, 30], grad: [30, 35] };          /* orange, red: placeholders, as on the gauge */
  const v = { dot: (a, b) => a[0]*b[0] + a[1]*b[1] + a[2]*b[2], sub: (a, b) => [a[0]-b[0], a[1]-b[1], a[2]-b[2]],
    mul: (a, k) => [a[0]*k, a[1]*k, a[2]*k], norm: a => { const l = Math.hypot(a[0], a[1], a[2]) || 1; return [a[0]/l, a[1]/l, a[2]/l]; },
    cross: (a, b) => [a[1]*b[2]-a[2]*b[1], a[2]*b[0]-a[0]*b[2], a[0]*b[1]-a[1]*b[0]] };
  const deg = r => r * 180 / Math.PI;
  function ticks(side){
    let s = '';
    for (const a of [-20, -10, 0, 10, 20]) s += side === 'top'
      ? `<line x1="0" y1="-90" x2="0" y2="${a ? -82 : -77}" stroke="#BFC2C7" stroke-width="2" transform="rotate(${a})"/>`
      : `<line x1="90" y1="0" x2="${a ? 82 : 77}" y2="0" stroke="#BFC2C7" stroke-width="2" transform="rotate(${a})"/>`;
    const lim = side === 'top' ? LIM.tilt : LIM.grad;
    [[lim[0], '#E8892B'], [lim[1], '#D6262B']].forEach(([a, c]) => [-1, 1].forEach(sg => s += side === 'top'
      ? `<line x1="0" y1="-90" x2="0" y2="-79" stroke="${c}" stroke-width="3" transform="rotate(${sg * a})"/>`
      : `<line x1="90" y1="0" x2="79" y2="0" stroke="${c}" stroke-width="3" transform="rotate(${sg * a})"/>`));
    return s;
  }
  function sub(cx, inner){
    return `<g transform="translate(${cx} 200)"><circle r="96" fill="#121212" stroke="#4A4D52" stroke-width="2"/>${inner}</g>`;
  }
  function html(){
    const L = ticks('top') + `<line x1="-84" y1="0" x2="84" y2="0" stroke="#34363A" stroke-width="1.5" stroke-dasharray="4 4"/>
      <g id="orL"><line x1="-82" y1="30" x2="82" y2="30" stroke="#5A5D62" stroke-width="1.5"/>${REAR}
      <line x1="0" y1="-58" x2="0" y2="-76" stroke="#F2F4F6" stroke-width="2.5"/><path d="M0 -90 L-6.5 -75 L6.5 -75 Z" fill="#D6262B"/></g>`;
    const R = ticks('right') + `<line x1="-84" y1="0" x2="84" y2="0" stroke="#34363A" stroke-width="1.5" stroke-dasharray="4 4"/>
      <g id="orR"><line x1="-82" y1="24" x2="82" y2="24" stroke="#5A5D62" stroke-width="1.5"/>${SIDE}
      <line x1="70" y1="-2" x2="76" y2="-2" stroke="#F2F4F6" stroke-width="2.5"/><path d="M90 0 L75 -6.5 L75 6.5 Z" fill="#D6262B"/></g>`;
    return `<div class="gdial" id="ordial" aria-label="Tilt and gradient. Park on level ground, then press and hold to set level.">
      <svg viewBox="0 0 480 480" aria-hidden="true"><defs><pattern id="orHc" width="18" height="31.2" patternUnits="userSpaceOnUse">
      <path d="M9 0 L18 5.2 L18 15.6 L9 20.8 L0 15.6 L0 5.2 Z M9 20.8 L9 31.2" fill="none" stroke="#1B1C1E" stroke-width="1"/></pattern></defs>
      <circle cx="240" cy="240" r="240" fill="#2A2B2E"/><circle cx="240" cy="240" r="226" fill="#0B0B0C"/><circle cx="240" cy="240" r="226" fill="url(#orHc)"/>
      ${sub(136, L)}${sub(344, R)}
      <g font-family="Michroma" text-anchor="middle">
        <text id="orTilt" x="136" y="345" font-size="34" fill="#F2F4F6">—</text><text x="136" y="372" font-size="12" letter-spacing="2" fill="#9A9DA2">TILT</text>
        <text id="orGrad" x="344" y="345" font-size="34" fill="#F2F4F6">—</text><text x="344" y="372" font-size="12" letter-spacing="2" fill="#9A9DA2">GRADIENT</text>
        <text id="orStat" x="240" y="418" font-size="12" letter-spacing=".5" fill="#BFC2C7"></text></g></svg></div>`;
  }
  /* tilt: + = right side down; gradient: + = nose up. Both relative to the level set on flat ground. */
  function angles(m, guessForward){
    if (!m.up || !m.lvl) return null;
    const u0 = m.lvl; let f = m.fwd || guessForward(u0);
    f = v.norm(v.sub(f, v.mul(u0, v.dot(f, u0))));
    const rt = v.cross(f, u0), c = v.dot(m.up, u0);
    return { tilt: deg(Math.atan2(-v.dot(m.up, rt), c)), grad: deg(Math.atan2(v.dot(m.up, f), c)) };
  }
  const colour = (a, lim) => Math.abs(a) >= lim[1] ? '#D6262B' : Math.abs(a) >= lim[0] ? '#E8892B' : '#F2F4F6';
  function draw(m, a, status){
    const $ = id => document.getElementById(id); if (!$('ordial')) return;
    const flash = m.lvlFlash && performance.now() < m.lvlFlash.until ? m.lvlFlash : null;
    if (a && !flash?.stop) {
      const t = flash ? 0 : a.tilt, g = flash ? 0 : a.grad, T = Math.max(-45, Math.min(45, t)), G = Math.max(-45, Math.min(45, g));
      $('orL').setAttribute('transform', `rotate(${T.toFixed(1)})`); $('orR').setAttribute('transform', `rotate(${(-G).toFixed(1)})`);
      const rt = Math.round(t), rg = Math.round(g);
      $('orTilt').textContent = Math.abs(rt) + '°' + (rt > 0 ? ' R' : rt < 0 ? ' L' : '');
      $('orGrad').textContent = Math.abs(rg) + '°' + (rg > 0 ? ' UP' : rg < 0 ? ' DN' : '');
      $('orTilt').setAttribute('fill', flash ? '#3FB950' : colour(t, LIM.tilt)); $('orGrad').setAttribute('fill', flash ? '#3FB950' : colour(g, LIM.grad));
    } else if (!a) { $('orTilt').textContent = '—'; $('orGrad').textContent = '—'; $('orL').removeAttribute('transform'); $('orR').removeAttribute('transform'); }
    $('orStat').textContent = flash ? flash.text : status;
  }
  return { html, angles, draw, LIM };
})();
