'use strict';
/* ---------- helpers ---------- */
const $ = (s, r = document) => r.querySelector(s);
const esc = s => String(s ?? '').replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
const uid = () => Date.now().toString(36) + Math.random().toString(36).slice(2, 8);
const I = {
  menu: 'M3 18h18v-2H3v2zm0-5h18v-2H3v2zm0-7v2h18V6H3z',
  search: 'M15.5 14h-.79l-.28-.27A6.471 6.471 0 0 0 16 9.5 6.5 6.5 0 1 0 9.5 16c1.61 0 3.09-.59 4.23-1.57l.27.28v.79l5 4.99L20.49 19l-4.99-5zm-6 0C7.01 14 5 11.99 5 9.5S7.01 5 9.5 5 14 7.01 14 9.5 11.99 14 9.5 14z',
  star: 'M22 9.24l-7.19-.62L12 2 9.19 8.63 2 9.24l5.46 4.73L5.82 21 12 17.27 18.18 21l-1.63-7.03L22 9.24zM12 15.4l-3.76 2.27 1-4.28-3.32-2.88 4.38-.38L12 6.1l1.71 4.04 4.38.38-3.32 2.88 1 4.28L12 15.4z',
  starOn: 'M12 17.27L18.18 21l-1.64-7.03L22 9.24l-7.19-.61L12 2 9.19 8.63 2 9.24l5.46 4.73L5.82 21z',
  inbox: 'M19 3H5c-1.1 0-2 .9-2 2v14c0 1.1.9 2 2 2h14c1.1 0 2-.9 2-2V5c0-1.1-.9-2-2-2zm0 16H5v-3h3.56c.69 1.19 1.97 2 3.45 2s2.75-.81 3.45-2H19v3zm0-5h-4.99c0 1.1-.9 2-2 2s-2-.9-2-2H5V5h14v9z',
  send: 'M4.01 6.03l7.51 3.22-7.52-1 .01-2.22m7.5 8.72L4 17.97v-2.22l7.51-1M2.01 3L2 10l15 2-15 2 .01 7L23 12 2.01 3z',
  edit: 'M3 17.25V21h3.75L17.81 9.94l-3.75-3.75L3 17.25zM20.71 7.04c.39-.39.39-1.02 0-1.41l-2.34-2.34a.9959.9959 0 0 0-1.41 0l-1.83 1.83 3.75 3.75 1.83-1.83z',
  archive: 'M20.54 5.23l-1.39-1.68C18.88 3.21 18.47 3 18 3H6c-.47 0-.88.21-1.16.55L3.46 5.23C3.17 5.57 3 6.02 3 6.5V19c0 1.1.9 2 2 2h14c1.1 0 2-.9 2-2V6.5c0-.48-.17-.93-.46-1.27zM6.24 5h11.52l.81.97H5.44l.8-.97zM5 19V8h14v11H5zm8.45-9h-2.9v3H8l4 4 4-4h-2.55z',
  del: 'M16 9v10H8V9h8m-1.5-6h-5l-1 1H5v2h14V4h-3.5l-1-1zM18 7H6v12c0 1.1.9 2 2 2h8c1.1 0 2-.9 2-2V7z',
  mail: 'M20 4H4c-1.1 0-1.99.9-1.99 2L2 18c0 1.1.9 2 2 2h16c1.1 0 2-.9 2-2V6c0-1.1-.9-2-2-2zm0 14H4V8l8 5 8-5v10zm-8-7L4 6h16l-8 5z',
  back: 'M20 11H7.83l5.59-5.59L12 4l-8 8 8 8 1.41-1.41L7.83 13H20v-2z',
  attach: 'M16.5 6v11.5c0 2.21-1.79 4-4 4s-4-1.79-4-4V5a2.5 2.5 0 0 1 5 0v10.5c0 .55-.45 1-1 1s-1-.45-1-1V6H10v9.5a2.5 2.5 0 0 0 5 0V5c0-2.21-1.79-4-4-4S7 2.79 7 5v12.5c0 3.04 2.46 5.5 5.5 5.5s5.5-2.46 5.5-5.5V6h-1.5z',
  more: 'M12 8c1.1 0 2-.9 2-2s-.9-2-2-2-2 .9-2 2 .9 2 2 2zm0 2c-1.1 0-2 .9-2 2s.9 2 2 2 2-.9 2-2-.9-2-2-2zm0 6c-1.1 0-2 .9-2 2s.9 2 2 2 2-.9 2-2-.9-2-2-2z',
  close: 'M19 6.41L17.59 5 12 10.59 6.41 5 5 6.41 10.59 12 5 17.59 6.41 19 12 13.41 17.59 19 19 17.59 13.41 12z',
  reply: 'M10 9V5l-7 7 7 7v-4.1c5 0 8.5 1.6 11 5.1-1-5-4-10-11-11z',
  fwd: 'M12 8V4l8 8-8 8v-4H4V8z',
  clock: 'M11.99 2C6.47 2 2 6.48 2 12s4.47 10 9.99 10C17.52 22 22 17.52 22 12S17.52 2 11.99 2zM12 20c-4.42 0-8-3.58-8-8s3.58-8 8-8 8 3.58 8 8-3.58 8-8 8zm.5-13H11v6l5.25 3.15.75-1.23-4.5-2.67z',
  spam: 'M15.73 3H8.27L3 8.27v7.46L8.27 21h7.46L21 15.73V8.27L15.73 3zM19 14.9L14.9 19H9.1L5 14.9V9.1L9.1 5h5.8L19 9.1v5.8zM11 7h2v6h-2zm0 8h2v2h-2z',
  draft: 'M14 2H6c-1.1 0-1.99.9-1.99 2L4 20c0 1.1.89 2 1.99 2H18c1.1 0 2-.9 2-2V8l-6-6zM6 20V4h7v5h5v11H6z',
  video: 'M17 10.5V7c0-.55-.45-1-1-1H4c-.55 0-1 .45-1 1v10c0 .55.45 1 1 1h12c.55 0 1-.45 1-1v-3.5l4 4v-11l-4 4z',
  down: 'M19 9h-4V3H9v6H5l7 7 7-7zM5 18v2h14v-2H5z',
  file: 'M14 2H6c-1.1 0-1.99.9-1.99 2L4 20c0 1.1.89 2 1.99 2H18c1.1 0 2-.9 2-2V8l-6-6zm2 16H8v-2h8v2zm0-4H8v-2h8v2zm-3-5V3.5L18.5 9H13z',
  image: 'M21 19V5c0-1.1-.9-2-2-2H5c-1.1 0-2 .9-2 2v14c0 1.1.9 2 2 2h14c1.1 0 2-.9 2-2zM8.5 13.5l2.5 3.01L14.5 12l4.5 6H5l3.5-4.5z',
  label:'M17.63 5.84C17.27 5.33 16.67 5 16 5L5 5.01C3.9 5.01 3 5.9 3 7v10c0 1.1.9 1.99 2 1.99L16 19c.67 0 1.27-.33 1.63-.84L22 12l-4.37-6.16zM16 17H5V7h11l3.55 5L16 17z',
  imp:'M16 7H5c-1.1 0-2 .9-2 2v6c0 1.1.9 2 2 2h11l5-5-5-5zm-1.2 8H5V9h9.8l2.8 3-2.8 3z',
  cal:'M19 3h-1V1h-2v2H8V1H6v2H5c-1.11 0-1.99.9-1.99 2L3 19c0 1.1.89 2 2 2h14c1.1 0 2-.9 2-2V5c0-1.1-.9-2-2-2zm0 16H5V8h14v11zM7 10h5v5H7z',
  person:'M12 6c1.1 0 2 .9 2 2s-.9 2-2 2-2-.9-2-2 .9-2 2-2m0 9c2.7 0 5.8 1.29 6 2v1H6v-.99c.2-.72 3.3-2.01 6-2.01m0-11C9.79 4 8 5.79 8 8s1.79 4 4 4 4-1.79 4-4-1.79-4-4-4zm0 9c-2.67 0-8 1.34-8 4v3h16v-3c0-2.66-5.33-4-8-4z',
  help:'M11 18h2v-2h-2v2zm1-16C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm0 18c-4.41 0-8-3.59-8-8s3.59-8 8-8 8 3.59 8 8-3.59 8-8 8zm0-14c-2.21 0-4 1.79-4 4h2c0-1.1.9-2 2-2s2 .9 2 2c0 2-3 1.75-3 5h2c0-2.25 3-2.5 3-5 0-2.21-1.79-4-4-4z',
  tag: 'M21.41 11.58l-9-9C12.05 2.22 11.55 2 11 2H4c-1.1 0-2 .9-2 2v7c0 .55.22 1.05.59 1.42l9 9c.36.36.86.58 1.41.58.55 0 1.05-.22 1.41-.59l7-7c.37-.36.59-.86.59-1.41 0-.55-.23-1.06-.59-1.42zM13 20.01L4 11V4h7v-.01l9 9-7 7.02zM6.5 5C5.67 5 5 5.67 5 6.5S5.67 8 6.5 8 8 7.33 8 6.5 7.33 5 6.5 5z',
  people: 'M16 11c1.66 0 2.99-1.34 2.99-3S17.66 5 16 5c-1.66 0-3 1.34-3 3s1.34 3 3 3zm-8 0c1.66 0 2.99-1.34 2.99-3S9.66 5 8 5C6.34 5 5 6.34 5 8s1.34 3 3 3zm0 2c-2.33 0-7 1.17-7 3.5V19h14v-2.5c0-2.33-4.67-3.5-7-3.5zm8 0c-.29 0-.62.02-.97.05 1.16.84 1.97 1.97 1.97 3.45V19h6v-2.5c0-2.33-4.67-3.5-7-3.5z',
  info: 'M11 7h2v2h-2zm0 4h2v6h-2zm1-9C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm0 18c-4.41 0-8-3.59-8-8s3.59-8 8-8 8 3.59 8 8-3.59 8-8 8z',
  expand: 'M16.59 8.59L12 13.17 7.41 8.59 6 10l6 6 6-6z',
  check: 'M9 16.17L4.83 12l-1.42 1.41L9 19 21 7l-1.41-1.41z',
  add: 'M19 13h-6v6h-2v-6H5v-2h6V5h2v6h6v2z',
  open: 'M19 19H5V5h7V3H5c-1.11 0-2 .9-2 2v14c0 1.1.89 2 2 2h14c1.1 0 2-.9 2-2v-7h-2v7zM14 3v2h3.59l-9.83 9.83 1.41 1.41L19 6.41V10h2V3h-7z',
  settings: 'M19.14 12.94c.04-.3.06-.61.06-.94 0-.32-.02-.64-.07-.94l2.03-1.58a.49.49 0 0 0 .12-.61l-1.92-3.32a.488.488 0 0 0-.59-.22l-2.39.96c-.5-.38-1.03-.7-1.62-.94l-.36-2.54a.484.484 0 0 0-.48-.41h-3.84c-.24 0-.43.17-.47.41l-.36 2.54c-.59.24-1.13.57-1.62.94l-2.39-.96c-.22-.08-.47 0-.59.22L2.74 8.87c-.12.21-.08.47.12.61l2.03 1.58c-.05.3-.09.63-.09.94s.02.64.07.94l-2.03 1.58a.49.49 0 0 0-.12.61l1.92 3.32c.12.22.37.29.59.22l2.39-.96c.5.38 1.03.7 1.62.94l.36 2.54c.05.24.24.41.48.41h3.84c.24 0 .44-.17.47-.41l.36-2.54c.59-.24 1.13-.56 1.62-.94l2.39.96c.22.08.47 0 .59-.22l1.92-3.32c.12-.22.07-.47-.12-.61l-2.01-1.58zM12 15.6c-1.98 0-3.6-1.62-3.6-3.6s1.62-3.6 3.6-3.6 3.6 1.62 3.6 3.6-1.62 3.6-3.6 3.6z'
};
const ico = (n, c = '') => `<svg class="ic ${c}" viewBox="0 0 24 24"><path d="${I[n]}"/></svg>`;
const COLORS = ['#e8710a', '#1a73e8', '#188038', '#a142f4', '#d93025', '#129eaf', '#c26401', '#1967d2', '#b80672', '#5f6368', '#188038', '#9334e6'];
const colorFor = s => { let h = 0; for (const c of String(s || '?')) h = (h * 31 + c.charCodeAt(0)) >>> 0; return COLORS[h % COLORS.length]; };
const initial = s => (String(s || '?').trim()[0] || '?').toUpperCase();
const avatar = (name, cls = 'md') => `<div class="avatar ${cls}" style="background:${colorFor(name)}">${esc(initial(name))}</div>`;
const sizeStr = b => b < 1024 ? b + ' B' : b < 1048576 ? Math.round(b / 1024) + ' KB' : (b / 1048576).toFixed(1) + ' MB';
const T = s => String(s ?? '').replace(/\{\{fullname\}\}/g, S.profile.name).replace(/\{\{name\}\}/g, S.profile.name.split(' ')[0]).replace(/\{\{email\}\}/g, S.profile.email);
const snippet = m => T(m.body || '').replace(/\s+/g, ' ').trim().slice(0, 140);
const MON = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];
const DAY = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];
const hm = d => { let h = d.getHours(); const m = String(d.getMinutes()).padStart(2, '0'); const ap = h >= 12 ? 'PM' : 'AM'; h = h % 12 || 12; return `${h}:${m} ${ap}`; };
function fmtShort(ts) {
  const d = new Date(ts), n = new Date();
  if (d.toDateString() === n.toDateString()) return hm(d);
  if (d.getFullYear() === n.getFullYear()) return `${MON[d.getMonth()]} ${d.getDate()}`;
  return `${d.getDate()}/${d.getMonth() + 1}/${String(d.getFullYear()).slice(2)}`;
}
const fmtLong = ts => { const d = new Date(ts); return `${DAY[d.getDay()]}, ${MON[d.getMonth()]} ${d.getDate()}, ${d.getFullYear()}, ${hm(d)}`; };
const toLocalInput = ts => { const d = new Date(ts - new Date(ts).getTimezoneOffset() * 60000); return d.toISOString().slice(0, 16); };
const attKind = a => /^image\//.test(a.type) ? 'img' : /pdf/.test(a.type) ? 'pdf' : 'gen';
const attIcon = a => attKind(a) === 'img' ? 'image' : 'file';

