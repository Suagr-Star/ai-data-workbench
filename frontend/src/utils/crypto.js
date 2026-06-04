/**
 * API Key encryption/decryption using Web Crypto API (AES-GCM).
 * Derives a key via PBKDF2 from an application-level secret.
 * Prevents plaintext API key exposure in localStorage.
 */

const ENCRYPTION_SECRET = 'ai-data-workbench-v1-secret-key'
const SALT = new Uint8Array([
  0x7a, 0x3b, 0x91, 0x4e, 0x2c, 0x8f, 0x5d, 0x1a,
  0x6e, 0x42, 0xb3, 0x09, 0xf8, 0x67, 0x3c, 0xda
])

async function deriveKey() {
  const encoder = new TextEncoder()
  const keyMaterial = await crypto.subtle.importKey(
    'raw',
    encoder.encode(ENCRYPTION_SECRET),
    'PBKDF2',
    false,
    ['deriveKey']
  )
  return crypto.subtle.deriveKey(
    {
      name: 'PBKDF2',
      salt: SALT,
      iterations: 100000,
      hash: 'SHA-256'
    },
    keyMaterial,
    { name: 'AES-GCM', length: 256 },
    false,
    ['encrypt', 'decrypt']
  )
}

export async function encrypt(plaintext) {
  if (!plaintext) return ''
  const key = await deriveKey()
  const iv = crypto.getRandomValues(new Uint8Array(12))
  const encoder = new TextEncoder()
  const encrypted = await crypto.subtle.encrypt(
    { name: 'AES-GCM', iv },
    key,
    encoder.encode(plaintext)
  )
  // Combine IV + ciphertext and encode as base64
  const combined = new Uint8Array(iv.byteLength + encrypted.byteLength)
  combined.set(iv, 0)
  combined.set(new Uint8Array(encrypted), iv.byteLength)
  return btoa(String.fromCharCode(...combined))
}

export async function decrypt(cipherB64) {
  if (!cipherB64) return ''
  try {
    const key = await deriveKey()
    const combined = Uint8Array.from(atob(cipherB64), c => c.charCodeAt(0))
    const iv = combined.slice(0, 12)
    const encrypted = combined.slice(12)
    const decrypted = await crypto.subtle.decrypt(
      { name: 'AES-GCM', iv },
      key,
      encrypted
    )
    return new TextDecoder().decode(decrypted)
  } catch (e) {
    console.error('Decryption failed:', e)
    return ''
  }
}
