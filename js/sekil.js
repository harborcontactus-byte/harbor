// Xəbər illüstrasiyaları: Harbor rənglərində, koddan çəkilir. Mövzu paneldə "İllüstrasiya" sahəsindən seçilir.
window.HarborSekil = (() => {
  const P = [
    { sky: ['#F7D9E2', '#F2B9CB'], sun: '#FFF4EE', main: '#1D2733', alt: '#D97C99', soft: '#FFFFFF', wave: ['#D97C99', '#B95A7A', '#1D2733'] },
    { sky: ['#CFECF7', '#93D2EC'], sun: '#FFF8EC', main: '#1D2733', alt: '#D97C99', soft: '#FFFFFF', wave: ['#6EC6E8', '#3B8FB3', '#1D2733'] },
    { sky: ['#2B3C4E', '#16212C'], sun: '#D97C99', main: '#F6F4F0', alt: '#6EC6E8', soft: '#A9DEF0', wave: ['#D97C99', '#6EC6E8', '#0F1820'] },
    { sky: ['#FBEBD9', '#F5C9BE'], sun: '#FFFFFF', main: '#1D2733', alt: '#3B8FB3', soft: '#FFFFFF', wave: ['#E59AA9', '#D97C99', '#44586A'] },
  ];
  const line = (d, c, w = 9) => `<path d="${d}" fill="none" stroke="${c}" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round"/>`;

  // Hər motiv 640x360 lövhənin ortasında, təxminən 220-420 x 60-270 sahəsində çəkilir
  const M = {
    liman: (c) => `<path d="M288 262L302 118H338L352 262Z" fill="${c.soft}"/><path d="M297 168H343L346 200H294Z" fill="${c.alt}"/><path d="M291 232H349L352 262H288Z" fill="${c.alt}"/>
      <rect x="292" y="104" width="56" height="14" rx="4" fill="${c.main}"/><rect x="304" y="74" width="32" height="30" fill="${c.sun}" stroke="${c.main}" stroke-width="6"/><path d="M298 74L320 52L342 74Z" fill="${c.main}"/>
      <path d="M344 82L470 52V122L344 96Z" fill="${c.sun}" opacity=".45"/><path d="M296 82L170 52V122L296 96Z" fill="${c.sun}" opacity=".45"/>`,
    mehkeme: (c) => line('M320 82V250M262 252H378', c.main, 11) + line('M226 112L320 98L414 112', c.main, 9) + `<circle cx="320" cy="80" r="13" fill="${c.alt}"/>`
      + line('M226 112L194 186M226 112L258 186M414 112L382 186M414 112L446 186', c.main, 5) + `<path d="M186 186H266A40 34 0 0 1 186 186Z" fill="${c.alt}"/><path d="M374 186H454A40 34 0 0 1 374 186Z" fill="${c.alt}"/>`,
    qanun: (c) => `<path d="M208 132L320 72L432 132Z" fill="${c.main}"/><circle cx="320" cy="110" r="12" fill="${c.alt}"/><rect x="216" y="138" width="208" height="14" fill="${c.alt}"/>`
      + [232, 278, 334, 380].map((x) => `<rect x="${x}" y="158" width="28" height="72" rx="3" fill="${c.soft}"/>`).join('') + `<rect x="212" y="234" width="216" height="14" fill="${c.main}"/><rect x="198" y="250" width="244" height="14" fill="${c.main}"/>`,
    dunya: (c) => `<circle cx="320" cy="162" r="92" fill="${c.soft}"/><path d="M262 104Q300 92 318 118Q306 146 276 150Q250 156 236 138Q242 116 262 104ZM338 150Q378 136 398 160Q400 196 366 224Q344 206 346 184Q330 170 338 150ZM274 190Q302 186 304 210Q298 234 282 238Q260 222 274 190Z" fill="${c.alt}"/>`
      + `<circle cx="320" cy="162" r="92" fill="none" stroke="${c.main}" stroke-width="8"/>` + line('M212 236Q320 296 428 236', c.main, 7),
    saglamliq: (c) => `<path d="M320 256C320 256 212 192 212 126C212 90 240 68 270 68C294 68 312 82 320 98C328 82 346 68 370 68C400 68 428 90 428 126C428 192 320 256 320 256Z" fill="${c.alt}"/>` + line('M222 158H278L296 122L326 196L346 158H418', c.soft, 10),
    aile: (c) => `<circle cx="262" cy="112" r="30" fill="${c.main}"/><path d="M212 256Q212 158 262 158Q312 158 312 256Z" fill="${c.main}"/><circle cx="378" cy="112" r="30" fill="${c.alt}"/><path d="M328 256Q328 158 378 158Q428 158 428 256Z" fill="${c.alt}"/>
      <circle cx="320" cy="176" r="21" fill="${c.soft}"/><path d="M286 262Q286 206 320 206Q354 206 354 262Z" fill="${c.soft}"/>`,
    nikah: (c) => `<circle cx="282" cy="180" r="62" fill="none" stroke="${c.main}" stroke-width="16"/><circle cx="358" cy="180" r="62" fill="none" stroke="${c.alt}" stroke-width="16"/><path d="M320 131A62 62 0 0 1 344 180" fill="none" stroke="${c.main}" stroke-width="16"/>
      <path d="M320 98C320 98 292 82 292 64C292 54 300 48 308 48C314 48 318 52 320 57C322 52 326 48 332 48C340 48 348 54 348 64C348 82 320 98 320 98Z" fill="${c.soft}"/>`,
    yol: (c) => `<path d="M322 62V214H226Q286 156 322 62Z" fill="${c.soft}"/><path d="M336 92V214H408Q384 146 336 92Z" fill="${c.alt}"/>` + line('M329 54V228', c.main, 8) + `<path d="M208 226H436Q418 272 384 272H262Q226 272 208 226Z" fill="${c.main}"/>`,
    ses: (c) => `<path d="M244 142H296L386 88V240L296 186H244Q230 186 230 164Q230 142 244 142Z" fill="${c.main}"/><path d="M262 186H298L310 246H276Z" fill="${c.alt}"/>` + line('M410 132Q426 164 410 196M434 110Q464 164 434 218', c.alt, 9),
    sened: (c) => `<path d="M242 62H348L392 106V262H242Z" fill="${c.soft}"/><path d="M348 62V106H392Z" fill="${c.alt}"/>` + line('M268 132H340M268 160H362M268 188H322', c.main, 8) + `<circle cx="382" cy="212" r="34" fill="${c.sun}" stroke="${c.main}" stroke-width="10"/>` + line('M407 237L434 264', c.main, 13),
    azadliq: (c) => `<path d="M318 190Q268 176 238 104Q300 108 334 156Q352 96 412 70Q414 146 366 184Q392 186 420 174Q404 222 344 226Q300 230 262 252Q282 214 318 190Z" fill="${c.soft}"/><path d="M334 156Q352 96 412 70Q414 146 366 184Q346 176 334 156Z" fill="${c.alt}"/><circle cx="392" cy="188" r="4" fill="${c.main}"/>`,
    mehdudiyyet: (c) => `<path d="M284 160V126A36 36 0 0 1 356 126V160" fill="none" stroke="${c.main}" stroke-width="16"/><rect x="254" y="156" width="132" height="104" rx="14" fill="${c.alt}"/><circle cx="320" cy="198" r="14" fill="${c.soft}"/><path d="M313 204H327L332 236H308Z" fill="${c.soft}"/>`,
  };

  const hash = (s) => { let n = 7; for (const ch of String(s)) n = (n * 31 + ch.codePointAt(0)) >>> 0; return n; };
  function wave(y, amp, phase, color, op) {
    let d = `M0 360V${y}`;
    for (let x = 0; x <= 640; x += 80) {
      const f = (t) => (y + Math.sin(t / 640 * Math.PI * 3 + phase) * amp).toFixed(1);
      d += x === 0 ? `L0 ${f(0)}` : `Q${x - 40} ${(+f(x - 40) + (+f(x - 40) - (+f(x - 80) + +f(x)) / 2)).toFixed(1)} ${x} ${f(x)}`;
    }
    return `<path d="${d}V360Z" fill="${color}" opacity="${op}"/>`;
  }

  let uid = 0;
  function draw(motif, seed) {
    const n = hash(seed);
    const c = P[n % P.length];
    const id = 'sk' + (uid += 1);
    const sx = 90 + (n >> 4) % 460;
    return `<svg viewBox="0 0 640 360" preserveAspectRatio="xMidYMid slice" xmlns="http://www.w3.org/2000/svg" aria-hidden="true" focusable="false">
      <defs><linearGradient id="${id}" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="${c.sky[0]}"/><stop offset="1" stop-color="${c.sky[1]}"/></linearGradient></defs>
      <rect width="640" height="360" fill="url(#${id})"/><circle cx="${sx}" cy="${78 + (n >> 9) % 40}" r="${46 + (n >> 3) % 22}" fill="${c.sun}" opacity=".6"/>
      ${wave(262, 14, n % 6, c.wave[0], 0.45)}<g class="sk-motif">${(M[motif] || M.liman)(c)}</g>${wave(288, 11, (n >> 2) % 6, c.wave[1], 0.75)}${wave(322, 8, (n >> 5) % 6, c.wave[2], 0.95)}</svg>`;
  }
  return { draw, motifs: Object.keys(M) };
})();