/* ---------- storage ---------- */
const DB = (() => {
  let db;
  const open = () => new Promise((res, rej) => {
    const r = indexedDB.open('mailbox', 1);
    r.onupgradeneeded = () => r.result.createObjectStore('mails', { keyPath: 'id' });
    r.onsuccess = () => { db = r.result; res(); };
    r.onerror = () => rej(r.error);
  });
  const tx = (mode, f) => new Promise((res, rej) => {
    const t = db.transaction('mails', mode); const q = f(t.objectStore('mails'));
    t.oncomplete = () => res(q && q.result); t.onerror = () => rej(t.error);
  });
  return { open, all: () => tx('readonly', s => s.getAll()), put: m => tx('readwrite', s => s.put(m)), del: id => tx('readwrite', s => s.delete(id)), clear: () => tx('readwrite', s => s.clear()) };
})();
const PROFILE_KEY = 'gm_profile';
const loadProfile = () => { try { return JSON.parse(localStorage.getItem(PROFILE_KEY)); } catch { return null; } };
const S = { mails: [], folder: 'primary', q: '', tab: 'mail', sel: new Set(), profile: loadProfile() || { name: 'Your Name', email: 'yourname@gmail.com', setup: false } };
const saveProfile = () => localStorage.setItem(PROFILE_KEY, JSON.stringify(S.profile));
const persist = m => DB.put(m);
const byId = id => S.mails.find(m => m.id === id);

