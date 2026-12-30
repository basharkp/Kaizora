// Only a separately reviewed release may change these source literals.
// No browser setting, cached decision or imported file supplies approval.
const RELEASE_MODE = 'disabled';
const APPROVED_RELEASE = null;
const PRIMARY = 'https://kaizora.pages.dev';

export function documentRelease() {
  const markers = document.querySelectorAll('meta[name="kaizora-release" i]');
  if (markers.length !== 1 || markers[0].parentNode !== document.head) return null;
  const release = markers[0].content;
  return typeof release === 'string' && /^\d+\.\d+\.\d+$/.test(release) ? release : null;
}

export function allows(scope) {
  if (scope === 'preferences') return true;
  if (scope !== 'personal') return false;
  try {
    const release = documentRelease();
    return globalThis.isSecureContext === true
      && globalThis.origin === PRIMARY
      && location.origin === PRIMARY
      && new URL(import.meta.url).origin === PRIMARY
      && RELEASE_MODE === 'production'
      && typeof APPROVED_RELEASE === 'string'
      && APPROVED_RELEASE === release;
  } catch {
    return false;
  }
}
