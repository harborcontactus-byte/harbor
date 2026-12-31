(() => {
  const S = window.HarborSifre;
  const $ = (id) => document.getElementById(id);
  const say = (t) => { $('status').textContent = t; };
  const ITER = 600000;
  let session = null;

  async function passKey(pass, salt, iterations, usage) {
    const k = await crypto.subtle.importKey('raw', new TextEncoder().encode(pass), 'PBKDF2', false, ['deriveKey']);
    return crypto.subtle.deriveKey({ name: 'PBKDF2', hash: 'SHA-256', salt, iterations }, k,
      { name: 'AES-GCM', length: 256 }, false, [usage]);
  }

  $('createBtn').addEventListener('click', async () => {
    const pass = $('new1').value;
    if (pass.length < 14) return say('Parol ən azı 14 simvol olmalıdır.');
    if (pass !== $('new2').value) return say('Parollar eyni deyil.');
    $('createBtn').disabled = true;
    say('Yaradılır...');
    const pair = await crypto.subtle.generateKey(S.EC, true, ['deriveBits']);
    const publicKey = S.b64(await crypto.subtle.exportKey('raw', pair.publicKey));
    const token = Array.from(crypto.getRandomValues(new Uint8Array(32)), (b) => b.toString(16).padStart(2, '0')).join('');
    const secret = JSON.stringify({ key: S.b64(await crypto.subtle.exportKey('pkcs8', pair.privateKey)), token });
    const salt = crypto.getRandomValues(new Uint8Array(16));
    const iv = crypto.getRandomValues(new Uint8Array(12));
    const ct = await crypto.subtle.encrypt({ name: 'AES-GCM', iv }, await passKey(pass, salt, ITER, 'encrypt'),
      new TextEncoder().encode(secret));
    const file = JSON.stringify({ v: 1, iterations: ITER, salt: S.b64(salt), iv: S.b64(iv), ct: S.b64(ct), publicKey });
    const a = document.createElement('a');
    a.href = URL.createObjectURL(new Blob([file], { type: 'application/json' }));
    a.download = 'qutu.harbor-acar.json';
    a.click();
    $('new1').value = $('new2').value = '';
    $('pub').textContent = publicKey;
    $('tok').textContent = token;
    $('result').hidden = false;
    say('Hazırdır. Faylın endiyini yoxla və ehtiyat nüsxəsini saxla.');
  });

  $('openBtn').addEventListener('click', async () => {
    const f = $('file').files[0];
    if (!f) return say('Açar faylını seç.');
    say('Açılır...');
    try {
      const j = JSON.parse(await f.text());
      const k = await passKey($('pass').value, S.unb64(j.salt), j.iterations, 'decrypt');
      const secret = JSON.parse(new TextDecoder().decode(
        await crypto.subtle.decrypt({ name: 'AES-GCM', iv: S.unb64(j.iv) }, k, S.unb64(j.ct))));
      session = {
        token: secret.token, publicKey: j.publicKey,
        key: await crypto.subtle.importKey('pkcs8', S.unb64(secret.key), S.EC, false, ['deriveBits']),
      };
    } catch { return say('Açılmadı. Faylı və parolu yoxla.'); }
    $('pass').value = '';
    last = Date.now();
    $('open').hidden = $('create').hidden = true;
    $('box').hidden = false;
    load();
  });

  const api = (method, q = '') => fetch('/api/qutu' + q, { method, headers: { Authorization: 'Bearer ' + session.token } });

  async function load() {
    say('Yüklənir...');
    $('list').replaceChildren();
    try {
      const site = await (await fetch('/content/acar.json', { cache: 'no-store' })).json();
      const res = await api('GET');
      if (res.status === 401) return say('Token uyğun deyil. Netlify-da HARBOR_QUTU_TOKEN dəyərini yoxla və saytı yenidən deploy et.');
      if (!res.ok) throw new Error(res.status);
      const items = (await res.json()).sort((a, b) => b.id.localeCompare(a.id));
      for (const m of items) $('list').append(await card(m));
      const warn = !site.publicKey ? ' Diqqət: saytda açar qoyulmayıb, formalar bağlıdır.'
        : site.publicKey !== session.publicKey ? ' DİQQƏT: saytdakı açar bu fayla uyğun deyil! Yeni müraciətləri aça bilməzsən, açarı kimin dəyişdiyini yoxla.' : '';
      say(`${items.length} müraciət.${warn}`);
    } catch { say('Yükləmək alınmadı. Yenidən cəhd et.'); }
  }

  async function card(m) {
    const el = document.createElement('article');
    const dl = document.createElement('dl');
    let data;
    try { data = await S.decrypt(session.key, m); } catch { data = { Xəta: 'Bu müraciət bu açarla açılmır.' }; }
    for (const [k, v] of Object.entries({ Tarix: m.id.slice(0, 10), ...data })) {
      if (!v) continue;
      const dt = document.createElement('dt'); dt.textContent = k;
      const dd = document.createElement('dd'); dd.textContent = String(v);
      dl.append(dt, dd);
    }
    const del = document.createElement('button');
    del.className = 'sil'; del.textContent = 'Həmişəlik sil';
    del.addEventListener('click', async () => {
      if (!confirm('Bu müraciət həmişəlik silinsin?')) return;
      const r = await api('DELETE', '?id=' + encodeURIComponent(m.id)).catch(() => null);
      if (r && r.ok) { el.remove(); say('Silindi.'); } else say('Silmək alınmadı.');
    });
    el.append(dl, del);
    return el;
  }

  // 5 dəqiqə hərəkətsizlikdən sonra qutu kilidlənir
  const IDLE = 5 * 60 * 1000;
  let last = Date.now();
  ['pointerdown', 'pointermove', 'keydown', 'scroll'].forEach((t) =>
    addEventListener(t, () => { if (Date.now() - last < IDLE) last = Date.now(); }, { passive: true, capture: true }));
  const lockIfIdle = () => {
    if (session && Date.now() - last >= IDLE) { $('box').hidden = true; location.reload(); }
  };
  setInterval(lockIfIdle, 5000);
  document.addEventListener('visibilitychange', lockIfIdle);

  $('refresh').addEventListener('click', load);
  $('lock').addEventListener('click', () => location.reload());
})();
