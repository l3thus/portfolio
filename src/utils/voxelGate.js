export const ENDPOINT_KEY = 'voxel:endpoint';
export const AUTO_KEY = 'voxel:auto';

const DNS_LABEL_RE = /^[a-z0-9](?:[a-z0-9-]{0,61}[a-z0-9])?(?:\.[a-z0-9](?:[a-z0-9-]{0,61}[a-z0-9])?)+$/;

export function isTailscaleIp(host) {
  if (typeof host !== 'string') return false;
  const parts = host.split('.');
  if (parts.length !== 4) return false;
  const nums = parts.map((p) => (/^\d{1,3}$/.test(p) ? Number(p) : -1));
  if (nums.some((n) => n < 0 || n > 255)) return false;
  return nums[0] === 100 && nums[1] >= 64 && nums[1] <= 127;
}

export function isTailscaleHost(host) {
  if (typeof host !== 'string') return false;
  const lower = host.toLowerCase();
  if (!lower.endsWith('.ts.net')) return false;
  const labels = lower.split('.');
  return labels.length >= 3 && DNS_LABEL_RE.test(lower);
}

export function isLocalHost(host) {
  return host === '127.0.0.1' || host === 'localhost';
}

export function parseVoxelEndpoint(raw) {
  const trimmed = String(raw || '').trim();
  if (!trimmed || /\s/.test(trimmed)) {
    return { ok: false, error: 'Geçerli bir Tailscale veya yerel Voxel adresi gir.' };
  }
  const hasAnyScheme = /^[a-zA-Z][a-zA-Z0-9+.-]*:/.test(trimmed);
  if (hasAnyScheme && !/^https?:\/\//i.test(trimmed)) {
    return { ok: false, error: 'Yalnızca http:// veya https:// adresleri desteklenir.' };
  }
  const candidate = /^https?:\/\//i.test(trimmed) ? trimmed : `http://${trimmed}`;
  let parsed;
  try {
    parsed = new URL(candidate);
  } catch {
    return { ok: false, error: 'Adres biçimi geçersiz.' };
  }
  if ((parsed.protocol !== 'http:' && parsed.protocol !== 'https:') || parsed.username || parsed.password) {
    return { ok: false, error: 'Adres biçimi veya kimlik bilgisi geçersiz.' };
  }
  const hostname = parsed.hostname.toLowerCase();
  const local = isLocalHost(hostname);
  if (!local && !isTailscaleHost(hostname) && !isTailscaleIp(hostname)) {
    return {
      ok: false,
      error: 'Yalnızca Tailscale (*.ts.net veya 100.64–127.x.x) ya da 127.0.0.1 yerel adresi kabul edilir.',
    };
  }
  let port = parsed.port;
  if (port) {
    const portNum = Number(port);
    if (!Number.isInteger(portNum) || portNum < 1 || portNum > 65535) {
      return { ok: false, error: 'Port numarası 1–65535 aralığında olmalı.' };
    }
  } else if (parsed.protocol === 'http:') {
    port = local ? '18764' : '18765';
  }
  const portPart = port ? `:${port}` : '';
  return {
    ok: true,
    url: `${parsed.protocol}//${hostname}${portPart}/`,
    kind: local ? 'local' : 'tailscale',
  };
}

export function buildLaunchUrl(endpointUrl, pinRaw = '') {
  const checked = parseVoxelEndpoint(endpointUrl);
  if (!checked.ok) return checked;
  const pin = String(pinRaw || '').trim();
  if (pin && !/^\d{8}$/.test(pin)) {
    return { ok: false, error: 'Eşleştirme kodu 8 rakam olmalıdır (veya boş bırak).' };
  }
  return {
    ok: true,
    url: pin ? `${checked.url}#pin=${pin}` : checked.url,
    kind: checked.kind,
  };
}