/* ---------- demo seed ---------- */
function seedMails() { return genMails(); }

/* ---------- views / filtering ---------- */
const CATS = [['primary', 'Primary', 'inbox'], ['promotions', 'Promotions', 'tag'], ['social', 'Social', 'people'], ['updates', 'Updates', 'info']];
const CATKEYS = CATS.map(c => c[0]);
const FOLDERS = [['inbox', 'All inboxes', 'inbox'], ...CATS, ['starred', 'Starred', 'star'], ['snoozed', 'Snoozed', 'clock'], ['important', 'Important', 'imp'], ['sent', 'Sent', 'send'], ['scheduled', 'Scheduled', 'clock'], ['outbox', 'Outbox', 'send'], ['drafts', 'Drafts', 'draft'], ['all', 'All mail', 'mail'], ['spam', 'Spam', 'spam'], ['trash', 'Trash', 'del']];
const visible = m => m.ts <= Date.now();
function listFor() {
  const q = S.q.trim().toLowerCase();
  let r = S.mails.filter(visible);
  if (q) {
    const anywhere = /\bin:/.test(q);
    r = r.filter(m => (anywhere || (m.folder !== 'trash' && m.folder !== 'spam')) && matchQuery(m, q));
  } else if (S.folder === 'starred') r = r.filter(m => m.starred && m.folder !== 'trash');
  else if (S.folder === 'all') r = r.filter(m => m.folder !== 'trash' && m.folder !== 'spam' && m.folder !== 'drafts');
  else if (CATKEYS.includes(S.folder)) r = r.filter(m => m.folder === 'inbox' && (m.cat || 'primary') === S.folder);
  else if (S.folder === 'important') r = r.filter(m => m.starred && m.folder !== 'trash');
  else if (['snoozed', 'scheduled', 'outbox'].includes(S.folder)) r = [];
  else r = r.filter(m => m.folder === S.folder);
  return r.sort((a, b) => b.ts - a.ts);
}
function matchQuery(m, q) {
  const terms = q.match(/(?:[^\s"]+|"[^"]*")+/g) || [];
  return terms.every(t => {
    t = t.replace(/"/g, '');
    const i = t.indexOf(':'), k = i > 0 ? t.slice(0, i) : '', v = t.slice(i + 1);
    const at = m.attachments || [];
    if (k === 'from') return v === 'me' ? m.folder === 'sent' : (m.fromName + ' ' + m.fromEmail).toLowerCase().includes(v);
    if (k === 'to') return (m.to || '').toLowerCase().includes(v);
    if (k === 'subject') return (m.subject || '').toLowerCase().includes(v);
    if (k === 'filename') return at.some(a => a.name.toLowerCase().includes(v));
    if (k === 'has') return v.startsWith('attach') ? at.length > 0 : true;
    if (k === 'is') return v === 'unread' ? m.unread : v === 'read' ? !m.unread : v === 'starred' ? m.starred : true;
    if (k === 'in') return v === 'anywhere' || m.folder === v;
    return [m.fromName, m.fromEmail, m.to, m.subject, m.body, ...at.map(a => a.name)].join(' ').toLowerCase().includes(t);
  });
}
const unreadCount = () => S.mails.filter(m => visible(m) && m.folder === 'inbox' && m.unread).length;
const folderName = () => (FOLDERS.find(f => f[0] === S.folder) || [])[1] || 'Inbox';

/* ---------- overlay stack + history ---------- */
const stack = [];
function openOverlay(el, { cls = 'ov', onClose } = {}) {
  el.classList.add(...cls.split(' '));
  $('#overlays').appendChild(el);
  requestAnimationFrame(() => requestAnimationFrame(() => el.classList.add('in')));
  stack.push({ el, onClose });
  history.pushState({ o: stack.length }, '');
  return el;
}
const back = () => history.back();
window.addEventListener('popstate', () => {
  const depth = (history.state && history.state.o) || 0;
  while (stack.length > depth) {
    const { el, onClose } = stack.pop();
    el.classList.remove('in'); el.classList.add('out');
    setTimeout(() => el.remove(), 220);
    onClose && onClose();
  }
});
history.replaceState({ o: 0 }, '');

/* ---------- snackbar / banner ---------- */
let snackT;
function toast(msg, action, fn, ms = 4500) {
  const s = $('#snack'); s.innerHTML = '';
  const d = document.createElement('div'); d.innerHTML = `<span>${esc(msg)}</span>${action ? `<button>${esc(action)}</button>` : ''}`;
  if (action) d.querySelector('button').onclick = () => { fn && fn(); s.innerHTML = ''; };
  s.appendChild(d); clearTimeout(snackT); snackT = setTimeout(() => s.innerHTML = '', ms);
}
let bannerT;
function banner(m) {
  const b = $('#banner'); b.innerHTML = '';
  const d = document.createElement('div');
  d.innerHTML = `<img src="icons/icon-192.png" alt=""><div class="tx"><div class="a">Gmail · now</div><div class="b">${esc(m.fromName)}</div><div class="c">${esc(m.subject)}</div></div>`;
  d.onclick = () => { b.innerHTML = ''; openMail(m.id); };
  b.appendChild(d); clearTimeout(bannerT); bannerT = setTimeout(() => b.innerHTML = '', 6000);
  if (navigator.vibrate) navigator.vibrate([120, 60, 120]);
}

/* ---------- main shell ---------- */
function renderShell() {
  $('#app').innerHTML = `<section id="main">
    <div class="top" id="top"></div>
    <div id="content" style="flex:1;display:flex;flex-direction:column;min-height:0"></div>
    <button class="fab" id="fab">${ico('edit')}<span>Compose</span></button>
    <nav class="bottom">
      <button data-tab="mail"><div class="pill">${ico('mail')}<i class="badge" id="bdg" hidden></i></div>Mail</button>
      <button data-tab="meet"><div class="pill">${ico('video')}</div>Meet</button>
    </nav></section>`;
  $('#fab').onclick = () => openCompose();
  document.querySelectorAll('.bottom button').forEach(b => b.onclick = () => { S.tab = b.dataset.tab; render(); });
}
function renderTop() {
  const t = $('#top');
  if (S.tab === 'meet') { t.innerHTML = `<div class="searchbar"><button class="iconbtn" id="mn">${ico('menu')}</button><span style="flex:1;font-size:16px;color:var(--fg2)">Search contacts</span><button class="avatar sm" id="av" style="background:${colorFor(S.profile.name)}">${esc(initial(S.profile.name))}</button></div>`; bindTop(); return; }
  if (S.sel.size) {
    const allRead = [...S.sel].every(id => !byId(id)?.unread);
    t.innerHTML = `<div class="searchbar selbar"><button class="iconbtn" id="sx">${ico('close')}</button><span class="cnt">${S.sel.size}</span>
      <button class="iconbtn" id="sa" title="Archive">${ico('archive')}</button><button class="iconbtn" id="sd" title="Delete">${ico('del')}</button><button class="iconbtn" id="sm" title="${allRead ? 'Mark as unread' : 'Mark as read'}">${ico('mail')}</button></div>`;
    $('#sx').onclick = () => { S.sel.clear(); render(); };
    $('#sa').onclick = () => bulkMove('archive');
    $('#sd').onclick = () => bulkMove('trash');
    $('#sm').onclick = () => { const ids = [...S.sel]; ids.forEach(id => { const m = byId(id); if (m) { m.unread = allRead; persist(m); } }); S.sel.clear(); render(); };
    return;
  }
  const keep = $('#q') ? $('#q').value : S.q;
  t.innerHTML = `<div class="searchbar"><button class="iconbtn" id="mn">${ico('menu')}</button><input id="q" type="search" placeholder="Search in mail" autocomplete="off" value="${esc(keep)}"><button class="avatar sm" id="av" style="background:${colorFor(S.profile.name)}">${esc(initial(S.profile.name))}</button></div>`;
  bindTop();
  const q = $('#q');
  q.oninput = e => { S.q = e.target.value; renderList(); };
  q.onfocus = () => { S.searching = true; renderList(); };
  q.onblur = () => setTimeout(() => { S.searching = false; if (!S.q.trim()) renderList(); }, 150);
}
function bindTop() {
  $('#mn').onclick = openDrawer;
  const av = $('#av'); let lp, long = false;
  const start = () => { long = false; lp = setTimeout(() => { long = true; if (navigator.vibrate) navigator.vibrate(30); openBuilder(); }, 900); };
  const end = () => clearTimeout(lp);
  av.addEventListener('touchstart', start, { passive: true }); av.addEventListener('touchend', end); av.addEventListener('touchmove', end); av.addEventListener('touchcancel', end);
  av.addEventListener('mousedown', start); av.addEventListener('mouseup', end); av.addEventListener('mouseleave', end);
  av.addEventListener('contextmenu', e => e.preventDefault());
  av.onclick = () => { if (!long) openAccount(); };
}
function render() {
  const bd = $('#bdg'); const u = unreadCount(); if (bd) { bd.hidden = !u; bd.textContent = u > 99 ? '99+' : u; }
  document.querySelectorAll('.bottom button').forEach(b => b.classList.toggle('on', b.dataset.tab === S.tab));
  renderTop();
  const c = $('#content');
  $('#fab').style.display = S.tab === 'mail' ? '' : 'none';
  if (S.tab === 'meet') {
    c.innerHTML = `<div class="meet"><h2>Meet</h2><div>Start or join a video meeting</div><div class="btns"><button class="btn fill" id="nm">${ico('video')} New meeting</button><button class="btn out" id="jc">Join with a code</button></div></div>`;
    $('#nm').onclick = $('#jc').onclick = () => toast('Meet is not available right now');
    return;
  }
  c.innerHTML = `<div class="flabel" id="fl"></div><div id="ptr"><i></i></div><div id="list"></div>`;
  bindPull($('#list'));
  $('#list').addEventListener('scroll', onScroll, { passive: true });
  $('#list').addEventListener('click', onListClick);
  renderList();
}
function renderList() {
  const l = $('#list'); if (!l) return;
  const fl = $('#fl'); if (fl) fl.textContent = S.q.trim() ? 'Search results' : folderName();
  if (S.searching && !S.q.trim()) {
    const sugs = ['from:me', 'has:attachment', 'is:unread', 'is:starred', 'in:anywhere'];
    l.innerHTML = sugs.map(s => `<button class="sug" data-q="${s}">${ico('search')}${s}</button>`).join('');
    l.querySelectorAll('.sug').forEach(b => { b.onpointerdown = e => e.preventDefault(); b.onclick = () => { S.q = b.dataset.q + ' '; $('#q').value = S.q; renderList(); }; });
    return;
  }
  const items = listFor();
  if (!items.length) {
    l.innerHTML = `<div class="empty">${ico('inbox')}${S.q.trim() ? 'No results found' : 'Nothing in ' + esc(folderName())}</div>`;
    return;
  }
  l.innerHTML = items.map(rowHTML).join('');
  l.querySelectorAll('.rowwrap').forEach(w => { if ((S.folder === 'inbox' || CATKEYS.includes(S.folder)) && !S.q) bindSwipe(w); });
}
function rowHTML(m) {
  const mine = m.folder === 'sent' || m.folder === 'drafts';
  const who = m.folder === 'drafts' ? 'Draft' : mine ? 'To: ' + (m.to || '') : m.fromName;
  const avName = mine ? (m.to || '?') : m.fromName;
  const chips = (m.attachments || []).map(a => `<div class="chip"><span class="${attKind(a)}" style="display:contents">${ico(attIcon(a), attKind(a))}</span><span>${esc(a.name)}</span></div>`).join('');
  return `<div class="rowwrap ${S.sel.has(m.id) ? 'sel' : ''}" data-id="${m.id}">
    <div class="swipebg">${ico('archive')}</div>
    <div class="row ${m.unread ? 'unread' : ''}">
      <div class="av">${avatar(avName)}<div class="chk">${ico('check')}</div></div>
      <div class="mid"><div class="who">${esc(who)}</div><div class="sub">${esc(T(m.subject) || '(no subject)')}</div><div class="snip">${esc(snippet(m))}</div>${chips ? `<div class="chips">${chips}</div>` : ''}</div>
      <div class="right"><div class="time">${fmtShort(m.ts)}</div><button class="star ${m.starred ? 'on' : ''}">${ico(m.starred ? 'starOn' : 'star')}</button></div>
    </div></div>`;
}
let swiped = false;
function onListClick(e) {
  if (swiped) { swiped = false; return; }
  const w = e.target.closest('.rowwrap'); if (!w) return;
  const id = w.dataset.id, m = byId(id);
  if (e.target.closest('.star')) { m.starred = !m.starred; persist(m); renderList(); return; }
  if (e.target.closest('.av') || S.sel.size) { S.sel.has(id) ? S.sel.delete(id) : S.sel.add(id); render(); return; }
  if (m.folder === 'drafts') return openCompose({ draft: m });
  openMail(id);
}
function bindSwipe(w) {
  const row = w.querySelector('.row'), bg = w.querySelector('.swipebg');
  let x0, y0, dx = 0, lock = null;
  w.addEventListener('touchstart', e => { x0 = e.touches[0].clientX; y0 = e.touches[0].clientY; dx = 0; lock = null; row.style.transition = 'none'; }, { passive: true });
  w.addEventListener('touchmove', e => {
    const t = e.touches[0]; const ddx = t.clientX - x0, ddy = t.clientY - y0;
    if (lock === null && (Math.abs(ddx) > 10 || Math.abs(ddy) > 10)) lock = Math.abs(ddx) > Math.abs(ddy) ? 'h' : 'v';
    if (lock !== 'h') return;
    dx = ddx; if (e.cancelable) e.preventDefault();
    row.style.transform = `translateX(${dx}px)`; bg.style.opacity = Math.min(1, Math.abs(dx) / 80); bg.classList.toggle('r', dx < 0);
  }, { passive: false });
  const end = () => {
    if (lock !== 'h') return;
    swiped = true; setTimeout(() => swiped = false, 350);
    row.style.transition = 'transform .2s';
    if (Math.abs(dx) > w.offsetWidth * .4) {
      row.style.transform = `translateX(${dx > 0 ? '110%' : '-110%'})`;
      setTimeout(() => moveMails([w.dataset.id], 'archive'), 180);
    } else { row.style.transform = ''; bg.style.opacity = 0; }
  };
  w.addEventListener('touchend', end); w.addEventListener('touchcancel', end);
}
function bindPull(l) {
  const p = $('#ptr'); let y0 = null, d = 0;
  l.addEventListener('touchstart', e => { y0 = l.scrollTop <= 0 ? e.touches[0].clientY : null; d = 0; }, { passive: true });
  l.addEventListener('touchmove', e => { if (y0 === null) return; d = e.touches[0].clientY - y0; if (d > 0 && l.scrollTop <= 0) p.style.height = Math.min(64, d / 2.2) + 'px'; }, { passive: true });
  l.addEventListener('touchend', () => {
    if (y0 === null) return; y0 = null;
    if (d > 110) { p.style.height = '48px'; p.classList.add('spin'); setTimeout(() => { p.classList.remove('spin'); p.style.height = '0'; checkDeliveries(); renderList(); }, 900); }
    else p.style.height = '0';
  });
}
let lastY = 0;
function onScroll(e) { const y = e.target.scrollTop; $('#fab').classList.toggle('min', y > lastY && y > 40); lastY = y; }

/* ---------- actions ---------- */
function moveMails(ids, dest, quiet) {
  const prev = ids.map(id => { const m = byId(id); return m && { id, f: m.folder }; }).filter(Boolean);
  prev.forEach(p => { const m = byId(p.id); m.folder = dest; persist(m); });
  S.sel.clear(); render();
  const label = { archive: 'archived', trash: 'moved to Trash', inbox: 'moved to Inbox', spam: 'reported as spam' }[dest];
  if (!quiet) toast(`${ids.length > 1 ? ids.length + ' conversations' : 'Conversation'} ${label}`, 'Undo', () => { prev.forEach(p => { const m = byId(p.id); if (m) { m.folder = p.f; persist(m); } }); render(); });
}
const bulkMove = dest => moveMails([...S.sel], dest);
function deleteForever(id) { S.mails = S.mails.filter(m => m.id !== id); DB.del(id); render(); toast('Conversation deleted forever'); }

/* ---------- drawer ---------- */
function openDrawer() {
  const scrim = document.createElement('div'); scrim.className = 'scrim';
  const dr = document.createElement('div'); dr.className = 'drawer';
  const catNew = k => S.mails.filter(m => visible(m) && m.folder === 'inbox' && m.unread && (m.cat || 'primary') === k).length;
  const counts = { primary: catNew('primary'), drafts: S.mails.filter(m => m.folder === 'drafts').length, spam: S.mails.filter(m => m.folder === 'spam' && m.unread).length };
  const catBadge = k => { const n = catNew(k); return n ? `<span class="newchip ${k}">${n} new</span>` : ''; };
  const item = ([k, n, i]) => `<button class="item ${S.folder === k && !S.q ? 'on' : ''}" data-f="${k}">${ico(i)}${n}${counts[k] ? `<span class="c">${counts[k]}</span>` : ''}${k !== 'primary' && CATKEYS.includes(k) ? catBadge(k) : ''}</button>`;
  const F = k => FOLDERS.find(f => f[0] === k);
  dr.innerHTML = `<div class="logo"><img src="icons/logo.png" alt=""><span>Gmail</span></div>
    ${item(F('inbox'))}<div class="sep"></div>
    ${CATS.map(c => item(F(c[0]))).join('')}<div class="sep"></div>
    ${['starred', 'snoozed', 'important', 'sent', 'scheduled', 'outbox', 'drafts'].map(k => item(F(k))).join('')}<div class="sep"></div>
    ${['all', 'spam', 'trash'].map(k => item(F(k))).join('')}<div class="sep"></div>
    <div class="hd">Google apps</div>
    <button class="item" data-f="_na">${ico('cal')}Calendar</button><button class="item" data-f="_na">${ico('person')}Contacts</button><div class="sep"></div>
    <button class="item" data-f="_settings">${ico('settings')}Settings</button><button class="item" data-f="_na">${ico('help')}Help and feedback</button>`;
  const wrap = document.createElement('div');
  wrap.append(scrim, dr);
  openOverlay(wrap, { cls: 'drawerwrap' });
  wrap.style.cssText = 'position:fixed;inset:0;z-index:10';
  requestAnimationFrame(() => requestAnimationFrame(() => { scrim.classList.add('in'); dr.classList.add('in'); }));
  scrim.onclick = back;
  dr.onclick = e => {
    const b = e.target.closest('.item'); if (!b) return;
    const f = b.dataset.f;
    back();
    if (f === '_settings') return setTimeout(openSettings, 60);
    if (f === '_na') return toast('Opening…');
    S.folder = f; S.q = ''; S.sel.clear(); S.tab = 'mail'; render();
  };
}

/* ---------- account sheet ---------- */
function sheet(html, onReady) {
  const bg = document.createElement('div'); bg.className = 'sheetbg'; bg.innerHTML = `<div class="sheet">${html}</div>`;
  openOverlay(bg, { cls: 'sheetwrap' }); bg.style.cssText = 'position:fixed;inset:0;z-index:20';
  bg.addEventListener('click', e => { if (e.target === bg) back(); });
  onReady && onReady(bg); return bg;
}
function openAccount() {
  sheet(`<div class="hd"><button class="iconbtn" data-x>${ico('close')}</button><div class="t">Gmail</div><div style="width:40px"></div></div>
    <div class="acct"><div style="display:flex;justify-content:center">${avatar(S.profile.name, 'lg')}</div><div class="nm">${esc(S.profile.name)}</div><div class="em">${esc(S.profile.email)}</div>
    <button class="btn out" data-na>Manage your Google Account</button></div>
    <button class="rowitem" data-na>${avatar('+', 'sm')} Add another account</button>
    <button class="rowitem" data-na>${ico('settings')} Settings</button>
    <div class="foot">Privacy Policy · Terms of Service</div>`, bg => {
    bg.querySelector('[data-x]').onclick = back;
    bg.querySelectorAll('[data-na]').forEach(b => b.onclick = () => { back(); b.textContent.includes('Add another') ? toast("Couldn't connect. Check your connection and try again.") : setTimeout(openSettings, 60); });
  });
}

/* ---------- settings ---------- */
const THEME_KEY = 'gm_theme';
function applyTheme() { const t = localStorage.getItem(THEME_KEY) || 'system'; document.documentElement.classList.toggle('dark', t === 'dark'); document.documentElement.classList.toggle('light', t === 'light'); }
function openSettings() {
  const el = document.createElement('div');
  const th = () => ({ system: 'System default', light: 'Light', dark: 'Dark' }[localStorage.getItem(THEME_KEY) || 'system']);
  const rows = [['hd', 'General settings'], ['Theme', th, 'theme'], ['Default notification action', () => 'Archive', ''], ['Conversation view', () => 'On', ''], ['Swipe actions', () => 'Archive', ''], ['hd', S.profile.email], ['Sync Gmail', () => 'Last 30 days', ''], ['Notifications', () => 'All', ''], ['Inbox type', () => 'Default Inbox', ''], ['Signature', () => 'Not set', ''], ['Vacation responder', () => 'Off', '']];
  const draw = () => {
    el.innerHTML = `<div class="bar"><button class="iconbtn" data-b>${ico('back')}</button><h1>Settings</h1></div><div class="scroll">${rows.map(([a, b, k], i) => a === 'hd' ? `<div class="sethd">${esc(b)}</div>` : `<button class="setrow" data-k="${k}"><div class="a">${a}</div><div class="b">${esc(b())}</div></button>`).join('')}</div>`;
    el.querySelector('[data-b]').onclick = back;
    el.querySelectorAll('.setrow').forEach(b => b.onclick = () => {
      if (b.dataset.k !== 'theme') return;
      const bg = sheet(`<div style="padding:16px 12px"><div style="font-size:20px;padding:4px 12px 10px">Choose theme</div>${['system', 'light', 'dark'].map(t => `<button class="setrow" data-t="${t}" style="padding:12px">${{ system: 'System default', light: 'Light', dark: 'Dark' }[t]}${(localStorage.getItem(THEME_KEY) || 'system') === t ? ' ✓' : ''}</button>`).join('')}</div>`);
      bg.querySelectorAll('[data-t]').forEach(x => x.onclick = () => { localStorage.setItem(THEME_KEY, x.dataset.t); applyTheme(); back(); draw(); });
    });
  };
  draw(); openOverlay(el);
}
applyTheme();

/* ---------- mail view ---------- */
function linkify(t) { return t.replace(/(https?:\/\/[^\s<]+|[\w.+-]+@[\w-]+\.[\w.-]+)/g, '<span class="lnk">$1</span>'); }
function bodyHTML(raw) {
  const text = T(raw), i = text.search(/\n+On [^\n]{6,120} wrote:\n/);
  if (i < 0) return linkify(esc(text));
  const main = text.slice(0, i), q = text.slice(i).trim();
  const [head, ...rest] = q.split('\n');
  return linkify(esc(main)) + `<div><button class="trim" data-trim>&middot;&middot;&middot;</button></div><div class="quoted" hidden><div class="qh">${esc(head)}</div>${esc(rest.map(l => l.replace(/^>\s?/, '')).join('\n'))}</div>`;
}
const SMART = [['Sounds good!', 'Thanks!', 'Will do.'], ['Yes, I\'m in.', 'Let me check.', 'Thanks!'], ['Sure!', 'Not sure yet.', 'Okay, got it.'], ['Thank you!', 'Got it.', 'I\'ll get back to you.']];
function openMail(id) {
  const m = byId(id); if (!m) return;
  if (m.unread) { m.unread = false; persist(m); render(); }
  const el = document.createElement('div');
  const urls = [];
  const draw = () => {
    const mine = m.folder === 'sent';
    const trash = m.folder === 'trash';
    const smart = m.folder === 'inbox' && (m.cat || 'primary') === 'primary' && !/noreply|no-reply|\.edu$/i.test(m.fromEmail) ? SMART[(m.id.charCodeAt(m.id.length - 1) || 0) % SMART.length] : null;
    el.innerHTML = `<div class="bar"><button class="iconbtn" data-b>${ico('back')}</button><div class="grow"></div>
      <button class="iconbtn" data-a>${ico(trash ? 'inbox' : 'archive')}</button><button class="iconbtn" data-d>${ico('del')}</button><button class="iconbtn" data-u>${ico('mail')}</button><button class="iconbtn" data-m>${ico('more')}</button></div>
    <div class="scroll"><div class="subj"><h2>${esc(T(m.subject) || '(no subject)')}<span class="lbl">${esc({ inbox: 'Inbox', sent: 'Sent', spam: 'Spam', trash: 'Trash', drafts: 'Drafts', archive: '' }[m.folder] || '')}</span></h2><button class="star ${m.starred ? 'on' : ''}" data-s>${ico(m.starred ? 'starOn' : 'star')}</button></div>
      <div class="sender">${avatar(mine ? T(m.to) : m.fromName)}<div class="meta"><div class="n">${esc(T(m.fromName))}</div><div class="t" data-det>to ${mine ? esc(T(m.to)) : 'me'} ${ico('expand')}</div></div>
        <div class="dt">${fmtShort(m.ts)}</div><button class="iconbtn sm" data-r>${ico('reply')}</button><button class="iconbtn sm" data-m2>${ico('more')}</button></div>
      <div class="details" id="det"><div><b>from:</b>${esc(T(m.fromName))} &lt;${esc(T(m.fromEmail))}&gt;</div><div><b>to:</b>${esc(T(m.to))}</div><div><b>date:</b>${fmtLong(m.ts)}</div><div><b>mailed-by:</b>${esc((T(m.fromEmail).split('@')[1] || ''))}</div><div><b>signed-by:</b>${esc((T(m.fromEmail).split('@')[1] || ''))}</div><div><b>security:</b>Standard encryption (TLS)</div></div>
      <div class="mbody">${bodyHTML(m.body)}</div>
      ${(m.attachments || []).length ? `<div class="atts">${m.attachments.map((a, i) => { let pv = ico(attIcon(a), attKind(a)); if (attKind(a) === 'img') { const u = URL.createObjectURL(a.blob); urls.push(u); pv = `<img src="${u}" alt="">`; } return `<div class="att" data-i="${i}"><div class="pv ${attKind(a)}" style="${attKind(a) === 'pdf' ? 'color:#d93025' : ''}">${pv}</div><div class="nm"><span>${esc(a.name)}</span><small>${sizeStr(a.size)}</small></div></div>`; }).join('')}</div>` : ''}
      <div class="replybar"><button class="btn" data-r>${ico('reply')} Reply</button><button class="btn" data-r>${ico('reply')} Reply all</button><button class="btn" data-f>${ico('fwd')} Forward</button></div>
      ${smart ? `<div class="smart">${smart.map(t => `<button class="sr" data-sr="${esc(t)}">${esc(t)}</button>`).join('')}</div>` : ''}</div>`;
    el.querySelector('[data-b]').onclick = back;
    el.querySelector('[data-a]').onclick = () => { back(); trash ? moveMails([id], 'inbox') : moveMails([id], 'archive'); };
    el.querySelector('[data-d]').onclick = () => { back(); trash ? deleteForever(id) : moveMails([id], 'trash'); };
    el.querySelector('[data-u]').onclick = () => { m.unread = true; persist(m); back(); render(); toast('Marked as unread'); };
    el.querySelector('[data-m2]').onclick = el.querySelector('[data-m]').onclick = e => moreMenu(e.currentTarget, [['Report spam', () => { back(); moveMails([id], 'spam'); }], ['Print', () => window.print()]]);
    el.querySelector('[data-s]').onclick = () => { m.starred = !m.starred; persist(m); draw(); render(); };
    el.querySelector('[data-det]').onclick = () => el.querySelector('#det').classList.toggle('show');
    el.querySelectorAll('[data-r]').forEach(b => b.onclick = () => openCompose({ reply: m }));
    el.querySelector('[data-f]').onclick = () => openCompose({ fwd: m });
    el.querySelectorAll('.trim').forEach(b => b.onclick = () => { const q = b.parentElement.nextElementSibling; q.hidden = !q.hidden; });
    el.querySelectorAll('.sr').forEach(b => b.onclick = () => openCompose({ reply: m, text: b.dataset.sr }));
    el.querySelectorAll('.att').forEach(a => a.onclick = () => openViewer(m.attachments[+a.dataset.i]));
  };
  draw();
  openOverlay(el, { onClose: () => urls.forEach(URL.revokeObjectURL) });
}
function moreMenu(anchor, items) {
  const bg = document.createElement('div'); bg.style.cssText = 'position:fixed;inset:0;z-index:29';
  const mn = document.createElement('div'); mn.className = 'menu';
  items.forEach(([t, f]) => { const b = document.createElement('button'); b.textContent = t; b.onclick = () => { bg.remove(); f(); }; mn.appendChild(b); });
  bg.appendChild(mn); bg.onclick = e => { if (e.target === bg) bg.remove(); };
  document.body.appendChild(bg);
}

/* ---------- attachment viewer ---------- */
function openViewer(a) {
  const el = document.createElement('div'); const url = URL.createObjectURL(a.blob);
  let stage;
  if (/^image\//.test(a.type)) stage = `<img src="${url}" alt="">`;
  else if (/^video\//.test(a.type)) stage = `<video src="${url}" controls playsinline autoplay></video>`;
  else if (/^audio\//.test(a.type)) stage = `<audio src="${url}" controls autoplay></audio>`;
  else if (/pdf|text\/plain/.test(a.type)) stage = `<iframe src="${url}"></iframe>`;
  else stage = `<div class="gen">${ico('file')}<p>No preview available</p><button class="btn fill" data-dl>${ico('down')} Download</button></div>`;
  el.innerHTML = `<div class="bar"><button class="iconbtn" data-b>${ico('back')}</button><h1 style="font-size:16px">${esc(a.name)}</h1><button class="iconbtn" data-o title="Open">${ico('open')}</button><button class="iconbtn" data-dl title="Download">${ico('down')}</button></div><div class="stage">${stage}</div>`;
  el.querySelector('[data-b]').onclick = back;
  el.querySelectorAll('[data-dl]').forEach(b => b.onclick = () => { const l = document.createElement('a'); l.href = url; l.download = a.name; document.body.appendChild(l); l.click(); l.remove(); });
  el.querySelector('[data-o]').onclick = () => window.open(url, '_blank');
  openOverlay(el, { cls: 'ov viewer', onClose: () => setTimeout(() => URL.revokeObjectURL(url), 300) });
}

/* ---------- compose ---------- */
function pickFiles(cb) {
  const i = document.createElement('input'); i.type = 'file'; i.multiple = true; i.style.cssText = 'position:fixed;left:-9999px;top:0;opacity:0'; document.body.appendChild(i);
  i.addEventListener('cancel', () => i.remove());
  i.onchange = () => { [...i.files].forEach(f => { if (f.size > 25 * 1048576) return toast(`${f.name} is larger than 25 MB`); cb({ name: f.name, type: f.type || 'application/octet-stream', size: f.size, blob: f }); }); setTimeout(() => i.remove(), 500); };
  i.click();
}
function openCompose(opt = {}) {
  const { reply, fwd, draft } = opt;
  let to = '', subject = '', body = '', atts = [];
  if (draft) { to = draft.to; subject = draft.subject; body = draft.body; atts = [...(draft.attachments || [])]; }
  if (reply) { to = T(reply.fromEmail); subject = /^re:/i.test(T(reply.subject)) ? T(reply.subject) : 'Re: ' + T(reply.subject); body = (opt.text ? opt.text : '') + `\n\nOn ${fmtLong(reply.ts)}, ${T(reply.fromName)} <${T(reply.fromEmail)}> wrote:\n> ` + T(reply.body).split('\n').join('\n> '); }
  if (fwd) { subject = /^fwd:/i.test(T(fwd.subject)) ? T(fwd.subject) : 'Fwd: ' + T(fwd.subject); body = `\n\n---------- Forwarded message ---------\nFrom: ${T(fwd.fromName)} <${T(fwd.fromEmail)}>\nDate: ${fmtLong(fwd.ts)}\nSubject: ${T(fwd.subject)}\nTo: ${T(fwd.to)}\n\n${T(fwd.body)}`; atts = [...(fwd.attachments || [])]; }
  const el = document.createElement('div'); let sent = false;
  el.innerHTML = `<div class="bar"><button class="iconbtn" data-x>${ico('back')}</button><h1></h1><button class="iconbtn" data-at>${ico('attach')}</button><button class="iconbtn" data-send style="color:var(--accent)">${ico('send')}</button><button class="iconbtn" data-m>${ico('more')}</button></div>
    <div class="scroll" style="display:flex;flex-direction:column">
      <div class="field"><label>From</label><div class="v">${esc(S.profile.email)}</div></div>
      <div class="field"><label>To</label><input id="cto" type="email" multiple autocomplete="off" autocapitalize="off" value="${esc(to)}"></div>
      <div class="field"><label>Subject</label><input id="csub" placeholder="Subject" value="${esc(subject)}"></div>
      <div class="cmpchips" id="cch"></div>
      <textarea class="body-ta" id="cbody" placeholder="Compose email">${esc(body)}</textarea></div>`;
  const chips = () => { $('#cch', el).innerHTML = atts.map((a, i) => `<div class="chip">${ico(attIcon(a), attKind(a))}<span>${esc(a.name)} (${sizeStr(a.size)})</span><button data-rm="${i}">${ico('close', 'x')}</button></div>`).join(''); el.querySelectorAll('[data-rm]').forEach(b => b.onclick = () => { atts.splice(+b.dataset.rm, 1); chips(); }); };
  const val = () => ({ to: $('#cto', el).value.trim(), subject: $('#csub', el).value, body: $('#cbody', el).value });
  openOverlay(el, {
    onClose: () => {
      if (sent) return;
      const v = val(); const dirty = v.to || v.subject || (v.body.trim() && !reply && !fwd) || atts.length;
      if (draft && !dirty) { S.mails = S.mails.filter(x => x.id !== draft.id); DB.del(draft.id); render(); return; }
      if (!dirty) return;
      const d = draft || { id: uid(), folder: 'drafts', fromName: S.profile.name, fromEmail: S.profile.email, unread: false, starred: false };
      Object.assign(d, v, { attachments: atts, ts: Date.now(), folder: 'drafts' });
      if (!draft) S.mails.push(d); persist(d); render(); toast('Draft saved');
    }
  });
  chips();
  el.querySelector('[data-x]').onclick = back;
  el.querySelector('[data-at]').onclick = () => pickFiles(a => { atts.push(a); chips(); });
  el.querySelector('[data-m]').onclick = e => moreMenu(e.currentTarget, [['Discard', () => { sent = true; if (draft) { S.mails = S.mails.filter(x => x.id !== draft.id); DB.del(draft.id); } back(); render(); toast('Discarded'); }]]);
  el.querySelector('[data-send]').onclick = () => {
    const v = val();
    if (!v.to) return toast('Please add at least one recipient.');
    if (!/.+@.+\..+/.test(v.to.split(/[,;\s]+/)[0])) return toast('Invalid address: ' + v.to);
    sent = true;
    const m = draft || { id: uid() };
    Object.assign(m, { folder: 'sent', fromName: S.profile.name, fromEmail: S.profile.email, to: v.to, subject: v.subject, body: v.body, ts: Date.now(), unread: false, starred: false, attachments: atts });
    if (!draft) S.mails.push(m); persist(m);
    back(); render(); toast('Sending…', null, null, 1200); setTimeout(() => toast('Message sent', 'View', () => { S.folder = 'sent'; S.q = ''; render(); openMail(m.id); }), 1100);
  };
  if (!to) setTimeout(() => $('#cto', el).focus(), 300);
  else if (!subject) setTimeout(() => $('#csub', el).focus(), 300);
}

/* ---------- builder (hidden admin: long-press the avatar) ---------- */
function openBuilder() {
  const el = document.createElement('div');
  const draw = () => {
    const mails = [...S.mails].sort((a, b) => b.ts - a.ts);
    el.innerHTML = `<div class="bar"><button class="iconbtn" data-x>${ico('back')}</button><h1>Mail builder</h1></div><div class="scroll">
      <div class="note">Hidden admin panel. Anything you create here looks like a real email in the app. Open it again by long-pressing your profile picture.</div>
      <div class="sect">Account</div>
      <div class="field"><label>Name</label><input id="pn" value="${esc(S.profile.name)}"></div>
      <div class="field"><label>Email</label><input id="pe" type="email" autocapitalize="off" value="${esc(S.profile.email)}"></div>
      <div class="pillbtn"><button class="btn out" data-sp>Save account</button></div>
      <div class="sect">Fake mails</div>
      <div class="pillbtn" style="justify-content:flex-start"><button class="btn fill" data-new>${ico('add')} New mail</button></div>
      ${mails.map(m => `<div class="brow" data-id="${m.id}">${avatar(T(m.fromName), 'md')}<div class="x"><div>${esc(T(m.subject) || '(no subject)')}</div><div>${esc(m.folder)} · ${esc(T(m.fromName))} · ${fmtShort(m.ts)}${m.ts > Date.now() ? ' · scheduled' : ''}${(m.attachments || []).length ? ' · 📎' + m.attachments.length : ''}</div></div><button class="iconbtn" data-e>${ico('edit')}</button><button class="iconbtn" data-del>${ico('del')}</button></div>`).join('')}
      <div class="sect">Danger zone</div>
      <div class="pillbtn" style="justify-content:flex-start;gap:8px"><button class="btn out" data-demo>Reset to demo mails</button><button class="btn out" data-wipe style="color:var(--red)">Delete all</button></div>
    </div>`;
    el.querySelector('[data-x]').onclick = back;
    el.querySelector('[data-sp]').onclick = () => { S.profile.name = $('#pn', el).value.trim() || 'Your Name'; S.profile.email = $('#pe', el).value.trim() || 'yourname@gmail.com'; S.profile.setup = true; saveProfile(); render(); toast('Account saved'); };
    el.querySelector('[data-new]').onclick = () => openMailForm(null, draw);
    el.querySelectorAll('.brow').forEach(r => {
      r.querySelector('[data-e]').onclick = () => openMailForm(byId(r.dataset.id), draw);
      r.querySelector('[data-del]').onclick = () => { S.mails = S.mails.filter(m => m.id !== r.dataset.id); DB.del(r.dataset.id); draw(); render(); };
    });
    el.querySelector('[data-demo]').onclick = async () => { if (!confirm('Replace all mails with the demo set?')) return; await DB.clear(); S.mails = seedMails(); for (const m of S.mails) await persist(m); draw(); render(); };
    el.querySelector('[data-wipe]').onclick = async () => { if (!confirm('Delete every mail?')) return; await DB.clear(); S.mails = []; draw(); render(); };
  };
  draw(); openOverlay(el, { onClose: render });
}
function openMailForm(m, done) {
  const el = document.createElement('div');
  const isNew = !m;
  const mm = m || { fromName: '', fromEmail: '', subject: '', body: '', folder: 'inbox', ts: Date.now(), unread: true, starred: false, attachments: [] };
  let atts = [...(mm.attachments || [])];
  el.innerHTML = `<div class="bar"><button class="iconbtn" data-x>${ico('close')}</button><h1>${isNew ? 'New mail' : 'Edit mail'}</h1><button class="btn text" data-save>Save</button></div><div class="scroll bform">
    <div class="field"><label>Folder</label><select id="f_folder">${['inbox', 'sent', 'spam', 'trash', 'archive'].map(f => `<option ${mm.folder === f ? 'selected' : ''}>${f}</option>`).join('')}</select></div>
    <div class="field"><label>Category</label><select id="f_cat">${CATS.map(c => `<option value="${c[0]}" ${(mm.cat || 'primary') === c[0] ? 'selected' : ''}>${c[1]}</option>`).join('')}</select></div>
    <div class="field"><label>From name</label><input id="f_name" placeholder="Who sent it (e.g. Rahul Verma)" value="${esc(T(mm.fromName))}"></div>
    <div class="field"><label>From email</label><input id="f_email" placeholder="their email (e.g. rahul@gmail.com)" autocapitalize="off" value="${esc(T(mm.fromEmail))}"></div>
    <div class="field"><label>To</label><input id="f_to" placeholder="me (your email if left empty)" autocapitalize="off" value="${esc(mm.folder === 'sent' ? T(mm.to) : '')}"></div>
    <div class="field"><label>Subject</label><input id="f_sub" placeholder="Subject" value="${esc(T(mm.subject))}"></div>
    <div class="field"><label>Date</label><input id="f_date" type="datetime-local" value="${toLocalInput(Math.min(mm.ts, Date.now()))}"><button class="btn text" data-rand type="button">Random</button></div>
    <div class="field"><label>Deliver in</label><input id="f_delay" type="number" min="0" placeholder="minutes (optional)" value=""></div>
    <div class="field"><label>Unread</label><input id="f_unread" type="checkbox" ${mm.unread ? 'checked' : ''}></div>
    <div class="field"><label>Starred</label><input id="f_star" type="checkbox" ${mm.starred ? 'checked' : ''}></div>
    <div class="cmpchips" id="fch"></div>
    <div class="pillbtn" style="justify-content:flex-start"><button class="btn out" data-at>${ico('attach')} Attach file</button></div>
    <textarea class="body-ta" id="f_body" placeholder="Message body" style="border-top:1px solid var(--line)">${esc(T(mm.body))}</textarea></div>`;
  const chips = () => { $('#fch', el).innerHTML = atts.map((a, i) => `<div class="chip">${ico(attIcon(a), attKind(a))}<span>${esc(a.name)} (${sizeStr(a.size)})</span><button data-rm="${i}">${ico('close', 'x')}</button></div>`).join(''); el.querySelectorAll('[data-rm]').forEach(b => b.onclick = () => { atts.splice(+b.dataset.rm, 1); chips(); }); };
  chips();
  openOverlay(el);
  el.querySelector('[data-x]').onclick = back;
  el.querySelector('[data-at]').onclick = () => pickFiles(a => { atts.push(a); chips(); });
  el.querySelector('[data-rand]').onclick = () => { $('#f_date', el).value = toLocalInput(Date.now() - (3600e3 + Math.random() * 60 * 864e5)); $('#f_delay', el).value = ''; };
  el.querySelector('[data-save]').onclick = async () => {
    const g = s => $(s, el);
    const delay = parseFloat(g('#f_delay').value);
    const picked = new Date(g('#f_date').value).getTime();
    const ts = delay > 0 ? Date.now() + delay * 60000 : (isNaN(picked) ? Date.now() : picked);
    const folder = g('#f_folder').value;
    const rec = Object.assign(mm, {
      id: mm.id || uid(), folder, cat: g('#f_cat').value, fromName: g('#f_name').value.trim() || (folder === 'sent' ? S.profile.name : 'Unknown'), fromEmail: g('#f_email').value.trim() || (folder === 'sent' ? S.profile.email : 'unknown@example.com'),
      to: folder === 'sent' ? (g('#f_to').value.trim() || mm.to || 'someone@example.com') : (g('#f_to').value.trim() || S.profile.email), subject: g('#f_sub').value, body: g('#f_body').value, ts,
      unread: g('#f_unread').checked, starred: g('#f_star').checked, attachments: atts, notify: delay > 0
    });
    if (isNew) S.mails.push(rec);
    await persist(rec); back(); done && done(); render();
    toast(delay > 0 ? `Will arrive in ${delay} min` : 'Saved');
  };
}

/* ---------- delivery of scheduled mails ---------- */
function checkDeliveries() {
  const now = Date.now(); let changed = false;
  S.mails.forEach(m => { if (m.notify && m.ts <= now) { m.notify = false; persist(m); changed = true; if (m.folder === 'inbox') banner(m); } });
  if (changed) render();
}

/* ---------- boot ---------- */
(async function boot() {
  await DB.open();
  S.mails = await DB.all();
  if (!localStorage.getItem('gm_seeded')) { S.mails = seedMails(); for (const m of S.mails) await persist(m); localStorage.setItem('gm_seeded', '1'); }
  renderShell(); render();
  setTimeout(() => { const s = $('#splash'); s.classList.add('off'); setTimeout(() => s.remove(), 300); }, 700);
  if (!S.profile.setup && !loadProfile()) { setTimeout(openBuilder, 200); }
  checkDeliveries(); setInterval(checkDeliveries, 4000);
  document.addEventListener('visibilitychange', () => { if (!document.hidden) checkDeliveries(); });
  if ('serviceWorker' in navigator) {
    let had = !!navigator.serviceWorker.controller;
    navigator.serviceWorker.addEventListener('controllerchange', () => { if (had) location.reload(); had = true; });
    navigator.serviceWorker.register('sw.js').catch(() => { });
  }
})();
