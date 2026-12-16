(() => {
'use strict';
const P = {
  task:'<rect x="4" y="4" width="16" height="16" rx="3"/><path d="M8.5 12.5l2.5 2.5 4.5-5.5"/>', funnel:'<path d="M4 5h16l-6 8v6l-4-2v-4z"/>', chat:'<path d="M4 5h16v11H9l-5 4z"/>', users:'<circle cx="9" cy="8.5" r="3.5"/><path d="M3 19c.5-3.5 3-5 6-5s5.500 1.500 6 5M15.500 5.500a3.500 3.500 0 0 1 0 6M17.500 14.500c2 .6 3.200 2 3.500 4.500"/>',
  chart:'<path d="M4 20h16M7 16v-5M12 16V6M17 16v-8"/>', cal:'<rect x="4" y="5" width="16" height="15" rx="3"/><path d="M4 10h16M8.500 3v4M15.500 3v4"/>', sun:'<circle cx="12" cy="12" r="4"/><path d="M12 3v2M12 19v2M3 12h2M19 12h2M5.600 5.600L7 7M17 17l1.400 1.400M5.600 18.400L7 17M17 7l1.400-1.400"/>', bell:'<path d="M6 16V11a6 6 0 0 1 12 0v5l1.500 2h-15zM10 21h4"/>',
  file:'<path d="M6 3h8l4 4v14H6z"/><path d="M14 3v4h4M9 12h6M9 16h6"/>', flag:'<path d="M6 21V4h11l-2 4 2 4H6"/>', star:'<path d="M12 4l2.500 5 5.500.8-4 3.900.9 5.500L12 16.600 7.100 19.200 8 13.700 4 9.800 9.500 9z"/>', cap:'<path d="M2.500 9.500L12 5l9.500 4.500L12 14z"/><path d="M6.500 11.500V16c1.500 1.500 3.500 2 5.500 2s4-.5 5.500-2v-4.500"/>', key:'<circle cx="8" cy="15" r="4"/><path d="M11 12l8-8M16 7l3 3"/>',
  grid:'<rect x="4" y="4" width="7" height="7" rx="1.500"/><rect x="13" y="4" width="7" height="7" rx="1.500"/><rect x="4" y="13" width="7" height="7" rx="1.500"/><rect x="13" y="13" width="7" height="7" rx="1.500"/>', copy:'<rect x="8" y="8" width="12" height="12" rx="2"/><path d="M16 8V4H4v12h4"/>', money:'<rect x="3" y="6" width="18" height="12" rx="2"/><circle cx="12" cy="12" r="2.500"/>', book:'<path d="M5 4h12a2 2 0 0 1 2 2v14H7a2 2 0 0 1-2-2z"/><path d="M5 17h14"/>',
  arrow:'<path d="M5 12h14M13 6l6 6-6 6"/>', back:'<path d="M15 5l-7 7 7 7"/>', x:'<path d="M6 6l12 12M18 6L6 18"/>', send:'<path d="M4 12l16-8-6 17-3-7z"/>', play:'<path d="M8 5l11 7-11 7z"/>', reset:'<path d="M4 12a8 8 0 1 0 2.400-5.700L4 8.500"/><path d="M4 4v4.500h4.500"/>', plus:'<path d="M12 5v14M5 12h14"/>', search:'<circle cx="11" cy="11" r="6"/><path d="M15.500 15.500L20 20"/>', phone:'<path d="M5 4h4l2 5-2.500 1.500a11 11 0 0 0 5 5L15 13l5 2v4a2 2 0 0 1-2 2A16 16 0 0 1 3 6a2 2 0 0 1 2-2"/>', wrench:'<path d="M14 6a4.500 4.500 0 0 1 6-1l-3 3 2 2 3-3a4.500 4.500 0 0 1-6 5.500L8 20l-4-4 7.500-8"/>',
};
const ic = (n, s = 18) => `<svg class="ic" width="${s}" height="${s}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${P[n]}</svg>`;
const esc = s => String(s ?? '').replace(/[&<>"]/g, c => ({ '&':'&amp;', '<':'&lt;', '>':'&gt;', '"':'&quot;' }[c]));
const $ = (q, r = document) => r.querySelector(q), $$ = (q, r = document) => [...r.querySelectorAll(q)];
const clone = o => JSON.parse(JSON.stringify(o));

/* ---------- роли и их меню: то, что каждый отдел видит слева ---------- */
const ROLES = {
  hunter:{ n:'Охотник', sub:'новые семьи', me:'u1', nav:[['tasks','Задачи','task'],['funnel','Воронка','funnel'],['chats','Переписка','chat'],['clients','Клиенты','users'],['my','Мои показатели','chart']] },
  farmer:{ n:'Фермер', sub:'текущие семьи', me:'u3', nav:[['tasks','Задачи','task'],['funnel','Воронка','funnel'],['chats','Переписка','chat'],['clients','Клиенты','users'],['my','Мои показатели','chart']] },
  head:{ n:'Руководитель продаж', sub:'вся воронка', me:'u5', nav:[['funnel','Воронка','funnel'],['team','Команда','users'],['dups','Дубли','copy'],['clients','Клиенты','search']] },
  tutor:{ n:'Репетитор', sub:'кабинет репетитора', nav:[['today','Сегодня','sun'],['offers','Предложения','bell'],['hours','Мои часы','cal'],['pupils','Ученики','users'],['fbs','Отзывы','file'],['files','Материалы','book']] },
  family:{ n:'Семья', sub:'кабинет в телефоне', nav:[] },
  quality:{ n:'Качество', sub:'контроль уроков', me:'u6', nav:[['flags','Красные флаги','flag'],['tutors','Репетиторы','star'],['claims','Обращения','bell']] },
  hire:{ n:'Найм', sub:'отбор репетиторов', me:'u7', nav:[['cands','Кандидаты','cap'],['study','Обучение','book']] },
  owner:{ n:'Владелец', sub:'видит всё', nav:[['over','Обзор','grid'],['reports','Отделы','chart'],['pay','Зарплаты','money'],['access','Доступы','key']] },
};
const KEY = 'edme-platform-2';
const seed = () => ({ v:1, now:NOW0, role:'hunter', tab:Object.fromEntries(Object.entries(ROLES).map(([k, r]) => [k, r.nav[0]?.[0]])), client:null, ctab:'lessons', fam:'c1', ftab:'home', fgrp:'new', q:'', clients:clone(CLIENTS), tutors:clone(TUTORS), flags:clone(FLAGS), claims:clone(CLAIMS), cands:clone(CANDS), rights:clone(RIGHTS), roles:['hunter','farmer','head','quality','hire'], rsel:'hunter', hoursOk:false, strict:true, flag:'f1', cand:null, room:null, modal:null, guide:false, seen:{}, chat:null, form:{}, staffRole:Object.fromEntries(Object.entries(STAFF).map(([k, s]) => [k, s.role])) });
let S; try { const s = JSON.parse(localStorage.getItem(KEY)); S = s && s.v === 1 ? s : seed(); } catch (e) { S = seed(); }
const save = () => { try { localStorage.setItem(KEY, JSON.stringify(S)); } catch (e) {} };

/* ---------- помощники ---------- */
const DAYS = ['Вс','Пн','Вт','Ср','Чт','Пт','Сб'], MON = ['января','февраля','марта','апреля','мая','июня','июля','августа','сентября','октября','ноября','декабря'];
const pad = n => String(n).padStart(2, '0'), hm = t => { const d = new Date(t); return pad(d.getHours()) + ':' + pad(d.getMinutes()); }, dm = t => { const d = new Date(t); return d.getDate() + ' ' + MON[d.getMonth()]; };
const pl = (n, a, b, c) => n + ' ' + (n % 10 === 1 && n % 100 !== 11 ? a : n % 10 > 1 && n % 10 < 5 && (n % 100 < 10 || n % 100 > 20) ? b : c);
const les = n => pl(n, 'урок', 'урока', 'уроков'), money = n => String(n).replace(/\B(?=(\d{3})+$)/g, ' ') + ' BYN';
const dur = ms => { const m = Math.max(0, Math.round(ms / MIN)); return m < 1 ? 'сейчас' : m < 60 ? m + ' мин' : m < 1440 ? Math.round(m / 60) + ' ч' : pl(Math.round(m / 1440), 'день', 'дня', 'дней'); };
const cl = id => S.clients.find(c => c.id === id), tu = id => S.tutors.find(t => t.id === id), pk = id => PKGS.find(p => p.id === id);
const f1 = n => n.split(' ')[0], ini = n => n.split(' ').map(x => x[0]).join('').slice(0, 2).toUpperCase();
const ava = (t, s = 36) => t?.img ? `<img class="ava" style="width:${s}px;height:${s}px" src="assets/${t.img}.jpg" alt="" />` : `<span class="ava" style="width:${s}px;height:${s}px">${ini(t?.name || '?')}</span>`;
const kid = c => c.child ? `${c.child}, ${c.grade} класс` : 'Ещё не знаем';
const late = c => { const s = ST[c.stage].sla; return s && S.now - c.since > s * HOUR; };
const src = c => c.src === 'ig' ? 'Instagram' : 'Сайт';
const slotAt = (slot, from = S.now) => { const [d, t] = slot.split(' '), [h, m] = t.split(':').map(Number), x = new Date(from); x.setHours(h, m, 0, 0); let a = (DAYS.indexOf(d) - x.getDay() + 7) % 7; if (!a && x <= from) a = 7; x.setDate(x.getDate() + a); return x.getTime(); };
const nextL = c => c.slots?.length ? Math.min(...c.slots.map(s => slotAt(s))) : 0;
const when = t => { const d = Math.round((new Date(t).setHours(0,0,0,0) - new Date(S.now).setHours(0,0,0,0)) / DAY); return (d === 0 ? 'сегодня' : d === 1 ? 'завтра' : DAYS[new Date(t).getDay()] + ', ' + dm(t)) + ', ' + hm(t); };
function lessons(c) {
  const n = c.n || 0, sl = c.slots?.length ? c.slots : ['Вт 17:00'], T = TOPICS[c.subj] || TOPICS['Математика'], out = []; let t = c.idle ? NOW0 - 14 * DAY : S.now;
  for (let i = 0; i < n; i++) { const prev = sl.map(s => slotAt(s, t - 7 * DAY - MIN)).map(x => x >= t ? x - 7 * DAY : x); t = Math.max(...prev); out.push({ at:t, topic:T[(n - 1 - i) % T.length], mark:[7,8,6,8,7,9,8][(i * 3 + n) % 7], st:i === 4 ? 'miss' : '' }); }
  return out;
}
function go(c, stage, note) { c.stage = stage; c.since = S.now; (c.hist = c.hist || []).unshift([S.now, note || ST[stage].n]); }
let tt; const toast = t => { const e = $('#toast'); e.textContent = t; e.classList.add('on'); clearTimeout(tt); tt = setTimeout(() => e.classList.remove('on'), 3600); };
const inGrp = (c, g) => ST[c.stage].g === g && !c.gone;
const mineOnly = r => c => c.m === ROLES[r].me;
const nm = id => STAFF[id]?.name || '';

/* Задача появляется там, где без человека никак: этап ждёт менеджера или завис */
function tasks(r) {
  const g = r === 'hunter' ? 'new' : 'cur', out = [];
  for (const c of S.clients.filter(mineOnly(r)).filter(c => inGrp(c, g))) {
    const s = ST[c.stage];
    if (s.need || late(c)) out.push({ c, t:s.t, late:late(c), left:s.sla * HOUR - (S.now - c.since) });
    if (c.idle) out.push({ c, t:'Две недели без уроков, узнать, что случилось', idle:1, left:5 * HOUR });
    if (c.ask) out.push({ c, t:'Ответить репетитору по этой семье', left:HOUR });
  }
  return out.sort((a, b) => a.left - b.left);
}
const offersT = () => S.clients.filter(c => c.stage === 'match' && c.offers?.t1 === 'wait');
const fbT = () => S.clients.filter(c => c.tutor === 't1' && (c.stage === 'fb' || c.needFb));
const dups = () => S.clients.filter(c => c.dup && !c.gone);
const badge = (r, k) => ({ tasks:() => tasks(r).length, chats:() => S.clients.filter(mineOnly(r)).filter(c => c.stage === 'chat').length, dups:() => dups().length, offers:() => offersT().length, fbs:() => fbT().length, flags:() => S.flags.filter(f => !f.res).length, claims:() => S.claims.filter(k => !k.res).length, cands:() => S.cands.filter(c => c.st === 3 || c.warn && c.st === 2).length })[k]?.() || '';

/* ---------- каркас ---------- */
function render() {
  const r = ROLES[S.role], y = $('#main')?.scrollTop, k = [S.role, S.tab[S.role], S.client, S.ctab, S.ftab].join(), same = render.k === k; render.k = k;
  document.body.dataset.role = S.role;
  $('#top').innerHTML = `<img class="lg" src="assets/edme-logo-white.png" alt="EDme" /><nav aria-label="Роли">${Object.entries(ROLES).map(([k, x]) => `<button class="${S.role === k ? 'on' : ''}" data-a="role" data-v="${k}">${x.n}</button>`).join('')}</nav><button class="gd" data-a="guide">${ic('play', 16)}Сценарии</button><button class="rs" data-a="reset" title="Начать сначала" aria-label="Начать сначала">${ic('reset', 18)}</button>`;
  const nl = $('#top nav'), no = $('#top .on'); if (nl.scrollWidth > nl.clientWidth) nl.scrollLeft = no.offsetLeft - 80;
  if (S.role === 'family') $('#app').innerHTML = family();
  else {
    const me = S.role === 'tutor' ? tu('t1') : { name:nm(r.me) || 'Владелец' };
    $('#app').innerHTML = `<div class="sh"><aside class="sb"><p class="sb__t">${r.n}<span>${r.sub}</span></p>${r.nav.map(n => `<button class="${S.tab[S.role] === n[0] && !S.client ? 'on' : ''}" data-a="tab" data-v="${n[0]}">${ic(n[2])}<span>${n[1]}</span><em>${badge(S.role, n[0])}</em></button>`).join('')}<div class="me">${ava(me, 32)}<span>${me.name}</span></div></aside><main id="main" class="${same ? '' : 'in'}">${S.client && cl(S.client) ? clientPage(cl(S.client)) : view()}</main></div>`;
    if (same && y) $('#main').scrollTop = y;
    const n2 = $('.sb'), o2 = $('.sb .on'); if (o2 && n2.scrollWidth > n2.clientWidth) n2.scrollLeft = o2.offsetLeft - 60;
  }
  $('#guide').innerHTML = S.guide ? guide() : ''; $('#guide').classList.toggle('on', S.guide);
  $('#modal').innerHTML = modal();
  $$('[data-end]').forEach(e => e.scrollTop = e.scrollHeight);
  board(); save();
}
const H = (t, sub, right = '') => `<div class="hd"><div><h1>${t}</h1>${sub ? `<p>${sub}</p>` : ''}</div>${right}</div>`;
const empty = (t, s) => `<div class="pn em"><b>${t}</b><p>${s}</p></div>`;
const seg = (a, items, v) => `<div class="seg">${items.map(x => `<button class="${v === x[0] ? 'on' : ''}" data-a="${a}" data-v="${x[0]}">${x[1]}</button>`).join('')}</div>`;
const btn = (a, t, d = {}, c = 'pri') => `<button class="b ${c}" data-a="${a}" ${Object.entries(d).map(([k, v]) => `data-${k}="${v}"`).join(' ')}>${t}</button>`;
function view() {
  const t = S.tab[S.role];
  return ({ tasks:vTasks, funnel:vFunnel, chats:vChats, clients:vClients, my:vMy, team:vTeam, dups:vDups, today:vToday, offers:vOffers, hours:vHours, pupils:vPupils, fbs:vFbs, files:vFiles, flags:vFlags, tutors:vTutors, claims:vClaims, cands:vCands, study:vStudy, over:vOver, reports:vReports, pay:vPay, access:vAccess })[t]();
}

/* ---------- менеджеры ---------- */
function vTasks() {
  const a = tasks(S.role), l = a.filter(x => x.left < 0);
  return H('Задачи', a.length ? `${pl(a.length, 'задача', 'задачи', 'задач')}${l.length ? `, просрочено ${l.length}` : ''}. Сверху то, что горит` : '') +
    (a.length ? `<div class="pn ls">${a.map(x => `<button class="tk" data-a="open" data-v="${x.c.id}" ${x.idle ? 'data-idle="1"' : ''}><span class="tm ${x.left < 0 ? 'bad' : x.left < HOUR ? 'warn' : ''}">${x.left < 0 ? `просрочено<b>${dur(-x.left)}</b>` : `осталось<b>${dur(x.left)}</b>`}</span><span class="tk__m"><b>${x.t}</b><span>${esc(x.c.parent)}${x.c.child ? `, ${kid(x.c)}, ${x.c.subj.toLowerCase()}` : ', Instagram'}</span></span>${ic('arrow')}</button>`).join('')}</div>` : empty('Задач нет', 'Остальное платформа ведёт сама и позовёт, если кто-то зависнет')) +
    `<p class="nt">Когда всё идёт само, задачи нет. Она появляется, если нужен звонок или семья зависла на этапе</p>`;
}
const card = c => `<button class="kc ${late(c) ? 'lt' : ''}" data-a="open" data-v="${c.id}"><b>${esc(c.parent)}</b><span>${c.child ? `${kid(c)}, ${c.subj.toLowerCase()}` : 'пишет в Instagram'}</span><i>${late(c) ? `завис, ${dur(S.now - c.since)}` : c.stage === 'trial' ? when(slotAt(c.slot)) : c.stage === 'study' ? `осталось ${les(c.pack.left)}` : dur(S.now - c.since)}${S.role === 'head' || S.role === 'owner' ? `<u>${f1(nm(c.m))}</u>` : ''}</i></button>`;
function vFunnel() {
  const all = S.role === 'head', g = all ? S.fgrp : S.role === 'hunter' ? 'new' : 'cur', L = S.clients.filter(c => inGrp(c, g)).filter(c => all || mineOnly(S.role)(c));
  const st = Object.keys(ST).filter(k => ST[k].g === g), w = L.filter(late).length;
  return H('Воронка', `${pl(L.length, 'семья', 'семьи', 'семей')}${w ? `, зависли ${w}` : ''}`, all ? seg('fgrp', [['new','Новые'],['cur','Текущие']], S.fgrp) : '') +
    `<div class="kan" style="--n:${st.length}">${st.map(k => { const a = L.filter(c => c.stage === k).sort((x, y) => x.since - y.since); return `<section><h3>${ST[k].n}<span>${a.length || ''}</span></h3>${a.map(card).join('')}</section>`; }).join('')}</div>`;
}
function vClients() {
  const q = S.q.toLowerCase(), a = S.clients.filter(c => !c.gone).filter(c => !q || [c.parent, c.child, c.subj, c.phone].join(' ').toLowerCase().includes(q));
  return H('Клиенты', 'Одна карточка на семью от первой заявки до последнего урока', `<label class="sr">${ic('search', 16)}<input data-in="q" value="${esc(S.q)}" placeholder="Имя, ребёнок, телефон" /></label>`) +
    `<div class="pn tb"><div class="r5 th"><span>Семья</span><span>Предмет</span><span>Этап</span><span>Репетитор</span><span>Ведёт</span></div>${a.map(c => `<button class="r5" data-a="open" data-v="${c.id}"><span><b>${esc(c.parent)}</b>${c.child ? kid(c) : src(c)}</span><span>${c.subj || '—'}</span><span class="${late(c) ? 'bad' : ''}">${ST[c.stage].n}${c.pack && c.stage !== 'sched' ? `, ${c.pack.left} из ${c.pack.total}` : ''}</span><span>${c.tutor ? tu(c.tutor).name : '—'}</span><span>${nm(c.m)}</span></button>`).join('') || '<p class="pad">Никого не нашли</p>'}</div>`;
}
const kpi = a => `<div class="kpi">${a.map(x => `<div class="pn"><p>${x[0]}</p><b>${x[1]}</b><span>${x[2] || ''}</span></div>`).join('')}</div>`;
function vMy() {
  const h = S.role === 'hunter';
  return H('Мои показатели', 'Декабрь') + kpi(h ? [['Звонки в срок','82%','в ноябре 74%'],['Заявка в пробное','51%','в ноябре 48%'],['Пробное в оплату','47%','в ноябре 45%'],['Оплаты','23','в ноябре 21']] : [['Продлили','71%','в ноябре 66%'],['Продлили без звонка','34%','в ноябре 19%'],['Остались после замены','86%','в ноябре 83%'],['Отработка занятий','88%','в ноябре 85%']]) +
    `<div class="pn"><h2>${h ? 'Где теряются мои семьи' : 'Почему не продлевают'}</h2>${bars(h ? [['Не дозвонились', 14],['Передумали до пробного', 11],['Не пришли на пробное', 8],['Дорого после пробного', 19],['Ушли к другим', 6]] : [['Достигли цели', 9],['Дорого', 6],['Не подошёл репетитор', 5],['Нет времени', 4]])}</div>`;
}
const bars = a => { const m = Math.max(...a.map(x => x[1])); return `<div class="bars">${a.map(x => `<div><span>${x[0]}</span><i><u class="${x[1] === m ? 'a' : ''}" style="width:${x[1] / m * 100}%"></u></i><b>${x[1]}</b></div>`).join('')}</div>`; };

/* ---------- переписка ---------- */
const msgsOf = c => (c.msgs || []).map(m => `<p class="${m[0]}"><span>${({ family:f1(c.parent), tutor:c.tutor ? f1(tu(c.tutor).name) : 'Репетитор', staff:'EDme', bot:'Помощник EDme' })[m[0]]}</span>${esc(m[1])}</p>`).join('');
function chatBox(c, who) {
  const ig = c.stage === 'chat';
  return `<div class="cb"><div class="cb__l" data-end>${msgsOf(c) || '<p class="no">Сообщений пока нет</p>'}</div>${ig && who === 'staff' ? `<div class="qk">${!c.asked ? btn('igask','Узнать класс и предмет', { v:c.id }, '') : btn('igphone','Попросить номер', { v:c.id }, '')}<span>Готовый ответ, можно написать свой</span></div>` : ''}<form data-form="msg" data-v="${c.id}" data-who="${who}"><input name="m" placeholder="Сообщение" autocomplete="off" aria-label="Сообщение" /><button class="b pri sq" aria-label="Отправить">${ic('send')}</button></form></div>`;
}
function vChats() {
  const g = S.role === 'hunter' ? 'new' : 'cur', a = S.clients.filter(mineOnly(S.role)).filter(c => inGrp(c, g)).sort((x, y) => (y.stage === 'chat') - (x.stage === 'chat') || (y.msgs?.length || 0) - (x.msgs?.length || 0)), c = a.find(x => x.id === S.chat) || a[0];
  if (!c) return H('Переписка') + empty('Пока никто не пишет', '');
  return H('Переписка', g === 'new' ? 'Instagram и кабинет семьи в одном окне. Цель переписки — номер для звонка' : 'Семьи и репетиторы пишут здесь, история остаётся в карточке') +
    `<div class="pn ct"><div class="ct__l">${a.map(x => `<button class="${x.id === c.id ? 'on' : ''}" data-a="chat" data-v="${x.id}"><b>${esc(x.parent)}</b><span>${esc(x.msgs?.at(-1)?.[1] || 'Нет сообщений')}</span></button>`).join('')}</div><div class="ct__r"><div class="ct__h"><b>${esc(c.parent)}</b><button class="lk" data-a="open" data-v="${c.id}">Открыть карточку</button></div>${chatBox(c, 'staff')}</div></div>`;
}

/* ---------- карточка клиента: всё, что знает компания ---------- */
function path(c) {
  const ks = Object.keys(ST).filter(k => ST[k].g === ST[c.stage].g && !['swap','rebill'].includes(k)).filter(k => c.src === 'ig' || k !== 'chat'), i = ks.indexOf(c.stage === 'rebill' ? 'low' : c.stage);
  return c.stage === 'swap' ? '' : `<ol class="pt">${ks.map((k, j) => `<li class="${j < i ? 'd' : j === i ? 'n' : ''}">${ST[k].n}</li>`).join('')}</ol>`;
}
function clientPage(c) {
  const t = c.tutor && c.stage !== 'match' ? tu(c.tutor) : null, staff = ['hunter','farmer','head'].includes(S.role);
  const tabs = [['lessons','Занятия'],['journal','Журнал'],['packs','Пакеты'],['chat','Переписка'],['hist','История']];
  const row = (k, v) => v ? `<div><dt>${k}</dt><dd>${esc(v)}</dd></div>` : '';
  return `<button class="bk" data-a="back">${ic('back', 16)}${S.role === 'tutor' ? 'К ученикам' : 'Назад'}</button>
  <div class="hd"><div><h1>${esc(c.parent)}</h1><p>${[c.child && kid(c), c.subj?.toLowerCase(), c.phone, src(c)].filter(Boolean).join(', ')}</p></div>${staff ? `<label class="sel">Ведёт<select data-in="owner" data-v="${c.id}">${Object.entries(STAFF).filter(([, s]) => ['hunter','farmer'].includes(s.role)).map(([k, s]) => `<option value="${k}" ${c.m === k ? 'selected' : ''}>${s.name}</option>`).join('')}</select></label>` : ''}</div>
  ${staff ? path(c) : ''}
  <div class="cg"><div>${staff ? act(c) : ''}
    <div class="tabs">${tabs.map(x => `<button class="${S.ctab === x[0] ? 'on' : ''}" data-a="ctab" data-v="${x[0]}">${x[1]}</button>`).join('')}</div>
    <div class="pn">${({ lessons:cLessons, journal:cJournal, packs:cPacks, chat:c => chatBox(c, S.role === 'tutor' ? 'tutor' : 'staff'), hist:cHist })[S.ctab](c)}</div></div>
  <aside><div class="pn"><h2>С чем пришли</h2><dl>${row('Цель', c.goal)}${row('Оценка сейчас', c.mark)}${row('Удобно', c.when)}${row('Комментарий', c.note)}${!c.goal && !c.when ? '<p class="mu">Заполнится после звонка</p>' : ''}</dl></div>
    ${t ? `<div class="pn"><h2>Репетитор</h2><div class="pr">${ava(t, 44)}<span><b>${t.name}</b>${c.slots?.join(', ') || (c.slot ? 'пробное, ' + c.slot : '')}</span></div></div>` : ''}
    ${c.pack ? `<div class="pn"><h2>Пакет<span>осталось ${c.pack.left} из ${c.pack.total}</span></h2>${cells(c.pack)}</div>` : ''}
    ${c.dup ? `<div class="pn wr"><h2>Похожа на ${esc(cl(c.dup).parent)}</h2><p>Имя, класс и предмет совпали, номера разные. Решает руководитель</p></div>` : ''}</aside></div>`;
}
const cells = p => `<div class="cl">${Array.from({ length:p.total }, (_, i) => `<i class="${i < p.total - p.left ? 'd' : ''}"></i>`).join('')}</div>`;
function cLessons(c) {
  const a = lessons(c), nx = nextL(c);
  if (!a.length && !nx && !c.fb) return `<p class="mu">Занятий ещё не было</p>`;
  return (nx && c.stage !== 'sched' ? `<div class="ln nx"><time>${when(nx)}</time><span><b>Следующий урок</b>${c.subj}, ${tu(c.tutor).name}</span><button class="lk" data-a="copy">Ссылка на урок</button></div>` : '') +
    a.map((l, i) => `<details class="ln" ${i === 0 ? 'open' : ''}><summary><time>${dm(l.at)}, ${hm(l.at)}</time><span><b>${l.st ? 'Пропуск' : l.topic}</b></span>${l.st ? '' : `<em>${l.mark}</em>`}</summary>${l.st ? '<p>Предупредили меньше чем за сутки</p>' : `<p>Разобрали тему «${l.topic}», решили шесть заданий, в двух были ошибки. Домашнее задание выдано</p>`}</details>`).join('') +
    (c.fb ? `<details class="ln" ${a.length ? '' : 'open'}><summary><time>Пробное</time><span><b>Отзыв репетитора</b></span></summary><p>${esc(c.fb.text)}</p></details>` : '');
}
function cJournal(c) {
  const a = lessons(c).reverse(); if (!a.length) return '<p class="mu">Журнал появится после первого урока</p>';
  return `<div class="jr">${a.map(l => `<div class="${l.st}"><span>${new Date(l.at).getDate()}.${pad(new Date(l.at).getMonth() + 1)}</span><b>${l.st ? 'н' : l.mark}</b></div>`).join('')}</div><p class="mu">Был на ${a.filter(l => !l.st).length} из ${les(a.length)}, «н» — пропуск</p>`;
}
function cPacks(c) {
  if (!c.pack) return '<p class="mu">Пакета пока нет</p>'; const a = lessons(c);
  return `<h2>${c.pack.total} уроков, осталось ${c.pack.left}</h2>${cells(c.pack)}<div class="wo">${a.map(l => `<div><time>${dm(l.at)}</time><span>${l.st ? 'Пропуск, предупредили поздно' : l.topic}</span><b>−1</b></div>`).join('') || '<p class="mu">Списаний ещё не было</p>'}</div>`;
}
function cHist(c) {
  const a = [...(c.hist || []), [c.hist?.length ? c.hist.at(-1)[0] - HOUR : c.since, c.src === 'ig' ? 'Написали в Instagram' : 'Заявка с сайта']];
  return `<div class="wo">${a.map(h => `<div><time>${dm(h[0])}, ${hm(h[0])}</time><span>${esc(h[1])}</span></div>`).join('')}</div>`;
}

/* ---------- панель «Сейчас»: одно действие на этап ---------- */
const CHO = { goal:['Подтянуть оценку','Закрыть пробелы','Подготовка к ЦТ','Восемь к концу года'], mark:['4','5','6','7','8'], when:['После 16:00','После 18:00','Днём','По выходным'] };
const chips = (k, a, v) => `<div class="chs">${a.map(x => `<button class="${v === x ? 'on' : ''}" data-a="f" data-k="${k}" data-v="${x}">${x}</button>`).join('')}</div>`;
const fr = (l, h) => `<div class="fr"><span>${l}</span>${h}</div>`;
const rank = c => S.tutors.filter(t => t.subj.includes(c.subj) && c.grade >= t.g[0] && c.grade <= t.g[1] && !t.stop).sort((a, b) => (b.conv + (100 - b.load) / 4) - (a.conv + (100 - a.load) / 4));
const N = (h, p, body = '') => `<section class="pn now"><h2>${h}</h2>${p ? `<p>${p}</p>` : ''}${body}</section>`;
function act(c) {
  const t = c.tutor && tu(c.tutor), F = S.form, i = { v:c.id };
  if (c.idle) return N('Две недели без уроков', `${c.child} не занимается с конца ноября, хотя в пакете ещё ${les(c.pack.left)}. Чем дольше пауза, тем реже продлевают`, `<div class="rw">${btn('idle', 'Позвонили, вернулись в расписание', i)}</div>`);
  if (c.ask) return N('Вопрос от репетитора', `${f1(t.name)}: «Мама просит перенести субботу на воскресенье. У меня окно в 12:00, можно?»`, `<div class="rw">${btn('ask', 'Да, перенести', i)}${btn('ask', 'Нет, оставить', i, '')}</div>`);
  switch (c.stage) {
    case 'chat': return N('Взять номер', 'Когда семья пришлёт телефон, карточка сама встанет в очередь на звонок', `<div class="in">${chatBox(c, 'staff')}</div>`);
    case 'call':
      if (!c.calling) return N('Позвонить семье', c.dup ? 'Возможно, это та же семья, что и Ольга Ковальчук. Проверьте, чтобы не позвонить дважды' : `На сайте обещали звонок в течение часа. ${late(c) ? 'Время вышло' : `Осталось ${dur(HOUR - (S.now - c.since))}`}`, `<div class="rw">${btn('call', ic('phone', 16) + 'Позвонить', i)}${btn('noans', 'Не берут трубку', i, '')}</div>`);
      return N('Что узнали на звонке', 'Заполнено из записи разговора. Проверьте и поправьте', fr('Цель', chips('goal', CHO.goal, F.goal)) + fr('Оценка', chips('mark', CHO.mark, F.mark)) + fr('Удобно', chips('when', CHO.when, F.when)) + fr('Пробное', chips('slot', ['Чт 17:00','Чт 18:00','Пт 18:00','Сб 11:00'], F.slot)) + fr('Комментарий', `<textarea data-in="note" rows="2">${esc(F.note)}</textarea>`) + `<div class="rw">${btn('qual', 'Подобрать репетитора', i)}</div>`);
    case 'match': {
      const a = rank(c), o = c.offers || {}, w = Object.values(o).includes('wait'), L = { wait:'ждём ответа', no:'не может', yes:'берёт' };
      return N(w ? 'Ждём, кто возьмёт первым' : Object.keys(o).length ? 'Никто не взял, решите вручную' : 'Кому предложить', `Семье сказали: пробное ${when(slotAt(c.slot))}. Имя репетитора назовём, когда он подтвердит`,
        `<div class="tl">${a.map(t => `<div>${ava(t, 40)}<span><b>${t.name}</b>платят после пробного ${t.conv}%, загрузка ${t.load}%</span>${o[t.id] ? `<em class="${o[t.id]}">${L[o[t.id]]}</em>` : `<em>${t.hrs.includes(c.slot) ? 'свободно' : 'другое время'}</em>`}${o[t.id] === 'no' || !o[t.id] && Object.keys(o).length ? btn('force', 'Уговорили', { v:c.id, t:t.id }, 'sm') : ''}</div>`).join('') || '<p class="mu">По этому предмету никого нет</p>'}</div>${Object.keys(o).length ? (w ? '' : `<div class="rw">${btn('retime', 'Предложить другое время', i, '')}</div>`) : `<div class="rw">${btn('offer', `Предложить ${a.length > 2 ? 'троим сразу' : 'всем'}`, i)}</div>`}`);
    }
    case 'trial': return N(`Пробное ${when(slotAt(c.slot))}`, `${t.name} подтвердил${/[ая]$/.test(f1(t.name)) ? 'а' : ''}. Семье и репетитору напомним за 24 и за 6 часов`, `<div class="rw">${btn('trialdone', 'Промотать до конца пробного', i, '')}</div>`);
    case 'fb': return N('Ждём отзыв репетитора', `${t.name} провёл${/[ая]$/.test(f1(t.name)) ? 'а' : ''} пробное ${dur(S.now - c.since)} назад. Черновик отзыва уже готов, нужно только проверить`, `<div class="rw">${btn('nudge', c.nudged ? 'Напомнили' : 'Напомнить', i, c.nudged ? 'off' : 'pri')}</div>`);
    case 'talk': return N('Позвонить родителю', 'Отзыв у семьи в кабинете. Родители чаще платят, когда им рассказали голосом', `<blockquote>${esc(c.fb.text)}</blockquote>${fr('Пакет', `<div class="chs">${PKGS.map(p => `<button class="${(c.pick || c.fb.rec) === p.id ? 'on' : ''}" data-a="pick" data-c="${c.id}" data-v="${p.id}">${p.name}, ${les(p.n)}</button>`).join('')}</div>`)}<div class="rw">${btn('bill', `Выставить счёт на ${money(pk(c.pick || c.fb.rec).price)}`, i)}${btn('think', 'Попросили подумать', i, '')}</div>`);
    case 'bill': case 'rebill': return N('Счёт отправлен', `${money(pk(c.pick).price)}, пакет «${pk(c.pick).name}». Время репетитора держим за семьёй неделю`, `<div class="rw">${btn('tofam', 'Открыть кабинет семьи', i)}${btn('resend', 'Отправить ещё раз', i, '')}</div>`);
    case 'sched': {
      const h = [...new Set([...c.want, ...t.hrs])].sort((a, b) => DAYS.indexOf(a.slice(0, 2)) - DAYS.indexOf(b.slice(0, 2)) || a.localeCompare(b)), both = x => c.want.includes(x) && t.hrs.includes(x), s = F.sl || h.filter(both).slice(0, 2);
      return N('Согласовать расписание', `Совпало ${pl(h.filter(both).length, 'окно', 'окна', 'окон')}. Предложите семье, платформа поставит занятия на весь пакет`, `<div class="mt"><div class="mt__h"><span></span><span>Семье удобно</span><span>Репетитор свободен</span><span></span></div>${h.map(x => `<div class="${both(x) ? 'ok' : ''}"><b>${x}</b><i class="${c.want.includes(x) ? 'y' : ''}"></i><i class="${t.hrs.includes(x) ? 'y' : ''}"></i>${both(x) ? `<button class="b sm ${s.includes(x) ? 'pri' : ''}" data-a="slot" data-v="${x}" data-all="${s}">${s.includes(x) ? 'Выбрано' : 'Выбрать'}</button>` : '<span></span>'}</div>`).join('')}</div><div class="rw">${btn('plan', `Поставить ${les(c.pack.left)}`, { v:c.id, s:s })}</div>`);
    }
    case 'study': return c.swapped ? N('Новый репетитор', `${t.name}, ${c.slots.join(', ')}. Остаток пакета сохранён`) : '';
    case 'low': return N(`Осталось ${les(c.pack.left)}`, 'Семье напомнили в кабинете, но пакет ещё не продлён', `<blockquote>За 14 уроков оценка выросла с 6 до 8. Дроби и уравнения закрыли, дальше функции</blockquote>${fr('Пакет', `<div class="chs">${PKGS.map(p => `<button class="${(c.pick || 'std') === p.id ? 'on' : ''}" data-a="pick" data-c="${c.id}" data-v="${p.id}">${p.name}, ${les(p.n)}</button>`).join('')}</div>`)}<div class="rw">${btn('bill', `Выставить счёт на ${money(pk(c.pick || 'std').price)}`, i)}</div>`);
    case 'swap': { const a = rank(c).filter(x => x.id !== c.tutor); return N('Нужен другой репетитор', `${c.why}. В пакете ${les(c.pack.left)}, они сохранятся`, `<div class="tl">${a.map(t => `<div>${ava(t, 40)}<span><b>${t.name}</b>${t.hrs.slice(0, 3).join(', ')}</span><em>загрузка ${t.load}%</em>${btn('swap', 'Назначить', { v:c.id, t:t.id }, 'sm')}</div>`).join('')}</div>`); }
  }
}

/* ---------- руководитель ---------- */
function vTeam() {
  const r = Object.entries(STAFF).filter(([, s]) => ['hunter','farmer'].includes(s.role)), X = { u1:[34,82,47], u2:[41,63,39], u3:[96,88,71], u4:[104,79,64] };
  return H('Команда', 'Кому помочь и кому передать семьи') + `<div class="pn tb"><div class="r5 th"><span>Менеджер</span><span>Семей в работе</span><span>Зависли</span><span>Задачи в срок</span><span>Конверсия</span></div>${r.map(([k, s]) => { const w = S.clients.filter(c => c.m === k && !c.gone && late(c)).length; return `<div class="r5"><span><b>${s.name}</b>${ROLES[s.role].n.toLowerCase()}</span><span>${X[k][0]}</span><span class="${w ? 'bad' : ''}">${w || 'нет'}</span><span>${X[k][1]}%</span><span>${X[k][2]}%</span></div>`; }).join('')}</div>
  <div class="pn"><h2>Сейчас зависли</h2>${S.clients.filter(c => !c.gone && late(c)).map(c => `<button class="tk" data-a="open" data-v="${c.id}"><span class="tm bad">завис<b>${dur(S.now - c.since)}</b></span><span class="tk__m"><b>${ST[c.stage].t}</b><span>${esc(c.parent)}, ведёт ${nm(c.m)}</span></span>${ic('arrow')}</button>`).join('') || '<p class="mu">Никто</p>'}</div>`;
}
function vDups() {
  const a = dups();
  return H('Дубли', 'Если совпало всё, платформа объединяет сама. Если что-то отличается, спрашивает вас') + (a.map(c => { const o = cl(c.dup), R = [['Родитель', o.parent, c.parent],['Телефон', o.phone, c.phone],['Ребёнок', o.child, c.child],['Класс', o.grade, c.grade],['Предмет', o.subj, c.subj],['Откуда', src(o), src(c)],['Ведёт', nm(o.m), nm(c.m)]], same = (x, y, n) => x === y || !n && String(y).startsWith(String(x).slice(0, 4));
    return `<div class="pn"><div class="dp"><div class="th"><span></span><span>Первая заявка</span><span>Новая заявка</span></div>${R.map((r, n) => `<div class="${same(r[1], r[2], n) ? '' : 'df'}"><span>${r[0]}</span><b>${esc(r[1])}</b><b>${esc(r[2])}</b></div>`).join('')}</div><p class="mu">Похоже, номера оставили мама и папа</p><div class="rw">${btn('merge', 'Это одна семья, объединить', { v:c.id })}${btn('notdup', 'Разные семьи', { v:c.id }, '')}</div></div>`; }).join('') || empty('Дублей нет', 'Новые совпадения появятся здесь'));
}

/* ---------- репетитор ---------- */
const lock = () => `<div class="pn lk1"><h2>Сначала отметьте часы на следующую неделю</h2><p>Пока часов нет, платформа не может предлагать вам пробные. Это меньше минуты</p>${btn('tab', 'Отметить часы', { v:'hours' })}</div>`;
function vToday() {
  if (S.room) return room();
  const P = S.clients.filter(c => c.tutor === 't1' && c.slots && nextL(c)), d = [['16:00','c15'],['19:00','c10']];
  return H('Среда, 16 декабря', 'Два урока') + (S.hoursOk ? '' : lock()) + `<div class="cg"><div class="pn nl"><img src="assets/misha.jpg" alt="" /><div><p class="mu">Через 40 минут</p><h2 class="big">16:00, Артём</h2><p>8 класс, математика. Тема: линейная функция</p><div class="rw">${btn('room', 'Открыть урок')}${btn('open', 'Карточка ученика', { v:'c15' }, '')}</div></div></div>
  <aside><div class="pn"><h2>Уроки</h2>${d.map(x => `<button class="tk" data-a="open" data-v="${x[1]}"><span class="tm"><b>${x[0]}</b></span><span class="tk__m"><b>${cl(x[1]).child}</b><span>${cl(x[1]).grade} класс</span></span></button>`).join('')}</div>${fbT().length ? `<div class="pn"><h2>Ждут отзыв</h2>${fbT().map(c => `<button class="tk" data-a="tab" data-v="fbs"><span class="tk__m"><b>${c.child}, пробное</b><span>черновик готов</span></span>${ic('arrow')}</button>`).join('')}</div>` : ''}</aside></div>`;
}
function room() {
  return `<div class="rm"><div class="rm__b"><canvas id="bd"></canvas><div class="rm__t"><b>Линейная функция</b><span>Рисовать можно обоим</span></div>${S.room.file ? `<div class="rm__f"><b>${S.room.file}</b><p>y = kx + b</p><p>1. Постройте y = 2x − 1</p><p>2. Где прямая пересекает ось y?</p></div>` : ''}</div><aside><img src="assets/anna.jpg" alt="" /><img src="assets/misha.jpg" alt="" />${btn('rfile', 'Взять из материалов', {}, '')}${btn('rclear', 'Стереть доску', {}, '')}${btn('rend', 'Завершить урок')}</aside></div>`;
}
function vOffers() {
  if (!S.hoursOk) return H('Предложения') + lock(); const a = offersT();
  return H('Предложения', 'Пробное получают сразу несколько репетиторов. Кто взял первым, тот и ведёт') + (a.map(c => `<div class="pn of"><div><p class="mu">Пробный урок, 30 минут</p><h2 class="big">${when(slotAt(c.slot))}</h2><p>${c.grade} класс, ${c.subj.toLowerCase()}. ${c.goal}, сейчас ${c.mark}</p>${c.note ? `<blockquote>${esc(c.note)}</blockquote>` : ''}</div><div class="rw">${btn('take', 'Беру', { v:c.id })}${btn('refuse', 'Не могу', { v:c.id }, '')}</div></div>`).join('') || empty('Новых предложений нет', 'Придёт уведомление в Viber или Telegram'));
}
const HRS = ['11:00','12:00','15:00','16:00','17:00','18:00','19:00','20:00'], BUSY = ['Ср 16:00','Ср 19:00','Пт 16:00'];
function vHours() {
  const t = tu('t1'), D = ['Пн','Вт','Ср','Чт','Пт','Сб'];
  return H('Мои часы', 'На 21–26 декабря. По этим окнам вам предлагают пробные', S.hoursOk ? '<span class="ok">Часы подтверждены</span>' : btn('hok', 'Подтвердить часы')) + `<div class="pn"><div class="hg"><span></span>${D.map(d => `<span>${d}</span>`).join('')}${HRS.map(h => `<span>${h}</span>${D.map(d => { const k = d + ' ' + h, b = BUSY.includes(k) || S.clients.some(c => c.tutor === 't1' && c.slots?.includes(k)); return b ? '<button class="bz" disabled>урок</button>' : `<button class="${t.hrs.includes(k) ? 'on' : ''}" data-a="hr" data-v="${k}" aria-label="${k}">${t.hrs.includes(k) ? 'свободно' : ''}</button>`; }).join('')}`).join('')}</div></div><p class="nt">Окна скопировали с прошлой недели. Уберите лишнее, добавьте новое и подтвердите</p>`;
}
function vPupils() {
  if (!S.hoursOk) return H('Ученики') + lock(); const a = S.clients.filter(c => c.tutor === 't1' && c.pack);
  return H('Ученики', 'Писать семье можно прямо отсюда') + `<div class="pn tb"><div class="r5 th"><span>Ученик</span><span>Цель</span><span>Уроки</span><span>Расписание</span><span>Последняя оценка</span></div>${a.map(c => `<button class="r5" data-a="open" data-v="${c.id}"><span><b>${c.child}</b>${c.grade} класс</span><span>${c.goal}</span><span>${c.pack.left} из ${c.pack.total}</span><span>${c.slots?.join(', ') || 'согласуем'}</span><span>${lessons(c)[0]?.mark || '—'}</span></button>`).join('')}</div>`;
}
function vFbs() {
  const c = fbT().find(x => x.id === S.form.who) || fbT()[0]; if (!c) return H('Отзывы') + empty('Все отзывы отправлены', 'Следующий понадобится после третьего, шестого и дальше каждого шестого урока');
  const k0 = 'fb' + c.id, F = S.form[k0] || (S.form[k0] = c.needFb ? { th:'Хорошо', pr:'Нормально', at:'Хорошо', rec:'std', text:'За шесть уроков Артём разобрался с линейной функцией и сам строит графики. Следующая цель — задачи с параметром' } : { th:'Нормально', pr:'Слабо', at:'Хорошо', rec:'std', text:`${c.child} понимает правило, но путается, когда нужно применить его в уравнении. Вычисления уверенные. Предлагаю начать с дробей и через три урока перейти к уравнениям` });
  const o = ['Хорошо','Нормально','Слабо'], ch = (k, a) => `<div class="chs">${a.map(x => `<button class="${F[k] === x[0] ? 'on' : ''}" data-a="fbv" data-c="${c.id}" data-k="${k}" data-v="${x[0]}">${x[1]}</button>`).join('')}</div>`, O = o.map(x => [x, x]);
  return H('Отзывы', 'Черновик собран из записи урока. Поправьте, если что-то не так', fbT().length > 1 ? seg('who', fbT().map(x => [x.id, x.child]), c.id) : '') + `<div class="pn fm"><h2>${c.child}, ${c.grade} класс. ${c.needFb ? 'Отзыв за шесть уроков' : 'Пробный урок'}</h2>${fr('Теория', ch('th', O))}${fr('Практика', ch('pr', O))}${fr('Внимание', ch('at', O))}${fr('Для родителей', `<textarea data-in="fbt" data-v="${c.id}" rows="4">${esc(F.text)}</textarea>`)}${fr('Сколько уроков', ch('rec', PKGS.map(p => [p.id, les(p.n)])))}<div class="rw">${btn('fbsend', 'Отправить семье', { v:c.id })}</div></div>`;
}
const vFiles = () => S.hoursOk ? H('Материалы', 'Откройте, задайте на дом или выведите на доску') + `<div class="pn tb"><div class="r4 th"><span>Материал</span><span>Предмет</span><span>Тип</span><span></span></div>${FILES.map((f, i) => `<div class="r4"><span><b>${f[0]}</b></span><span>${f[1]}</span><span>${f[2]}</span><span class="ra">${btn('hw', S.seen['hw' + i] ? 'Задано Артёму' : 'Задать на дом', { v:i }, 'sm ' + (S.seen['hw' + i] ? 'off' : ''))}</span></div>`).join('')}</div>` : H('Материалы') + lock();

/* ---------- семья ---------- */
function family() {
  const c = cl(S.fam) || S.clients[0], L = S.clients.filter(x => !x.gone && x.child && ['c1','c6','c7','c9','c10','c12'].includes(x.id) || x.id === S.fam);
  return `<div class="fam"><div class="fam__l"><h1>Кабинет семьи</h1><p>Вход по ссылке из сообщения, пароль не нужен. Выберите семью, чтобы увидеть кабинет на разных этапах</p>${[...new Set(L)].map(x => `<button class="${x.id === c.id ? 'on' : ''}" data-a="fam" data-v="${x.id}"><b>${esc(x.parent)}</b><span>${ST[x.stage].g === 'new' ? ({ call:'оставили заявку', match:'ждут пробное', trial:'ждут пробное', fb:'прошли пробное', talk:'получили отзыв', bill:'получили счёт', chat:'пишут в Instagram' })[x.stage] : ({ sched:'оплатили, выбирают время', study:'занимаются', low:'пакет заканчивается', rebill:'получили счёт', swap:'ждут замену' })[x.stage]}</span></button>`).join('')}</div>
  <div class="ph"><div class="ph__s"><div class="ph__b"><span>${hm(S.now)}</span></div><div class="ph__c">${famBody(c)}</div>${c.pack || c.fb ? `<nav>${[['home','Главная','sun'],['fb','Отзывы','file'],['chat','Чат','chat']].map(x => `<button class="${S.ftab === x[0] ? 'on' : ''}" data-a="ftab" data-v="${x[0]}">${ic(x[2], 20)}${x[1]}</button>`).join('')}</nav>` : ''}${payM(c)}</div></div></div>`;
}
function famBody(c) {
  const t = c.tutor && tu(c.tutor), lg = '<img class="plg" src="assets/edme-logo.png" alt="EDme" />';
  if (S.ftab === 'chat' && (c.pack || c.fb)) return `<h2>${t ? f1(t.name) + ' и EDme' : 'EDme'}</h2>${chatBox(c, 'family')}`;
  if (S.ftab === 'fb' && (c.pack || c.fb)) { const f = c.fb || { th:'Хорошо', pr:'Нормально', at:'Хорошо', text:`${c.child} стал${/[ая]$/.test(c.child) ? 'а' : ''} увереннее: начинает решать без подсказки. Осталось закрепить сложные задания` }; return `<h2>Отзывы</h2><p class="mu">${c.n > 2 ? 'После 6 уроков' : 'После пробного'}</p>${[['Теория', f.th],['Практика', f.pr],['Внимание', f.at]].map(x => `<div class="fv"><span>${x[0]}</span><b class="${x[1] === 'Слабо' ? 'warn' : ''}">${x[1]}</b></div>`).join('')}<blockquote>${esc(f.text)}</blockquote>`; }
  const packs = `<div class="pks">${PKGS.map(p => `<button class="${(c.pick || 'std') === p.id ? 'on' : ''}" data-a="pick" data-c="${c.id}" data-v="${p.id}"><span><b>${p.name}</b>${les(p.n)}, ${p.m}</span><b>${money(p.price)}</b></button>`).join('')}</div>${btn('payopen', `Оплатить ${money(pk(c.pick || 'std').price)}`, { v:c.id }, 'pri w')}`;
  switch (c.stage) {
    case 'chat': case 'call': return lg + `<h2>Заявка у нас</h2><p>Позвоним в течение часа, уточним запрос и запишем на бесплатный урок</p><div class="pb"><span>${kid(c)}</span><b>${c.subj}</b></div>`;
    case 'match': return lg + `<h2>Записали ${when(slotAt(c.slot))}</h2><p>Подбираем репетитора под вашу цель. Пришлём имя и ссылку на урок, как только он подтвердит</p><div class="pb"><span>${c.goal}</span><b>${c.subj}</b></div>`;
    case 'trial': return lg + `<h2>Пробный урок ${when(slotAt(c.slot))}</h2><div class="pt1">${ava(t, 56)}<span><b>${t.name}</b>${c.subj}</span></div><p>Кнопка входа откроется за 10 минут. Ничего скачивать не нужно</p>${btn('trialdone', 'Войти в урок', { v:c.id }, 'pri w')}`;
    case 'fb': return lg + `<h2>Как всё прошло</h2><p>${f1(t.name)} готовит отзыв, он появится здесь сегодня</p>`;
    case 'talk': case 'bill': return lg + `<h2>${c.child}: первый урок позади</h2><blockquote>${esc(c.fb.text)}</blockquote><h3>Пакет занятий</h3>${packs}`;
    case 'sched': return lg + `<h2>Когда удобно заниматься?</h2><p>Отметьте всё, что подходит. Темнее те часы, когда репетитор свободен</p><div class="wt">${['Вт 17:00','Ср 18:00','Чт 17:00','Чт 18:00','Пт 17:00','Сб 11:00'].map(x => `<button class="${c.want.includes(x) ? 'on' : ''} ${t.hrs.includes(x) ? 'fr' : ''}" data-a="want" data-c="${c.id}" data-v="${x}">${x}</button>`).join('')}</div><p class="mu">Менеджер подтвердит расписание</p>`;
    case 'swap': return lg + `<h2>Подбираем другого репетитора</h2><p>Оставшиеся ${les(c.pack.left)} сохраняются</p>`;
    default: { const nx = nextL(c), low = ['low','rebill'].includes(c.stage); return lg + (low ? `<h2>Осталось ${les(c.pack.left)}</h2><p>Продлите, и время останется за вами</p>${packs}` : `<p class="mu">Следующий урок</p><h2>${when(nx)}</h2><div class="pt1">${ava(t, 56)}<span><b>${t.name}</b>${c.subj}</span></div><div class="rw">${btn('famlink', 'Перенести', {}, '')}</div>`) + `<h3>Пакет<span>осталось ${c.pack.left} из ${c.pack.total}</span></h3>${cells(c.pack)}${c.n ? `<h3>Домашнее задание</h3><p>Карточка с шестью примерами, до следующего урока</p>` : ''}`; }
  }
}
const payM = c => S.modal?.t !== 'pay' ? '' : `<div class="pm"><div><button class="xb" data-a="close" aria-label="Закрыть">${ic('x')}</button><p class="mu">bePaid</p><h2>${money(pk(c.pick || 'std').price)}</h2><p>Пакет «${pk(c.pick || 'std').name}», ${les(pk(c.pick || 'std').n)}</p>${btn('pay', 'Оплатить', { v:c.id }, 'pri w')}<p class="mu">Демо, деньги не списываются</p></div></div>`;

/* ---------- качество ---------- */
function vFlags() {
  const a = S.flags, f = a.find(x => x.id === S.flag) || a[0];
  return H('Красные флаги', 'Катя Клэп послушала все уроки за день и отобрала те, где что-то не так') + `<div class="pn ct"><div class="ct__l">${a.map(x => `<button class="${x.id === f.id ? 'on' : ''}" data-a="flag" data-v="${x.id}"><b>${tu(x.t).name}<em class="${x.res ? '' : 'bad'}">${x.res ? (x.res === 'ok' ? 'снят' : 'подтверждён') : String(x.score).replace('.', ',')}</em></b><span>${x.why[0]}</span></button>`).join('')}</div><div class="ct__r fl"><h2 class="big">${tu(f.t).name}, оценка урока ${String(f.score).replace('.', ',')}</h2><p>${f.who}, ${f.subj.toLowerCase()}, ${dm(f.at)}</p><ul>${f.why.map(w => `<li>${w}</li>`).join('')}</ul><h3>Что услышала</h3><div class="qt">${f.q.map(q => `<p><time>${q[0]}</time><b>${q[1]}</b>${q[2]}</p>`).join('')}</div>${f.res ? `<p class="ok">${f.res === 'ok' ? 'Флаг снят, оценка не изменится' : 'Репетитор на контроле, новые пробные ему пока не предлагаем'}</p>` : `<div class="rw">${btn('fbad', 'Подтвердить, взять на контроль', { v:f.id })}${btn('fok', 'Всё в порядке, снять', { v:f.id }, '')}</div>`}</div></div>`;
}
const vTutors = () => H('Репетиторы', 'За декабрь. Из этих цифр складывается, кому первому предложат пробное') + `<div class="pn tb"><div class="r6 th"><span>Репетитор</span><span>Оценка уроков</span><span>Платят после пробного</span><span>Отработка занятий</span><span>Загрузка</span><span>Статус</span></div>${[...S.tutors].sort((a, b) => b.mark - a.mark).map(t => `<div class="r6"><span class="pr">${ava(t)}<span><b>${t.name}</b>${t.subj.join(', ')}</span></span><span class="${t.mark < 7 ? 'bad' : ''}">${String(t.mark).replace('.', ',')}</span><span>${t.conv}%</span><span>${t.done}%</span><span>${t.load}%</span><span>${t.stop ? '<em class="bad">на контроле</em>' : 'в работе'}</span></div>`).join('')}</div>`;
const vClaims = () => H('Обращения', 'Жалобы и поломки от семей и репетиторов') + S.claims.map(k => `<div class="pn of"><div><p class="mu">${k.tech ? 'Техподдержка' : 'Жалоба'}, ${dur(S.now - k.at)} назад</p><h2>${k.from}</h2><p>${k.text}</p></div>${k.res ? `<p class="ok">${k.res}</p>` : `<div class="rw">${k.tech ? btn('claim', 'Отправить инструкцию', { v:k.id, r:'Инструкция отправлена' }) : btn('claim', 'Разобраться с репетитором', { v:k.id, r:'Репетитору написали, замену подбирает фермер' })}</div>`}</div>`).join('');

/* ---------- найм ---------- */
function vCands() {
  const A = { 2:['Засчитать тест','Пересдать'], 3:['Взять на обучение','Отказать'], 5:['Договор подписан'] };
  return H('Кандидаты', 'Бот ведёт анкету, курс и тест. Вы решаете по демо-уроку') + `<div class="kan" style="--n:7">${CSTAGE.map((n, i) => { const a = S.cands.filter(c => c.st === i); return `<section><h3>${n}<span>${a.length || ''}</span></h3>${a.map(c => `<button class="kc ${c.warn ? 'lt' : ''} ${S.cand === c.id ? 'sl' : ''}" data-a="cand" data-v="${c.id}"><b>${c.name}</b><span>${c.subj}</span><i>${c.warn || dur(S.now - c.at)}</i></button>`).join('')}</section>`; }).join('')}</div>` +
    (S.cand ? (c => `<div class="pn of cd"><div class="pr">${ava(c, 56)}<span><h2>${c.name}</h2>${c.subj}, ${c.hrs} часов в неделю</span></div><p>${c.info}${c.warn ? `. <b class="bad">${c.warn}</b>` : ''}</p><div class="rw">${A[c.st] ? btn('cnext', A[c.st][0], { v:c.id }) + (A[c.st][1] ? btn('cno', A[c.st][1], { v:c.id }, '') : '') : c.st === 6 ? '<p class="ok">Уже в подборе</p>' : '<p class="mu">Сейчас ведёт бот, ваше решение не нужно</p>'}</div></div>`)(S.cands.find(c => c.id === S.cand)) : '');
}
const vStudy = () => H('Обучение', 'Кто застрял и на чём', `<label class="sw"><input type="checkbox" data-in="strict" ${S.strict ? 'checked' : ''} /><i></i>Не сдал — дальше не пускаем</label>`) + `<div class="pn tb"><div class="r6 c5 th"><span>Кандидат</span>${COURSES.map(c => `<span>${c}</span>`).join('')}<span></span></div>${S.cands.filter(c => c.course).map(c => { const i = c.course.indexOf(0); return `<div class="r6 c5"><span><b>${c.name}</b>${c.subj}</span>${c.course.map((x, j) => `<span class="${x ? 'ok' : j === i && c.warn ? 'bad' : 'mu'}">${x ? 'сдано' : j === i ? (c.warn ? 'не сдано' : 'проходит') : S.strict ? 'закрыт' : 'открыт'}</span>`).join('')}<span class="ra">${btn('remind', S.seen['r' + c.id] ? 'Напомнили' : 'Напомнить', { v:c.id }, 'sm ' + (S.seen['r' + c.id] ? 'off' : ''))}</span></div>`; }).join('')}</div><p class="nt">Время на каждом курсе и ошибки в тестах видны сразу, проверять вручную не нужно</p>`;

/* ---------- владелец ---------- */
function vOver() {
  const X = ['Сен','Окт','Ноя','Дек','Янв','Фев','Мар','Апр','Май'], a = [100,124,152,171,196,221,248,272,300], b = [100,112,121,127,134,140,147,153,160], o = [100,120,144,162,184,206,230,254,278];
  const W = 760, hh = 260, x = i => 40 + i * (W - 60) / 8, y = v => hh - 30 - (v - 90) / 220 * (hh - 50), ln = (d, to) => d.slice(0, to).map((v, i) => (i ? 'L' : 'M') + x(i) + ' ' + y(v)).join(''), ln2 = d => d.slice(3).map((v, i) => (i ? 'L' : 'M') + x(i + 3) + ' ' + y(v)).join('');
  const w = S.clients.filter(c => !c.gone && late(c)).length, f = S.flags.filter(k => !k.res).length;
  return H('Обзор', 'Декабрь, цифры условные') + `<div class="pn"><h2>Клиенты растут быстрее расходов<span>сентябрь принят за 100</span></h2><svg class="ch" viewBox="0 0 ${W} ${hh}" role="img" aria-label="Клиенты и расходы на команду по месяцам">${[100,200,300].map(v => `<path class="gr" d="M40 ${y(v)}H${W - 20}"/><text x="0" y="${y(v) + 4}">${v}</text>`).join('')}${X.map((t, i) => `<text x="${x(i)}" y="${hh - 4}" text-anchor="middle">${t}</text>`).join('')}<path class="l o ds" d="${ln2(o)}"/><path class="l a" d="${ln(a, 4)}"/><path class="l a ds" d="${ln2(a)}"/><path class="l pl" d="${ln(b, 4)}"/><path class="l pl ds" d="${ln2(b)}"/></svg><div class="lg2"><span class="a">Клиенты</span><span class="pl">Расходы на команду с платформой</span><span class="o">Расходы, если просто нанимать</span><em>Пунктир — прогноз</em></div></div>` +
    kpi([['Заявка в оплату','31%','в ноябре 28%'],['Звонок в течение часа','81%','в ноябре 64%'],['Продлили','68%','в ноябре 63%'],['Часы подтвердили','9 из 10','репетиторов на эту неделю']]) +
    `<div class="pn"><h2>На что посмотреть</h2>${[[`${pl(w, 'семья зависла', 'семьи зависли', 'семей зависли')} на этапе`, 'Руководитель продаж видит их в воронке', 'head', 'team'], [`${pl(f, 'урок ждёт', 'урока ждут', 'уроков ждут')} проверки`, 'Отдел качества', 'quality', 'flags'], ['Вечером по будням не хватает репетиторов физики', 'Найм: два кандидата на подходе', 'hire', 'cands']].map(z => `<button class="tk" data-a="jump" data-v="${z[2]}" data-t="${z[3]}"><span class="tk__m"><b>${z[0]}</b><span>${z[1]}</span></span>${ic('arrow')}</button>`).join('')}</div>`;
}
const vReports = () => H('Отделы', 'Декабрь') + `<div class="g2">${[['Новые клиенты', [['Переписка в номер','58%'],['Заявка в пробное','52%'],['Пробное в оплату','46%']]], ['Текущие клиенты', [['Продлили','68%'],['Из них без звонка','34%'],['Остались после замены','86%']]], ['Репетиторы', [['Отзыв в день пробного','87%'],['Отработка занятий','89%'],['Неявки на пробное','3']]], ['Качество', [['Прослушано уроков','100%'],['С красным флагом','6%'],['Проверил человек','за 1 день']]], ['Найм', [['Анкет','210'],['Прошли демо-урок','38'],['Вышли на работу','12']]], ['Сервисы', [['Видео и доска','42% расходов'],['Модели ИИ','31%'],['Телефония и сообщения','27%']]]].map(d => `<div class="pn"><h2>${d[0]}</h2><dl class="dl">${d[1].map(r => `<div><dt>${r[0]}</dt><dd>${r[1]}</dd></div>`).join('')}</dl></div>`).join('')}</div>`;
const vPay = () => H('Зарплаты', 'Считаются из проведённых уроков и оплат. Видите только вы') + `<div class="pn tb"><div class="r5 th"><span>Сотрудник</span><span>За что</span><span>Сделано</span><span>К выплате</span><span></span></div>${[['Анна Сидорович','Уроки','64 урока',1472],['Дмитрий Лапко','Уроки','71 урок',1633],['Ирина Шульга','Уроки','58 уроков',1334],['Юлия Савич','Оклад и оплаты','23 оплаты',1890],['Вера Климук','Оклад и продления','31 продление',1960]].map((r, i) => `<div class="r5"><span><b>${r[0]}</b></span><span>${r[1]}</span><span>${r[2]}</span><span><b>${money(r[3])}</b></span><span class="ra">${btn('okpay', S.seen['p' + i] ? 'Проверено' : 'Проверить', { v:i }, 'sm ' + (S.seen['p' + i] ? 'off' : ''))}</span></div>`).join('')}</div>`;
const RN = k => ROLES[k]?.n || S.rights[k]?.name;
function vAccess() {
  const L = ['нет','видит','меняет'], r = S.rights[S.rsel], R = Array.isArray(r) ? r : r.a;
  return H('Доступы', 'Роль решает, какие разделы видит человек. Свою роль можно собрать из готовой', btn('newrole', ic('plus', 16) + 'Новая роль', {}, '')) + `<div class="cg ac"><div class="pn tb"><h2>Сотрудники</h2>${Object.entries(STAFF).map(([k, s]) => `<div class="r2"><span><b>${s.name}</b></span><select data-in="srole" data-v="${k}" aria-label="Роль: ${s.name}">${S.roles.map(x => `<option value="${x}" ${S.staffRole[k] === x ? 'selected' : ''}>${RN(x)}</option>`).join('')}</select></div>`).join('')}</div>
  <div class="pn"><h2>Что видит роль</h2><div class="chs">${S.roles.map(x => `<button class="${S.rsel === x ? 'on' : ''}" data-a="rsel" data-v="${x}">${RN(x)}</button>`).join('')}</div><div class="rt">${SECTIONS.map((s, i) => `<button data-a="right" data-v="${i}"><span>${s}</span><em class="v${R[i]}">${L[R[i]]}</em></button>`).join('')}</div><p class="mu">Нажмите на строку, чтобы поменять</p></div></div>`;
}

/* ---------- сценарии показа ---------- */
const GD = [
  ['Из Instagram в звонок', 'Охотник берёт номер в переписке, карточка сама встаёт в очередь', { role:'hunter', tab:'chats', chat:'c2' }, () => cl('c2').stage !== 'chat'],
  ['От звонка до пробного', 'Запрос из разговора, предложение троим, первый забирает', { role:'hunter', client:'c1' }, () => !['call','match'].includes(cl('c1').stage)],
  ['Часы репетитора', 'Пока не отметит часы, остальные разделы закрыты', { role:'tutor', tab:'offers' }, () => S.hoursOk],
  ['Отзыв за минуту', 'Черновик уже собран, репетитор только проверяет', { role:'tutor', tab:'fbs' }, () => cl('c5').stage !== 'fb'],
  ['Семья платит', 'Отзыв, пакет и оплата в телефоне. Дальше семью ведёт фермер', { role:'family', fam:'c7' }, () => cl('c7').stage !== 'bill'],
  ['Расписание по совпадениям', 'Удобное время семьи и свободные часы репетитора рядом', { role:'farmer', client:'c9' }, () => cl('c9').stage !== 'sched'],
  ['Замена без потерь', 'Остаток пакета сохраняется', { role:'farmer', client:'c11' }, () => cl('c11').stage !== 'swap'],
  ['Мама и папа с разных номеров', 'Руководитель решает, одна ли это семья', { role:'head', tab:'dups' }, () => !dups().length],
  ['Катя Клэп нашла слабый урок', 'Человек подтверждает, репетитор уходит на контроль', { role:'quality', tab:'flags' }, () => !!S.flags[0].res],
  ['Владелец смотрит на рост', 'Клиенты и расходы на одном графике', { role:'owner', tab:'over' }, () => !!S.seen.owner],
];
const guide = () => `<div class="gh"><h2>Сценарии</h2><button class="xb" data-a="guide" aria-label="Закрыть">${ic('x')}</button></div><p>Нажмите, и прототип откроет нужный экран. Все роли работают с одними данными. Имена и цифры условные, цены с edme.by</p>${GD.map((g, i) => `<button class="gi ${g[3]() ? 'd' : ''}" data-a="gd" data-v="${i}"><i>${g[3]() ? '<svg viewBox="0 0 24 24"><path d="M5 12.500l4.500 4.500L19 7.500"/></svg>' : i + 1}</i><span><b>${g[0]}</b>${g[1]}</span></button>`).join('')}`;
const modal = () => S.modal?.t === 'role' ? `<div class="md"><form class="pn" data-form="role"><h2>Новая роль</h2><label class="fl1">Название<input name="m" required placeholder="Например, старший охотник" /></label><label class="fl1">Взять права у<select name="b">${S.roles.map(x => `<option value="${x}">${RN(x)}</option>`).join('')}</select></label><div class="rw"><button class="b pri">Создать</button>${btn('close', 'Отмена', {}, '').replace('<button', '<button type="button"')}</div></form></div>` : '';

/* ---------- действия ---------- */
const jump = o => { S.role = o.role; S.client = o.client || null; if (o.tab) S.tab[o.role] = o.tab; if (o.chat) S.chat = o.chat; if (o.fam) { S.fam = o.fam; S.ftab = 'home'; } S.form = {}; if (o.role === 'owner') S.seen.owner = 1; };
const say = (c, who, t) => (c.msgs = c.msgs || []).push([who, t]);
function take(c, tid) { for (const k in c.offers || {}) if (c.offers[k] === 'wait') c.offers[k] = 'no'; (c.offers = c.offers || {})[tid] = 'yes'; c.tutor = tid; go(c, 'trial', `${tu(tid).name}: пробное ${c.slot}`); tu(tid).hrs = tu(tid).hrs.filter(h => h !== c.slot); toast(`${tu(tid).name} ведёт пробное. Семье ушли имя и ссылка`); }
const A = {
  role(d) { jump({ role:d.v }); }, tab(d) { S.tab[S.role] = d.v; S.client = null; S.form = {}; }, jump(d) { jump({ role:d.v, tab:d.t }); },
  guide() { S.guide = !S.guide; }, gd(d) { jump(GD[d.v][2]); if (innerWidth < 1100) S.guide = false; }, reset() { S = seed(); toast('Начали сначала'); }, close() { S.modal = null; },
  open(d) { S.client = d.v; S.ctab = 'lessons'; S.form = {}; }, back() { S.client = null; S.form = {}; }, ctab(d) { S.ctab = d.v; }, chat(d) { S.chat = d.v; }, fgrp(d) { S.fgrp = d.v; },
  fam(d) { S.fam = d.v; S.ftab = 'home'; S.modal = null; }, ftab(d) { S.ftab = d.v; }, tofam(d) { jump({ role:'family', fam:d.v }); },
  f(d) { S.form[d.k] = d.v; }, pick(d) { cl(d.c).pick = d.v; },
  igask(d) { const c = cl(d.v); say(c, 'staff', 'Здравствуйте! Первое занятие бесплатное. Подскажите, какой предмет нужен и в каком классе ребёнок?'); c.asked = 1; setTimeout(() => { say(c, 'family', 'Английский, 4 класс, дочка Ева. Хотим подтянуть чтение'); Object.assign(c, { child:'Ева', grade:4, subj:'Английский', goal:'Подтянуть чтение' }); render(); }, 900); },
  igphone(d) { const c = cl(d.v); say(c, 'staff', 'Поняли! Оставьте номер, позвоним в течение часа и подберём время для пробного'); setTimeout(() => { say(c, 'family', '+375 29 ••• •• 38, Ирина'); Object.assign(c, { parent:'Ирина, мама Евы', phone:'+375 29 ••• •• 38' }); go(c, 'call', 'Получен номер из Instagram'); toast('Номер получен, карточка встала в очередь на звонок'); render(); }, 900); },
  call(d) { const c = cl(d.v); c.calling = 1; S.form = { goal:c.goal && CHO.goal.includes(c.goal) ? c.goal : 'Подтянуть оценку', mark:'6', when:'После 16:00', slot:'Чт 17:00', note:'Плавает в новых темах, нужен спокойный репетитор' }; toast('Звонок записан, ответы перенесли в карточку'); },
  noans(d) { const c = cl(d.v); c.since = S.now; (c.hist = c.hist || []).unshift([S.now, 'Не дозвонились, перезвонить через час']); S.client = null; toast('Напомним через час'); },
  qual(d) { const c = cl(d.v); Object.assign(c, { goal:S.form.goal, mark:S.form.mark, when:S.form.when, note:S.form.note, slot:S.form.slot, calling:0 }); go(c, 'match', 'Звонок, запрос записан'); S.form = {}; },
  offer(d) { const c = cl(d.v), a = rank(c).slice(0, 3); c.offers = Object.fromEntries(a.map(t => [t.id, 'wait'])); toast('Предложение ушло в Telegram и в кабинет'); auto(c); },
  force(d) { take(cl(d.v), d.t); }, retime(d) { const c = cl(d.v); c.offers = {}; c.slot = c.slot === 'Чт 17:00' ? 'Сб 11:00' : 'Чт 17:00'; toast(`Новое время: ${c.slot}`); },
  take(d) { take(cl(d.v), 't1'); }, refuse(d) { const c = cl(d.v); c.offers.t1 = 'no'; toast('Хорошо, предложим другим'); },
  trialdone(d) { const c = cl(d.v); S.now = Math.max(S.now, slotAt(c.slot) + 35 * MIN); go(c, 'fb', 'Пробный урок прошёл'); toast('Пробное закончилось, черновик отзыва у репетитора'); if (c.tutor !== 't1') setTimeout(() => { c.fb = { th:'Нормально', pr:'Слабо', at:'Хорошо', text:`${c.child} понимает тему, но теряется без подсказки. Начнём с коротких заданий и разбора ошибок`, rec:'std' }; go(c, 'talk', 'Отзыв отправлен семье'); toast('Отзыв готов, пора звонить родителю'); render(); }, 2600); },
  nudge(d) { const c = cl(d.v); if (c.nudged) return; c.nudged = 1; toast('Репетитор получил напоминание'); },
  think(d) { const c = cl(d.v); c.pick = c.pick || c.fb.rec; go(c, 'bill', 'Думают, счёт лежит в кабинете'); toast('Счёт останется в кабинете, через сутки напомним'); },
  bill(d) { const c = cl(d.v); c.pick = c.pick || c.fb?.rec || 'std'; go(c, c.pack ? 'rebill' : 'bill', `Счёт на ${money(pk(c.pick).price)}`); S.fam = c.id; toast('Ссылка на оплату ушла семье'); }, resend() { toast('Ссылка отправлена ещё раз'); },
  payopen(d) { const c = cl(d.v); c.pick = c.pick || 'std'; S.modal = { t:'pay' }; },
  pay(d) { const c = cl(d.v), p = pk(c.pick); S.modal = null; if (c.pack) { c.pack = { total:c.pack.total + p.n, left:c.pack.left + p.n }; go(c, 'study', `Продлили, ${money(p.price)}`); toast('Пакет продлён, расписание не меняется'); } else { c.pack = { total:p.n, left:p.n }; c.want = ['Вт 17:00','Чт 18:00','Ср 18:00']; c.m = 'u3'; go(c, 'sched', `Оплата ${money(p.price)}`); toast('Оплачено. Семью дальше ведёт фермер'); } },
  slot(d) { const a = d.all ? d.all.split(',') : []; S.form.sl = a.includes(d.v) ? a.filter(x => x !== d.v) : [...a, d.v]; }, want(d) { const c = cl(d.c); c.want = c.want.includes(d.v) ? c.want.filter(x => x !== d.v) : [...c.want, d.v]; },
  plan(d) { const c = cl(d.v), s = d.s ? d.s.split(',') : []; if (!s.length) return toast('Выберите хотя бы одно окно'); c.slots = s; c.n = 0; tu(c.tutor).hrs = tu(c.tutor).hrs.filter(h => !s.includes(h)); go(c, 'study', `Расписание: ${s.join(', ')}`); S.form = {}; toast('Занятия поставлены на весь пакет'); },
  swap(d) { const c = cl(d.v), t = tu(d.t); c.tutor = t.id; c.slots = t.hrs.splice(0, 1); c.swapped = 1; go(c, 'study', `Новый репетитор: ${t.name}`); toast('Семья и оба репетитора получили сообщение'); },
  idle(d) { const c = cl(d.v); c.idle = 0; (c.hist = c.hist || []).unshift([S.now, 'Позвонили, занятия продолжаются']); toast('Занятия снова в расписании'); }, ask(d, el) { const c = cl(d.v); c.ask = 0; say(c, 'staff', el.textContent); toast('Репетитор получил ответ'); },
  merge(d) { const c = cl(d.v), o = cl(c.dup); c.gone = 1; (o.hist = o.hist || []).unshift([S.now, `Объединили с заявкой «${c.parent}», второй номер сохранён`]); toast('Объединили, ведёт ' + nm(o.m)); }, notdup(d) { cl(d.v).dup = null; toast('Оставили двумя семьями'); },
  hr(d) { const t = tu('t1'); t.hrs = t.hrs.includes(d.v) ? t.hrs.filter(x => x !== d.v) : [...t.hrs, d.v]; S.hoursOk = false; }, hok() { if (!tu('t1').hrs.length) return toast('Отметьте хотя бы одно окно'); S.hoursOk = true; toast('Спасибо! Все разделы открыты'); },
  room() { S.room = {}; strokes = []; }, rfile() { S.room.file = 'Линейная функция'; }, rclear() { strokes = []; }, rend() { S.room = null; const c = cl('c15'); c.n++; c.pack.left--; c.needFb = 1; S.form = { who:'c15' }; S.tab.tutor = 'fbs'; toast('Урок списан один раз, отзыв за шесть уроков готов к проверке'); },
  who(d) { S.form.who = d.v; }, fbv(d) { S.form['fb' + d.c][d.k] = d.v; }, fbsend(d) { const c = cl(d.v); c.fb = S.form['fb' + c.id]; S.form = {}; if (c.needFb) c.needFb = 0; else { go(c, 'talk', 'Отзыв отправлен семье'); } toast('Отзыв у семьи, в кабинете и в Viber'); },
  hw(d) { S.seen['hw' + d.v] = 1; toast('Задание появилось у Артёма'); }, copy() { toast('Ссылка скопирована'); }, famlink() { toast('Запрос на перенос ушёл репетитору и менеджеру'); },
  flag(d) { S.flag = d.v; }, fbad(d) { const f = S.flags.find(x => x.id === d.v); f.res = 'bad'; tu(f.t).stop = 1; toast('Репетитор получил разбор урока'); }, fok(d) { S.flags.find(x => x.id === d.v).res = 'ok'; }, claim(d) { S.claims.find(x => x.id === d.v).res = d.r; },
  cand(d) { S.cand = S.cand === d.v ? null : d.v; }, cnext(d) { const c = S.cands.find(x => x.id === d.v); c.st++; c.warn = ''; c.at = S.now; if (c.st === 4) { c.course = [1,0,0,0]; c.info = 'Проходит курсы'; } if (c.st === 3) c.info = 'Бот предложил время демо-урока'; if (c.st === 6) { c.info = 'Аккаунт создан во всех разделах сразу'; toast(`${c.name} в команде и уже в подборе`); } }, cno(d) { const c = S.cands.find(x => x.id === d.v); if (c.st === 2) { c.warn = ''; c.info = 'Бот отправил другой вариант теста'; } else { S.cands = S.cands.filter(x => x !== c); S.cand = null; } toast('Бот ответил кандидату'); },
  remind(d) { S.seen['r' + d.v] = 1; }, okpay(d) { S.seen['p' + d.v] = 1; },
  rsel(d) { S.rsel = d.v; }, right(d) { const r = S.rights[S.rsel], a = Array.isArray(r) ? r : r.a; a[d.v] = (a[d.v] + 1) % 3; }, newrole() { S.modal = { t:'role' }; },
};
/* Двое отказываются, Анна забирает. Если открыт кабинет репетитора, решение за вами */
function auto(c) {
  const ks = Object.keys(c.offers), win = ks.includes('t1') ? 't1' : ks[0];
  setTimeout(() => { const o = ks.find(k => k !== win); if (c.stage === 'match' && o && c.offers[o] === 'wait') { c.offers[o] = 'no'; render(); } }, 1800);
  const tick = () => { if (c.stage !== 'match' || c.offers?.[win] !== 'wait') return; if (S.role === 'tutor' && win === 't1') return setTimeout(tick, 3000); take(c, win); render(); }; setTimeout(tick, 6500);
}
document.addEventListener('click', e => { const el = e.target.closest('[data-a]'); if (!el || el.disabled) return; A[el.dataset.a](el.dataset, el); render(); });
document.addEventListener('input', e => { const d = e.target.dataset, v = e.target.value; if (d.in === 'q') { S.q = v; render(); const i = $('[data-in=q]'); i.focus(); i.setSelectionRange(v.length, v.length); } if (d.in === 'note') S.form.note = v; if (d.in === 'fbt') S.form['fb' + d.v].text = v; save(); });
document.addEventListener('change', e => { const d = e.target.dataset, v = e.target.value; if (d.in === 'owner') { cl(d.v).m = v; toast('Теперь ведёт ' + nm(v)); render(); } if (d.in === 'srole') { S.staffRole[d.v] = v; S.rsel = v; toast('Доступ обновлён'); render(); } if (d.in === 'strict') { S.strict = e.target.checked; render(); } });
document.addEventListener('submit', e => {
  e.preventDefault(); const f = e.target, v = f.m.value.trim(); if (!v) return;
  if (f.dataset.form === 'role') { const id = 'r' + S.roles.length, b = S.rights[f.b.value]; S.rights[id] = { name:v, a:[...(Array.isArray(b) ? b : b.a)] }; S.roles.push(id); S.rsel = id; S.modal = null; render(); return; }
  say(cl(f.dataset.v), f.dataset.who, v); render(); $('form[data-form=msg] input')?.focus();
});
document.addEventListener('keydown', e => { if (e.key === 'Escape' && (S.modal || S.guide)) { S.modal = null; S.guide = false; render(); } });

/* ---------- доска ---------- */
let strokes = [], cr;
function board() {
  const c = $('#bd'); if (!c) return; const r = c.getBoundingClientRect(), k = devicePixelRatio || 1; c.width = r.width * k; c.height = r.height * k; const x = c.getContext('2d'); x.scale(k, k); x.lineWidth = 3; x.lineCap = x.lineJoin = 'round'; x.strokeStyle = '#0D1BE0';
  const dr = s => { x.beginPath(); s.forEach((p, i) => i ? x.lineTo(...p) : x.moveTo(...p)); x.stroke(); }; strokes.forEach(dr);
  c.onpointerdown = e => { cr = [[e.offsetX, e.offsetY]]; strokes.push(cr); c.setPointerCapture(e.pointerId); }; c.onpointermove = e => { if (cr) { cr.push([e.offsetX, e.offsetY]); dr(cr.slice(-2)); } }; c.onpointerup = () => cr = null;
}
addEventListener('resize', board);
S.clients.filter(c => c.stage === 'match' && Object.values(c.offers || {}).includes('wait')).forEach(auto);
window.__S = () => S; render();
})();
