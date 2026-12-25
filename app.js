/* Spanish from zero: app logic. Content lives in lessons-*.js, topics.js and verbs.js. */
{
const $ = (s, r = document) => r.querySelector(s), $$ = (s, r = document) => [...r.querySelectorAll(s)];
const esc = s => String(s).replace(/[&<>"']/g, c => `&#${c.charCodeAt(0)};`);
const shuf = a => { a = [...a]; for (let i = a.length - 1; i > 0; i--) { const j = Math.random() * (i + 1) | 0; [a[i], a[j]] = [a[j], a[i]]; } return a; };
const pick = (a, n) => shuf(a).slice(0, n), one = a => a[Math.random() * a.length | 0];
const pad = n => String(n).padStart(2, '0');
const day = (off = 0) => { const d = new Date(); d.setDate(d.getDate() + off); return `${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())}`; };
const plural = (n, w) => `${n} ${w}${n === 1 ? '' : 's'}`;
const pct = (a, b) => b ? Math.round(a / b * 100) : 0;

/* ---------- content ---------- */
const lines = s => s.trim().split('\n').filter(Boolean);
const pair = l => { const [es, en] = l.split(' = '); return { es: es.trim(), en: en.trim() }; };
/* text with '# Title' lines, split into titled parts */
const parts = s => { const o = []; for (const l of lines(s)) if (l.startsWith('# ')) o.push([l.slice(2), []]); else { if (!o.length) o.push(['', []]); o[o.length - 1][1].push(l); } return o; };
const plain = s => lines(s).filter(l => !l.startsWith('# '));
const T = window.TOPICS.map(t => ({ ...t,
  words: lines(t.words).map(pair).map(w => ({ ...w, id: `w:${t.id}:${w.es}`, topic: t.id, first: w.es.split(' / ')[0] })),
  phrases: parts(t.phrases).flatMap(([sec, ls]) => ls.map(pair).map(p => ({ ...p, id: `p:${t.id}:${p.es}`, topic: t.id, sec }))),
  talks: parts(t.talk).map(([name, ls]) => ({ name, list: ls.map(l => ({ who: l[0], ...pair(l.slice(3)) })) })),
  qa: t.qa ? lines(t.qa).map(l => { const [q, a, ...no] = l.split(' > '), r = pair(a); return { ...pair(q), id: `a:${t.id}:${pair(q).es}`, topic: t.id, reply: r.es, replyEn: r.en, no }; }) : [] }));
const L = window.LESSONS.map((l, i) => ({ ...l, n: i + 1, check: lines(l.check).map((q, k) => {
  const [a, why] = q.split(' || '), c = a.slice(2).split(' | ');
  return { id: `q:${l.id}:${k}`, type: q[0], prompt: c[0], opts: c.slice(1), accept: q[0] === '~' ? c[1].split(' / ') : null, why };
}) }));
const topic = id => T.find(t => t.id === id), lesson = id => L.find(l => l.id === id);
const SKY = [, 'dawn', 'day', 'dusk', 'night'];
const STAGES = [, 'Foundations', 'Everyday Spanish', 'Getting things done', 'Telling stories'];
const WEEKS = [
  ['Sounds and first words', ['greetings', 'people']], ['Nouns and "to be"', ['home', 'food'], 'gen'], ['Describing and counting', ['family', 'colors', 'numbers'], 't1'],
  ['Verbs and questions', ['work', 'hobbies'], 'verb'], ['Where and when', ['directions', 'time'], 'num'], ['Plans and likes', ['travel', 'weather'], 't2'],
  ['Wanting and ordering', ['restaurant', 'school']], ['Shopping', ['shopping', 'clothes']], ['Your day, your messages', ['routine', 'phone'], 't3'],
  ['Now, and what happened', ['health', 'body'], 'verb'], ['The past in full', ['feelings', 'emergency']], ['Instructions, wishes, what next', [], 't4']
].map(([title, topics, extra], i) => ({ n: i + 1, title, topics, extra, lessons: L.slice(i * 2, i * 2 + 2) }));

/* ---------- saved progress ---------- */
const KEY = 'spanish_zero_v1';
const fresh = () => ({ v: 1, epoch: 0, items: {}, lessons: {}, tests: {}, topics: {}, drills: {}, days: {}, skills: {}, set: { voice: 'es-ES', speaker: 'dora', audio: 1, rate: .9, vos: true, goal: 20, auto: true, chime: true, lat: true, splash: 'open', sky: 'auto', tap: true, word: true }, setAt: 0 });
let S = fresh();
const adopt = o => { const f = fresh(); if (!o || typeof o !== 'object') return f; const s = { ...f.set, ...o.set }; /* saved before the app had its own voices: start on the new default accent */ if (o.set && !o.set.audio) s.voice = f.set.voice; return { ...f, ...o, set: s }; };
try { S = adopt(JSON.parse(localStorage.getItem(KEY))); } catch (e) {}
const maxMap = (a, b) => { const o = { ...a }; for (const k in b) o[k] = Math.max(o[k] || 0, b[k]); return o; };
/* Joining two devices: for each item the latest answer wins, and best scores and counts are kept. */
const merge = (a, b) => {
  if ((a.epoch || 0) !== (b.epoch || 0)) return adopt((a.epoch || 0) > (b.epoch || 0) ? a : b);
  const o = adopt(a), late = (b.setAt || 0) > (a.setAt || 0);
  o.items = { ...a.items }; for (const k in b.items) if (!o.items[k] || b.items[k][2] > o.items[k][2]) o.items[k] = b.items[k];
  for (const k of ['lessons', 'tests', 'topics', 'drills', 'days']) o[k] = maxMap(a[k], b[k]);
  o.skills = { ...a.skills }; for (const k in b.skills) if ((b.skills[k] || '').length > (a.skills[k] || '').length) o.skills[k] = b.skills[k];
  if (late) { o.set = adopt(b).set; o.setAt = b.setAt; }
  return o;
};
const IOS = /iPhone|iPad|iPod/.test(navigator.userAgent) || (navigator.platform === 'MacIntel' && navigator.maxTouchPoints > 1), INSTALLED = navigator.standalone === true || matchMedia('(display-mode:standalone)').matches;
let sync = 'local', ref = null, ready = false, dirty = false, busy = false, timer;
const save = () => { dirty = true; try { localStorage.setItem(KEY, JSON.stringify(S)); } catch (e) {} clearTimeout(timer); timer = setTimeout(push, 3000); };
const push = async () => {
  if (!ref || !ready || !dirty || busy) return;
  busy = true; dirty = false;
  try { await ref.set({ json: JSON.stringify(S), at: Date.now() }); sync = 'on'; }
  catch (e) { dirty = true; sync = 'error'; }
  busy = false; const el = $('#syncline'); if (el) el.textContent = syncText();
  if (dirty && sync === 'on') { clearTimeout(timer); timer = setTimeout(push, 3000); }
};
const syncText = () => ({ on: 'Saved to your Claude account. Your progress follows you to other devices.', wait: 'Connecting to your saved progress…', error: 'Could not save online just now. Progress is kept on this device and will be sent later.', local: INSTALLED ? 'Saved on this device only.' : 'Saved in this browser only.' })[sync];
const connect = async () => {
  if (!window.claude?.use) return;
  sync = 'wait';
  const [db, user] = await Promise.all([claude.use('db'), claude.use('user')]);
  const uid = user && await user.id();
  if (!db || !uid) { sync = 'local'; return; }
  ref = db.doc(`data/users/${uid}/progress`);
  ref.onSnapshot(s => {
    if (s.metadata.hasPendingWrites) return;
    let far = null; if (s.exists) try { far = JSON.parse(s.data().json); } catch (e) {}
    if (far) {
      const before = JSON.stringify(S); S = merge(S, far);
      if (JSON.stringify(S) !== before) { try { localStorage.setItem(KEY, JSON.stringify(S)); } catch (e) {} if (!run && !card && !over && document.activeElement?.tagName !== 'INPUT') render(true); }
    }
    if (s.metadata.fromCache) return;
    if (!ready) { ready = true; sync = 'on'; dirty = far ? JSON.stringify(merge(far, S)) !== JSON.stringify(adopt(far)) : Object.keys(S.days).length > 0; push(); }
  }, () => { sync = 'error'; ready = false; });
};
document.addEventListener('visibilitychange', () => { if (!document.hidden) return; push(); /* iPhones stop web audio in the background, so pause cleanly */ if (IOS && pl?.on) pausePl(); else if (IOS) hush(); });

const GAP = [0, 1, 3, 7, 14, 30];
const grade = (id, ok, skill, hint) => {
  const t = day(), it = S.items[id] || [0, t, 0, 0, 0];
  let [box, due, , good, seen] = it;
  if (!ok) { box = 0; due = t; } else if (hint) { /* right, but with help: no step up, and it comes back tomorrow */ if (!seen) box = 1; if (due <= t) due = day(1); } else if (!seen || due <= t) { box = Math.min(5, box + 1); due = day(GAP[box]); }
  S.items[id] = [box, due, Date.now(), good + (ok ? 1 : 0), seen + 1];
  S.days[t] = (S.days[t] || 0) + 1;
  if (skill && !(ok && hint)) S.skills[skill] = ((S.skills[skill] || '') + (ok ? 1 : 0)).slice(-50);
  if (ok && /^[wpa]:/.test(id)) { const k = id.split(':')[1]; S.topics[k] = (S.topics[k] || 0) + 1; }
  save();
};
const dueIds = () => { const t = day(); return Object.keys(S.items).filter(k => S.items[k][1] <= t && find(k)).sort((a, b) => S.items[a][0] - S.items[b][0]); };
const known = t => t.words.filter(w => (S.items[w.id]?.[0] || 0) >= 1).length;
const passed = l => (S.lessons[l.id] || 0) >= 6;
const nextLesson = () => L.find(l => !passed(l));
const streak = () => { let n = 0, i = S.days[day()] ? 0 : -1; while (S.days[day(i)]) { n++; i--; } return n; };
const week = () => WEEKS.find(w => w.lessons.some(l => !passed(l))) || WEEKS[11];

/* ---------- icons and tiles ---------- */
const P = {
  bulb: 'M9 18h6M10 21.500h4M8.500 15.500C6.800 14.300 5.500 12.300 5.500 9.800a6.500 6.500 0 0 1 13 0c0 2.500-1.300 4.500-3 5.700z',
  home: 'M4 11l8-7 8 7v9h-5v-6H9v6H4z', book: 'M12 6c-2-2-5-2-8-2v14c3 0 6 0 8 2 2-2 5-2 8-2V4c-3 0-6 0-8 2zM12 6v14', grid: 'M4 4h7v7H4zM13 4h7v7h-7zM4 13h7v7H4zM13 13h7v7h-7z', target: 'M12 3a9 9 0 1 0 0 18 9 9 0 0 0 0-18zM12 8a4 4 0 1 0 0 8 4 4 0 0 0 0-8z', more: 'M5 12h.01M12 12h.01M19 12h.01',
  say: 'M4 9.5v5h4l5 4v-13l-5 4zM16.5 9a4.5 4.5 0 0 1 0 6M19 6.5a8 8 0 0 1 0 11', check: 'M5 13l4 4L19 7', x: 'M6 6l12 12M18 6 6 18', go: 'M9 6l6 6-6 6', cards: 'M7 7h13v12H7zM4 16V4h13', pen: 'M4 20l1-5L16 4l4 4L9 19zM14 6l4 4', blocks: 'M3 6h8v5H3zM13 6h8v5h-8zM7 14h10v5H7z', clock: 'M12 3a9 9 0 1 0 0 18 9 9 0 0 0 0-18zM12 7v5l3 2', play: 'M8 5.500v13l11-6.500z', pause: 'M8 6v12M16 6v12', prev: 'M11 6.500 4.500 12l6.500 5.500zM19.500 6.500 13 12l6.500 5.500z', next: 'M13 6.500l6.500 5.500-6.500 5.500zM4.500 6.500 11 12l-6.500 5.500z', mix: 'M4 7h4l8 10h4M4 17h4l2.500-3M13.500 10 16 7h4M18 5l2 2-2 2M18 15l2 2-2 2', find: 'M11 4a7 7 0 1 0 0 14 7 7 0 0 0 0-14zM16 16l4 4', warn: 'M12 4 2.500 20h19zM12 10v4M12 17h.01', gear: 'M5 7h8M17 7h2M5 12h2M11 12h8M5 17h8M17 17h2M15 5v4M9 10v4M15 15v4', table: 'M4 5h16v14H4zM4 10h16M10 5v14', share: 'M12 15V3M8 6.500 12 2.500l4 4M7 10H5v11h14V10h-2', star: 'M12 4l2.400 5 5.600.8-4 3.900 1 5.500-5-2.700-5 2.700 1-5.500-4-3.900 5.600-.8z', swap: 'M4 8h14l-3-3M20 16H6l3 3',
  greetings: 'M4 5h16v11h-8l-5 4v-4H4zM8 9h8M8 12h5', routine: 'M12 6a7 7 0 1 0 0 14 7 7 0 0 0 0-14zM12 9v4l2 2M4 6l3-3M20 6l-3-3', food: 'M12 8c-2-2-7-1-7 4 0 4 3 8 5 8 1 0 1-.5 2-.5s1 .5 2 .5c2 0 5-4 5-8 0-5-5-6-7-4zM12 8c0-2 1-4 3-4', shopping: 'M5 8h14l1 12H4zM9 10V7a3 3 0 0 1 6 0v3', clothes: 'M9 4 3 7l2 5 2-1v9h10v-9l2 1 2-5-6-3c-1 2-5 2-6 0z', time: 'M4 6h16v14H4zM4 10h16M8 3v4M16 3v4M8 14h3', weather: 'M8 19h9a4 4 0 0 0 0-8 6 6 0 0 0-11-1 4.500 4.500 0 0 0 2 9zM16 6l1-2M20 8l2-1', numbers: 'M9 4 7 20M17 4l-2 16M4 9h16M4 15h16', restaurant: 'M7 3v7M4 3v5a3 3 0 0 0 6 0V3M7 11v10M17 3c-3 2-3 8 0 10zM17 13v8', directions: 'M12 21c5-5 7-8 7-11a7 7 0 0 0-14 0c0 3 2 6 7 11zM12 7.500a2.500 2.500 0 1 0 0 5 2.500 2.500 0 0 0 0-5z', travel: 'M5 8h14v12H5zM9 8V4h6v4M9 8v12M15 8v12', health: 'M9 4h6v5h5v6h-5v5H9v-5H4V9h5z', emergency: 'M6 18v-5a6 6 0 0 1 12 0v5M4 18h16v3H4zM12 4V2M4 7 3 6M20 7l1-1', family: 'M8 4a3 3 0 1 0 0 6 3 3 0 0 0 0-6zM17 7a2.500 2.500 0 1 0 0 5 2.500 2.500 0 0 0 0-5zM2 20c0-5 2-7 6-7s6 2 6 7M16 15c4 0 5 2 5 5', people: 'M12 4a4 4 0 1 0 0 8 4 4 0 0 0 0-8zM4 21c0-5 3-7 8-7s8 2 8 7', feelings: 'M12 3a9 9 0 1 0 0 18 9 9 0 0 0 0-18zM8 14c2 3 6 3 8 0M9 9v1M15 9v1', body: 'M12 3a2.500 2.500 0 1 0 0 5 2.500 2.500 0 0 0 0-5zM4 11l8-1 8 1M12 10v5M9 21l3-6 3 6', colors: 'M12 3a9 9 0 0 0 0 18c2 0 2-2 1.500-3-.5-2 1-3 3-3H19c1.500 0 2-1 2-3 0-5-4-9-9-9zM8 10h.01M12 7.500h.01M16 10h.01', work: 'M3 8h18v11H3zM9 8V5h6v3M3 13h18', school: 'M2 9l10-5 10 5-10 5zM6 11.500V17c3 3 9 3 12 0v-5.500M22 9v6', phone: 'M7 2h10v20H7zM11 18.500h2', hobbies: 'M9 18V6l10-2v12M9 18a2.500 2.500 0 1 1-5 0 2.500 2.500 0 0 1 5 0zM19 16a2.500 2.500 0 1 1-5 0 2.500 2.500 0 0 1 5 0z'
};
const ic = n => `<svg class="i" viewBox="0 0 24 24" aria-hidden="true"${n === 'more' ? ' style="stroke-width:3.500"' : ''}><path d="${P[n]}"/></svg>`;
const art = s => `<svg viewBox="0 0 100 100" aria-hidden="true"><use href="#t${s}"/></svg>`;
const tile = (l, tag = 'span') => { const p = passed(l), nx = nextLesson() === l; return `<${tag} class="tile ${p ? '' : 'raw'} ${nx ? 'next' : ''}"${tag === 'button' ? ` data-a="lesson:${l.id}" aria-label="Lesson ${l.n}, ${esc(l.title)}${p ? ', passed' : nx ? ', up next' : ''}"` : ''}>${art(l.stage)}${p ? '' : `<b>${l.n}</b>`}</${tag}>`; };

/* ---------- speech ---------- */
let voices = [], tts = null, told = false;
const synth = window.speechSynthesis;
const loadVoices = () => { voices = (synth?.getVoices() || []).filter(v => /^es\b/i.test(v.lang)); };
if (synth) { loadVoices(); try { synth.addEventListener('voiceschanged', loadVoices); } catch (e) {} }
const LAT = /es[-_](MX|US|419|CO|AR|CL|PE)/i;
const ranked = () => { const lat = S.set.voice === 'es-MX'; return [...voices].sort((a, b) => sc(b) - sc(a)); function sc(v) { return (LAT.test(v.lang) === lat ? 4 : 0) + (/natural|premium|enhanced|google|online/i.test(v.name) ? 2 : 0) + (v.localService ? 0 : 1); } };
/* '' = the app's own recorded voice, the same on every device (S.set.speaker). Otherwise a voice only this device has: 'dev:<voiceURI>', or 'claude:<voice>'. */
const VKEY = 'spanish_zero_voice2'; let chosen = ''; try { chosen = localStorage.getItem(VKEY) || ''; } catch (e) {}
const CLAUDE_VOICES = ['buttery', 'airy', 'glassy', 'rounded'];
const place = l => { const c = (l.split(/[-_]/).find((x, i) => i && /^([A-Z]{2}|419)$/i.test(x)) || '').toUpperCase(); if (!c) return 'Spanish'; try { return new Intl.DisplayNames(['en'], { type: 'region' }).of(c); } catch (e) { return c; } };
const cast = who => { const r = ranked(), mine = voices.find(v => 'dev:' + v.voiceURI === chosen), a = mine || r[0]; if (who !== 'B') return [a, 1]; const b = r.find(v => v !== a && (!mine || v.lang === a.lang)); return [b || a, b ? 1 : .8]; };
const clean = s => s.replace(/\*\*/g, '').replace(/\([^)]*\)/g, '').replace(/(\p{L})-(?=\p{L})/gu, '$1').replace(/\s*\/\s*/g, ', ').replace(/_+/g, ' ').replace(/^(\p{Lu}{2,}|\p{Ll}+\p{Lu}{2,})\p{L}*$/u, m => m.toLowerCase()).trim();
const noVoice = () => { if (!told) { told = true; toast('No Spanish voice is available on this device, so audio is off.'); } return false; };
let seq = 0;
/* ---------- recorded voices: audio/index.json lists the clips, audio/*.mp3 holds one group of clips each ---------- */
const SPEAKERS = { dora: ['Dora', 'Woman'], alex: ['Alex', 'Man'] }, other = s => s === 'dora' ? 'alex' : 'dora';
const au = new Audio(), packs = new Map(), where = new Map(); let auStop = null, idx = null;
try { au.preservesPitch = au.webkitPreservesPitch = true; if (navigator.mediaSession && window.MediaMetadata) navigator.mediaSession.metadata = new MediaMetadata({ title: 'Spanish from zero', artist: 'Omighty AI' }); } catch (e) {}
const idxReady = fetch('audio/index.json').then(r => { if (!r.ok) throw r.status; return r.json(); }).then(d => { for (const g in d.groups) { let n = 0; for (const [t, two] of d.groups[g]) { where.set(t, [g, n, two]); n += 1 + two; } } idx = d; }).catch(() => {});
const recorded = () => !!idx && !chosen;
const pack = (who, g) => { const k = who + '/' + g; if (!packs.has(k)) { const p = fetch('audio/' + idx.files[who][g][0]).then(r => { if (!r.ok) throw r.status; return r.arrayBuffer(); }); packs.set(k, p); p.catch(() => packs.delete(k)); } return packs.get(k); };
/* some categories, such as the taco truck, are spoken with a Latin American accent whatever the main setting is */
const here = () => { const at = h => (h?.match(/^#topic-(.+)/) || [])[1]; return $('#sheet').open ? '' : pl?.on ? at(pl.from) : run ? cur()?.id?.split(':')[1] : card ? card.list[card.i]?.topic : at(location.hash); };
const accent = () => S.set.lat && topic(here())?.lat ? 'es-MX' : S.set.voice;
const clip = async (text, who) => {
  const w = where.get(text); if (!w) return null; const [g, n, two] = w, i = n + (two && accent() === 'es-MX' ? 1 : 0);
  for (const s of [who, other(who)]) { const lens = idx.files[s][g][1]; if (!lens[i]) continue; try { const b = await pack(s, g), all = lens.reduce((x, y) => x + y, 0), at = b.byteLength - all + lens.slice(0, i).reduce((x, y) => x + y, 0); /* counted from the end: storage can add an information tag in front of the audio */ return new Blob([b.slice(at, at + lens[i])], { type: 'audio/mpeg' }); } catch (e) {} }
  return null;
};
/* ---------- updates of the installed web app: look for one at every return to the app, and reload once nothing is in progress ---------- */
const swc = () => { try { return window.caches && navigator.serviceWorker || null; } catch (e) { return null; } };
let newer = false;
const applyUpdate = () => { if (newer && !run && !card && !pl?.on && !$('#sheet').open) { newer = false; push(); location.reload(); } };
if (swc()) {
  let had = !!swc().controller; swc().addEventListener('controllerchange', () => { if (!had) { had = true; return; } newer = true; applyUpdate(); if (newer) toast('An update is ready. It loads when you finish here.'); });
  document.addEventListener('visibilitychange', () => { if (document.hidden) return; applyUpdate(); swc().getRegistration().then(g => g?.update()).catch(() => {}); });
}
const packMB = () => Math.round(Object.values(idx.files[S.set.speaker]).reduce((n, f) => n + f[1].reduce((x, y) => x + y, 0), 0) / 1e6);
/* tells Settings whether this device already holds every recording for the current voice */
const audioSaved = async () => { await idxReady; if (!idx || !$('#dl')) return; const have = new Set((await (await caches.open('spanish-audio')).keys()).map(r => r.url.split('/').pop())), l = $('#dlline'), b = $('#dl'); if (b && !b.disabled && Object.values(idx.files[S.set.speaker]).every(f => have.has(f[0]))) { l.textContent = `${SPEAKERS[S.set.speaker][0]}'s audio is saved, so it works offline.`; b.textContent = 'Saved'; b.disabled = true; } };
const speaker = who => who === 'B' ? other(S.set.speaker) : S.set.speaker;
const fetchFor = texts => { if (!recorded()) return; const seen = new Set(); for (const [t, who] of texts) { const w = where.get(clean(t)); if (w) seen.add(speaker(who) + '/' + w[0]); } [...seen].slice(0, 4).forEach(k => pack(...k.split('/')).catch(() => {})); };
/* iPhones only let a sound start later if this same player was started by a tap */
const wake = () => { removeEventListener('click', wake, true); if (auStop) return; au.src = 'data:audio/wav;base64,UklGRiQAAABXQVZFZm10IBAAAAABAAEARKwAAIhYAQACABAAZGF0YQAAAAA='; au.play()?.catch(() => {}); };
addEventListener('click', wake, true);
const playClip = (blob, rate) => new Promise(done => {
  const url = URL.createObjectURL(blob), end = ok => { if (auStop !== end) return; auStop = null; au.onended = au.onerror = null; au.pause(); setTimeout(() => URL.revokeObjectURL(url), 5000); /* the player may still be opening it */ done(ok); };
  auStop = end; au.src = url; au.defaultPlaybackRate = au.playbackRate = rate; au.onended = () => end(true); au.onerror = () => end(false); au.play().catch(() => end(false));
});
/* ---------- answer chimes, made in code and played through the same player as the voice, so they are heard wherever the voice is ---------- */
const bell = (notes, len, vol) => { /* notes: [start in seconds, pitch in Hz, how fast it fades, softness of the overtones] */
  const sr = 24000, n = Math.round(len * sr), x = new Float32Array(n);
  for (const [at, hz, fade, over] of notes) for (let i = Math.round(at * sr); i < n; i++) { const t = i / sr - at, w = 2 * Math.PI * hz * t; x[i] += Math.min(1, t / .006) * (Math.sin(w) * Math.exp(-t * fade) + over * Math.sin(2 * w) * Math.exp(-t * fade * 1.8) + over * .5 * Math.sin(3 * w) * Math.exp(-t * fade * 3)); }
  const top = x.reduce((m, v) => Math.max(m, Math.abs(v)), 0), b = new DataView(new ArrayBuffer(44 + n * 2)), s = (o, t) => [...t].forEach((c, i) => b.setUint8(o + i, c.charCodeAt(0)));
  s(0, 'RIFF'); b.setUint32(4, 36 + n * 2, true); s(8, 'WAVEfmt '); b.setUint32(16, 16, true); b.setUint16(20, 1, true); b.setUint16(22, 1, true); b.setUint32(24, sr, true); b.setUint32(28, sr * 2, true); b.setUint16(32, 2, true); b.setUint16(34, 16, true); s(36, 'data'); b.setUint32(40, n * 2, true);
  for (let i = 0; i < n; i++) b.setInt16(44 + i * 2, x[i] / top * vol * Math.min(1, (n - i) / 1200) * 32767, true);
  return new Blob([b], { type: 'audio/wav' });
};
const CHIME = { right: bell([[0, 783.99, 7, .3], [.11, 1174.66, 6, .3]], .62, .34), wrong: bell([[0, 329.63, 9, .22], [.14, 261.63, 8, .22]], .55, .4) };
/* resolves true if nothing else has started playing meanwhile */
const chime = ok => { if (!S.set.chime) return Promise.resolve(true); hush(); const my = seq; return playClip(CHIME[ok ? 'right' : 'wrong'], 1).then(() => my === seq); };
const useClaude = () => !synth || (synth.getVoices().length > 0 && !voices.length) || (!!tts && chosen.startsWith('claude:'));
const say = (text, { slow = false, who = 'A' } = {}) => new Promise(done => {
  text = clean(text); const my = ++seq, rate = S.set.rate * (slow ? .7 : 1);
  const viaClaude = () => {
    if (!tts) return done(noVoice());
    const o = { rate: Math.max(.7, Math.min(1.5, rate)) }, c = CLAUDE_VOICES.indexOf(chosen.slice(7));
    if (chosen.startsWith('claude:') && c >= 0) o.voice = CLAUDE_VOICES[who === 'B' ? (c + 1) % 4 : c];
    tts.speak(text, { ...o, language: S.set.voice }).catch(e => { if (e?.code === 'invalid_argument') return tts.speak(text, o); throw e; }).then(() => done(true), () => done(false));
  };
  const viaDevice = () => {
  if (useClaude()) return viaClaude();
  const u = new SpeechSynthesisUtterance(text), [v, pitch] = cast(who);
  u.lang = v ? v.lang : S.set.voice; if (v) u.voice = v; u.rate = rate; u.pitch = pitch;
  u.onend = () => done(true); u.onerror = e => /cancel|interrupt/.test(e.error) || my !== seq ? done(false) : viaClaude();
  say.u = u; /* keep a reference, or some browsers drop the end event */ synth.speak(u);
  };
  synth?.cancel(); auStop?.(false);
  if (chosen) return viaDevice();
  idxReady.then(() => idx ? clip(text, speaker(who)) : null).then(b => { if (my !== seq) return done(false); if (b) playClip(b, rate).then(done); else viaDevice(); });
});
const hush = () => { seq++; auStop?.(false); try { synth?.cancel(); tts?.stop()?.catch?.(() => {}); } catch (e) {} };
/* Voice menu: opened by press and hold, right-click, or the Settings row */
let menuText = '';
const voiceMenu = text => {
  if (pl?.on) { pausePl(); pl.back = true; }
  menuText = text || 'Hola, me llamo Lucía. ¿Cómo estás?';
  const lat = S.set.voice === 'es-MX', row = (id, name, sub, on) => `<button class="vrow" role="radio" aria-checked="${on}" data-a="voice:${esc(id)}"><span><b>${esc(name)}</b><small>${esc(sub)}</small></span>${ic('check')}</button>`;
  const dev = ranked(), short = v => v.name.replace(/^(Microsoft|Google|Apple)\s+/i, '').replace(/\s+(Online|Desktop|\(Natural\)).*$/i, '').replace(/\s+-\s+.*$/, '').replace(/\s*\(.*$/, '').replace(/^espa.ol.*/i, 'Google') || v.name;
  $('#sheet').innerHTML = `<div class="grab"></div><div class="row sp" style="flex-wrap:nowrap"><h2 id="sheet-t">Voice and accent</h2><button class="x" data-a="shut" aria-label="Close">${ic('x')}</button></div><p class="m sm" lang="es" style="margin:2px 0 14px">${esc(menuText.length > 70 ? menuText.slice(0, 70) + '…' : menuText)}</p>
  <div class="seg" role="group" aria-label="Speed">${[[.7, 'Slow'], [.9, 'Relaxed'], [1, 'Normal']].map(([v, n]) => `<button aria-pressed="${S.set.rate === v}" data-a="pace:${v}">${n}</button>`).join('')}</div>
  <div role="radiogroup" aria-label="Voice"><h3>Voice, the same on all your devices</h3><div class="group">${Object.entries(SPEAKERS).map(([k, [n, d]]) => row('app:' + k, n, d, !chosen && S.set.speaker === k)).join('')}</div></div>
  <div role="radiogroup" aria-label="Accent"><h3>Accent</h3><div class="group">${row('es-ES', 'Spain', 'c and z sound like th', !lat)}${row('es-MX', 'Latin America', 'c and z sound like s', lat)}</div></div>
  ${dev.length || tts ? `<details class="others" ${chosen ? 'open' : ''}><summary><span></span><span>Other voices, on this device only</span></summary><div role="radiogroup" aria-label="Other voices">${dev.length ? `<div class="group">${dev.map(v => row('dev:' + v.voiceURI, place(v.lang), short(v), chosen === 'dev:' + v.voiceURI)).join('')}</div>` : ''}${tts ? `<h3>Claude voices</h3><div class="group">${CLAUDE_VOICES.map(v => row('claude:' + v, v[0].toUpperCase() + v.slice(1), 'Follows the accent above where Claude has it', chosen === 'claude:' + v)).join('')}</div>` : ''}</div></details>` : ''}`;
  const d = $('#sheet'); if (!d.open) { d.showModal(); d.scrollTop = 0; }
};
const voiceName = () => { const v = voices.find(v => 'dev:' + v.voiceURI === chosen); return v ? `${place(v.lang)}, ${v.name}` : chosen.startsWith('claude:') ? `Claude ${chosen.slice(7)}, ${S.set.voice === 'es-MX' ? 'Latin America' : 'Spain'}` : `${SPEAKERS[S.set.speaker][0]}, ${S.set.voice === 'es-MX' ? 'Latin America' : 'Spain'}`; };
const sayBtn = (es, who = '') => `<button class="say" data-a="say" data-t="${esc(es)}" data-w="${who}" aria-label="Hear: ${esc(es)}" title="Hold or right-click to change the voice">${ic('say')}</button>`;

/* ---------- floating player ----------
   Plays a list of lines (a conversation, phrases, words, lesson examples) and keeps going while you browse. */
let pl = null, plRuns = 0;
const plSet = { loop: false, gap: false };
const wait = ms => new Promise(z => setTimeout(z, ms));
const quiet = x => 1200 + x.es.length * 80;
const rowsPl = () => { if (!pl || pl.from !== location.hash) return []; const q = $$('[data-q]').find(x => x.dataset.q === pl.name); return q ? $$('.ex', q) : []; };
const openPl = o => { hush(); pl = { i: 0, on: false, done: false, more: false, ...o }; $('#player').hidden = false; $('#player').classList.remove('out'); document.body.classList.add('playing'); playPl(0); };
const pausePl = () => { pl.on = false; pl.tok = null; hush(); drawPl(); };
const closePl = () => { if (!pl) return; pl = null; hush(); document.body.classList.remove('playing'); drawPl(); const b = $('#player'); b.classList.add('out'); setTimeout(() => { if (!pl) b.hidden = true; }, 240); };
const failPl = why => { if (!pl) return; pl.on = false; pl.tok = null; drawPl(); if (why === 'rate_limited') toast('The Claude voice needs a short break. Try again soon, or pick a device voice.'); else if (why === 'not_granted') toast('Reading aloud is turned off for this app. You can turn it back on in its Permissions menu.'); else if (why && why !== 'stopped') toast('The audio stopped. Press play to try again.'); };
const playPl = async from => {
  const p = pl, my = p.tok = {}, live = () => pl === p && p.tok === my; hush();
  p.i = from; p.on = true; p.done = false; p.n = ++plRuns; drawPl(true);
  if (!chosen) { await idxReady; if (!live()) return; fetchFor(p.items.map(x => [x.es, x.who])); }
  while (live()) {
    const x = p.items[p.i];
    if (!x) { if (plSet.loop) { p.i = 0; await wait(700); continue; } p.i = p.items.length - 1; p.on = false; p.done = true; p.tok = null; return drawPl(); }
    drawPl(true);
    if (p.mute && x.who === 'B') { await wait(quiet(x)); if (live()) p.i++; continue; }
    if (!recorded() && useClaude() && tts) {
      /* hand Claude's voice up to 20 lines at once, so it does not pause to load between them */
      const base = p.i, part = []; while (part.length < 20 && p.items[base + part.length] && !(p.mute && p.items[base + part.length].who === 'B')) part.push(p.items[base + part.length]);
      const c = Math.max(0, CLAUDE_VOICES.indexOf(chosen.slice(7)));
      const lines = part.map((l, k) => ({ text: clean(l.es), id: `${p.n}:${base + k}`, language: S.set.voice, rate: Math.max(.7, Math.min(1.5, S.set.rate)), gapBeforeMs: plSet.gap ? Math.min(2000, quiet(part[k - 1] || l)) : 300, ...(l.who || chosen ? { voice: CLAUDE_VOICES[l.who === 'B' ? (c + 1) % 4 : c] } : {}) }));
      let err; try { await tts.speak(lines); } catch (e) { err = e?.code || 'unavailable'; }
      if (!live()) return; if (err) return failPl(err);
      p.i = base + part.length; if (plSet.gap) await wait(quiet(part[part.length - 1]));
    } else {
      const ok = await say(x.es, { who: x.who || 'A' });
      if (!live()) return; if (!ok) return failPl();
      await wait(plSet.gap ? quiet(x) : 350); if (live()) p.i++;
    }
  }
};
addEventListener('click', e => { if (pl?.more && !e.target.closest('#player,#sheet')) { pl.more = false; drawPl(); } });
const drawPl = follow => {
  $$('.ex.on').forEach(e => e.classList.remove('on'));
  $$('[data-a=play]').forEach(b => { const q = b.closest('[data-q]'), on = !!pl?.on && pl.from === location.hash && q?.dataset.q === pl.name; if (b.dataset.on === String(on)) return; b.dataset.on = on; b.dataset.l ??= $('span', b).textContent; $('.i', b).outerHTML = ic(on ? 'pause' : 'play'); $('span', b).textContent = on ? 'Pause' : b.dataset.l; });
  if (!pl) return;
  const x = pl.items[pl.i], n = pl.items.length, turn = pl.on && pl.mute && x.who === 'B', bar = $('#player');
  bar.classList.toggle('paused', !pl.on);
  $('#pl-name').textContent = pl.name; $('#pl-sub').textContent = pl.done ? 'Finished' : `${pl.i + 1}/${n} · ${turn ? 'Your turn' : pl.on ? pl.mute && x.who === 'B' ? '' : x.es : 'Paused'}`;
  const tg = $('#pl-toggle'), st = pl.on ? 'pause' : 'play'; if (tg.dataset.s !== st) { tg.dataset.s = st; tg.innerHTML = ic(st); tg.setAttribute('aria-label', pl.on ? 'Pause' : 'Play'); }
  $('#pl-fill').style.width = (pl.done ? 100 : pl.i / n * 100) + '%'; $('#pl-rate').textContent = S.set.rate + '×'; $('#pl-rate').setAttribute('aria-expanded', pl.more);
  $('#pl-more').hidden = !pl.more; $$('#pl-more [data-a^=plpace]').forEach(b => b.setAttribute('aria-pressed', +b.dataset.a.split(':')[1] === S.set.rate)); for (const k in plSet) $('#pl-' + k).setAttribute('aria-checked', plSet[k]); $('#pl-voice').textContent = voiceName();
  const row = rowsPl()[pl.i];
  if (row && !pl.done) { row.classList.add('on'); if (follow && pl.on && row.offsetParent) { const b = row.getBoundingClientRect(); if ((b.bottom > innerHeight - 170 && b.top < innerHeight + 260) || (b.top < 70 && b.bottom > -260)) row.scrollIntoView({ block: 'center', behavior: matchMedia('(prefers-reduced-motion:reduce)').matches ? 'auto' : 'smooth' }); } }
};
{ const sw = (k, l, d) => `<div class="plo"><label for="pl-${k}">${l}<small>${d}</small></label><button class="sw" id="pl-${k}" role="switch" aria-checked="false" data-a="plopt:${k}"></button></div>`, b = (k, i, l) => `<button class="plb" data-a="pl:${k}" aria-label="${l}">${ic(i)}</button>`;
  $('#player').innerHTML = `<div id="pl-more" hidden><div class="seg" role="group" aria-label="Speed">${[[.7, 'Slow'], [.9, 'Relaxed'], [1, 'Normal']].map(([v, n]) => `<button data-a="plpace:${v}">${n}</button>`).join('')}</div>${sw('gap', 'Time to repeat', 'A pause after each line to say it yourself')}${sw('loop', 'Repeat', 'Start again at the end')}<button class="plo" data-a="pl:voice"><span>Voice and accent<small id="pl-voice"></small></span>${ic('go')}</button></div>
  <div class="plm"><button id="pl-toggle" data-a="pl:toggle"></button><button class="pli" data-a="pl:here" title="Go to this line"><b id="pl-name"></b><span><i class="wave" aria-hidden="true"><i></i><i></i><i></i></i><span id="pl-sub"></span></span></button>${b('prev', 'prev', 'Previous line')}${b('next', 'next', 'Next line')}<button class="plb" id="pl-rate" data-a="pl:more" aria-label="Speed, repeat and voice"></button>${b('close', 'x', 'Close player')}</div><div class="plp"><i id="pl-fill"></i></div>`; }

/* ---------- text format ---------- */
const inl = s => esc(s).replace(/\{([^}]+)\}/g, (_, t) => `<i class="es" lang="es" data-a="say">${t}</i>`).replace(/\*\*(.+?)\*\*/g, '<b>$1</b>');
const rows = (r) => {
  const cells = r.map(l => l.replace(/^\|\s?/, '').split('|').map(c => c.trim())), n = Math.max(...cells.map(c => c.length));
  const h = cells[0], blank = h.every(c => !c), head = !blank && !h.some(c => c.includes('{'));
  const tr = (c, t) => `<tr>${Array.from({ length: n }, (_, i) => `<${t}>${inl(c[i] || '')}</${t}>`).join('')}</tr>`;
  return `<div class="scroll"><table>${head ? `<thead>${tr(h, 'th')}</thead>` : ''}<tbody>${cells.slice(head || blank ? 1 : 0).map(c => tr(c, 'td')).join('')}</tbody></table></div>`;
};
const exRow = (p, who = '') => `<div class="ex ${who}">${sayBtn(p.es, who)}<div class="${who ? 'bub' : ''}"><b lang="es">${esc(p.es)}</b><small>${esc(p.en)}</small></div></div>`;
const CALL = { why: 'Why this matters', tip: 'Tip', warn: 'Watch out' };
const fmt = (body, id) => {
  const ls = lines(body), out = []; let i = 0, sec = null;
  const end = () => { if (sec) out.push(fold(...sec, out.splice(sec.at).join(''), true, 'plain')); sec = null; };
  const run = re => { const a = []; while (i < ls.length && re.test(ls[i])) a.push(ls[i++]); return a; };
  while (i < ls.length) {
    const l = ls[i];
    if (l.startsWith('## ')) { end(); if (id) { sec = [`${id}:s${i}`, inl(l.slice(3)), '']; sec.at = out.length; } else out.push(`<h2>${inl(l.slice(3))}</h2>`); out.push(FIGS[id + ':' + l.slice(3)] || ''); i++; }
    else if (l[0] === '|') { let r = run(/^\|/); /* a repeated header row starts a second table */ const k = r.findIndex((x, j) => j && /^\| Person \|/.test(x)); out.push(k > 0 ? rows(r.slice(0, k)) + rows(r.slice(k)) : rows(r)); }
    else if (l.startsWith('- ')) out.push(`<ul>${run(/^- /).map(x => `<li>${inl(x.slice(2))}</li>`).join('')}</ul>`);
    else if (l.startsWith('> ')) out.push(`<div class="exs">${run(/^> /).map(x => exRow(pair(x.slice(2)))).join('')}</div>`);
    else if (/^[AB]: /.test(l)) out.push(talk(run(/^[AB]: /).map(x => ({ who: x[0], ...pair(x.slice(3)) }))));
    else if (l[0] === '!') { const [, k, t] = l.match(/^!(\w+) (.*)/); out.push(`<div class="call ${k}"><b class="k">${CALL[k]}</b>${inl(t)}</div>`); i++; }
    else { out.push(`<p>${inl(l)}</p>`); i++; }
  }
  end(); return out.join('');
};
/* sections that fold down to their heading; what was opened or closed is remembered on this device */
let folds = {}; try { folds = JSON.parse(localStorage.spanish_zero_folds || '{}'); } catch (e) {}
const fold = (key, head, sub, body, open, cls = '') => `<details class="fold ${cls}" data-f="${esc(key)}" ${open ? 'data-o' : ''} ${folds[key] ?? open ? 'open' : ''}><summary><h2>${head}</h2>${sub ? `<small>${sub}</small>` : ''}</summary><div>${body}</div></details>`;
const unfold = e => { for (let d = e?.closest('details'); d; d = d.parentElement.closest('details')) d.open = true; };
document.addEventListener('toggle', ev => { const d = ev.target, k = d.dataset?.f; if (!k || !!(folds[k] ?? 'o' in d.dataset) === d.open) return; folds[k] = d.open ? 1 : 0; try { localStorage.spanish_zero_folds = JSON.stringify(folds); } catch (e) {} }, true);
document.addEventListener('click', ev => { if (ev.target.closest?.('summary [data-a]')) ev.preventDefault(); }); /* a blue word in a heading speaks without folding the section */
const playBtn = label => `<button class="b alt" data-a="play">${ic('play')}<span>${label}</span></button>`;
const talk = (t, name = 'Conversation') => `<div class="talk exs" data-q="${esc(name)}"><div class="row" style="margin-bottom:10px">${playBtn('Play conversation')}<button class="b alt" data-a="role" aria-pressed="false">Hide B and answer aloud</button></div>${t.map(x => exRow(x, x.who)).join('')}</div>`;

/* ---------- exercises ---------- */
const find = id => {
  const [k, a, b, c] = id.split(':');
  if (k === 'w') return topic(a)?.words.find(w => w.id === id);
  if (k === 'p') return topic(a)?.phrases.find(p => p.id === id);
  if (k === 'a') return topic(a)?.qa.find(q => q.id === id);
  if (k === 'q') { const q = lesson(a)?.check[+b]; return q && { ...q, es: q.accept ? q.accept[0] : q.opts[0], en: q.prompt.replace(/[{}]/g, '') }; }
  if (k === 'v') { const v = window.VERBS.find(v => v.inf === a); return v && TENSES[b] && PERSONS[+c] ? { id, inf: a, tense: b, person: +c, es: conj(a, b)[+c], en: `${PERSONS[+c]}: ${a}, ${TENSES[b].toLowerCase()}` } : null; }
};
const others = (w, key, n) => {
  const pool = topic(w.topic).words.filter(x => x.id !== w.id && x.en !== w.en), art = /^(el|la|los|las) /;
  const same = shuf(pool.filter(x => art.test(x.es) === art.test(w.es))), rest = shuf(pool.filter(x => !same.includes(x)));
  return [...new Set([...same, ...rest].map(x => x[key]))].filter(x => x !== w[key]).slice(0, n);
};
const mc = (o, right, wrong) => { const opts = shuf([right, ...wrong]); return { kind: 'mc', opts, ans: opts.indexOf(right), sol: right, ...o }; };
const make = {
  read: w => mc({ id: w.id, skill: 'vocab', ask: 'What does this mean?', q: w.first, lang: 'es', audio: w.first, es: w.es, en: w.en }, w.en, others(w, 'en', 3)),
  recall: w => mc({ id: w.id, skill: 'vocab', ask: 'How do you say this in Spanish?', q: w.en, after: w.first, optEs: true, es: w.es, en: w.en }, w.first, others(w, 'first', 3)),
  hear: w => mc({ id: w.id, skill: 'listen', ask: 'Listen and choose the meaning', listen: w.first || w.es, es: w.es, en: w.en }, w.en, w.first ? others(w, 'en', 3) : pick(topic(w.topic).phrases.filter(p => p.id !== w.id).map(p => p.en), 3)),
  reply: q => mc({ id: q.id, skill: 'listen', ask: 'You hear this. What do you say?', listen: q.es, optEs: true, after: q.reply, es: q.es, en: `${q.en} ${q.replyEn}` }, q.reply, q.no),
  dictate: w => ({ kind: 'type', id: w.id, skill: 'listen', ask: 'Listen and type what you hear', listen: w.first, accept: w.es.split(' / '), sol: w.es, es: w.es, en: w.en }),
  type: w => ({ kind: 'type', id: w.id, skill: 'vocab', ask: 'Type this in Spanish', q: w.en, accept: w.es.split(' / '), sol: w.es, after: w.first, es: w.es, en: w.en }),
  build: p => { const t = p.es.replace(/[¿?¡!.,:]/g, '').split(' '); t[0] = t[0][0].toLowerCase() + t[0].slice(1);
    const extra = pick([...new Set(topic(p.topic).phrases.filter(x => x.id !== p.id).flatMap(x => x.es.replace(/[¿?¡!.,:]/g, '').toLowerCase().split(' ')))].filter(x => !t.includes(x)), 2);
    return { kind: 'build', id: p.id, skill: 'phrases', ask: 'Build the sentence', q: p.en, toks: shuf([...t, ...extra]), target: t.join(' '), sol: p.es, after: p.es, es: p.es, en: p.en }; },
  check: q => { const b = { id: q.id, skill: 'grammar', why: q.why, rich: true };
    if (q.type === '~') return { ...b, kind: 'type', ask: 'Type your answer', q: q.prompt, accept: q.accept, sol: q.accept[0], after: q.accept[0] };
    if (q.type === '&') return mc({ ...b, ask: 'Listen and choose the meaning', listen: q.prompt, es: q.prompt }, q.opts[0], q.opts.slice(1));
    return mc({ ...b, ask: 'Choose the best answer', q: q.prompt }, q.opts[0], q.opts.slice(1)); },
  verb: (v, choose) => { const f = conj(v.inf, v.tense), en = VERBS.find(x => x.inf === v.inf).en, b = { id: `v:${v.inf}:${v.tense}:${v.person}`, skill: 'verbs', ask: TENSES[v.tense], q: `${PERSONS[v.person]} ___  (${v.inf})`, sub: en, after: f[v.person], sol: f[v.person], es: f[v.person], en: `${PERSONS[v.person]}: ${v.inf}, ${en}` };
    if (!choose) return { ...b, kind: 'type', accept: [f[v.person]], strict: f };
    let w = [...new Set(f)].filter(x => x !== f[v.person]); if (w.length < 3) w = [...new Set([...w, ...conj(v.inf, v.tense === 'pres' ? 'pret' : 'pres')])].filter(x => x !== f[v.person]); return mc({ ...b, optEs: true }, f[v.person], pick(w, 3)); }
};
const wordEx = w => { const b = S.items[w.id]?.[0] || 0; return make[one(b === 0 ? ['read', 'read', 'recall', 'hear'] : b === 1 ? ['recall', 'hear', 'type'] : ['type', 'type', 'dictate', 'recall'])](w); };
const phraseEx = p => p.es.split(' ').length < 3 ? make.hear(p) : make[one(['build', 'build', 'hear'])](p);
const fromId = id => { const x = find(id), k = id[0]; return k === 'w' ? wordEx(x) : k === 'p' ? phraseEx(x) : k === 'a' ? make.reply(x) : k === 'q' ? make.check(x) : make.verb(x); };
/* New and weak items come first, so repeating a set covers the whole category. */
const weakFirst = a => shuf(a).sort((x, y) => (S.items[x.id]?.[0] ?? -.5) - (S.items[y.id]?.[0] ?? -.5));
const persons = () => S.set.vos ? [0, 1, 2, 3, 4, 5] : [0, 1, 2, 3, 5];

const norm = s => s.toLowerCase().normalize('NFC').replace(/[¿?¡!.,;:"“”'’()]/g, ' ').replace(/\s+/g, ' ').trim();
const flat = s => norm(s).normalize('NFD').replace(/[\u0300-\u036f]/g, '');
const ART = /^(el|la|los|las|un|una) /, WHO = /^(yo|tu|tú|el|él|ella|usted|nosotros|nosotras|vosotros|vosotras|ellos|ellas|ustedes) /;
const judge = (x, raw) => {
  let a = norm(raw); if (!a) return null;
  if (x.strict) a = a.replace(WHO, '');
  const acc = x.accept.map(norm);
  if (acc.includes(a)) return { ok: true };
  if (x.strict?.some(f => f !== x.accept[0] && f === a)) return { ok: false };
  const hit = acc.find(c => flat(c) === flat(a));
  if (hit) return { ok: true, note: 'Correct, but watch the accents.' };
  if (acc.some(c => ART.test(c) && flat(c.replace(ART, '')) === flat(a))) return { ok: true, note: 'Correct. Try to remember the article too.' };
  if (acc.some(c => ART.test(c) && ART.test(a) && flat(c.replace(ART, '')) === flat(a.replace(ART, '')))) return { ok: false, note: 'Right word, wrong article.' };
  return { ok: false };
};

/* ---------- a practice run ---------- */
let run = null, card = null, over = false; /* over: a results screen is showing */
const start = (list, o = {}) => {
  if (!list.length) return toast('Nothing to practise here yet.');
  closePl(); hush(); run = { list, i: 0, good: 0, miss: [], done: 0, total: list.length, back: location.hash, ...o };
  if (o.secs) { run.end = Date.now() + o.secs * 1000; run.tick = setInterval(() => { const s = Math.max(0, Math.ceil((run.end - Date.now()) / 1000)), c = $('.clock'); if (c) c.textContent = s + ' s'; if (!s) finish(); }, 250); }
  document.body.classList.add('run'); show();
};
const stop = () => { if (run?.tick) clearInterval(run.tick); run = null; hush(); document.body.classList.remove('run'); };
const cur = () => run.list[run.i];
const show = () => {
  const x = cur(), r = run; if (!x) return finish();
  x.state = r.test ? x.state : null; x.tries = x.tries || []; x.hints = 0;
  title(r.name || 'Practice');
  const bar = r.secs ? `<span class="clock">${Math.max(0, Math.ceil((r.end - Date.now()) / 1000))} s</span><span style="flex:1"></span><b>${plural(r.good, 'point')}</b>` : `<div class="bar" role="progressbar" aria-valuenow="${r.i}" aria-valuemax="${r.list.length}"><i style="width:${r.i / r.list.length * 100}%"></i></div><b class="sm">${r.i + 1} / ${r.list.length}</b>`;
  const dots = r.test ? `<div class="dots">${r.list.map((q, i) => `<button class="${q.given != null ? 'a' : ''} ${i === r.i ? 'cur' : ''}" data-a="jump:${i}" aria-label="Question ${i + 1}${q.given != null ? ', answered' : ''}">${i + 1}</button>`).join('')}</div>` : '';
  const head = `<div class="askrow"><div class="ask">${esc(x.ask)}</div>${!r.test && !r.secs && hintLeft(x) ? `<button class="b alt hintb" data-a="hint">${ic('bulb')}<span>Hint</span></button>` : ''}</div>` + (x.listen ? `<button class="say bigsay" data-a="listen" aria-label="Play the audio" title="Hold or right-click to change the voice">${ic('say')}</button><div class="row" style="justify-content:center;margin:-10px 0 20px"><button class="b alt" data-a="slow">Slower</button><button class="b alt" data-a="reveal">Show the text</button></div><div class="q" id="heard" lang="es" hidden>${esc(x.listen)}</div>`
    : `<div class="q ${x.q.length > 46 ? 'long' : ''}" ${x.lang ? 'lang="es"' : ''}>${x.rich ? inl(x.q) : esc(x.q)}${x.sub ? `<div class="m" style="font-size:18px;font-weight:500;margin-top:6px">${esc(x.sub)}</div>` : ''}</div>${x.audio ? `<div style="margin:-12px 0 18px">${sayBtn(x.audio)}</div>` : ''}`);
  let body = '';
  if (x.kind === 'mc') body = `<div class="opts ${x.opts.length === 2 ? 'pair' : ''}">${x.opts.map((o, i) => `<button class="opt ${r.test && x.given === i ? 'sel' : ''}" data-a="opt:${i}" ${x.optEs ? 'lang="es"' : ''}><kbd>${i + 1}</kbd><span>${x.rich ? inl(o).replace(/ data-a="say"/g, '') : esc(o)}</span></button>`).join('')}</div>`;
  if (x.kind === 'type') body = `<form id="tf"><input type="text" id="ans" lang="es" aria-label="Your answer in Spanish" autocomplete="off" autocapitalize="off" autocorrect="off" spellcheck="false" value="${r.test ? esc(x.given || '') : ''}"><div class="keys" aria-label="Accent keys">${[...'áéíóúñü¿¡'].map(c => `<button type="button" data-a="key:${c}">${c}</button>`).join('')}</div>${r.test ? '' : `<button class="b full" id="chk">Check</button>`}</form>`;
  if (x.kind === 'build') { x.sel = []; body = `<div class="slot" id="slot" aria-label="Your sentence"></div><div class="row" id="bank">${x.toks.map((t, i) => `<button class="tok" data-a="tok:${i}" lang="es">${esc(t)}</button>`).join('')}</div><button class="b full" style="margin-top:24px" data-a="built">Check</button>`; }
  const nav = r.test ? `<div class="row sp" style="margin-top:22px"><button class="b alt" data-a="jump:${r.i - 1}" ${r.i ? '' : 'disabled'}>Previous</button>${r.i < r.list.length - 1 ? `<button class="b" data-a="jump:${r.i + 1}">Next</button>` : `<button class="b saf" data-a="hand">Finish test</button>`}</div>` : '';
  $('#main').innerHTML = `<div class="sess"><div class="sbar"><button class="x" data-a="quit" aria-label="Leave practice">${ic('x')}</button>${bar}</div>${dots}${head}<div id="hint" aria-live="polite"></div>${body}${nav}<div id="fb" aria-live="polite"></div></div>`;
  scrollTo(0, 0);
  if (x.kind === 'type' && matchMedia('(hover:hover)').matches) $('#ans').focus();
  if (x.listen && !r.test) say(x.listen).then(ok => { if (!ok && told && run === r && cur() === x && $('#heard')) $('#heard').hidden = false; }); else if (x.audio && S.set.auto) say(x.audio);
};
/* ---------- hints: each tap gives a little more, but never the whole answer ---------- */
const letters = s => [...s].filter(c => /\p{L}/u.test(c)).length;
/* the first k letters of each word, with a dash for each letter still hidden */
const partly = (s, k) => s.split(' ').map(w => { let n = 0; return [...w].map(c => /\p{L}/u.test(c) ? n++ < k ? c : '_' : c); });
const hidden = (s, k) => partly(s, k).flat().filter(c => c === '_').length;
/* if they have started typing one of several accepted answers, help with that one */
const aim = x => { const v = norm($('#ans')?.value || ''); return x.goal ||= (v && x.accept.find(a => norm(a).startsWith(v))) || x.accept[0]; };
const target = x => x.target.split(' ');
const hintLeft = x => {
  if (x.kind === 'mc') return x.opts.length - x.hints > 2;
  if (x.kind === 'build') return x.hints < target(x).length - 2;
  const g = x.goal || x.accept[0]; return !x.hints || hidden(g, x.hints + 1) >= Math.max(1, letters(g) * .3);
};
const drawSlot = x => { $$('#bank .tok').forEach((b, k) => b.classList.toggle('used', x.sel.includes(k))); $('#slot').innerHTML = x.sel.map(k => `<button class="tok" data-a="tok:${k}" lang="es" aria-label="Remove ${esc(x.toks[k])}">${esc(x.toks[k])}</button>`).join(''); };
const hint = () => {
  const x = cur(); if (!x || x.state || run.test || run.secs || !hintLeft(x)) return;
  const box = $('#hint');
  if (x.kind === 'mc') { x.hints++; const i = one($$('.opt').map((o, k) => k).filter(k => k !== x.ans && !$$('.opt')[k].disabled)), o = $$('.opt')[i]; o.disabled = true; o.classList.add('gone'); box.innerHTML = `<p class="sr">${esc(x.opts[i])} is not the answer.</p>`; }
  else if (x.kind === 'build') {
    /* keep the words that are right so far, then add the next one */
    const t = target(x); let n = 0; while (n < x.sel.length && x.toks[x.sel[n]] === t[n]) n++;
    if (n >= t.length - 1) { x.sel = x.sel.slice(0, n); drawSlot(x); return toast('Right so far. One more word to go.'); }
    x.hints++; x.sel = x.sel.slice(0, n); x.sel.push(x.toks.findIndex((w, k) => w === t[n] && !x.sel.includes(k))); drawSlot(x); box.innerHTML = `<p class="sr">Next word: ${esc(t[n])}</p>`;
  } else {
    const g = aim(x), n = letters(g); x.hints++;
    box.innerHTML = `<div class="hintbox"><span aria-hidden="true" lang="es">${partly(g, x.hints).map(w => `<span>${w.map(c => c === '_' ? '<i></i>' : `<b>${esc(c)}</b>`).join('')}</span>`).join('')}</span><small>${plural(n, 'letter')}</small><p class="sr">${plural(n, 'letter')}. Starts with ${esc(partly(g, x.hints).map(w => w.filter(c => c !== '_').join('')).join(', '))}.</p></div>`;
  }
  const b = $('.hintb'); if (b) { if (hintLeft(x)) $('span', b).textContent = 'More help'; else { b.disabled = true; $('span', b).textContent = 'No more hints'; } }
};
const answer = (ok, note) => {
  const r = run, x = cur(); if (!r || x.state) return; x.state = ok ? 'r' : 'w';
  const helped = ok && x.hints > 0; if (x.id) grade(x.id, ok, x.skill, helped); else { S.days[day()] = (S.days[day()] || 0) + 1; if (x.skill) S.skills[x.skill] = ((S.skills[x.skill] || '') + +ok).slice(-50); save(); }
  if (ok && !x.again) helped ? r.helped = (r.helped || 0) + 1 : r.good++; if (!ok && !x.again) r.miss.push(x);
  $('.hintb')?.remove(); $$('.opt,.tok,#ans,#chk,[data-a=built]').forEach(e => e.disabled = true);
  const rung = chime(ok);
  if (r.secs) { setTimeout(() => { if (run === r) { r.i++; if (!r.list[r.i]) r.list.push(r.more()); show(); } }, ok ? 260 : 1100); return; }
  if (!ok && !x.again && !r.graded) r.list.push({ ...x, state: null, again: true, ...(x.kind === 'mc' ? (o => ({ opts: o, ans: o.indexOf(x.opts[x.ans]) }))(shuf(x.opts)) : {}) });
  const say1 = x.after || (x.listen ? '' : x.audio);
  const sol = x.rich ? inl(x.sol) : esc(x.sol), en = x.en && !x.q?.includes(x.en) && x.en !== x.sol ? esc(x.en) : '';
  $('#fb').innerHTML = `<div class="fb ${ok ? 'r' : ''}"><h3>${ok ? one(['¡Muy bien!', '¡Correcto!', '¡Eso es!', '¡Perfecto!']) : x.kind === 'build' ? 'Compare with the model' : 'Not quite'}</h3>${note ? `<p>${esc(note)}</p>` : ''}${!ok || x.listen || note || x.kind === 'build' ? `<div class="row" style="flex-wrap:nowrap;margin-bottom:8px">${say1 || x.listen ? sayBtn(say1 || x.listen) : ''}<div>${x.listen && x.kind === 'mc' ? `<b lang="es">${esc(x.listen)}</b><br>` : ''}<b>${sol}</b>${en ? `<br>${en}` : ''}</div></div>` : ''}${x.why ? `<p>${inl(x.why)}</p>` : ''}${helped ? '<p class="m sm">You used a hint, so it does not count as right first time.</p>' : ''}<button class="b full" data-a="next">Continue</button></div>`;
  const n = $('[data-a=next]'); n.focus({ preventScroll: true }); n.scrollIntoView({ block: 'nearest' });
  if (say1 && S.set.auto) rung.then(go => { if (go && run === r && cur() === x) say(say1); });
};
const finish = () => {
  const r = run; if (!r) return; clearInterval(r.tick); hush();
  if (r.test) { r.miss = []; r.good = 0; r.list.forEach(x => { const ok = x.given != null && (x.kind === 'mc' ? x.given === x.ans : !!judge(x, x.given)?.ok); grade(x.id, ok, x.skill); ok ? r.good++ : r.miss.push(x); }); }
  const n = r.secs ? r.good + r.miss.length : r.total, p = pct(r.good, n);
  let head = p >= 80 ? '¡Excelente!' : p >= 60 ? '¡Buen trabajo!' : 'Keep going', sub = `${r.good} of ${n} right first time.`, stage = 2, extra = '';
  if (r.lesson) { const l = r.lesson, was = passed(l); S.lessons[l.id] = Math.max(S.lessons[l.id] || 0, r.good); save(); stage = l.stage; const ok = r.good >= 6; head = ok ? 'Lesson passed' : 'Almost there'; sub = ok ? `${r.good} of 8. ${was ? 'The tile on your wall stays glazed.' : 'A new tile is glazed on your wall.'}` : `${r.good} of 8. You need 6 to pass. Read the parts you missed and try again.`; const nx = nextLesson(); extra = ok ? (nx ? `<button class="b saf" data-a="lesson:${nx.id}">Next: ${esc(nx.title)}</button>` : '') : `<button class="b saf" data-a="lesson:${l.id}">Back to the lesson</button>`; if (ok && l.topics[0]) extra += `<button class="b alt" data-a="topic:${l.topics[0]}">Practise ${esc(topic(l.topics[0]).title.toLowerCase())}</button>`; }
  if (r.helped) sub = sub.replace(/^(\d+ of \d+[^.]*\.)/, `$1 ${r.helped} more with a hint.`);
  if (r.test) { const best = Math.max(S.tests[r.test] || 0, p); S.tests[r.test] = best; save(); stage = r.test; head = p >= 80 ? `Stage ${r.test} passed` : 'Not passed yet'; sub = `${p}%. ${p >= 80 ? 'You are ready to move on.' : 'You need 80%. The questions you missed are in your review.'}`; }
  if (r.drill) { const old = S.drills[r.drill] || 0; S.drills[r.drill] = Math.max(old, r.good); save(); head = r.good > old ? 'New best' : 'Time!'; sub = `${plural(r.good, 'point')} in 60 seconds. Your best is ${S.drills[r.drill]}.`; }
  const again = r.again, back = r.back, miss = r.miss; stop(); over = true; title(head); after = { again, back };
  $('#main').innerHTML = `<div class="sess"><div class="res">${p >= 60 || r.drill ? bunting() : ''}<div class="tile ${p >= 60 || r.drill ? '' : 'raw'}">${art(stage)}</div><h2>${esc(head)}</h2><p>${esc(sub)}</p></div><div class="row" style="justify-content:center">${extra}${again ? `<button class="b ${extra ? 'alt' : ''}" data-a="again">${r.test || r.lesson || r.drill ? 'Try again' : 'Another set'}</button>` : ''}<button class="b alt" data-a="leave">Done</button></div>${miss.length ? `<h3 class="gap">Look at these again</h3>${miss.map(x => `<div class="miss"><p class="m">${x.listen ? `<b lang="es">${esc(x.listen)}</b>` : x.rich ? inl(x.q) : esc(x.q)}</p><p><b>${x.rich ? inl(x.sol) : esc(x.sol)}</b></p>${x.why ? `<p class="sm">${inl(x.why)}</p>` : ''}</div>`).join('')}` : ''}</div>`;
  scrollTo(0, 0);
};
let after = {};

/* ---------- practice sets ---------- */
const mixed = ts => shuf([...weakFirst(ts.flatMap(t => t.words)).slice(0, ts.length === 1 && ts[0].qa.length ? 6 : 9).map(wordEx), ...weakFirst(ts.flatMap(t => t.phrases)).slice(0, 3).map(phraseEx), ...(ts.length === 1 ? weakFirst(ts[0].qa).slice(0, 3).map(make.reply) : [])]);
const long = p => p.es.replace(/[¿?¡!.,]/g, '').split(' ').length >= 3;
const SETS = {
  mix: ts => mixed(ts),
  quiz: ts => weakFirst(ts.flatMap(t => t.words)).slice(0, 12).map(w => make[one(['read', 'recall'])](w)),
  listen: ts => shuf([...weakFirst(ts.flatMap(t => t.words)).slice(0, 7).map(w => make[one(['hear', 'hear', 'dictate'])](w)), ...weakFirst(ts.flatMap(t => t.phrases)).slice(0, 4).map(make.hear)]),
  reply: ts => weakFirst(ts.flatMap(t => t.qa)).slice(0, 10).map(make.reply),
  write: ts => weakFirst(ts.flatMap(t => t.words)).slice(0, 12).map(make.type),
  build: ts => weakFirst(ts.flatMap(t => t.phrases).filter(long)).slice(0, 8).map(make.build)
};
const MODES = [['mix', 'Mixed practice', 'A bit of everything, 12 questions'], ['cards', 'Flashcards', 'Flip, sort, repeat'], ['quiz', 'Choose', 'Pick the right meaning'], ['listen', 'Listen', 'Train your ear'], ['write', 'Write', 'Type it from memory'], ['build', 'Build sentences', 'Put the words in order']];
const REPLY = ['reply', 'Answer the taquero', 'Hear it, choose your reply'];
const goSet = (mode, id) => { const ts = id === 'all' ? T : [topic(id)], nm = id === 'all' ? 'All categories' : topic(id).title; if (mode === 'cards') return cards(id); start(SETS[mode](ts), { name: nm, again: () => goSet(mode, id) }); };
const review = () => { const d = dueIds(); if (!d.length) return toast('Nothing is due. Come back tomorrow, or practise a category.'); start(d.slice(0, 20).map(fromId), { name: 'Daily review', again: dueIds().length > 20 ? review : null }); };
const mistakes = () => Object.keys(S.items).filter(k => S.items[k][0] === 0 && S.items[k][4] && find(k));
const stageTest = n => start(pick(L.filter(l => l.stage === n).flatMap(l => l.check), 20).map(q => { const x = make.check(q); return x; }), { name: `Stage ${n} test`, test: n, again: () => stageTest(n) });
const NOUNS = T.flatMap(t => t.words).filter(w => /^(el|la) /.test(w.first) && !/^el (agua|lunes|martes|mi.rcoles|jueves|viernes|s.bado|domingo)/.test(w.first));
const DRILL = {
  num: { name: 'Number sprint', sum: 'See a number, pick the word', next: () => { const n = Math.random() < .7 ? Math.random() * 100 | 0 : 100 + Math.random() * 900 | 0, w = new Set(); const t = n % 10, d = n / 10 | 0; const near = [n + 10, n - 10, n + 1, n - 1, n < 100 ? t * 10 + d : n + 100, n < 100 ? n + 20 : n - 100, n + 5]; shuf(near).forEach(k => { if (k >= 0 && k < 1000 && k !== n && w.size < 3) w.add(numWord(k)); }); return mc({ ask: 'Which number is this?', q: String(n), optEs: true, skill: 'vocab' }, numWord(n), [...w]); } },
  gen: { name: 'El or la?', sum: 'Pick the article, fast', next: () => { const w = one(NOUNS), a = w.first.slice(0, 2); return { kind: 'mc', ask: w.en.replace('the ', ''), q: w.first.slice(3), lang: 'es', opts: ['el', 'la'], ans: a === 'el' ? 0 : 1, sol: w.first, skill: 'grammar' }; } },
  verb: { name: 'Verb sprint', sum: 'Present tense, 60 seconds', next: () => make.verb({ inf: one(VERBS).inf, tense: 'pres', person: one(persons()) }, true) }
};
const drill = k => start([DRILL[k].next()], { name: DRILL[k].name, drill: k, secs: 60, more: DRILL[k].next, again: () => drill(k) });
let vOpt = { tense: 'pres', set: 'all', how: 'type' };
const verbSet = () => { const vs = VERBS.filter(v => vOpt.set === 'all' || (vOpt.set === 'irr') === v.irr), all = vs.flatMap(v => persons().map(person => ({ id: `v:${v.inf}:${vOpt.tense}:${person}`, inf: v.inf, tense: vOpt.tense, person }))); start(weakFirst(all).slice(0, 12).map(v => make.verb(v, vOpt.how === 'choose')), { name: 'Verb trainer', again: verbSet }); };

/* ---------- flashcards ---------- */
let rev = false;
const cards = id => { closePl(); const ts = id === 'all' ? T : [topic(id)], list = weakFirst(ts.flatMap(t => [...t.words, ...t.phrases])); /* every category together is over 700 cards, so deal 30 at a time */ card = { id, list: id === 'all' ? list.slice(0, 30) : list, i: 0, ok: 0, no: 0, f: false, back: location.hash }; document.body.classList.add('run'); showCard(); };
const showCard = () => {
  const c = card, w = c.list[c.i]; title(c.id === 'all' ? 'All categories' : topic(c.id).title);
  if (!w) { const { ok, id, no, back } = c; endCards(); over = true; after = { again: () => cards(id), back }; $('#main').innerHTML = `<div class="sess"><div class="res">${bunting()}<div class="tile">${pic(id === 'all' ? 'm-mix' : id)}</div><h2>Deck finished</h2><p>${ok} known, ${no} still learning. The ones you are learning come back in today's review.</p></div><div class="row" style="justify-content:center"><button class="b" data-a="again">${id === 'all' ? 'Deal another 30' : 'Go through it again'}</button><button class="b alt" data-a="leave">Done</button></div></div>`; return; }
  const es = `<b lang="es">${esc(w.es)}</b>`, en = `<b>${esc(w.en)}</b>`;
  $('#main').innerHTML = `<div class="sess"><div class="sbar"><button class="x" data-a="quit" aria-label="Leave flashcards">${ic('x')}</button><div class="bar"><i style="width:${c.i / c.list.length * 100}%"></i></div><b class="sm">${c.i + 1} / ${c.list.length}</b></div>
  <button class="fc" data-a="flip" aria-label="Flashcard, tap to flip"><span><span class="face">${(w.es.length > 24 || w.en.length > 24) ? '' : pic(w.topic || c.id, 'dot')}${rev ? en : es}<small>Tap to flip</small></span><span class="face bk" aria-hidden="true">${rev ? es : en}<small>${rev ? esc(w.en) : esc(w.es)}</small></span></span></button>
  <div class="row" style="justify-content:center;margin-bottom:18px"><button class="b alt" data-a="cardsay">${ic('say')}Hear it</button><button class="b alt" data-a="rev">${ic('swap')}${rev ? 'English first' : 'Spanish first'}</button></div>
  <div class="opts pair"><button class="b alt" data-a="rate:0" style="min-height:64px">Still learning</button><button class="b" data-a="rate:1" style="min-height:64px">Got it</button></div></div>`;
  c.f = false; if (!rev && S.set.auto) say(w.es);
};
const endCards = () => { card = null; hush(); document.body.classList.remove('run'); };

/* ---------- pages ---------- */
const title = t => { $('#title').textContent = t; };
const ticked = `<span class="tick">${ic('check')}</span>`;
const task = (done, label, a, right = '') => `<button class="task ${done ? 'done' : ''}" data-a="${a}">${ticked}<span>${label}</span><span class="go sm">${right}</span></button>`;
const weekTasks = w => [
  ...w.lessons.map(l => [passed(l), `Lesson ${l.n}: ${esc(l.title)}`, 'lesson:' + l.id, passed(l) ? `${S.lessons[l.id]}/8` : '']),
  ...w.topics.map(t => { const n = Math.min(15, S.topics[t] || 0); return [n >= 15, `Practise ${esc(topic(t).title.toLowerCase())}`, 'topic:' + t, `${n}/15 right`]; }),
  ...(w.extra ? [w.extra[0] === 't' ? [(S.tests[w.extra[1]] || 0) >= 80, `Pass the stage ${w.extra[1]} test`, 'test:' + w.extra[1], S.tests[w.extra[1]] ? S.tests[w.extra[1]] + '%' : ''] : [(S.drills[w.extra] || 0) >= 12, `Score 12 in ${DRILL[w.extra].name}`, 'drill:' + w.extra, `best ${S.drills[w.extra] || 0}`]] : [])
];
const DEV = '<div class="devtag"><i></i>Developed by <b>Omighty AI</b></div>', VERSION = '1.10';
/* on an iPhone, outside the installed app: how to put it on the Home Screen */
const installCard = () => { let off = false; try { off = localStorage.getItem('spanish_zero_install') === 'off'; } catch (e) {} return IOS && !INSTALLED && !window.claude && !off ? `<aside class="install"><svg viewBox="0 0 64 64" aria-hidden="true"><use href="#enye"/></svg><div><b>Put this on your Home Screen</b><p>Tap Share ${ic('share')}, then Add to Home Screen. Do it before you start, because the app keeps its own progress.</p></div><button class="x" data-a="noinstall" aria-label="Hide this">${ic('x')}</button></aside>` : ''; };
const pages = {
  plan() {
    title('Spanish from zero');
    const nx = nextLesson(), w = week(), due = dueIds().length, n = L.filter(passed).length, td = S.days[day()] || 0, goal = S.set.goal, ts = weekTasks(w), words = T.reduce((a, t) => a + known(t), 0);
    const skills = [['vocab', 'Words'], ['phrases', 'Sentences'], ['listen', 'Listening'], ['grammar', 'Grammar'], ['verbs', 'Verbs']];
    const wk = Array.from({ length: 7 }, (_, i) => day(i - 6)), top = Math.max(goal, ...wk.map(d => S.days[d] || 0));
    return `${installCard()}<section class="hero">${scene(SKY[nx ? nx.stage : 4])}<div><h2>${nx ? (n ? esc(nx.title) : 'Start with the sounds') : 'Your wall is complete'}</h2><p>${nx ? `Week ${w.n} of 12. Lesson ${nx.n}: ${esc(nx.sum[0].toLowerCase() + nx.sum.slice(1))}.` : 'You have passed all 24 lessons. Keep the daily review going.'}</p><div class="row">${nx ? `<button class="b saf" data-a="lesson:${nx.id}">${n ? 'Continue learning' : 'Open lesson 1'}</button>` : ''}<button class="b ghost" data-a="tab:topics">Practise a category</button></div></div>
    <div><div class="wall">${L.map(l => tile(l, 'button')).join('')}</div><div class="wallcap">${n} of 24 tiles glazed. Pass a lesson to glaze its tile.</div></div></section>
    <div class="cols panels"><section><div class="row sp"><h2>Today's review</h2><span class="big">${due}</span></div><p class="m" style="margin-top:8px">${due ? 'Words and questions that are ready to come back.' : Object.keys(S.items).length ? 'All caught up. Anything you miss lands here the same day.' : 'What you practise comes back here after 1, 3, 7, 14 and 30 days. What you miss comes back the same day.'}</p><button class="b ${due ? '' : 'alt'} full" data-a="${due ? 'review' : 'set:mix:all'}">${due ? `Review ${Math.min(20, due)} now` : 'Practise something new'}</button></section>
    <section><div class="row sp"><h2>Daily goal</h2><span><b>${td}</b> of ${goal} answers</span></div><div class="bar g" style="margin-top:14px"><i style="width:${Math.min(100, pct(td, goal))}%"></i></div><div class="days">${wk.map(d => `<div><i><b style="height:${(S.days[d] || 0) / top * 100}%"></b></i>${'SMTWTFS'[new Date(d + 'T12:00').getDay()]}</div>`).join('')}</div></section>
    <section><h2>Week ${w.n}: ${esc(w.title)}</h2><div style="margin-top:8px">${ts.map(t => task(...t)).join('')}</div></section>
    <section><h2>Your skills</h2><p class="m sm" style="margin:6px 0 14px">${words ? `${plural(words, 'word')} learned so far. ` : ''}Based on your last 50 answers in each.</p>${skills.map(([k, nm]) => { const s = S.skills[k] || '', p = pct(s.split('1').length - 1, s.length); return `<div class="skill"><div><span>${nm}</span><span class="${s.length < 5 ? 'm' : ''}">${s.length < 5 ? 'Not enough answers yet' : p + '%'}</span></div><div class="bar"><i style="width:${s.length < 5 ? 0 : p}%"></i></div></div>`; }).join('')}</section>
    <section class="wide"><h2>The 12-week plan</h2><p class="m" style="margin-top:6px">Two lessons a week, plus practice. Go faster or slower as you like, since nothing is locked.</p><div class="two">${WEEKS.map(k => { const t = weekTasks(k), d = t.filter(x => x[0]).length; return `<details><summary><span class="wk">Week ${k.n}</span><span>${esc(k.title)}</span><span class="sm ${d === t.length ? 'known' : 'm'}">${d}/${t.length}</span></summary><div>${t.map(x => task(...x)).join('')}</div></details>`; }).join('')}</div></section></div>`;
  },
  lessons() {
    title('Lessons');
    return `<div class="pad"><p class="lead">24 lessons in four stages, from the first sound to telling a story. Each ends with an 8-question check.</p>${[1, 2, 3, 4].map(s => fold('stage' + s, STAGES[s], '6 lessons', `${scene(SKY[s])}<div class="row" style="margin-top:14px"><button class="chip" data-a="test:${s}">Stage ${s} test${S.tests[s] ? `: ${S.tests[s]}%` : ''}</button></div><div class="two" style="margin-top:8px">${L.filter(l => l.stage === s).map(l => `<button class="lesson" data-a="lesson:${l.id}">${tile(l)}<span><b>${esc(l.title)}</b><small>${esc(l.sum)}</small></span><span class="score">${S.lessons[l.id] != null ? S.lessons[l.id] + '/8' : ''}</span></button>`).join('')}</div>`, true, 'plain')).join('')}</div>`;
  },
  topics() {
    title('Categories');
    return `<div class="pad"><p class="lead">Pick a part of life and practise only that. Words, phrases and a conversation in each.</p>${TOPIC_GROUPS.map((g, i) => fold('g' + i, g, `${T.filter(t => t.g === i).length} categories`, `<div class="topics g${i}">${T.filter(t => t.g === i).map(t => { const k = known(t); return `<button class="topic" data-a="topic:${t.id}">${pic(t.id)}<b>${esc(t.title)}</b><small>${k ? `${k} of ${t.words.length} words` : `${t.words.length} words, ${t.phrases.length} phrases`}</small><span class="bar" style="width:100%"><i style="width:${pct(k, t.words.length)}%"></i></span></button>`; }).join('')}</div>`, true, 'plain')).join('')}</div>`;
  },
  practice() {
    title('Practice');
    const due = dueIds().length;
    return `<div class="pad">${fold('skill', 'Practise by skill', '', `<div class="row" style="margin:12px 0"><label for="psel">From</label><select id="psel" style="flex:1;max-width:420px"><option value="all">All categories</option>${TOPIC_GROUPS.map((g, i) => `<optgroup label="${g}">${T.filter(t => t.g === i).map(t => `<option value="${t.id}" ${pages.sel === t.id ? 'selected' : ''}>${esc(t.title)}</option>`).join('')}</optgroup>`).join('')}</select></div><div class="modes">${MODES.map((m, i) => mode(m, 'pset:' + m[0], !i)).join('')}<button class="mode" data-a="review">${pic('m-review')}<span><b>Daily review</b><small>${due ? plural(due, 'item') + ' due' : 'Nothing due right now'}</small></span></button></div>`, true, 'plain')}
    ${fold('sprints', '60-second sprints', '', `<p class="m">As many as you can before the clock runs out.</p><div class="modes">${Object.entries(DRILL).map(([k, d]) => `<button class="mode" data-a="drill:${k}">${pic({ num: 'numbers', gen: 'gender', verb: 'sprint' }[k])}<b>${d.name}</b><small>${d.sum}. Best: ${S.drills[k] || 0}</small></button>`).join('')}</div>`, true, 'plain')}
    ${fold('trainer', 'Verb trainer', '', `<p class="m">Choose a tense and drill it, 12 at a time. Weak forms come up first.</p><div class="two" style="gap:12px 24px"><div><label for="vt">Tense</label><select id="vt">${Object.entries(TENSES).map(([k, v]) => `<option value="${k}" ${vOpt.tense === k ? 'selected' : ''}>${v}</option>`).join('')}</select></div><div><label for="vs">Verbs</label><select id="vs">${[['all', 'All 55 verbs'], ['reg', 'Regular only'], ['irr', 'Irregular only']].map(([k, v]) => `<option value="${k}" ${vOpt.set === k ? 'selected' : ''}>${v}</option>`).join('')}</select></div><div><label for="vh">Answer by</label><select id="vh">${[['type', 'Typing'], ['choose', 'Choosing']].map(([k, v]) => `<option value="${k}" ${vOpt.how === k ? 'selected' : ''}>${v}</option>`).join('')}</select></div><div style="align-self:end"><button class="b full" data-a="verbs">Start verbs</button></div></div>`, true, 'plain')}
    ${fold('tests', 'Stage tests', '', `<p class="m">20 questions with no hints. 80% passes. Answers are shown at the end.</p><div class="two">${[1, 2, 3, 4].map(s => task((S.tests[s] || 0) >= 80, `<b>Stage ${s}</b> ${STAGES[s]}`, 'test:' + s, S.tests[s] ? `best ${S.tests[s]}%` : 'Lessons ' + (s * 6 - 5) + ' to ' + s * 6)).join('')}</div>`, true, 'plain')}</div>`;
  },
  more() {
    title('More');
    const m = mistakes().length, r = (a, i, b, s) => `<button class="link" data-a="${a}">${ic(i)}<span><b>${b}</b><small>${s}</small></span>${ic('go')}</button>`;
    return `<div class="pad"><h2>Look it up</h2>${r('page:words', 'find', 'Word finder', `Search all ${T.reduce((a, t) => a + t.words.length + t.phrases.length, 0)} words and phrases`)}${r('page:verbs', 'table', 'Verb tables', '55 verbs in four tenses')}
    <h2 class="gap">Cheat sheets</h2><div class="two">${SHEETS.map(s => r('sheet:' + s.id, 'book', s.title, 'One page')).join('')}</div>
    <h2 class="gap">You</h2>${r('page:mistakes', 'warn', 'Mistakes', m ? plural(m, 'item') + ' to fix' : 'Nothing here yet')}${r('page:options', 'gear', 'Settings', 'Voice, splash screen, daily goal')}<div class="foot">${DEV}</div></div>`;
  },
  words() { title('Word finder'); return `<div class="pad"><label for="wq">Spanish or English</label><input type="search" id="wq" placeholder="kitchen, tren, how much" autocomplete="off"><div id="wr" class="gap" style="margin-top:14px"></div></div>`; },
  verbs() { title('Verb tables'); return `<div class="pad"><label for="vq">Verb</label><select id="vq" style="max-width:420px">${VERBS.map(v => `<option value="${v.inf}">${v.inf}: ${v.en}</option>`).join('')}</select><div id="vr" class="gap"></div></div>`; },
  mistakes() {
    title('Mistakes'); const m = mistakes().sort((a, b) => S.items[b][2] - S.items[a][2]);
    return `<div class="pad">${m.length ? `<p class="lead">Items you got wrong last time. Answer one correctly and it leaves this list.</p><button class="b" data-a="fix">Practise ${Math.min(20, m.length)} of these</button><div class="gap">${m.slice(0, 150).map(id => { const x = find(id); return x.type === '&' ? exRow({ es: x.prompt, en: x.opts[0] }) : `<div class="ex">${x.type === '?' ? `<span class="say" aria-hidden="true">${ic('warn')}</span>` : sayBtn(x.es)}<div><b>${x.type ? inl(x.es) : esc(x.es)}</b><small>${x.type ? inl(x.prompt) : esc(x.en)}</small></div></div>`; }).join('')}</div>` : pic('nap', 'wide') + '<p class="lead gap">No mistakes to fix. When you miss something in practice or a check, it appears here.</p><button class="b" data-a="tab:practice">Go to practice</button>'}</div>`;
  },
  options() {
    title('Settings'); const s = S.set, opt = (v, l, c) => `<option value="${v}" ${String(c) === String(v) ? 'selected' : ''}>${l}</option>`, sw = (k, l, d) => `<div class="set"><label for="o-${k}">${l}<small>${d}</small></label><button class="sw" id="o-${k}" role="switch" aria-checked="${!!s[k]}" data-a="sw:${k}"></button></div>`;
    return `<div class="pad" style="max-width:720px"><h2>Sound</h2><button class="link" data-a="voices">${ic('say')}<span><b>Voice and accent</b><small>${esc(voiceName())}</small></span>${ic('go')}</button><p class="m sm">You can also press and hold, or right-click, any speaker icon or blue word.</p>${sw('auto', 'Play audio automatically', 'Say Spanish answers aloud as you practise')}${sw('chime', 'Answer chimes', 'A short sound for right and wrong answers')}${swc()?.controller ? `<div class="set"><span><b>Keep all audio on this device</b><small id="dlline">What you have already played works offline. This saves the rest, about ${idx ? packMB() : 28} MB.</small></span><button class="b alt" id="dl" data-a="getaudio">Download</button></div>` : ''}    <h2 class="gap">Learning</h2><div class="set"><label for="o-goal">Daily goal</label><select id="o-goal" data-set="goal">${[10, 20, 40, 80].map(n => opt(n, n + ' answers', s.goal)).join('')}</select></div>${sw('vos', 'Practise vosotros', 'The "you all" form used in Spain')}
    <h2 class="gap">Splash screen</h2><div class="set"><label for="o-splash">Show it</label><select id="o-splash" data-set="splash">${opt('open', 'Every time', s.splash)}${opt('day', 'Once a day', s.splash)}${opt('off', 'Never', s.splash)}</select></div>${s.splash === 'off' ? '' : `<div class="set"><span id="skyl"><b>Scene</b></span><div class="skies" role="radiogroup" aria-labelledby="skyl">${[['auto', 'Match the time'], ['dawn', 'Dawn'], ['day', 'Day'], ['dusk', 'Sunset'], ['night', 'Night']].map(([k, n]) => `<button role="radio" aria-checked="${s.sky === k}" data-a="sky:${k}">${k === 'auto' ? `<span class="halves">${scene('day')}${scene('night')}</span>` : scene(k)}<small>${n}</small></button>`).join('')}</div></div>${sw('word', 'Word of the day', 'A new Spanish word on the splash screen')}${sw('tap', 'Wait for a tap', 'Turn this off to go into the app after a few seconds')}<button class="b alt" style="margin-top:14px" data-a="splash">Preview the splash screen</button>`}
    <h2 class="gap">Progress</h2><p id="syncline" style="margin-top:8px">${syncText()}</p><button class="b alt" data-a="reset">Erase all progress</button>
    <h2 class="gap">About</h2><div class="about"><svg viewBox="0 0 64 64" aria-hidden="true"><use href="#enye"/></svg><b>Spanish from zero</b><p>24 lessons, 24 categories and 55 verbs, from the first sound to telling a story.</p>${DEV}<small>Voices made with <a href="https://huggingface.co/hexgrad/Kokoro-82M" target="_blank" rel="noopener">Kokoro</a></small><small>© ${new Date().getFullYear()} Omighty AI. Version ${VERSION}</small>${swc()?.controller ? '<button class="b alt" data-a="update">Check for updates</button>' : ''}</div></div>`;
  }
};
const mode = ([k, n, s], a, main) => `<button class="mode ${main ? 'main' : ''}" data-a="${a}">${pic('m-' + k)}<span><b>${n}</b><small>${s}</small></span></button>`;
const lessonPage = l => {
  title(`Lesson ${l.n}`); const heads = lines(l.body).map((x, i) => [x, i]).filter(([x]) => x.startsWith('## '));
  return `<div class="read"><article class="art" data-q="Lesson ${l.n} examples">${scene(SKY[l.stage], 'tall', `<div class="card">${l.topics[0] ? pic(l.topics[0]) : art(4)}</div>`)}<h2 style="font-size:36px;margin:22px 0 8px">${esc(l.title)}</h2><p class="lead">${esc(l.sum)}. Tap any <i class="es" lang="es" data-a="say">palabra</i> in blue to hear it.</p><div class="row" style="margin-bottom:18px">${playBtn('Listen to the examples')}</div>${fmt(l.body, l.id)}<div class="end"><h3>Check what you learned</h3><p>8 questions. Get 6 right to glaze this lesson's tile.${S.lessons[l.id] != null ? ` Your best is ${S.lessons[l.id]}.` : ''}</p><button class="b saf" data-a="check:${l.id}">Start the check</button></div>
  <h3 class="gap">Then practise</h3>${l.topics.map(t => `<button class="link" data-a="topic:${t}">${pic(t, 'mini')}<span><b>${esc(topic(t).title)}</b><small>${esc(topic(t).sum)}</small></span>${ic('go')}</button>`).join('')}
  <div class="row sp gap">${l.n > 1 ? `<button class="b alt" data-a="lesson:${L[l.n - 2].id}">Lesson ${l.n - 1}</button>` : '<span></span>'}${l.n < 24 ? `<button class="b alt" data-a="lesson:${L[l.n].id}">Lesson ${l.n + 1}</button>` : ''}</div></article><aside class="toc"><b>In this lesson</b>${heads.map(([h, i]) => `<a href="#" data-a="scroll:${l.id}:s${i}">${esc(h.slice(3).replace(/[{}*]/g, ''))}</a>`).join('')}</aside></div>`;
};
const secs = t => [...new Set(t.phrases.map(p => p.sec))], heading = (s, on) => on ? `<h3 class="part">${s}</h3>` : '';
const topicPage = t => {
  title('Category'); const k = known(t);
  return `<section class="thead">${pic(t.id)}<div><h2>${esc(t.title)}</h2><p>${esc(t.sum)}</p><div class="bar"><i style="width:${pct(k, t.words.length)}%"></i></div><p class="m sm">${k} of ${t.words.length} words learned</p></div></section><div class="pad">${fold('modes', 'Ways to practise', '', `<div class="modes">${(t.qa.length ? [MODES[0], REPLY, ...MODES.slice(1)] : MODES).map((m, i) => mode(m, `set:${m[0]}:${t.id}`, !i)).join('')}</div>`, true, 'plain')}
  ${t.lat ? `<div class="set"><label for="o-lat">Latin American accent here<small>How it sounds at most taco trucks. Turn it off to use your usual accent.</small></label><button class="sw" id="o-lat" role="switch" aria-checked="${!!S.set.lat}" data-a="sw:lat"></button></div>` : ''}
  <div class="folds">${heading('Conversations', t.talks.length > 1)}${t.talks.map((k, i) => fold(`${t.id}:talk${i}`, esc(k.name || 'Conversation'), plural(k.list.length, 'line'), talk(k.list, 'Conversation: ' + (k.name || t.title)))).join('')}
  ${heading('Phrases', secs(t).length > 1)}${secs(t).map((s, i) => { const l = t.phrases.filter(p => p.sec === s); return fold(`${t.id}:phr${i}`, esc(s || 'Useful phrases'), plural(l.length, 'phrase'), `<div data-q="Phrases: ${esc(s || t.title)}">${playBtn('Play all')}<div class="two">${l.map(p => exRow(p)).join('')}</div></div>`); }).join('')}
  ${heading('Words', secs(t).length > 1)}${fold(t.id + ':words', secs(t).length > 1 ? 'All words' : 'Words', plural(t.words.length, 'word'), `<div data-q="Words: ${esc(t.title)}">${playBtn('Play all')}<div class="two">${t.words.map(w => `<div class="ex word">${sayBtn(w.first)}<div><b lang="es">${esc(w.es)}</b><small>${esc(w.en)}</small></div>${(S.items[w.id]?.[0] || 0) >= 1 ? `<span class="known" role="img" aria-label="learned">${ic('check')}</span>` : ''}</div>`).join('')}</div></div>`)}</div></div>`;
};
const findWords = q => { const f = flat(q), all = T.flatMap(t => [...t.words, ...t.phrases].map(w => ({ ...w, t })));
  const hits = f.length < 2 ? [] : all.filter(w => flat(w.es).includes(f) || flat(w.en).includes(f)).sort((a, b) => rank(a) - rank(b)).slice(0, 60); function rank(w) { const has = s => (' ' + flat(s) + ' ').includes(' ' + f + ' '); return (has(w.es) || has(w.en) ? 0 : 9) + w.es.length / 100; }
  $('#wr').innerHTML = f.length < 2 ? '<p class="m">Type at least two letters.</p>' : hits.length ? `<div class="two">${hits.map(w => exRow({ es: w.es, en: `${w.en} (${w.t.title.toLowerCase()})` })).join('')}</div>` : '<p class="m">No match. Try a simpler or shorter word.</p>'; };
const verbTable = inf => { const ps = persons(); $('#vr').innerHTML = `<h2 style="margin-bottom:10px">${sayVerb(inf)}</h2><div class="two">${Object.entries(TENSES).map(([t, n]) => `<div><h3>${n}</h3><div class="scroll"><table><tbody>${ps.map(p => `<tr><td class="m">${PERSONS[p]}</td><td>${inl(`{${conj(inf, t)[p]}}`)}</td></tr>`).join('')}</tbody></table></div></div>`).join('')}</div>`; };
const sayVerb = inf => inl(`{${inf}}`) + ` <span class="m" style="font-weight:500">${esc(VERBS.find(v => v.inf === inf).en)}</span>`;

/* ---------- routing: #plan, #lessons, #lesson-l01, #topic-food, #sheet-por-para ... ---------- */
const TABS = [['plan', 'Plan', 'home'], ['lessons', 'Lessons', 'book'], ['topics', 'Categories', 'grid'], ['practice', 'Practice', 'target'], ['more', 'More', 'more']];
$('#dock').innerHTML = '<i class="lens" aria-hidden="true"></i>' + TABS.map(([k, n, i]) => `<button data-a="tab:${k}">${ic(i)}${n}</button>`).join('');
const lens = () => { const b = $('#dock [aria-current]'), l = $('.lens'); if (!b || !b.offsetWidth) return; const to = `translateX(${b.offsetLeft}px)`; if (l.style.transform && l.style.transform !== to) { l.classList.remove('squish'); void l.offsetWidth; l.classList.add('squish'); } l.style.width = b.offsetWidth + 'px'; l.style.transform = to; };
new ResizeObserver(lens).observe($('#dock'));
addEventListener('scroll', () => $('#top').classList.toggle('on', scrollY > 8), { passive: true });
const route = () => { const h = location.hash.slice(1); let m;
  if ((m = h.match(/^lesson-(l\d\d)$/)) && lesson(m[1].toUpperCase())) return { tab: 'lessons', up: 'lessons', html: () => lessonPage(lesson(m[1].toUpperCase())) };
  if ((m = h.match(/^topic-(.+)$/)) && topic(m[1])) return { tab: 'topics', up: 'topics', html: () => topicPage(topic(m[1])) };
  if ((m = h.match(/^sheet-(.+)$/)) && SHEETS.some(s => s.id === m[1])) { const s = SHEETS.find(s => s.id === m[1]); return { tab: 'more', up: 'more', html: () => { title(s.title); return `<div class="pad art">${fmt(s.body)}</div>`; } }; }
  if (['words', 'verbs', 'mistakes', 'options'].includes(h)) return { tab: 'more', up: 'more', html: pages[h], page: h };
  const t = TABS.some(x => x[0] === h) ? h : 'plan'; return { tab: t, html: pages[t], page: t }; };
const render = keep => {
  if (run) stop(); if (card) endCards(); over = false; if ($('#sheet').open) $('#sheet').close();
  const r = route(), y = scrollY;
  $('#main').innerHTML = r.html(); $('#back').hidden = !r.up; $('#back').dataset.up = r.up || '';
$$('#dock button').forEach(b => b.dataset.a === 'tab:' + r.tab ? b.setAttribute('aria-current', 'page') : b.removeAttribute('aria-current')); lens();
  const st = streak(), due = dueIds().length; $('#pills').innerHTML = (st ? `<span class="pill hot">${plural(st, 'day')}<span class="long">in a row</span></span>` : '') + (due && r.page !== 'plan' ? `<button class="pill" data-a="review">${due} due</button>` : '');
  if (r.page === 'words') findWords(''); if (r.page === 'verbs') verbTable(VERBS[0].inf);
  scrollTo(0, keep ? y : 0); drawPl();
  applyUpdate(); if ($('#dl')) audioSaved().catch(() => {});
  if (!chosen && !document.hidden && (r.up === 'lessons' || r.up === 'topics')) idxReady.then(() => { const e = $('#main .say'); if (e) fetchFor([[e.dataset.t, 'A']]); });
};
const go = h => { if (location.hash === '#' + h) render(); else location.hash = h; };
addEventListener('hashchange', () => { if (!pl?.on) hush(); render(); $('#title').focus({ preventScroll: true }); });
const toast = t => { const e = $('#toast'); e.textContent = t; e.classList.add('on'); clearTimeout(toast.t); toast.t = setTimeout(() => e.classList.remove('on'), 3200); };

/* ---------- actions ---------- */
let sure = 0;
const repick = sel => { const y = $('#sheet').scrollTop; voiceMenu(menuText); $('#sheet').scrollTop = y; $(sel, $('#sheet'))?.focus({ preventScroll: true }); };
const A = {
  tab: k => go(k), page: k => go(k), lesson: id => go('lesson-' + id.toLowerCase()), topic: id => go('topic-' + id), sheet: id => go('sheet-' + id), back: (_, e) => go(e.dataset.up),
  say: (_, e) => { if (pl?.on) pausePl(); $$('.say.on').forEach(x => x.classList.remove('on')); if (e.classList.contains('say')) e.classList.add('on'); say(e.dataset.t || e.textContent, { who: e.dataset.w || 'A' }).then(() => e.classList.remove('on')); },
  play: (_, e) => { const q = e.closest('[data-q]'), same = pl && pl.name === q.dataset.q && pl.from === location.hash; if (same) return A.pl('toggle'); const items = $$('.ex', q).map(r => { const b = $('.say', r); return { es: b.dataset.t, who: b.dataset.w }; }); if (!items.length) return; openPl({ name: q.dataset.q, from: location.hash, items, mute: q.classList.contains('masked') }); },
  pl: k => { if (!pl) return; if (k === 'toggle') pl.on ? pausePl() : playPl(pl.done ? 0 : pl.i); if (k === 'prev') playPl(Math.max(0, pl.i - 1)); if (k === 'next') playPl(Math.min(pl.items.length - 1, pl.i + 1)); if (k === 'close') closePl(); if (k === 'more') { pl.more = !pl.more; drawPl(); } if (k === 'voice') voiceMenu(pl.items[pl.i].es); if (k === 'here') { if (location.hash !== pl.from) location.hash = pl.from; setTimeout(() => { const e = rowsPl()[pl?.i]; unfold(e); e?.scrollIntoView({ block: 'center' }); }, 60); } },
  plopt: k => { plSet[k] = !plSet[k]; if (k === 'gap' && pl.on) playPl(pl.i); else drawPl(); }, plpace: v => { S.set.rate = +v; S.setAt = Date.now(); save(); if (pl.on) playPl(pl.i); else drawPl(); },
  role: (_, e) => { const on = e.getAttribute('aria-pressed') !== 'true'; e.setAttribute('aria-pressed', on); e.textContent = on ? 'Show everything' : 'Hide B and answer aloud'; const box = e.closest('.talk'); box.classList.toggle('masked', on); if (pl && pl.name === box.dataset.q && pl.from === location.hash) { pl.mute = on; if (pl.on) playPl(pl.i); } $$('.B .bub', box).forEach(b => { b.classList.toggle('hid', on); b.dataset.a = on ? 'unhide' : ''; }); if (on) toast('Press play: it stays quiet for B so you can answer. Tap a line to check.'); },
  voices: () => voiceMenu(), shut: () => $('#sheet').close(),
  voice: id => { const accent = a => { if (S.set.voice !== a) { S.set.voice = a; S.setAt = Date.now(); save(); } };
    if (id.startsWith('app:')) { chosen = ''; S.set.speaker = id.slice(4); S.setAt = Date.now(); save(); } else if (id === 'es-MX' || id === 'es-ES') { accent(id); if (chosen.startsWith('dev:')) chosen = ''; } else { chosen = id; const v = voices.find(v => 'dev:' + v.voiceURI === id); if (v) accent(LAT.test(v.lang) ? 'es-MX' : 'es-ES'); }
    try { localStorage.setItem(VKEY, chosen); } catch (e) {} repick(`[data-a="voice:${CSS.escape(id)}"]`); say(menuText); },
  pace: v => { S.set.rate = +v; S.setAt = Date.now(); save(); repick(`[data-a="pace:${v}"]`); say(menuText); },
  sky: k => { S.set.sky = k; S.setAt = Date.now(); save(); $$('.skies button').forEach(b => b.setAttribute('aria-checked', b.dataset.a === 'sky:' + k)); }, splash: () => openSplash(true), enter: () => closeSplash(),
  getaudio: async (_, e) => { await idxReady; if (!idx) return toast('The audio list could not be loaded. Check your connection.'); e.disabled = true; const fs = Object.values(idx.files[S.set.speaker]).map(f => f[0]); let n = 0, bad = 0; const line = t => { const l = $('#dlline'); if (l) l.textContent = t; };
    const go = async () => { while (fs.length) { const f = fs.pop(); try { const r = await fetch('audio/' + f); if (!r.ok) throw 0; await r.arrayBuffer(); n++; } catch (x) { bad++; } line(`${n} of ${n + bad + fs.length} parts saved`); } };
    await Promise.all([go(), go(), go()]); line(bad ? `${n} parts saved, ${bad} did not download. Try again on a better connection.` : `${SPEAKERS[S.set.speaker][0]}'s audio is saved. The whole app now works offline.`); const b = $('#dl'); if (b) { b.disabled = !bad; b.textContent = bad ? 'Try again' : 'Saved'; } },
  update: async (_, e) => { e.disabled = true; e.textContent = 'Checking…'; let found = false; try { const g = await swc().getRegistration(); await g.update(); found = !!(newer || g.installing || g.waiting); toast(found ? 'Update found. The app will reload in a moment.' : `You have the latest version, ${VERSION}.`); } catch (x) { toast('Could not check. Are you online?'); } if (!found) { e.disabled = false; e.textContent = 'Check for updates'; } },
  noinstall: (_, e) => { try { localStorage.setItem('spanish_zero_install', 'off'); } catch (x) {} e.closest('.install').remove(); },
  unhide: (_, e) => e.classList.remove('hid'),
  scroll: (id, e) => { const d = $(`[data-f="${e.dataset.a.slice(7)}"]`); if (!d) return; unfold(d); d.scrollIntoView({ behavior: matchMedia('(prefers-reduced-motion:reduce)').matches ? 'auto' : 'smooth' }); },
  check: id => { const l = lesson(id); start(l.check.map(make.check), { name: `Lesson ${l.n} check`, lesson: l, graded: true, again: () => A.check(id) }); },
  set: a => { const [m, id] = a.split(':'); goSet(m, id); }, pset: m => goSet(m, pages.sel || 'all'),
  review, verbs: verbSet, drill, test: n => stageTest(+n), fix: () => start(shuf(mistakes()).slice(0, 20).map(fromId), { name: 'Fix mistakes', again: () => mistakes().length ? A.fix() : go('mistakes') }),
  listen: () => say(cur().listen), slow: () => say(cur().listen, { slow: true }), reveal: () => { $('#heard').hidden = false; },
  opt: i => { const x = cur(); i = +i; if (run.test) { x.given = i; $$('.opt').forEach((o, k) => o.classList.toggle('sel', k === i)); $(`.dots [data-a="jump:${run.i}"]`).classList.add('a'); return; } if (x.state) return; const os = $$('.opt'); os[x.ans].classList.add('r'); if (i !== x.ans) os[i].classList.add('w'); answer(i === x.ans); },
  key: c => { const i = $('#ans'); if (i.disabled) return; const a = i.selectionStart ?? i.value.length, b = i.selectionEnd ?? a; i.setRangeText(c, a, b, 'end'); i.focus(); i.dispatchEvent(new Event('input', { bubbles: true })); },
  tok: i => { const x = cur(); if (x.state) return; i = +i; const at = x.sel.indexOf(i); at < 0 ? x.sel.push(i) : x.sel.splice(at, 1); drawSlot(x); },
  hint,
  built: () => { const x = cur(); if (!x.sel.length) return toast('Tap the words to build the sentence.'); answer(norm(x.sel.map(k => x.toks[k]).join(' ')) === norm(x.target)); },
  next: () => { if (!run || !cur().state) return; run.i++; run.i < run.list.length ? show() : finish(); },
  jump: i => { run.i = Math.max(0, Math.min(run.list.length - 1, +i)); show(); },
  hand: () => { const n = run.list.filter(x => x.given == null).length; if (n && Date.now() - sure > 5000) { sure = Date.now(); return toast(`${plural(n, 'question')} still blank. Press again to finish anyway.`); } finish(); },
  quit: () => { stop(); card = null; document.body.classList.remove('run'); render(); },
  again: () => after.again?.(), leave: () => { const b = (after.back || '#plan').slice(1) || 'plan'; go(b); },
  flip: (_, e) => { card.f = !card.f; e.classList.toggle('f', card.f); $$('.face', e).forEach((f, i) => f.setAttribute('aria-hidden', card.f ? i === 0 : i === 1)); if (card.f && rev && S.set.auto) say(card.list[card.i].es); },
  cardsay: () => say(card.list[card.i].es), rev: () => { rev = !rev; showCard(); },
  rate: ok => { const w = card.list[card.i]; ok = ok === '1'; grade(w.id, ok, w.id[0] === 'w' ? 'vocab' : 'phrases'); ok ? card.ok++ : card.no++; card.i++; showCard(); },
  sw: (k, e) => { S.set[k] = !S.set[k]; S.setAt = Date.now(); save(); e.setAttribute('aria-checked', S.set[k]); if (k === 'chime') chime(true); },
  reset: (_, e) => { if (Date.now() - sure > 6000) { sure = Date.now(); e.textContent = 'Press again to erase everything'; return; } const set = S.set, ep = Date.now(); S = fresh(); S.set = set; S.epoch = ep; S.setAt = ep; sure = 0; save(); render(); toast('Progress erased.'); }
};
const SPOT = '[data-a=say],[data-a=listen],[data-a=cardsay],[data-a=play]';
const spotText = e => e.dataset.a === 'listen' ? cur().listen : e.dataset.a === 'cardsay' ? card.list[card.i].es : e.dataset.a === 'play' ? $('.say', e.closest('[data-q]').querySelector('.ex')).dataset.t : e.dataset.t || e.textContent;
let press = null, held = false;
const letGo = () => { if (press) clearTimeout(press.t); press = null; };
const open = e => { letGo(); held = true; hush(); voiceMenu(spotText(e)); };
document.addEventListener('pointerdown', ev => { held = false; letGo(); const e = ev.target.closest(SPOT); if (!e || ev.button) return; press = { x: ev.clientX, y: ev.clientY, t: setTimeout(() => { if (e.isConnected) open(e); }, 480) }; });
document.addEventListener('pointermove', ev => { if (press && Math.hypot(ev.clientX - press.x, ev.clientY - press.y) > 10) letGo(); });
for (const n of ['pointerup', 'pointercancel']) document.addEventListener(n, letGo);
document.addEventListener('scroll', letGo, true);
document.addEventListener('contextmenu', ev => { const e = ev.target.closest(SPOT); if (e) { ev.preventDefault(); if (!$('#sheet').open) { open(e); held = ev.pointerType === 'touch'; } } else if (held) ev.preventDefault(); });
/* the click that ends a long press must not also play the word or close the menu */
document.addEventListener('click', ev => { if (held) { held = false; ev.stopPropagation(); ev.preventDefault(); } }, true);
$('#sheet').addEventListener('click', ev => { if (ev.target === ev.currentTarget) ev.currentTarget.close(); });
$('#sheet').addEventListener('close', () => { hush(); if (pl?.back) { pl.back = false; playPl(pl.i); } if (route().page === 'options' && !run && !card) render(true); });
document.addEventListener('click', ev => { const e = ev.target.closest('[data-a]'); if (!e || !e.dataset.a || e.disabled) return; if (e.tagName === 'A') ev.preventDefault(); const [k, ...a] = e.dataset.a.split(':'); A[k]?.(a.join(':'), e); });
document.addEventListener('submit', ev => { ev.preventDefault(); if (!run) return; const x = cur(); if (run.test) { if (run.i < run.list.length - 1) A.jump(run.i + 1); return; } if (x.state) return; const j = judge(x, $('#ans').value); if (!j) return toast('Type your answer first.'); $('#ans').style.borderColor = j.ok ? 'var(--ok)' : 'var(--bad)'; answer(j.ok, j.note); });
document.addEventListener('input', ev => { const t = ev.target; if (t.id === 'wq') findWords(t.value); if (t.id === 'ans' && run?.test) { cur().given = t.value.trim() ? t.value : null; $(`.dots [data-a="jump:${run.i}"]`)?.classList.toggle('a', !!t.value.trim()); } });
document.addEventListener('change', ev => { const t = ev.target;
  if (t.id === 'vq') verbTable(t.value); if (t.id === 'psel') pages.sel = t.value; if (t.id === 'vt') vOpt.tense = t.value; if (t.id === 'vs') vOpt.set = t.value; if (t.id === 'vh') vOpt.how = t.value;
  if (t.dataset.set) { const k = t.dataset.set; S.set[k] = k === 'goal' ? +t.value : t.value; S.setAt = Date.now(); save(); if (k === 'splash') { render(true); $('#o-splash').focus({ preventScroll: true }); } } });
document.addEventListener('keydown', ev => { if (!$('#splash').hidden) { if (ev.key === 'Escape' && !$('#sheet').open) { ev.preventDefault(); closeSplash(); } return; } if (ev.metaKey || ev.ctrlKey || ev.altKey || $('#sheet').open) return; const tag = ev.target.tagName;
  if (run && /^[1-4]$/.test(ev.key) && tag !== 'INPUT' && tag !== 'SELECT') { const o = $$('.opt')[ev.key - 1]; if (o && !o.disabled) o.click(); }
  if (card && tag !== 'INPUT') { if (ev.key === 'ArrowRight') A.rate('1'); if (ev.key === 'ArrowLeft') A.rate('0'); }
  if (ev.key === 'Escape' && (run || card)) A.quit(); });

/* ---------- splash screen: index.html picks the scene before first paint, this fills in the words ---------- */
let splashT = 0, splashSeen = false;
const skyNow = (h = new Date().getHours()) => S.set.sky !== 'auto' ? S.set.sky : h >= 5 && h < 9 ? 'dawn' : h >= 9 && h < 18 ? 'day' : h >= 18 && h < 21 ? 'dusk' : 'night';
const openSplash = preview => {
  const e = $('#splash'), h = new Date().getHours(), n = L.filter(passed).length, used = Object.keys(S.items).length, all = T.flatMap(t => t.words), w = all[Math.floor((Date.now() - new Date().getTimezoneOffset() * 6e4) / 864e5) * 211 % all.length];
  if (preview) { hush(); closePl(); e.dataset.sky = skyNow(); }
  e.classList.remove('out'); e.hidden = false; splashSeen = false; for (const q of ['#dock', '#top', '#main', '#player']) $(q).inert = true;
  $('#sp-cat').innerHTML = CAT;
  $('#sp-hi').textContent = h >= 5 && h < 12 ? '¡Buenos días!' : h >= 12 && h < 20 ? '¡Buenas tardes!' : '¡Buenas noches!';
  $('#sp-w').textContent = used ? `Welcome back. Week ${week().n} of 12, ${plural(n, 'tile')} glazed.` : '24 lessons, 24 categories and 55 verbs';
  $('#sp-word').hidden = !S.set.word; $('#sp-word').innerHTML = `${sayBtn(w.first)}<span><small>Word of the day</small><b lang="es">${esc(w.first)}</b><small>${esc(w.en)}</small></span>`;
  $('#sp-go').textContent = S.set.tap ? 'Tap to enter' : 'Opening the app'; $('#sp-k').textContent = S.set.tap ? 'or press Enter' : 'or tap to skip';
  if (matchMedia('(hover:hover)').matches) $('#sp-go').focus({ preventScroll: true }); clearTimeout(splashT); if (!S.set.tap) splashT = setTimeout(closeSplash, 3600);
  try { sessionStorage.setItem('spanish_zero_splash', '1'); localStorage.setItem('spanish_zero_splash', new Date().toDateString()); } catch (x) {}
};
const closeSplash = () => { const e = $('#splash'); if (e.hidden || splashSeen) return; splashSeen = true; clearTimeout(splashT); hush(); e.classList.add('out'); for (const q of ['#dock', '#top', '#main', '#player']) $(q).inert = false; setTimeout(() => { if (splashSeen) e.hidden = true; }, matchMedia('(prefers-reduced-motion:reduce)').matches ? 0 : 460); $('#title').focus({ preventScroll: true }); };
$('#splash').addEventListener('click', ev => { if (ev.target.closest('.sp-word')) { clearTimeout(splashT); $('#sp-go').focus({ preventScroll: true }); return; } closeSplash(); });

render();
if (!$('#splash').hidden) openSplash();
connect().catch(() => { sync = 'local'; });
if (window.claude?.use) claude.use('tts').then(t => { tts = t; t?.onLine(({ id }) => { const [n, i] = String(id).split(':'); if (pl?.on && +n === pl.n) { pl.i = +i; drawPl(true); } }); }, () => {});
}
