/* Código compartido por la página (index.html) y el editor (editar.html). */

// Iconos sencillos en trazo (dibujos propios, estilo línea).
const ICONOS = {
  instagram: '<rect x="3" y="3" width="18" height="18" rx="5"/><circle cx="12" cy="12" r="4.2"/><circle cx="17.3" cy="6.7" r="1" fill="currentColor" stroke="none"/>',
  tiktok: '<path d="M14 3v11.5a3.5 3.5 0 1 1-3.5-3.5"/><path d="M14 3c.4 2.6 2.2 4.4 5 4.6"/>',
  youtube: '<rect x="2.5" y="5.5" width="19" height="13" rx="4"/><path d="M10 9.2v5.6l4.8-2.8z" fill="currentColor" stroke="none"/>',
  whatsapp: '<path d="M4 20l1.2-4A8 8 0 1 1 8 18.8z"/><path d="M9.2 8.6c.3 2.6 2.4 4.9 5.2 5.4l.9-1.2-1.6-.8-.6.6c-1-.4-1.9-1.3-2.3-2.3l.6-.6-.8-1.6z" fill="currentColor" stroke="none"/>',
  spotify: '<circle cx="12" cy="12" r="9"/><path d="M7.5 9.5c3-1 6.5-.8 9.2.7M8 12.6c2.5-.7 5.2-.5 7.4.7M8.6 15.5c1.9-.5 3.9-.3 5.6.6"/>',
  x: '<path d="M4 4l16 16M20 4L4 20"/>',
  facebook: '<path d="M14.5 21v-8h2.8l.4-3.2h-3.2V7.9c0-.9.3-1.6 1.6-1.6H18V3.4c-.3 0-1.3-.1-2.5-.1-2.4 0-4.1 1.5-4.1 4.2v2.3H8.7V13h2.7v8"/>',
  pinterest: '<circle cx="12" cy="12" r="9"/><path d="M11.2 8.5c2.6-.8 4.6.6 4.3 2.9-.3 2.4-2.6 3.4-3.8 2.2M11.6 10.5 9.8 20"/>',
  threads: '<path d="M16.5 8.5C15.6 6 13.8 4.8 11.6 4.8 8 4.8 6 7.6 6 12s2 7.2 5.8 7.2c3 0 5.2-1.8 5.2-4.4 0-3.6-5.6-4-6.6-1.8-.8 1.8 1 3.2 2.8 2.6 2-.7 2.3-3.4 1.6-5.8"/>',
  email: '<rect x="3" y="5" width="18" height="14" rx="3"/><path d="M4 7l8 6 8-6"/>',
  enlace: '<path d="M10 14a4 4 0 0 0 5.7 0l3-3a4 4 0 0 0-5.7-5.7l-1 1"/><path d="M14 10a4 4 0 0 0-5.7 0l-3 3a4 4 0 0 0 5.7 5.7l1-1"/>'
};

// Tipos de enlace: nombre visible, pista para el editor y cómo convertir lo escrito en una dirección.
const TIPOS = {
  instagram: { nombre: 'Instagram', pista: '@usuario', base: 'https://instagram.com/' },
  tiktok:    { nombre: 'TikTok',    pista: '@usuario', base: 'https://www.tiktok.com/@' },
  youtube:   { nombre: 'YouTube',   pista: '@canal',   base: 'https://www.youtube.com/@' },
  whatsapp:  { nombre: 'WhatsApp',  pista: 'número con prefijo, ej. 34600111222' },
  spotify:   { nombre: 'Spotify',   pista: 'pega el enlace de Spotify' },
  x:         { nombre: 'X',         pista: '@usuario', base: 'https://x.com/' },
  facebook:  { nombre: 'Facebook',  pista: 'usuario o enlace', base: 'https://facebook.com/' },
  pinterest: { nombre: 'Pinterest', pista: 'usuario', base: 'https://pinterest.com/' },
  threads:   { nombre: 'Threads',   pista: '@usuario', base: 'https://www.threads.net/@' },
  email:     { nombre: 'Correo',    pista: 'tu@correo.com' },
  enlace:    { nombre: 'Otro enlace', pista: 'https://...' }
};

function icono(tipo) {
  const d = ICONOS[tipo] || ICONOS.enlace;
  return '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">' + d + '</svg>';
}

// Convierte "@usuario", un número o un enlace en una dirección segura (o null si no vale).
function direccion(link) {
  let v = String(link.value || '').trim();
  if (!v) return null;
  const t = TIPOS[link.type] || TIPOS.enlace;
  if (link.type === 'email') {
    v = v.replace(/^mailto:/i, '');
    return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v) ? 'mailto:' + v : null;
  }
  if (link.type === 'whatsapp' && !/^https?:/i.test(v)) {
    const num = v.replace(/\D/g, '');
    return num.length >= 6 ? 'https://wa.me/' + num : null;
  }
  if (!/^https?:\/\//i.test(v)) {
    if (t.base) { if (/\s/.test(v)) return null; v = t.base + encodeURIComponent(v.replace(/^@/, '')); }
    else if (/^[\w-]+(\.[\w-]+)+/.test(v)) v = 'https://' + v;
    else return null;
  }
  try {
    const u = new URL(v);
    return (u.protocol === 'https:' || u.protocol === 'http:') ? u.href : null;
  } catch (e) { return null; }
}

// Contenido por defecto si falta algo en config.json.
const CONFIG_BASE = {
  name: 'Tu nombre',
  bio: '',
  photo: '',
  theme: { bg: '#f7f2ef', accent: '#e0607e', text: '#2a2228', buttons: 'cristal' },
  effect: '3d',
  links: []
};

function completar(cfg) {
  cfg = cfg || {};
  return {
    name: cfg.name || CONFIG_BASE.name,
    bio: cfg.bio || '',
    photo: cfg.photo || '',
    theme: Object.assign({}, CONFIG_BASE.theme, cfg.theme || {}),
    effect: ['3d', '2d', 'ninguno'].includes(cfg.effect) ? cfg.effect : '3d',
    links: Array.isArray(cfg.links) ? cfg.links : []
  };
}
