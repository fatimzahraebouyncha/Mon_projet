/* =========================================================
   Tahanout — coffre-fort local, un par compte
   Chaque compte possède sa propre clé, dérivée de son mot de
   passe (PBKDF2-SHA-256, sel propre au compte). Les données du
   compte sont compressées puis chiffrées (AES-GCM 256 bits)
   avant d'être écrites dans le navigateur : sans le mot de
   passe, elles restent illisibles, même pour une personne qui
   utilise le même navigateur ou qui modifie le stockage local.
   Les données sont chiffrées avec une clé propre au compte, elle-même
   verrouillée deux fois : par le mot de passe et par le code de
   récupération. L'un ou l'autre suffit pour la retrouver, ce qui permet
   de changer de mot de passe ou de le réinitialiser sans rien perdre.
   La clé n'est jamais écrite en clair dans le stockage durable :
   elle reste en mémoire et, pour survivre à un rechargement de
   l'onglet, dans le stockage de session (effacé à la fermeture
   de l'onglet et à la déconnexion).
   ========================================================= */
'use strict';

(function () {
  const PREFIX = 'tmv1:';
  const SESSION_STORE = 'trackmoney.vault.session.v1';
  const ITERATIONS = 150000;
  const supported = Boolean(
    window.crypto && window.crypto.subtle && window.crypto.getRandomValues &&
    typeof TextEncoder !== 'undefined' && typeof TextDecoder !== 'undefined'
  );
  const canCompress = typeof CompressionStream !== 'undefined' && typeof DecompressionStream !== 'undefined';
  const encoder = supported ? new TextEncoder() : null;
  const decoder = supported ? new TextDecoder() : null;

  function hexToBytes(hex) {
    const clean = String(hex || '');
    const bytes = new Uint8Array(Math.floor(clean.length / 2));
    for (let index = 0; index < bytes.length; index += 1) {
      bytes[index] = parseInt(clean.slice(index * 2, index * 2 + 2), 16);
    }
    return bytes;
  }

  function randomSalt(size = 16) {
    const bytes = crypto.getRandomValues(new Uint8Array(size));
    return Array.from(bytes, byte => byte.toString(16).padStart(2, '0')).join('');
  }

  function bytesToBase64(bytes) {
    let binary = '';
    const chunk = 0x8000;
    for (let index = 0; index < bytes.length; index += chunk) {
      binary += String.fromCharCode.apply(null, bytes.subarray(index, index + chunk));
    }
    return btoa(binary);
  }

  function base64ToBytes(value) {
    const binary = atob(value);
    const bytes = new Uint8Array(binary.length);
    for (let index = 0; index < binary.length; index += 1) bytes[index] = binary.charCodeAt(index);
    return bytes;
  }

  async function pipe(bytes, StreamType) {
    const stream = new Blob([bytes]).stream().pipeThrough(new StreamType('gzip'));
    return new Uint8Array(await new Response(stream).arrayBuffer());
  }

  async function deriveKey(password, saltHex, iterations = ITERATIONS) {
    const material = await crypto.subtle.importKey('raw', encoder.encode(String(password)), 'PBKDF2', false, ['deriveKey']);
    return crypto.subtle.deriveKey(
      { name: 'PBKDF2', salt: hexToBytes(saltHex), iterations, hash: 'SHA-256' },
      material,
      { name: 'AES-GCM', length: 256 },
      true,
      ['encrypt', 'decrypt']
    );
  }

  async function encrypt(key, text) {
    let bytes = encoder.encode(String(text));
    let flags = 0;
    if (canCompress) {
      try {
        bytes = await pipe(bytes, CompressionStream);
        flags = 1;
      } catch (error) {
        bytes = encoder.encode(String(text));
        flags = 0;
      }
    }
    const iv = crypto.getRandomValues(new Uint8Array(12));
    const cipher = new Uint8Array(await crypto.subtle.encrypt({ name: 'AES-GCM', iv }, key, bytes));
    const packed = new Uint8Array(1 + iv.length + cipher.length);
    packed[0] = flags;
    packed.set(iv, 1);
    packed.set(cipher, 1 + iv.length);
    return PREFIX + bytesToBase64(packed);
  }

  async function decrypt(key, blob) {
    const packed = base64ToBytes(String(blob).slice(PREFIX.length));
    const flags = packed[0];
    const iv = packed.subarray(1, 13);
    const cipher = packed.subarray(13);
    let bytes = new Uint8Array(await crypto.subtle.decrypt({ name: 'AES-GCM', iv }, key, cipher));
    if (flags & 1) bytes = await pipe(bytes, DecompressionStream);
    return decoder.decode(bytes);
  }

  /* Clé de données aléatoire, verrouillée par le mot de passe et par le code de récupération. */
  function generateDataKey() {
    return crypto.subtle.generateKey({ name: 'AES-GCM', length: 256 }, true, ['encrypt', 'decrypt']);
  }

  async function wrapKey(wrappingKey, dataKey) {
    const raw = new Uint8Array(await crypto.subtle.exportKey('raw', dataKey));
    const iv = crypto.getRandomValues(new Uint8Array(12));
    const cipher = new Uint8Array(await crypto.subtle.encrypt({ name: 'AES-GCM', iv }, wrappingKey, raw));
    const packed = new Uint8Array(iv.length + cipher.length);
    packed.set(iv, 0);
    packed.set(cipher, iv.length);
    return bytesToBase64(packed);
  }

  async function unwrapKey(wrappingKey, wrapped) {
    const packed = base64ToBytes(String(wrapped));
    const raw = await crypto.subtle.decrypt({ name: 'AES-GCM', iv: packed.subarray(0, 12) }, wrappingKey, packed.subarray(12));
    return crypto.subtle.importKey('raw', raw, { name: 'AES-GCM' }, true, ['encrypt', 'decrypt']);
  }

  /* Code de récupération : 16 caractères faciles à recopier (sans 0/O ni 1/I). */
  const CODE_ALPHABET = 'ABCDEFGHJKLMNPQRSTUVWXYZ23456789';
  function newRecoveryCode() {
    const bytes = crypto.getRandomValues(new Uint8Array(16));
    const chars = Array.from(bytes, byte => CODE_ALPHABET[byte % CODE_ALPHABET.length]).join('');
    return `TH-${chars.slice(0, 4)}-${chars.slice(4, 8)}-${chars.slice(8, 12)}-${chars.slice(12, 16)}`;
  }

  function normalizeRecoveryCode(value) {
    let clean = String(value || '').toUpperCase().replace(/[^A-Z0-9]/g, '');
    if (clean.length === 18 && (clean.startsWith('TH') || clean.startsWith('TM'))) clean = clean.slice(2);
    return clean;
  }

  function isEncrypted(value) {
    return typeof value === 'string' && value.startsWith(PREFIX);
  }

  async function remember(userId, key) {
    try {
      const raw = new Uint8Array(await crypto.subtle.exportKey('raw', key));
      sessionStorage.setItem(SESSION_STORE, JSON.stringify({ userId, key: bytesToBase64(raw) }));
      return true;
    } catch (error) {
      return false;
    }
  }

  async function recall(userId) {
    try {
      const saved = JSON.parse(sessionStorage.getItem(SESSION_STORE) || 'null');
      if (!saved || saved.userId !== userId || !saved.key) return null;
      return await crypto.subtle.importKey('raw', base64ToBytes(saved.key), { name: 'AES-GCM' }, true, ['encrypt', 'decrypt']);
    } catch (error) {
      return null;
    }
  }

  function forget() {
    try { sessionStorage.removeItem(SESSION_STORE); } catch (error) { /* stockage de session indisponible */ }
  }

  window.TrackMoneyVault = {
    supported,
    ITERATIONS,
    randomSalt,
    deriveKey,
    encrypt,
    decrypt,
    isEncrypted,
    generateDataKey,
    wrapKey,
    unwrapKey,
    newRecoveryCode,
    normalizeRecoveryCode,
    remember,
    recall,
    forget
  };
})();
