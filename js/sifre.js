// Müraciətin şifrələnməsi: ECDH P-256 + HKDF-SHA256 + AES-256-GCM (WebCrypto).
window.HarborSifre = (() => {
  const PAD = 65536; // bütün müraciətlər eyni ölçüdə görünsün; 15 000 simvolluq hekayə hər əlifbada sığır
  const EC = { name: 'ECDH', namedCurve: 'P-256' };
  const enc = new TextEncoder();
  const b64 = (buf) => btoa(Array.from(new Uint8Array(buf), (c) => String.fromCharCode(c)).join(''));
  const unb64 = (s) => Uint8Array.from(atob(s), (c) => c.charCodeAt(0));

  const importPublic = (s) => crypto.subtle.importKey('raw', unb64(s), EC, true, []);

  async function aesKey(priv, pub, epk, usage) {
    const bits = await crypto.subtle.deriveBits({ name: 'ECDH', public: pub }, priv, 256);
    const hk = await crypto.subtle.importKey('raw', bits, 'HKDF', false, ['deriveKey']);
    return crypto.subtle.deriveKey(
      { name: 'HKDF', hash: 'SHA-256', salt: epk, info: enc.encode('harbor-muraciet-v1') },
      hk, { name: 'AES-GCM', length: 256 }, false, [usage]);
  }

  async function encrypt(publicKey, data) {
    const body = enc.encode(JSON.stringify(data));
    if (body.length > PAD) throw new Error('too long');
    const padded = new Uint8Array(PAD).fill(32); // JSON-dan sonra boşluq
    padded.set(body);
    const pub = await importPublic(publicKey);
    const eph = await crypto.subtle.generateKey(EC, true, ['deriveBits']);
    const epk = await crypto.subtle.exportKey('raw', eph.publicKey);
    const iv = crypto.getRandomValues(new Uint8Array(12));
    const key = await aesKey(eph.privateKey, pub, epk, 'encrypt');
    const ct = await crypto.subtle.encrypt({ name: 'AES-GCM', iv }, key, padded);
    return { v: 1, epk: b64(epk), iv: b64(iv), ct: b64(ct) };
  }

  async function decrypt(privateKey, m) {
    const epk = unb64(m.epk);
    const key = await aesKey(privateKey, await importPublic(m.epk), epk, 'decrypt');
    const pt = await crypto.subtle.decrypt({ name: 'AES-GCM', iv: unb64(m.iv) }, key, unb64(m.ct));
    return JSON.parse(new TextDecoder().decode(pt));
  }

  return { EC, b64, unb64, importPublic, encrypt, decrypt };
})();
