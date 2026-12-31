// Xəbər, məqalə və podcast illüstrasiyaları: Harbor rənglərində, koddan çəkilir. Mövzu paneldə "İllüstrasiya" sahəsindən seçilir.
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
    kofta: (c) => `<path d="M270 78L212 112L236 162L262 148V262H378V148L404 162L428 112L370 78Q352 108 320 108Q288 108 270 78Z" fill="${c.soft}"/><path d="M270 78Q288 108 320 108Q352 108 370 78L354 70Q342 90 320 90Q298 90 286 70Z" fill="${c.alt}"/>` + line('M262 178H378M262 206H378', c.alt, 9),
    // binder geyinmiş trans kişi, üstündən açıq köynək
    binder: (c) => `<path d="M304 104H336V136Q340 146 380 152L392 360H248L260 152Q300 146 304 136Z" fill="#C88E68"/><path d="M304 122Q320 134 336 122V128Q320 142 304 128Z" fill="#A8704E"/>
      <path d="M278 149L298 145Q302 174 320 174Q338 174 342 145L362 149Q362 180 380 192V256Q320 266 260 256V192Q278 180 278 149Z" fill="${c.main}"/>
      <path d="M284 194Q320 204 356 194V250Q320 256 284 250Z" fill="none" stroke="${c.soft}" stroke-width="3.500" stroke-dasharray="7 6" stroke-linecap="round" opacity=".75"/><path d="M260 243Q320 253 380 243V256Q320 266 260 256Z" fill="${c.soft}" opacity=".35"/>
      <path d="M284 143Q236 150 222 178Q206 220 198 360H262L268 214Q262 176 284 143Z" fill="${c.alt}"/><path d="M356 143Q404 150 418 178Q434 220 442 360H378L372 214Q378 176 356 143Z" fill="${c.alt}"/>
      <path d="M240 208L232 350M400 208L408 350" fill="none" stroke="${c.main}" stroke-width="4" stroke-linecap="round" opacity=".45"/>
      <path d="M284 143L268 158L282 182L294 146ZM356 143L372 158L358 182L346 146Z" fill="${c.soft}"/>
      <ellipse cx="320" cy="82" rx="31" ry="36" fill="#C88E68"/><circle cx="288" cy="86" r="8" fill="#C88E68"/><circle cx="352" cy="86" r="8" fill="#C88E68"/>
      <path d="M286 80Q280 40 316 36Q362 32 357 84Q351 80 350 60Q324 66 306 54Q294 62 290 84Z" fill="#3A2620"/>
      <path d="M307 84V88M333 84V88" stroke="#3A2620" stroke-width="5" stroke-linecap="round"/><path d="M311 101Q320 107 329 101" fill="none" stroke="#3A2620" stroke-width="3" stroke-linecap="round"/>`,
    // dəridən qopan yapışqan lent, altında qızartı, yanında yara plastırı
    lent: (c) => `<circle cx="320" cy="158" r="112" fill="${c.main}"/><circle cx="320" cy="158" r="103" fill="#D9A27C"/><g transform="rotate(-16 320 158)">
      <path d="M340 130H392Q404 130 404 142V176Q404 188 392 188H300Z" fill="#C9503F" opacity=".5"/><path d="M344 142H386Q392 142 392 148V170Q392 176 386 176H322Z" fill="#C9503F" opacity=".5"/>
      <path d="M352 148L360 156M374 148L380 158M344 163L353 167M368 165L376 170" stroke="#8E2A22" stroke-width="5" stroke-linecap="round"/>
      <path d="M244 130H340L300 188H244Q232 188 232 176V142Q232 130 244 130Z" fill="${c.alt}" stroke="${c.main}" stroke-width="4" stroke-linejoin="round"/><path d="M248 145H312M248 159H304M248 173H296" stroke="${c.main}" stroke-width="2.500" opacity=".4"/>
      <path d="M340 130L317 70Q312 64 304 67L272 80Q262 84 264 94L300 188Z" fill="#6B3E2B" opacity=".3" transform="translate(11 6)"/>
      <path d="M340 130L318 73Q314 66 306 69L272 82Q262 86 265 95L300 188Z" fill="${c.soft}" stroke="${c.main}" stroke-width="4" stroke-linejoin="round"/>
      <path d="M308 86L324 126M292 92L313 146M277 98L302 162" stroke="${c.alt}" stroke-width="4" stroke-dasharray="1 9" stroke-linecap="round"/></g>
      <g transform="rotate(32 396 228)"><rect x="346" y="210" width="100" height="36" rx="18" fill="#F3C9A5" stroke="${c.main}" stroke-width="5"/><rect x="378" y="210" width="36" height="36" fill="#FFF6EC" stroke="${c.main}" stroke-width="4"/>
      <circle cx="390" cy="222" r="2.500" fill="${c.main}"/><circle cx="402" cy="222" r="2.500" fill="${c.main}"/><circle cx="390" cy="234" r="2.500" fill="${c.main}"/><circle cx="402" cy="234" r="2.500" fill="${c.main}"/></g>`,
    soz: (c) => `<path d="M226 78H362Q380 78 380 96V166Q380 184 362 184H286L250 214V184H226Q208 184 208 166V96Q208 78 226 78Z" fill="${c.main}"/><path d="M300 132H420Q436 132 436 148V208Q436 224 420 224H408V252L376 224H300Q284 224 284 208V148Q284 132 300 132Z" fill="${c.alt}"/>
      <circle cx="328" cy="178" r="8" fill="${c.soft}"/><circle cx="360" cy="178" r="8" fill="${c.soft}"/><circle cx="392" cy="178" r="8" fill="${c.soft}"/>`,
    is: (c) => `<path d="M282 120V98Q282 84 296 84H344Q358 84 358 98V120" fill="none" stroke="${c.main}" stroke-width="13"/><rect x="212" y="118" width="216" height="142" rx="16" fill="${c.alt}"/><path d="M212 134Q212 118 228 118H412Q428 118 428 134V172Q320 214 212 172Z" fill="${c.main}"/><rect x="302" y="176" width="36" height="30" rx="6" fill="${c.soft}"/>`,
    destek: (c) => `<circle cx="248" cy="128" r="24" fill="${c.main}"/><circle cx="320" cy="104" r="26" fill="${c.alt}"/><circle cx="392" cy="128" r="24" fill="${c.soft}"/>
      <path d="M208 262Q208 164 248 164Q288 164 288 262Z" fill="${c.main}"/><path d="M352 262Q352 164 392 164Q432 164 432 262Z" fill="${c.soft}"/><path d="M276 262Q276 142 320 142Q364 142 364 262Z" fill="${c.alt}"/>`,
    mikrofon: (c) => `<rect x="286" y="62" width="68" height="118" rx="34" fill="${c.alt}"/>` + line('M302 98H338M302 122H338', c.soft, 7) + line('M260 142V150A60 60 0 0 0 380 150V142M320 212V250M284 252H356', c.main, 11) + line('M222 112Q206 144 222 176M418 112Q434 144 418 176', c.soft, 8),
    ayna: (c) => `<ellipse cx="320" cy="140" rx="70" ry="84" fill="${c.main}"/><ellipse cx="320" cy="140" rx="55" ry="69" fill="${c.soft}"/><path d="M320 178C320 178 284 156 284 132C284 118 295 110 305 110C312 110 318 115 320 121C322 115 328 110 335 110C345 110 356 118 356 132C356 156 320 178 320 178Z" fill="${c.alt}"/><rect x="309" y="222" width="22" height="48" rx="10" fill="${c.main}"/>`,
    gul: (c) => line('M320 170V268', c.main, 9) + `<path d="M320 238Q276 238 266 202Q306 200 320 238ZM320 222Q364 222 374 186Q334 184 320 222Z" fill="${c.main}"/>`
      + [0, 72, 144, 216, 288].map((r) => `<ellipse cx="320" cy="94" rx="25" ry="36" fill="${c.alt}" transform="rotate(${r} 320 128)"/>`).join('') + `<circle cx="320" cy="128" r="21" fill="${c.soft}"/>`,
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
  const COLORS = { cehrayi: 0, mavi: 1, tund: 2, saftali: 3 };
  function draw(motif, seed, color) {
    const n = hash(seed);
    const c = P[COLORS[color] ?? n % P.length];
    const id = 'sk' + (uid += 1);
    const sx = 90 + (n >> 4) % 460;
    return `<svg viewBox="0 0 640 360" preserveAspectRatio="xMidYMid slice" xmlns="http://www.w3.org/2000/svg" aria-hidden="true" focusable="false">
      <defs><linearGradient id="${id}" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="${c.sky[0]}"/><stop offset="1" stop-color="${c.sky[1]}"/></linearGradient></defs>
      <rect width="640" height="360" fill="url(#${id})"/><circle cx="${sx}" cy="${78 + (n >> 9) % 40}" r="${46 + (n >> 3) % 22}" fill="${c.sun}" opacity=".6"/>
      ${wave(262, 14, n % 6, c.wave[0], 0.45)}<g class="sk-motif">${(M[motif] || M.liman)(c)}</g>${wave(288, 11, (n >> 2) % 6, c.wave[1], 0.75)}${wave(322, 8, (n >> 5) % 6, c.wave[2], 0.95)}</svg>`;
  }
  return { draw, motifs: Object.keys(M) };
})();
