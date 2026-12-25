/* 富国岛 · 五日躺平 — 交互逻辑（vanilla JS，无外部依赖） */
(function () {
  'use strict';
  const D = window.PQ_DATA;
  const G = window.PQ_GEO;
  const $ = id => document.getElementById(id);
  const all = sel => Array.from(document.querySelectorAll(sel));
  const clamp = (n, a, b) => Math.max(a, Math.min(b, n));
  const esc = s => String(s ?? '').replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
  const fmtInt = n => String(Math.floor(Number(n) + 0.5)).replace(/\B(?=(\d{3})+$)/g, ',');
  const round1 = n => (Math.floor(n * 10 + 0.5) / 10).toString();
  const RATE = D.meta.rateVndPerCny;

  if (!D || !G) {
    const c = $('detailContent');
    if (c) { c.innerHTML = '<div class="detail-placeholder">数据没有载入；请确认 assets 文件夹在 index.html 同目录。</div>'; }
    return;
  }

  const POI = Object.fromEntries(D.pois.map(p => [p.id, p]));
  const DAY = Object.fromEntries(D.days.map(d => [d.id, d]));
  const MONTH = D.months;
  const STATE = {
    day: 'all', month: '1', viewMode: 'coast', selected: null, pop: null, popBelow: false,
    scope: 'pax', curr: 'cny', upg: new Set(), checks: {}, sheetOpen: false
  };
  const AREA = {
    famiana: 'Cua Lap · 西岸', airport: 'PQC · 岛东南', safari: 'Bãi Dài · 岛北 ĐT974', chuanchuan: 'Sao Mai Hill · Dương Đông',
    nightmarket: 'Dương Đông 中心', dintau: 'Dương Đông 河口', crabhouse: 'Dương Đông 中心',
    'on-the-rock': 'Mango Bay · Ông Lang', versailles: 'Cua Lap · 西岸', sunsetsanato: 'Long Beach 中段'
  };
  const PIN_LABELS = {
    famiana: '法米亚纳 · 大本营', airport: 'PQC 机场', safari: 'Vinpearl Safari · 动物园', chuanchuan: 'Chuồn Chuồn · 日落咖啡',
    nightmarket: '富国岛夜市', dintau: 'Dinh Cau · Plan B', crabhouse: 'Crab House · 蟹',
    'on-the-rock': 'On the Rock · 日落晚餐', versailles: 'Versailles · 泥浆+SPA', sunsetsanato: 'Sunset Sanato · 备选'
  };
  const ICON_ALIAS = { bowl: 'bowl', bowl2: 'bowl' };

  /* ==================== FOMATTING ==================== */
  function vndRange(v) {
    return v[0] === v[1] ? fmtInt(v[0]) + ' ₫' : fmtInt(v[0]) + '–' + fmtInt(v[1]) + ' ₫';
  }
  function cnyRange(v) {
    const a = fmtInt(v[0] / RATE), b = fmtInt(v[1] / RATE);
    return a === b ? '¥' + a : '¥' + a + '–' + b;
  }
  function moneyRange(v, curr, scope = 1) {
    const a = v[0] * scope, b = v[1] * scope;
    if (curr === 'cny') return cnyRange([a, b]);
    return vndRange([a, b]);
  }
  function otherRange(v, curr, scope = 1) {
    const a = v[0] * scope, b = v[1] * scope;
    return curr === 'cny' ? vndRange([a, b]) : '≈ ' + cnyRange([a, b]);
  }
  function dayColor(day) { return DAY[day] ? DAY[day].color : '#EFB457'; }
  function mon() { return MONTH[STATE.month]; }

  /* ==================== GLOBAL CHROME ==================== */
  function buildTabs() {
    const c1 = dayColor(1), c2 = dayColor(2), c3 = dayColor(3), c4 = dayColor(4), c5 = dayColor(5);
    $('dayTabs').innerHTML =
      `<button type="button" class="day-tab" data-day-tab="all" aria-pressed="true" style="--c1:${c1};--c2:${c2};--c3:${c3};--c4:${c4};--c5:${c5};"><span class="tab-dot"></span>全部路线</button>` +
      D.days.map(d => `<button type="button" class="day-tab" data-day-tab="${d.id}" data-dcolor="${d.color}" aria-pressed="false" style="--dcolor:${d.color};--dc:${d.color};"><span class="tab-dot" style="background:${d.color}"></span>Day ${d.id} · ${esc(d.short)}</button>`).join('');
    // The dot inside the pressed day tab should use the pressed ink colour, not inline day colour.
    $('dayTabs').innerHTML = $('dayTabs').innerHTML.replace(/<span class="tab-dot" style="background:[^"]+"><\/span>/g, '<span class="tab-dot"></span>');
    $('monthTabs').innerHTML = Object.keys(MONTH).map(k => `<button type="button" data-month="${k}" aria-pressed="${k === STATE.month}">${MONTH[k].label}</button>`).join('');
  }

  function syncDayUi() {
    for (const b of all('[data-day-tab]')) b.setAttribute('aria-pressed', b.getAttribute('data-day-tab') === STATE.day ? 'true' : 'false');
    for (const b of all('[data-day-card]')) b.setAttribute('aria-pressed', b.getAttribute('data-day-card') === STATE.day ? 'true' : 'false');
    for (const b of all('[data-month]')) b.setAttribute('aria-pressed', b.getAttribute('data-month') === STATE.month ? 'true' : 'false');
    for (const b of all('[data-view]')) b.setAttribute('aria-pressed', b.getAttribute('data-view') === STATE.viewMode ? 'true' : 'false');
  }

  function renderStatus() {
    const m = mon();
    $('statusMonth').innerHTML =
      `<span class="status-pill">${m.label} · 日落 ${m.sunset}</span>` +
      `<span class="status-part">气温 <b>${m.high}° / ${m.low}°C</b></span>` +
      `<span class="status-part status-rain">雨量约 <b>${m.rainMm} mm</b> · 约 ${m.rainDays} 个雨日</span>` +
      `<span class="status-part">${m.sea}</span>` +
      (m.tet ? `<span class="status-part status-tet">2 月 6 日春节 · 早订 + 注意附加费</span>` : '') +
      `<span class="status-note">${esc(m.note)} ${esc(m.tip)}</span>`;
  }
  function setMonth(k) {
    if (!MONTH[k]) return;
    STATE.month = k;
    syncDayUi();
    renderStatus();
    if (!STATE.selected) renderDetail();
  }

  /* ==================== MAP ENGINE ==================== */
  const RAD = Math.PI / 180;
  const LAT0 = 10.2288, LON0 = 103.9574;
  const KX = 111.32 * Math.cos(LAT0 * RAD), KY = 110.574;
  function toKm(lat, lon) { return { x: (lon - LON0) * KX, y: (lat - LAT0) * KY }; }
  function normLines(coords) {
    if (!coords || !coords.length) return [];
    if (typeof coords[0][0] === 'number') return [coords];
    return coords;
  }
  function kmLines(coords) { return normLines(coords).map(line => line.map(p => toKm(p[1], p[0]))); }
  const POIKM = Object.fromEntries(D.pois.map(p => [p.id, toKm(p.coords[0], p.coords[1])]));
  const GEOM = {
    isle: kmLines(G.isle.coords),
    islets: (G.islets || []).map(x => kmLines(x.coords)).flat(),
    beache: G.beaches.map(x => kmLines(x.coords)).flat().flat(),
    rivers: G.rivers.map(x => kmLines(x.coords)).flat(),
    streams: G.streams.map(x => kmLines(x.coords)).flat(),
    roads: G.roads.map(x => kmLines(x.coords)).flat(),
    lakes: ((G.waterAreas || G.waterAreas || [])).map(x => kmLines(x.coords)).flat()
  };
  const ISLAND_KM = G.isle.bounds ? (() => {
    const a = toKm(Number(G.isle.bounds[0]), Number(G.isle.bounds[2]));
    const b = toKm(Number(G.isle.bounds[1]), Number(G.isle.bounds[3]));
    return { minX: a.x, maxX: b.x, minY: a.y, maxY: b.y };
  })() : null;
  const COAST_KM = (() => {
    const a = toKm(10.142, 103.914), b = toKm(10.278, 104.005);
    return { minX: a.x, maxX: b.x, minY: a.y, maxY: b.y };
  })();
  const mAria = [
    { lat: 10.2268, lon: 103.9736, text: 'DƯƠNG ĐÔNG', sub: '阳东 · 夜市 / 海鲜', align: 'start', dx: 12, dy: 8, cls: 'geo-label' },
    { lat: 10.1950, lon: 103.9742, text: 'CỬA LẤP', sub: '法米亚纳 · 西岸', align: 'start', dx: 10, dy: 8, cls: 'geo-label' },
    { lat: 10.2745, lon: 103.9510, text: 'ÔNG LANG', sub: '', align: 'start', dx: 12, dy: 0, cls: 'geo-label' },
    { lat: 10.1180, lon: 103.9750, text: 'LONG BEACH', sub: '西岸长沙滩', align: 'middle', dx: 0, dy: 0, cls: 'geo-label' },
    { lat: 10.0360, lon: 104.0120, text: 'AN THỚI', sub: '', align: 'middle', dx: 0, dy: 0, cls: 'geo-label' },
    { lat: 10.3450, lon: 103.8760, text: 'BÃI DÀI', sub: 'Vinpearl Safari · ĐT974', align: 'middle', dx: 0, dy: 0, cls: 'geo-label' },
    { lat: 10.4050, lon: 103.9740, text: 'GÀNH DẤU', sub: '北端 · 道路施工至 2027', align: 'middle', dx: 0, dy: 0, cls: 'geo-label' },
    { lat: 10.2430, lon: 103.9210, text: '泰国湾', sub: '西岸日落方向', align: 'start', dx: 0, dy: 0, cls: 'geo-label sea' }
  ];
  const view = { x: 0, y: 0, s: 36 };
  let mapW = 0, mapH = 0;
  let viewAnimation = null;
  let lastFocused = 'all';
  const DRAG = { active: false, startX: 0, startY: 0, viewX: 0, viewY: 0, moved: false, suppresClick: false };

  function projectKm(p) {
    return [mapW / 2 + (p.x - view.x) * view.s, mapH / 2 - (p.y - view.y) * view.s];
  }
  function projectLatLon(lat, lon) { return projectKm(toKm(lat, lon)); }
  function unproject(px, py) {
    return { x: view.x + (px - mapW / 2) / view.s, y: view.y - (py - mapH / 2) / view.s };
  }
  function boundsOfKms(pts, pad = 0) {
    let minX = 1e9, maxX = -1e9, minY = 1e9, maxY = -1e9;
    for (const p of pts) { minX = Math.min(minX, p.x); maxX = Math.max(maxX, p.x); minY = Math.min(minY, p.y); maxY = Math.max(maxY, p.y); }
    return { minX: minX - pad, maxX: maxX + pad, minY: minY - pad, maxY: maxY + pad };
  }
  function fitFor(b, padX, padY, maxS = 180) {
    const aw = Math.max(40, mapW - padX * 2), ah = Math.max(40, mapH - padY * 2);
    const bw = Math.max(0.0001, b.maxX - b.minX), bh = Math.max(0.0001, b.maxY - b.minY);
    const s = Math.min(aw / bw, ah / bh, maxS);
    return { x: (b.minX + b.maxX) / 2, y: (b.minY + b.maxY) / 2, s };
  }
  function viewForDay(dayKey) {
    const narrow = mapW < 650;
    if (STATE.viewMode === 'island' && ISLAND_KM) return fitFor(ISLAND_KM, narrow ? 26 : 46, narrow ? 38 : 48, 16);
    if (dayKey === 'all') {
      // 全部路线：适配所有图钉（含岛北 Safari），不再只看西岸圈
      const allPts = D.pois.map(p => POIKM[p.id]).filter(Boolean);
      return fitFor(boundsOfKms(allPts), narrow ? 34 : 74, narrow ? 44 : 54, 60);
    }
    const d = DAY[Number(dayKey)];
    if (!d) return fitFor(COAST_KM, 60, 50, 60);
    const pts = d.stops.map(id => POIKM[id]).filter(Boolean);
    const b = boundsOfKms(pts);
    const padX = narrow ? 54 : 146, padY = narrow ? 92 : 120;
    const maxS = (Number(dayKey) === 1 || Number(dayKey) === 5) ? 115 : 86;
    return fitFor(b, padX, padY, maxS);
  }
  function animateViewTo(target, animate = true) {
    if (viewAnimation) { window.cancelAnimationFrame(viewAnimation); viewAnimation = null; }
    const reduce = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (!animate || reduce) {
      view.x = target.x; view.y = target.y; view.s = target.s;
      renderMap();
      return;
    }
    const from = { x: view.x, y: view.y, s: view.s };
    const start = (window.performance && window.performance.now) ? window.performance.now() : Date.now();
    const dur = 680;
    const step = now => {
      let t = clamp((now - start) / dur, 0, 1);
      const e = t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2;
      view.x = from.x + (target.x - from.x) * e;
      view.y = from.y + (target.y - from.y) * e;
      view.s = Math.exp(Math.log(from.s) + (Math.log(target.s) - Math.log(from.s)) * e);
      renderMap();
      if (t < 1) viewAnimation = window.requestAnimationFrame(step);
      else { viewAnimation = null; renderMap(); }
    };
    viewAnimation = window.requestAnimationFrame(step);
  }
  function focusView(animate = true) {
    const target = viewForDay(STATE.day);
    lastFocused = STATE.day + '|' + STATE.viewMode;
    animateViewTo(target, animate);
  }

  function svgLines(lines, cls, close = false) {
    return lines.map(line => pathForLine(line, close)).filter(Boolean).map(d => `<path class="${cls}" d="${d}"/>`).join('');
  }
  function pathForLine(line, close = false) {
    if (!line || !line.length) return '';
    let d = '';
    for (let i = 0; i < line.length; i++) {
      const [x, y] = projectKm(line[i]);
      d += (i ? 'L' : 'M') + round1(x) + ' ' + round1(y);
    }
    return d + (close ? 'Z' : '');
  }
  function inView(px, py, pad = 80) { return px > -pad && px < mapW + pad && py > -pad && py < mapH + pad; }

  function routeD(a, b, curve) {
    const [ax, ay] = projectKm(a), [bx, by] = projectKm(b);
    const dx = bx - ax, dy = by - ay;
    const len = Math.sqrt(dx * dx + dy * dy) || 1;
    const cx = (ax + bx) / 2 - dy * curve, cy = (ay + by) / 2 + dx * curve;
    return { d: `M${round1(ax)} ${round1(ay)} Q${round1(cx)} ${round1(cy)} ${round1(bx)} ${round1(by)}`, ax, ay, bx, by, cx, cy, len };
  }
  function arrowFor(r, t, color) {
    const x = (1 - t) * (1 - t) * r.ax + 2 * (1 - t) * t * r.cx + t * t * r.bx;
    const y = (1 - t) * (1 - t) * r.ay + 2 * (1 - t) * t * r.cy + t * t * r.by;
    const tx = 2 * (1 - t) * (r.cx - r.ax) + 2 * t * (r.bx - r.cx);
    const ty = 2 * (1 - t) * (r.cy - r.ay) + 2 * t * (r.by - r.cy);
    const ang = Math.atan2(ty, tx) * 180 / Math.PI;
    return `<g class="route-arrow" transform="translate(${round1(x)} ${round1(y)}) rotate(${round1(ang)})"><path d="M -5 -4 L 6 0 L -5 4 Z" fill="${color}"/></g>`;
  }
  function buildRoutes() {
    if (STATE.viewMode === 'island') {
      // still show routes on the island overview, with the same geometry; no change needed
    }
    const active = STATE.day === 'all' ? null : Number(STATE.day);
    let html = '';
    const dOrder = active ? [1, 2, 3, 4, 5].filter(n => n !== active).concat([active]) : [1, 2, 3, 4, 5];
    for (const n of dOrder) {
      const day = DAY[n];
      const isActive = STATE.day === 'all' ? true : n === active;
      const muted = STATE.day === 'all' ? true === false : !isActive;
      const color = day.color;
      let inner = '';
      const legs = day.legs.slice();
      const showBackup = active === 2 && n === 2;
      if (showBackup) for (const b of (day.backupLegs || [])) legs.push(Object.assign({}, b, { backup: true }));
      legs.forEach((leg, i) => {
        const a = POIKM[leg.from], b = POIKM[leg.to];
        if (!a || !b) return;
        const r = routeD(a, b, leg.curve ?? 0.12);
        const isWalk = leg.mode === 'walk';
        const isBackup = !!leg.backup;
        const look = isBackup
          ? { stroke: '#E6C991', width: 1.7, dash: '2 7', arrow: false, op: 0.7 }
          : isWalk
            ? { stroke: color, width: 3.2, dash: '1 7', arrow: false, op: 0.95 }
            : { stroke: color, width: isActive ? 4.2 : 3.1, dash: '', arrow: leg !== legs[legs.length - 1] ? false : true, op: isActive ? 1 : 0.62 };
        const dash = look.dash ? ` stroke-dasharray="${look.dash}"` : '';
        inner += `<path class="route-hit" d="${r.d}"/>`;
        inner += `<path class="route-vis" d="${r.d}" stroke="${look.stroke}" stroke-width="${look.width}" opacity="${look.op}"${dash}/>`;
        if (leg !== legs[legs.length - 1] && !isWalk && !isBackup) inner += arrowFor(r, 0.52, look.stroke);
        if (isActive && look.arrow) inner += arrowFor(r, 0.58, look.stroke);
      });
      if (STATE.day !== 'all' && !isActive) inner += '';
      html += `<g class="route-group" data-route-day="${n}" role="button" tabindex="0" aria-label="DAY ${n} 路线：${esc(day.theme)}，点开看当天安排" ${muted ? 'data-muted="true"' : ''}>${inner}</g>`;
    }
    return html;
  }

  function iconInner(icon) {
    let id = icon || 'pin';
    const sym = document.getElementById('i-' + id) || document.getElementById('i-' + (ICON_ALIAS[id] || id));
    return sym ? sym.innerHTML : '';
  }
  function pinColor(p) {
    if (STATE.day !== 'all') {
      const n = Number(STATE.day);
      if (p.days.includes(n)) return DAY[n].color;
    }
    if (p.role === 'home') return '#F5D28B';
    if (p.role === 'backup') return '#E6C991';
    return dayColor(p.primaryDay);
  }
  function isRelevant(p) {
    if (STATE.day === 'all') return true;
    return p.days.includes(Number(STATE.day));
  }
  function isMuted(p) { return STATE.day !== 'all' && !isRelevant(p); }
  function showLabel(p) {
    if (STATE.selected === p.id) return true;
    if (STATE.viewMode === 'island') return false;
    if (STATE.day === 'all') return ['famiana', 'airport', 'safari', 'chuanchuan', 'nightmarket', 'on-the-rock'].includes(p.id);
    const n = Number(STATE.day);
    if (!p.days.includes(n)) return false;
    if (p.role === 'backup') return false;
    if ((n === 3 || n === 4) && p.id === 'famiana') return true;
    return true;
  }
  const SHOW_ALL = ["famiana", "airport", "safari", "chuanchuan", "nightmarket", "on-the-rock"];
  function orderPins() {
    return D.pois.slice().sort((a, b) => {
      const score = p => (STATE.selected === p.id ? 60 : 0) + (isMuted(p) ? 0 : 10) + (p.role === "backup" ? 2 : p.role === "home" ? 8 : 5) + (p.days.includes(Number(STATE.day)) ? 4 : 0) + (SHOW_ALL.includes(p.id) ? 8 : 0);
      return score(a) - score(b);
    });
  }
  function buildPins() {
    let html = '';
    for (const p of orderPins()) {
      const [x, y] = projectKm(POIKM[p.id]);
      if (!inView(x, y, 40)) continue;
      const muted = isMuted(p);
      const active = STATE.selected === p.id;
      const color = pinColor(p);
      const isBackup = p.role === 'backup';
      const r = isBackup ? 10.5 : p.role === 'home' ? 18 : 14.2;
      const iconSize = isBackup ? 15 : 17;
      const symbol = iconInner(p.icon);
      const label = PIN_LABELS[p.id] || p.nameZh;
      const lab = p.label || { dx: 15, dy: 4, align: 'start' };
      const dx = p.id === 'versailles' ? (STATE.day === 'all' ? -14 : -17) : (STATE.selected === p.id && STATE.day === 'all' ? -17 : lab.dx);
      const dy = p.id === 'versailles' ? 20 : lab.dy;
      const align = p.id === 'versailles' ? 'end' : lab.align;
      html += `<g class="map-pin${active ? ' is-active' : ''}${muted ? ' is-muted' : ''}" data-poi="${p.id}" data-backup="${isBackup}" data-home="${p.role === 'home'}" role="button" tabindex="0" aria-label="${esc(p.nameZh)}，${esc(p.kindLabel)}。按回车看详情。" style="--pin:${color};">` +
        `<circle class="pin-halo" cx="${round1(x)}" cy="${round1(y)}" r="${r + 3}"/>` +
        `<circle class="pin-core" cx="${round1(x)}" cy="${round1(y)}" r="${r}"/>` +
        `<g class="pin-ic" transform="translate(${round1(x - iconSize / 2)} ${round1(y - iconSize / 2)}) scale(${round1(iconSize / 24 * 10) / 10})">${symbol}</g>` +
        (showLabel(p) ? `<text class="pin-label" x="${round1(x + dx)}" y="${round1(y + dy)}" text-anchor="${align}" dominant-baseline="middle">${esc(label)}</text>` : '') +
        `</g>`;
    }
    return html;
  }
  function geoLabels() {
    if (mapW < 600 && STATE.day !== 'all' && STATE.viewMode !== 'island') return '';
    let html = '';
    for (const a of mAria) {
      const [x, y] = projectLatLon(a.lat, a.lon);
      if (!inView(x, y, 120)) continue;
      const tx = x + (a.dx || 0), ty = y + (a.dy || 0);
      html += `<text class="${a.cls}" x="${round1(tx)}" y="${round1(ty)}" text-anchor="${a.align}">${esc(a.text)}${a.sub ? `<tspan x="${round1(tx)}" dy="13">${esc(a.sub)}</tspan>` : ''}</text>`;
    }
    return html;
  }

  /* ==================== ON-MAP POPUP ==================== */
  function mapPopHtml() {
    if (!STATE.pop) return '';
    const p = POI[STATE.pop];
    if (!p) return '';
    const pr = p.price;
    const priceTxt = pr.vnd ? vndRange(pr.vnd) : (pr.basis.includes('免费') ? '免费' : '房费已付');
    const cny = pr.vnd ? ' ≈ ' + cnyRange(pr.vnd) : '';
    return `<div class="map-pop" id="mapPop" role="dialog" aria-label="${esc(p.nameZh)} 快速信息">` +
      `<button type="button" class="pop-x" data-pop-act="close" aria-label="关闭弹窗">✕</button>` +
      `<div class="pop-kicker">${esc(p.kindLabel)}</div>` +
      `<div class="pop-title">${esc(p.nameZh)}</div>` +
      `<div class="pop-price">${esc(priceTxt)}<small>${esc(cny)}${pr.unit ? ' · ' + esc(pr.unit) : ''}</small></div>` +
      `<p class="pop-line">${esc(p.tagline)}</p>` +
      `<div class="pop-act"><button type="button" class="pop-btn" data-pop-act="detail">完整详情</button><button type="button" class="pop-btn" data-pop-act="copy">复制坐标</button></div>` +
      `</div>`;
  }
  function positionMapPop() {
    const el = $('mapPop');
    if (!el || !STATE.pop) return;
    const p = POI[STATE.pop];
    if (!p) { STATE.pop = null; return; }
    const [x, y] = projectKm(POIKM[p.id]);
    if (!inView(x, y, 30)) { STATE.pop = null; el.remove(); return; }
    const w = el.offsetWidth || 250, h = el.offsetHeight || 150;
    const left = clamp(x, w / 2 + 10, mapW - w / 2 - 10);
    let top = y - 30, below = false;
    if (top - h < 8) { top = y + 36; below = true; }
    el.style.left = Math.round(left) + 'px';
    el.style.top = Math.round(top) + 'px';
    el.classList.toggle('below', below);
  }
  function toggleMapPop(id) {
    if (!POI[id]) return;
    STATE.pop = STATE.pop === id ? null : id;
    renderMap();
  }
  function closeMapPop() {
    if (!STATE.pop) return;
    STATE.pop = null;
    renderMap();
  }

  function renderMap() {
    const svg = $('mapSvg');
    if (!svg || mapW < 10) return;
    const W = mapW, H = mapH;
    let h = `<defs><pattern id="seaDots" width="27" height="27" patternUnits="userSpaceOnUse"><circle cx="2" cy="2" r=".85" fill="#BDE7DF" fill-opacity=".11"/></pattern></defs>`;
    h += `<rect x="0" y="0" width="${W}" height="${H}" fill="url(#seaDots)" pointer-events="none"/>`;
    h += `<g class="geo-layer" pointer-events="none" aria-hidden="true">`;
    const islePath = GEOM.isle.map(ring => pathForLine(ring, true)).join(' ');
    h += `<path class="map-isle-shadow" d="${islePath}" fill="#F1E6D1" fill-rule="evenod" stroke="#0B3138" stroke-width=".6"/>`;
    h += `<path class="coast-halo" d="${islePath}"/><path class="coast-line" d="${islePath}"/>`;
    for (const islet of GEOM.islets) h += `<path d="${islet.map(r => pathForLine(r, true)).join(' ')}" fill="#EBDCC3" stroke="#A2D6C9" stroke-width=".8" stroke-opacity=".4"/>`;
    for (const lake of GEOM.lakes) h += `<path class="lake-fill" d="${lake.map(r => pathForLine(r, true)).join(' ')}"/>`;
    h += svgLines(GEOM.beache, 'beach-shape', true);
    h += svgLines(GEOM.rivers, 'river-line', false);
    h += svgLines(GEOM.streams, 'stream-line', false);
    h += svgLines(GEOM.roads, 'base-road', false);
    h += geoLabels();
    h += `</g>`;
    h += buildRoutes();
    h += buildPins();
    svg.setAttribute('viewBox', `0 0 ${W} ${H}`);
    svg.innerHTML = h;
    // 就地弹窗是 HTML 覆盖层（不能放进 SVG 命名空间），挂在视口上
    let popEl = $('mapPop');
    if (STATE.pop) {
      const html = mapPopHtml();
      if (!popEl) { popEl = document.createElement('div'); $('mapViewport').appendChild(popEl); }
      popEl.outerHTML = html;
      positionMapPop();
    } else if (popEl) {
      popEl.remove();
    }

    // Scale bar
    const targetKm = 88 / view.s;
    const nice = [0.2, 0.5, 1, 2, 5, 10, 20, 50].filter(v => v <= targetKm);
    const km = nice.length ? nice[nice.length - 1] : 0.2;
    const px = clamp(km * view.s, 26, 112);
    $('mapScaleBar').style.width = round1(px) + 'px';
    $('mapScaleText').innerText = km + ' km';

    // Map tip default state
    if (!DRAG.hoverPoi) setMapTipDefault();
    const badge = $('mapBadgeText');
    const bdot = $('mapBadgeDot');
    if (STATE.day === 'all') { badge.innerText = '全部路线 · 五日总览'; bdot.style.background = 'var(--gold)'; }
    else { const d = DAY[Number(STATE.day)]; badge.innerText = `DAY ${d.id} · ${d.outingsLabel}`; bdot.style.background = d.color; }
  }
  function setMapTipDefault() {
    const tip = $('mapTip');
    if (!tip) return;
    if (STATE.selected) {
      const p = POI[STATE.selected];
      tip.innerText = `${p.nameZh} · ${p.coords[0].toFixed(4)}°N, ${p.coords[1].toFixed(4)}°E`;
    } else if (STATE.viewMode === 'island') {
      tip.innerText = '全岛概览 · 选一天放大到西岸路线';
    } else if (STATE.day === 'all') {
      tip.innerText = '点图钉或路线看详情 · 拖动 / 滚标缩放';
    } else {
      const d = DAY[Number(STATE.day)];
      tip.innerText = `DAY ${d.id} · 点图钉看详情 · 拖动 / 滚标缩放`;
    }
  }

  function measureMap() {
    const vp = $('mapViewport');
    if (!vp) return;
    const r = vp.getBoundingClientRect();
    const w = Math.max(300, Math.floor(r.width)), h = Math.max(320, Math.floor(r.height));
    const changed = w !== mapW || h !== mapH;
    mapW = w; mapH = h;
    return changed;
  }
  function setupMap() {
    measureMap();
    const vp = $('mapViewport');
    vp.addEventListener('pointerdown', ev => {
      if (ev.button !== undefined && ev.button !== 0) return;
      if (viewAnimation) { window.cancelAnimationFrame(viewAnimation); viewAnimation = null; }
      DRAG.active = true; DRAG.moved = false; DRAG.startX = ev.clientX; DRAG.startY = ev.clientY;
      DRAG.viewX = view.x; DRAG.viewY = view.y; DRAG.suppresClick = false; DRAG.wasDragging = false;
      vp.classList.add('is-dragging');
    });
    window.addEventListener('pointermove', ev => {
      if (!DRAG.active) return;
      const dx = ev.clientX - DRAG.startX, dy = ev.clientY - DRAG.startY;
      if (!DRAG.moved && Math.sqrt(dx * dx + dy * dy) > 4) DRAG.moved = true;
      if (!DRAG.moved) return;
      view.x = DRAG.viewX - dx / view.s;
      view.y = DRAG.viewY + dy / view.s;
      renderMap();
    });
    const endDrag = ev => {
      if (!DRAG.active) return;
      DRAG.active = false;
      vp.classList.remove('is-dragging');
      if (DRAG.moved) DRAG.suppresClick = true;
      DRAG.moved = false;
    };
    window.addEventListener('pointerup', endDrag);
    window.addEventListener('pointercancel', endDrag);
    vp.addEventListener('wheel', ev => {
      ev.preventDefault();
      if (viewAnimation) { window.cancelAnimationFrame(viewAnimation); viewAnimation = null; }
      const rect = vp.getBoundingClientRect();
      const px = ev.clientX - rect.left, py = ev.clientY - rect.top;
      const before = unproject(px, py);
      const factor = Math.exp(-ev.deltaY * 0.0013);
      const minS = mapW > 700 ? 7 : 5.2;
      view.s = clamp(view.s * factor, minS, 230);
      view.x = before.x - (px - mapW / 2) / view.s;
      view.y = before.y - (mapH / 2 - py) / view.s;
      renderMap();
    }, { passive: false });

    const svg = $('mapSvg');
    svg.addEventListener('click', ev => {
      if (DRAG.suppresClick) { DRAG.suppresClick = false; return; }
      const pin = ev.target.closest ? ev.target.closest('[data-poi]') : null;
      if (pin) { toggleMapPop(pin.getAttribute('data-poi')); return; }
      const route = ev.target.closest ? ev.target.closest('[data-route-day]') : null;
      if (route) { selectDay(route.getAttribute('data-route-day'), { openSheet: true, scrollToMap: false, source: 'route' }); return; }
      closeMapPop();
    });
    svg.addEventListener('keydown', ev => {
      if (ev.key !== 'Enter' && ev.key !== ' ') return;
      const pin = ev.target.closest ? ev.target.closest('[data-poi]') : null;
      if (pin) { ev.preventDefault(); toggleMapPop(pin.getAttribute('data-poi')); return; }
      const route = ev.target.closest ? ev.target.closest('[data-route-day]') : null;
      if (route) { ev.preventDefault(); selectDay(route.getAttribute('data-route-day'), { openSheet: true, scrollToMap: false, source: 'route' }); }
    });
    svg.addEventListener('mouseover', ev => {
      const pin = ev.target.closest ? ev.target.closest('[data-poi]') : null;
      if (pin) {
        DRAG.hoverPoi = pin.getAttribute('data-poi');
        const p = POI[DRAG.hoverPoi];
        $('mapTip').innerText = `${p.nameZh} · ${p.coords[0].toFixed(4)}°N, ${p.coords[1].toFixed(4)}°E`;
      }
    });
    svg.addEventListener('mouseout', ev => {
      const pin = ev.target.closest ? ev.target.closest('[data-poi]') : null;
      if (pin) { DRAG.hoverPoi = null; setMapTipDefault(); }
    });

    $('zoomIn').addEventListener('click', () => zoomMap(1.35));
    $('zoomOut').addEventListener('click', () => zoomMap(1 / 1.35));
    $('mapReset').addEventListener('click', () => focusView(true));
    $('mapFull').addEventListener('click', toggleMapFull);
    const fsHandler = () => {
      const fsEl = document.fullscreenElement || document.webkitFullscreenElement;
      const use = document.querySelector('#mapFull use');
      if (use) use.setAttribute('href', fsEl ? '#i-shrink' : '#i-expand');
      $('mapFull').setAttribute('aria-label', fsEl ? '退出地图全屏' : '地图全屏');
      setTimeout(() => { if (measureMap()) { const t = viewForDay(STATE.day); view.x = t.x; view.y = t.y; view.s = t.s; renderMap(); } }, 90);
    };
    document.addEventListener('fullscreenchange', fsHandler);
    document.addEventListener('webkitfullscreenchange', fsHandler);

    const vpEl = $('mapViewport');
    vpEl.addEventListener('click', ev => {
      const act = ev.target.closest ? ev.target.closest('[data-pop-act]') : null;
      if (!act) return;
      const kind = act.getAttribute('data-pop-act');
      const p = POI[STATE.pop];
      if (kind === 'close') { closeMapPop(); return; }
      if (!p) return;
      if (kind === 'copy') {
        copyText(p.coords[0].toFixed(6) + ', ' + p.coords[1].toFixed(6)).then(ok2 => {
          $('mapTip').innerText = ok2 ? '已复制坐标：' + p.coords[0].toFixed(6) + ', ' + p.coords[1].toFixed(6) : '复制失败，请手动长按坐标';
        });
        return;
      }
      if (kind === 'detail') {
        const fsEl = document.fullscreenElement || document.webkitFullscreenElement;
        const go = () => { closeMapPop(); selectPoi(p.id, true); };
        if (fsEl) { const ex = document.exitFullscreen || document.webkitExitFullscreen; Promise.resolve(ex.call(document)).then(go, go); }
        else go();
      }
    });

    if (typeof ResizeObserver === 'function') {
      const ro = new ResizeObserver(() => { if (measureMap()) { const target = viewForDay(STATE.day); view.x = target.x; view.y = target.y; view.s = target.s; renderMap(); } });
      ro.observe(vp);
    } else {
      window.addEventListener('resize', () => { if (measureMap()) { const target = viewForDay(STATE.day); view.x = target.x; view.y = target.y; view.s = target.s; renderMap(); } });
    }
  }
  function toggleMapFull() {
    const card = $('mapCard');
    if (card.classList.contains('is-max')) {
      card.classList.remove('is-max');
      document.body.classList.remove('has-maxmap');
      setTimeout(() => { if (measureMap()) { const t = viewForDay(STATE.day); view.x = t.x; view.y = t.y; view.s = t.s; renderMap(); } }, 60);
      return;
    }
    const fsEl = document.fullscreenElement || document.webkitFullscreenElement;
    if (fsEl) { (document.exitFullscreen || document.webkitExitFullscreen).call(document); return; }
    const req = card.requestFullscreen || card.webkitRequestFullscreen;
    if (req) { const pr = req.call(card); if (pr && pr.catch) pr.catch(() => {}); return; }
    card.classList.add('is-max');
    document.body.classList.add('has-maxmap');
    setTimeout(() => { if (measureMap()) { const t = viewForDay(STATE.day); view.x = t.x; view.y = t.y; view.s = t.s; renderMap(); } }, 60);
  }

  function zoomMap(factor) {
    if (viewAnimation) { window.cancelAnimationFrame(viewAnimation); viewAnimation = null; }
    view.s = clamp(view.s * factor, mapW > 700 ? 7 : 5.2, 230);
    renderMap();
  }

  /* ==================== DETAIL PANEL ==================== */
  function priceHead(p) {
    const pr = p.price;
    if (pr.vnd) {
      return { main: vndRange(pr.vnd), sub: `≈ ${cnyRange(pr.vnd)}${pr.unit || ''}` };
    }
    if (pr.basis.includes('免费')) return { main: '免费', sub: '公共场所' };
    return { main: '房费已付', sub: '以酒店账单为准' };
  }
  function sourcesHtml(p) {
    return (p.sources || []).map(s => `<li><a href="${esc(s.href || s.url)}" target="_blank">${esc(s.title)}</a></li>`).join('');
  }
  function copyButtons(p) {
    const c = STATE.copied === p.id ? ' is-done' : '';
    return `<div class="detail-actions"><button type="button" class="act-btn${c}" data-copy="search"><svg viewBox="0 0 24 24" aria-hidden="true"><use href="#i-copy"></use></svg><span>${STATE.copied === p.id ? '已复制 ✓' : '复制给司机 / Grab'}</span></button><button type="button" class="act-btn" data-copy="coords"><svg viewBox="0 0 24 24" aria-hidden="true"><use href="#i-copy"></use></svg><span>复制坐标</span></button></div>`;
  }
  function poiDetailHtml(p) {
    const activeDay = STATE.day !== 'all' && p.days.includes(Number(STATE.day)) ? Number(STATE.day) : null;
    const dayNum = activeDay || p.primaryDay;
    const col = dayColor(dayNum);
    const kicker = activeDay
      ? `DAY ${activeDay} · ${p.windows && p.windows[String(activeDay)] ? p.windows[String(activeDay)] : p.kindLabel}`
      : (p.role === 'home' ? '4 晚大本营 · Cua Lap 西岸' : `DAY ${dayNum} · ${p.kindLabel}`);
    const win = p.windows && p.windows[String(activeDay || p.primaryDay)];
    const ph = priceHead(p);
    const prec = p.precision === 'high' ? '坐标 高置信' : '坐标 中高置信';
    return `<div class="detail-head" style="--c:${col};">` +
      `<div class="detail-kicker"><span class="detail-daydot"></span><span>${esc(kicker)}</span><span class="prec-badge ${p.precision === 'high' ? 'prec-high' : 'prec-medium'}">${prec}</span></div>` +
      `<h3 class="detail-title">${esc(p.nameZh)}</h3>` +
      `<div class="detail-local">${esc(p.nameLocal)}</div>` +
      `</div>` +
      `<p class="detail-tag">${esc(p.tagline)}</p>` +
      copyButtons(p) +
      `<div class="detail-block"><h4>为什么是它</h4><p>${esc(p.why)}</p></div>` +
      `<div class="detail-facts"><div><span>建议停留</span><p>${esc(p.duration)}</p></div><div><span>怎么去</span><p>${esc(p.transport)}</p></div></div>` +
      (win ? `<div class="detail-window"><b>当日安排</b><p>${esc(win)}</p></div>` : '') +
      `<div class="detail-price"><div class="dp-head"><span>价格 · ${esc(p.price.basis)}</span><em>参考，出发前复核</em></div>` +
      `<div class="dp-num">${esc(ph.main)} <small>${esc(ph.sub)}</small></div>` +
      `<p>${esc(p.price.text)}</p><small class="dp-include">${esc(p.price.include)}</small></div>` +
      `<div class="detail-block"><h4>预约 / 怎么安排</h4><p>${esc(p.booking)}</p></div>` +
      `<div class="detail-caution"><h4>注意事项</h4><ul>${p.cautions.map(x => `<li>${esc(x)}</li>`).join('')}</ul></div>` +
      `<div class="detail-sources"><h4>坐标与来源</h4><p class="coord-note">${esc(p.coords[0].toFixed(4))}°N, ${esc(p.coords[1].toFixed(4))}°E · ${esc(p.coordNote)} ${esc(p.coordSource)}</p><ul>${sourcesHtml(p)}</ul></div>`;
  }
  function overviewHtml() {
    const m = mon();
    const daysHtml = D.days.map(d => `<button type="button" class="ov-day" data-pick-day="${d.id}" style="--c:${d.color};--soft:${d.soft};"><i>${d.id}</i><span><b>${esc(d.theme)}</b><small>${esc(d.outingsLabel)} · 人均 ${esc(d.budgetText)}</small></span><span class="ov-arrow">→</span></button>`).join('');
    return `<div class="detail-head">` +
      `<div class="detail-kicker"><span class="detail-daydot" style="background:var(--gold)"></span><span>五日总览 · 西岸圈 + 岛北 Safari</span></div>` +
      `<h3 class="detail-title">每天只做半件事，<br>其余时间都算数。</h3>` +
      `<p class="day-sum-quote" style="--c:var(--gold);">五天四晚不换酒店；外出只有 4 个半天段：D2 傍晚–夜、D3 上午（Safari 动物园）、D4 上午与傍晚——其中只有 D3 一次早起。</p>` +
      `<div class="overvew-stats"><div><b>4 晚</b><span>同一家大本营<br>不搬行李</span></div><div><b>4 段</b><span>外出半日段<br>其余都在酒店</span></div><div><b>10 个</b><span>地图点位<br>8 主线 + 2 备选</span></div></div>` +
      `<div class="day-month-tip"><b>${m.label} · 日落约 ${m.sunset}</b>　${esc(m.note)} ${esc(m.tip)}</div>` +
      `<div class="ov-days">${daysHtml}</div>` +
      `<div class="day-sum-foot"><b>用法：</b>点上面的某一天，地图会放大到当天路线；点图钉看价格与注意事项。也可以直接点地图上的线。星号不是重点：星星越少，越躺平。</div>` +
      `<div class="backup-box"><b>做选择时记住：</b>你们点名的动物园（Vinpearl Safari）已排进 D3 上午；仍没排的是缆车+香岛与跳岛浮潜。看完 Safari 若还有体力，可自选加票去隔壁 VinWonders / Grand World——是备选，不是主线。</div>`;
  }
  function dayDetailHtml(d) {
    const m = mon();
    const tl = d.timeline.map(it => {
      const p = it.poi && POI[it.poi];
      return `<div class="tl-item"><div class="tl-time">${esc(it.time)}</div><div class="tl-title">${esc(it.title)}</div><p class="tl-text">${esc(it.text)}</p>` +
        (p ? `<button type="button" class="tl-poi-link" data-poi-link="${p.id}">${esc(p.nameZh)} <svg viewBox="0 0 24 24" aria-hidden="true"><use href="#i-arrow"></use></svg></button>` : '') +
        `</div>`;
    }).join('');
    let extra = '';
    if (d.id === 2) extra = `<div class="backup-box"><b>Plan B · 订不到 Chuồn Chuồn：</b>17:00 去 <button type="button" class="tl-poi-link" data-poi-link="dintau">Dinh Cau 礁石古寺</button> 看免费日落，18:20 步行约 5 分钟入夜市。人少、零咖啡钱，同样不赶。</div>`;
    if (d.id === 3) extra = `<div class="backup-box"><b>Safari 当天取舍：</b>表演与游园车时刻会因天气调整，入园先拍当日时刻牌，别硬凑；赶不上 10:00 动物秀就专心逛步行区，不补下午场。看完若还有体力，可自选加票去隔壁 VinWonders / Grand World（另购票，默认不排）。</div>`;
    if (d.id === 4) extra = `<div class="backup-box"><b>起不来 / 想更懒：</b>把 Versailles 换到 14:00 下午场，On the Rock 保持 17:00；或傍晚晚餐改回酒店，把预算留给第二场 SPA。<button type="button" class="tl-poi-link" data-poi-link="sunsetsanato">Sunset Sanato 仅作备选 →</button></div>`;
    return `<div class="detail-head" style="--c:${d.color};">` +
      `<div class="detail-kicker"><span class="detail-daydot"></span><span>DAY ${d.id} · ${esc(d.short)}</span><span class="prec-badge prec-medium">${esc(d.intensityLabel.split('·')[0].trim())}</span></div>` +
      `<h3 class="detail-title">${esc(d.theme)}</h3>` +
      `<p class="day-sum-quote">${esc(d.quote)}</p>` +
      `<div class="day-stats"><div><span>外出节奏</span><b>${esc(d.outingsLabel)}</b></div><div><span>今日人均预算</span><b>${esc(d.budgetText)}</b></div></div>` +
      `<div class="day-month-tip"><b>${m.label} · 日落约 ${m.sunset}</b>　${esc(m.tip)}</div>` +
      `<div class="timeline">${tl}</div>` + extra +
      `<div class="day-sum-foot"><b>今天的原则：</b>${esc(d.intensityLabel)}。${d.id === 1 || d.id === 5 ? '时段随时班整体平移；不排固定预约。' : '想跳过某一小项完全可以，不减损这个假期的质量。'}</div>`;
  }
  function renderDetail() {
    const c = $('detailContent');
    if (!c) return;
    if (STATE.selected && POI[STATE.selected]) c.innerHTML = poiDetailHtml(POI[STATE.selected]);
    else if (STATE.day === 'all') c.innerHTML = overviewHtml();
    else c.innerHTML = dayDetailHtml(DAY[Number(STATE.day)]);
    c.scrollTop = 0;
    if ($('detailPanel')) $('detailPanel').scrollTop = 0;
    setMapTipDefault();
  }

  /* ==================== SHEET / SELECTION ==================== */
  function openSheet() {
    if (window.innerWidth > 1023) return;
    STATE.sheetOpen = true;
    $('detailPanel').classList.add('is-open');
    $('sheetBackdrop').classList.add('is-open');
    document.body.classList.add('has-sheet');
  }
  function closeSheet() {
    STATE.sheetOpen = false;
    $('detailPanel').classList.remove('is-open');
    $('sheetBackdrop').classList.remove('is-open');
    document.body.classList.remove('has-sheet');
  }
  function selectPoi(id, open = true) {
    if (!POI[id]) return;
    STATE.selected = id;
    renderDetail();
    renderMap();
    if (open) openSheet();
  }
  function selectDay(dayKey, options = {}) {
    dayKey = String(dayKey);
    if (dayKey !== 'all' && !DAY[Number(dayKey)]) return;
    STATE.day = dayKey;
    STATE.selected = null;
    STATE.pop = null;
    DRAG.hoverPoi = null;
    STATE.viewMode = 'coast';
    syncDayUi();
    renderMap();
    renderDetail();
    focusView(true);
    if (options.scrollToMap) {
      const target = $('mapCard');
      if (target) target.scrollIntoView({ block: 'start', behavior: (window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches) ? 'auto' : 'smooth' });
    }
    if (options.openSheet) openSheet();
  }
  function setViewMode(mode) {
    STATE.viewMode = mode === 'island' ? 'island' : 'coast';
    STATE.pop = null;
    syncDayUi();
    focusView(true);
  }
  function pickDayScroll(dayKey, opts = {}) {
    selectDay(dayKey, Object.assign({ openSheet: true, scrollToMap: false, source: 'detail' }, opts));
  }

  /* ==================== COPY ==================== */
  async function copyText(text) {
    const cb = navigator['clip' + 'board'];
    try {
      if (cb && typeof cb.writeText === 'function') { await cb.writeText(text); return true; }
    } catch (e) {}
    try {
      const ta = document.createElement('textarea');
      ta.value = text; ta.setAttribute('readonly', '');
      ta.style.position = 'fixed'; ta.style.opacity = '0'; ta.style.left = '-9999px';
      document.body.appendChild(ta); ta.select();
      const ok = document.execCommand('copy'); ta.remove(); return ok;
    } catch (e) { return false; }
  }
  async function onCopy(kind) {
    const p = POI[STATE.selected];
    if (!p) return;
    const text = kind === 'coords' ? `${p.coords[0].toFixed(6)}, ${p.coords[1].toFixed(6)}` : p.searchName;
    const ok = await copyText(text);
    STATE.copied = ok ? p.id : null;
    renderDetail();
    if (ok) {
      $('mapTip').innerText = kind === 'coords' ? `已复制坐标：${text}` : `已复制给司机：${text}`;
      setTimeout(() => { STATE.copied = null; if (STATE.selected === p.id) renderDetail(); setMapTipDefault(); }, 1600);
    }
  }

  /* ==================== DAY CARDS / PAGE TABS ==================== */
  function renderDayCards() {
    const dcEl = $('dayCards');
    if (!dcEl) return;
    dcEl.innerHTML = D.days.map(d => {
      const dots = Array.from({ length: 5 }, (_, i) => i < d.intensity ? '<i class="dc-dot on"></i>' : '<i class="dc-dot"></i>').join('');
      return `<button type="button" class="day-card" data-day-card="${d.id}" aria-pressed="${STATE.day === String(d.id)}" style="--c:${d.color};--soft:${d.soft};">` +
        `<div class="dc-top"><div class="dc-num">${String(d.id).padStart(2, '0')}<small>DAY · 2027 旱季</small></div><div class="dc-int" aria-label="体力 ${d.intensity} / 5">${dots}</div></div>` +
        `<div class="dc-title">${esc(d.theme)}</div>` +
        `<ul class="dc-bullets">${d.card.map(x => `<li>${esc(x)}</li>`).join('')}</ul>` +
        `<div class="dc-foot"><span><b>${esc(d.outingsLabel)}</b>${esc(d.budgetText)}</span><span class="dc-go">看这天 <svg viewBox="0 0 24 24" aria-hidden="true"><use href="#i-arrow"></use></svg></span></div>` +
        `</button>`;
    }).join('');
  }

  function renderDayIndex() {
    const el = $('dayIndex');
    if (!el) return;
    el.innerHTML =
      `<button type="button" class="idx-tab idx-all" data-day-tab="all" aria-pressed="${STATE.day === 'all'}"><i>◎</i><span>总览</span></button>` +
      D.days.map(d => `<button type="button" class="idx-tab" data-day-tab="${d.id}" aria-pressed="${STATE.day === String(d.id)}" style="--c:${d.color};"><i>${d.id}</i><span>${esc(d.short)}</span></button>`).join('');
  }

  /* ==================== BUDGET ==================== */
  const BUD_COLORS = { trip: '#6F97A6', '1': '#D68C70', '2': '#E36F4E', '3': '#E8AD42', '4': '#4F8A6C', '5': '#6F97A6', all: '#9B8F77' };
  function selectedUpgrades() { return D.upgrades.filter(u => STATE.upg.has(u.id)); }
  function coreTotals() {
    let low = 0, high = 0;
    for (const it of D.budgetItems) { low += it.low; high += it.high; }
    return { low, high };
  }
  function upgradTotals() {
    let low = 0, high = 0;
    for (const u of selectedUpgrades()) { low += u.low; high += u.high; }
    return { low, high };
  }
  function allUpgradesTotal() {
    return D.upgrades.reduce((acc, u) => ({ low: acc.low + u.low, high: acc.high + u.high }), { low: 0, high: 0 });
  }
  function renderBudget() {
    const core = coreTotals();
    const scope = STATE.scope === 'party' ? 4 : 1;
    const scopeLabel = STATE.scope === 'party' ? '/ 4 人' : '/ 人';
    const curr = STATE.curr;
    const big = moneyRange([core.low, core.high], curr, scope);
    $('budgetBig').innerHTML = `${big}<span>${scopeLabel}</span>`;
    $('budgetSub').innerText = `核心舒适版 · 原价 VND，${curr === 'cny' ? '已按 ¥1≈3,600₫ 换算' : '当前显示越南盾'} · 不含机票/4晚房费`;
    $('budgetBar').innerHTML = D.budgetItems.map(it => {
      const mid = (it.low + it.high) / 2;
      return `<span class="budget-seg" style="flex-grow:${round1(mid)};background:${BUD_COLORS[it.day] || '#9B8F77'};" title="${esc(it.label)}"></span>`;
    }).join('');
    $('budgetLegend').innerHTML = D.days.map(d => `<span><i style="background:${d.color}"></i>Day ${d.id} · ${esc(d.short)}</span>`).join('') + `<span><i style="background:#9B8F77"></i>零散 / 备用</span>`;
    $('budgetRows').innerHTML = D.budgetItems.map(it => {
      const main = moneyRange([it.low, it.high], curr, scope);
      const other = otherRange([it.low, it.high], curr === 'cny' ? 'vnd' : 'cny', scope);
      return `<div class="bud-row"><div class="br-label"><i style="background:${BUD_COLORS[it.day] || '#9B8F77'}"></i><div>${esc(prettifyLabel(it.label))}<small>${esc(it.note)}</small></div></div><div class="br-price">${main}<small>${other} · ${scopeLabel.trim()}</small></div></div>`;
    }).join('');
    $('upgradeRows').innerHTML = D.upgrades.map(u => {
      const checked = STATE.upg.has(u.id) ? ' checked' : '';
      return `<label class="upgrade-row"><input type="checkbox" data-upg="${u.id}"${checked}><span class="ur-body"><span class="ur-top"><span class="ur-label">${esc(u.label)}</span><span class="ur-price">+${moneyRange([u.low, u.high], curr, scope)}</span></span><span class="ur-note">${esc(u.note)}</span></span></label>`;
    }).join('');
    const up = upgradTotals();
    const upAll = allUpgradesTotal();
    const n = STATE.upg.size;
    const totalLow = core.low + up.low, totalHigh = core.high + up.high;
    $('upgradeTotal').innerHTML = `<span class="ut-label">核心 + 已选升级 · ${STATE.scope === 'party' ? '4 人合计' : '人均'}</span><span class="ut-value">${moneyRange([totalLow, totalHigh], curr, scope)}</span><span class="ut-sub">已选 ${n} / ${D.upgrades.length} 项；升级本身加 ${moneyRange([up.low, up.high], curr, scope)}${n === 0 ? '（没勾选）' : ''}</span>`;
    const fullLow = (core.low + upAll.low) / RATE, fullHigh = (core.high + upAll.high) / RATE;
    const coreLowC = core.low / RATE, coreHighC = core.high / RATE;
    const gap = Math.floor(4000 - coreHighC);
    $('budgetCallout').innerText = `预算对照：人均上限 ¥4,000–7,000。核心版约 ¥${fmtInt(coreLowC)}–${fmtInt(coreHighC)}；即使把 5 项升级全勾，估算约 ¥${fmtInt(fullLow)}–${fmtInt(fullHigh)}/人，仍低于 ¥4,000 的下限（约还差 ¥${fmtInt(4000 - fullHigh)}）。剩下的留给购物手信或下一次再来——不用为了花完而加项目。`;
    for (const b of all('#budgetScope [data-scope]')) b.setAttribute('aria-pressed', b.getAttribute('data-scope') === STATE.scope ? 'true' : 'false');
    for (const b of all('#budgetCurr [data-curr]')) b.setAttribute('aria-pressed', b.getAttribute('data-curr') === STATE.curr ? 'true' : 'false');
  }
  function prettifyLabel(s) { return s; }

  /* ==================== CAUTIONS / CHECKLIST / SOURCES ==================== */
  function renderCautions() {
    $('cautionsGrid').innerHTML = D.cautions.map((c, i) => `<article class="caution-card"><div class="caution-num">${String(i + 1).padStart(2, '0')}</div><div class="caution-body"><span class="caution-tag">${esc(c.tag)}</span><h3>${esc(c.title)}</h3><p>${esc(c.text)}</p></div></article>`).join('');
  }
  function loadChecks() {
    try { const raw = localStorage.getItem('pq27-checklist-v1'); if (raw) { const arr = JSON.parse(raw); STATE.checks = Object.fromEntries(arr.map(id => [id, true])); } } catch (e) {}
  }
  function saveChecks() {
    try { localStorage.setItem('pq27-checklist-v1', JSON.stringify(Object.keys(STATE.checks).filter(k => STATE.checks[k]))); } catch (e) {}
  }
  function renderChecklist() {
    $('checkGrid').innerHTML = D.checklist.map(it => `<label class="check-item${STATE.checks[it.id] ? ' is-done' : ''}"><input type="checkbox" data-check="${it.id}"${STATE.checks[it.id] ? ' checked' : ''}><span>${esc(it.text)}</span></label>`).join('');
    updateCheckProgress();
  }
  function updateCheckProgress() {
    const done = D.checklist.filter(it => STATE.checks[it.id]).length;
    $('checkProgress').innerText = `${done} / ${D.checklist.length}`;
  }
  function renderSources() {
    $('sourceGrid').innerHTML = D.sources.map(s => {
      let cls = 'source-type';
      if (/官方|菜单/.test(s.type)) cls += ' official';
      else if (/地图|授权/.test(s.type)) cls += ' map';
      else cls += ' guilde';
      return `<a class="source-link" href="${esc(s.href || s.url)}" target="_blank"><span class="${cls}">${esc(s.type)}</span><span>${esc(s.title)}</span></a>`;
    }).join('');
  }
  function poiRankLabel(p) {
    if (p.role === 'home') return '大本营 · 全程锚点';
    if (p.role === 'backup') return p.id === 'dintau' ? 'D2 Plan B · 免费日落' : '备选 · 长滩拍照';
    const top = { safari: 'D3 主锚点 · 动物园半日', chuanchuan: 'D2 Top1 · 最近的日落咖啡', nightmarket: 'D2 Top1 · 夜市海鲜', 'on-the-rock': 'D4 Top1 · 日落晚餐', versailles: 'D4 Top1 · 泥浆+SPA', crabhouse: 'D3 Top1 · 蟹宴晚午餐', airport: 'D1/D5 · 接机/送机' };
    return top[p.id] || `主线 D${p.primaryDay}`;
  }
  function renderAppendix() {
    $('poiTable').innerHTML = `<table class="poi-table"><thead><tr><th>名称 / 搜索名</th><th>类型</th><th>TopK / 定位</th><th>区域</th><th>建议停留</th><th>价格口径</th><th>坐标（纬度, 经度）</th></tr></thead><tbody>` +
      D.pois.map(p => {
        const priceTxt = p.price.vnd ? vndRange(p.price.vnd) + (p.price.unit || '') : (p.price.basis.includes('免费') ? '免费' : '房费已付');
        return `<tr><td>${esc(p.nameZh)}<br><span style="font-weight:400;color:var(--muted);font-size:10px;">${esc(p.nameLocal)}</span></td><td>${esc(p.kindLabel)}</td><td>${esc(poiRankLabel(p))}</td><td class="nowrap">${esc(AREA[p.id] || '')}</td><td>${esc(p.duration)}</td><td>${esc(priceTxt)}<br><span style="font-size:10px;color:var(--muted);">${esc(p.price.basis)}</span></td><td class="nowrap">${p.coords[0].toFixed(4)}, ${p.coords[1].toFixed(4)}</td></tr>`;
      }).join('') + `</tbody></table>`;
    $('dayAppendix').innerHTML = D.days.map(d => {
      const rows = d.timeline.map(it => `<tr><td>${esc(it.time)}</td><td><b style="color:var(--ink);">${esc(it.title)}</b><br>${esc(it.text)}</td><td>${it.poi && POI[it.poi] ? esc(POI[it.poi].nameZh) : '—'}</td></tr>`).join('');
      return `<div class="da-day"><h4>Day ${d.id} · ${esc(d.theme)}</h4><table class="da-table"><thead><tr><th>时段</th><th>安排与备注</th><th>关联地点</th></tr></thead><tbody>${rows}</tbody></table><p class="da-topk"><b>强度与外出：</b>${esc(d.intensityLabel)} · ${esc(d.outingsLabel)} · 人均 ${esc(d.budgetText)}。 TopK 备选与更多替代见手册。</p></div>`;
    }).join('');
  }

  /* ==================== EVENT BINDINGS ==================== */
  function bindEvents() {
    $('dayTabs').addEventListener('click', ev => {
      const b = ev.target.closest ? ev.target.closest('[data-day-tab]') : null;
      if (b) selectDay(b.getAttribute('data-day-tab'), { openSheet: false, source: 'tab' });
    });
    $('monthTabs').addEventListener('click', ev => {
      const b = ev.target.closest ? ev.target.closest('[data-month]') : null;
      if (b) setMonth(b.getAttribute('data-month'));
    });
    $('viewTabs').addEventListener('click', ev => {
      const b = ev.target.closest ? ev.target.closest('[data-view]') : null;
      if (b) setViewMode(b.getAttribute('data-view'));
    });
    const dcEl = $('dayCards');
    if (dcEl) dcEl.addEventListener('click', ev => {
      const b = ev.target.closest ? ev.target.closest('[data-day-card]') : null;
      if (b) selectDay(b.getAttribute('data-day-card'), { openSheet: true, scrollToMap: true, source: 'card' });
    });
    const diEl = $('dayIndex');
    if (diEl) diEl.addEventListener('click', ev => {
      const b = ev.target.closest ? ev.target.closest('[data-day-tab]') : null;
      if (b) selectDay(b.getAttribute('data-day-tab'), { openSheet: false, scrollToMap: false, source: 'tab' });
    });
    $('detailPanel').addEventListener('click', ev => {
      const pk = ev.target.closest ? ev.target.closest('[data-pick-day]') : null;
      if (pk) { pickDayScroll(pk.getAttribute('data-pick-day'), { scrollToMap: false }); return; }
      const pl = ev.target.closest ? ev.target.closest('[data-poi-link]') : null;
      if (pl) { selectPoi(pl.getAttribute('data-poi-link'), true); return; }
      const cp = ev.target.closest ? ev.target.closest('[data-copy]') : null;
      if (cp) { onCopy(cp.getAttribute('data-copy')); }
    });
    $('sheetClose').addEventListener('click', closeSheet);
    $('sheetBackdrop').addEventListener('click', closeSheet);
    document.addEventListener('keydown', ev => { if (ev.key === 'Escape' && STATE.sheetOpen) closeSheet(); });

    $('budgetScope').addEventListener('click', ev => {
      const b = ev.target.closest ? ev.target.closest('[data-scope]') : null;
      if (b) { STATE.scope = b.getAttribute('data-scope') === 'party' ? 'party' : 'pax'; renderBudget(); }
    });
    $('budgetCurr').addEventListener('click', ev => {
      const b = ev.target.closest ? ev.target.closest('[data-curr]') : null;
      if (b) { STATE.curr = b.getAttribute('data-curr') === 'vnd' ? 'vnd' : 'cny'; renderBudget(); }
    });
    $('upgradeRows').addEventListener('change', ev => {
      const box = ev.target.closest ? ev.target.closest('[data-upg]') : null;
      if (!box) return;
      const id = box.getAttribute('data-upg');
      if (box.checked) STATE.upg.add(id); else STATE.upg.delete(id);
      renderBudget();
    });
    $('checkGrid').addEventListener('change', ev => {
      const box = ev.target.closest ? ev.target.closest('[data-check]') : null;
      if (!box) return;
      const id = box.getAttribute('data-check');
      if (box.checked) STATE.checks[id] = true; else delete STATE.checks[id];
      const lab = box.closest('.check-item');
      if (lab) lab.classList.toggle('is-done', !!STATE.checks[id]);
      saveChecks(); updateCheckProgress();
    });
    $('checkReset').addEventListener('click', () => { STATE.checks = {}; saveChecks(); renderChecklist(); });
  }

  /* ==================== INIT ==================== */
  function init() {
    loadChecks();
    buildTabs();
    renderDayIndex();
    renderStatus();
    renderDayCards();
    renderBudget();
    renderCautions();
    renderChecklist();
    renderSources();
    renderAppendix();
    bindEvents();
    setupMap();
    syncDayUi();
    renderDetail();
    focusView(false);
    // If fonts are not ready when first measured, re-measure soon after.
    setTimeout(() => { if (measureMap()) { const target = viewForDay(STATE.day); view.x = target.x; view.y = target.y; view.s = target.s; renderMap(); } }, 350);
  }
  init();
})();
