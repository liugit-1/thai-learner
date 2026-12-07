// ===== 泰语学习程序 · 逻辑 =====

// ---------- 语音 ----------
// 优先播放预生成音频（audio/manifest.js）：兼容不支持 speechSynthesis 的浏览器（如华为自带浏览器）
let thaiVoice = null;
let audioEl = null;
function hasBundleAudio() {
  return typeof AUDIO_MANIFEST !== 'undefined' && AUDIO_MANIFEST && Object.keys(AUDIO_MANIFEST).length > 0;
}
function loadVoices() {
  if (!('speechSynthesis' in window)) return;
  const vs = speechSynthesis.getVoices();
  thaiVoice = vs.find(v => v.lang === 'th-TH') || vs.find(v => v.lang && v.lang.startsWith('th')) || null;
  const banner = document.getElementById('voiceBanner');
  // 已有预打包音频，就不再提示安装系统语音包
  if (banner) banner.style.display = (thaiVoice || hasBundleAudio()) ? 'none' : 'block';
}
if ('speechSynthesis' in window) {
  loadVoices();
  speechSynthesis.onvoiceschanged = loadVoices;
}
function ttsSpeak(text) {
  if (!('speechSynthesis' in window)) return false;
  speechSynthesis.cancel();
  const u = new SpeechSynthesisUtterance(text);
  u.lang = 'th-TH';
  if (thaiVoice) u.voice = thaiVoice;
  u.rate = 0.8;
  speechSynthesis.speak(u);
  return true;
}
function speak(text) {
  const f = (typeof AUDIO_MANIFEST !== 'undefined' && AUDIO_MANIFEST) ? AUDIO_MANIFEST[text] : '';
  if (f) {
    if (!audioEl) audioEl = new Audio();
    audioEl.pause();
    audioEl.src = 'audio/' + f;
    audioEl.play().catch(() => { if (!ttsSpeak(text)) alert('发音播放失败，请用 Chrome 打开本页'); });
    return;
  }
  if (!ttsSpeak(text)) alert('该发音暂无音频，且当前浏览器不支持语音合成');
}

// ---------- 进度存储 ----------
const STORE_KEY = 'thai-learner-v1';
let store = { mastered: {}, quizTaken: 0, quizBest: 0, quizTotal: 0, quizCorrect: 0, history: [] };
try { const s = localStorage.getItem(STORE_KEY); if (s) store = Object.assign(store, JSON.parse(s)); } catch (e) {}
function save() { try { localStorage.setItem(STORE_KEY, JSON.stringify(store)); } catch (e) {} }

// ---------- 标签页 ----------
function initTabs() {
  const btns = document.querySelectorAll('nav button');
  btns.forEach(b => b.onclick = () => {
    btns.forEach(x => x.classList.remove('on'));
    b.classList.add('on');
    document.querySelectorAll('main section').forEach(s => s.classList.remove('on'));
    document.getElementById('tab-' + b.dataset.tab).classList.add('on');
    speechSynthesis.cancel();
    if (b.dataset.tab === 'write') requestAnimationFrame(redrawStaff);
    if (b.dataset.tab === 'tones') renderToneStaff();
  });
}

// ---------- 辅音 ----------
function renderConsonants(filter) {
  const box = document.getElementById('consonantGrid');
  const list = filter === 'all' ? DATA.consonants : DATA.consonants.filter(x => x.cls === filter);
  box.innerHTML = list.map(x => `
    <div class="consonant" data-th="${x.kw}" onclick="speak('${x.kw}');masterLetter('${x.c}',this)">
      <div class="ch">${x.c}</div>
      <div class="kw">${x.kw}</div>
      <div class="zh">${x.zh}</div>
      <div class="ipa">/${x.ipa}/<button class="ipa-play" title="听辅音本身的发音（${x.c}ะ）" onclick="event.stopPropagation();speak('${x.c}ะ')">🔊</button></div>
      <span class="badge ${x.cls}">${DATA.classInfo[x.cls].zh}</span>
    </div>`).join('');
}
function masterLetter(c, el) {
  store.mastered[c] = (store.mastered[c] || 0) + 1;
  save(); renderStats();
  el.style.borderColor = '#27ae60';
  setTimeout(() => el.style.borderColor = 'transparent', 600);
}
function initFilters() {
  const fs = document.getElementById('letterFilters');
  const opts = [['all', '全部'], ['high', '高类'], ['mid', '中类'], ['low', '低类']];
  fs.innerHTML = opts.map((o, i) => `<button data-f="${o[0]}" class="${i === 0 ? 'on' : ''}">${o[1]}（${
    o[0] === 'all' ? 44 : DATA.classInfo[o[0]].count
  }）</button>`).join('');
  fs.querySelectorAll('button').forEach(b => b.onclick = () => {
    fs.querySelectorAll('button').forEach(x => x.classList.remove('on'));
    b.classList.add('on');
    renderConsonants(b.dataset.f);
  });
}

// ---------- 声调 ----------
const TONE_ZH = { mid: '中平', low: '低调', falling: '降调', high: '高调', rising: '升调' };
function renderTones() {
  document.getElementById('toneList').innerHTML = DATA.tones.map(t => `
    <div class="card tone-card">
      <div class="tone-mark">${t.mark}</div>
      <div class="tone-body">
        <div class="name">${t.th} · ${t.zh}</div>
        <div class="desc">调值 ${t.val} ｜ 走势：${t.pitch} ｜ 例：${t.ex} ${t.exIpa}（${t.exZh}）</div>
        <div class="ipa">${t.ipa}</div>
      </div>
      <button class="play" onclick="speak('${t.ex}')" title="播放">🔊</button>
    </div>`).join('');

  document.getElementById('toneMarks').innerHTML = DATA.toneMarks.map(m => `
    <div class="card" style="display:flex;gap:12px;align-items:center">
      <div style="font-size:34px;color:var(--thai);min-width:44px;text-align:center">${m.c}</div>
      <div><b>${m.th}</b> <span style="font-size:11px;color:#999">${m.code}</span>
      <div style="font-size:13px;color:var(--sub);margin-top:2px">${m.zh}</div></div>
    </div>`).join('');
}
function renderRuleTable() {
  const marks = ['', '่', '้', '๊', '๋'];
  let html = '<table><tr><th style="width:70px">声类</th><th style="width:110px">音节类型</th>';
  html += marks.map(m => `<th>${m === '' ? '无符号' : m + ' ' + DATA.toneMarks.find(x => x.c === m).th}</th>`).join('');
  html += '</tr>';
  DATA.toneRules.forEach(r => {
    html += `<tr><td class="cls-${r.cls}"><b>${r.clsZh}</b></td><td style="font-size:12px">${r.type}<br><span style="color:#999">${r.typeZh}</span></td>`;
    marks.forEach(m => {
      const cell = r.cells[m];
      if (cell) html += `<td class="ex" onclick="speak('${cell.ex}')" title="点击发音"><b style="color:var(--${cell.t}-tone)">${cell.ex}</b><span class="ipa-sm">${cell.ipa}</span><span class="t">${TONE_ZH[cell.t]}</span></td>`;
      else html += '<td style="color:#ccc">—</td>';
    });
    html += '</tr>';
  });
  html += '</table>';
  document.getElementById('ruleTable').innerHTML = html;
}

// ---------- 声调五线谱 ----------
const TONE_COLOR = { mid: '#7f8c8d', low: '#2980b9', falling: '#e67e22', high: '#c0392b', rising: '#27ae60' };
// 每个声调的音高轨迹：[进度 0~1, 音高 1~5]（对应 Chao 调值）
const TONE_CONTOUR = {
  mid:     [[0, 3], [1, 3]],          // 33 中平
  low:     [[0, 2], [1, 1]],          // 21 低
  falling: [[0, 4], [1, 1]],          // 41 降
  high:    [[0, 4], [1, 5]],          // 45 高
  rising:  [[0, 2], [0.35, 1], [1, 4]] // 214 升（先降后升）
};
function renderToneStaff() {
  const host = document.getElementById('toneStaff');
  if (!host) return;
  const W = 720, H = 236, top = 52, gap = 26, padL = 60, padR = 14;
  const yOf = p => top + (5 - p) * gap;
  const staffBottom = yOf(1);
  const segW = (W - padL - padR) / 5;
  let svg = `<svg viewBox="0 0 ${W} ${H}" xmlns="http://www.w3.org/2000/svg" font-family="Segoe UI, Microsoft YaHei, sans-serif">`;
  // 五条线 + 左侧音高数字 1–5（下=1 低，上=5 高）
  for (let p = 5; p >= 1; p--) {
    const y = yOf(p);
    svg += `<line x1="${padL}" y1="${y}" x2="${W - padR}" y2="${y}" stroke="#d8d2c8" stroke-width="1"/>`;
    svg += `<text x="${padL - 10}" y="${y + 4}" text-anchor="end" font-size="11" fill="#aaa">${p}</text>`;
  }
  svg += `<text x="${padL - 10}" y="${top - 16}" text-anchor="end" font-size="10" fill="#aaa">音高</text>`;
  DATA.tones.forEach((t, i) => {
    const x0 = padL + i * segW, x1 = x0 + segW, cx = (x0 + x1) / 2;
    const color = TONE_COLOR[t.key];
    if (i > 0) svg += `<line x1="${x0}" y1="${top - 8}" x2="${x0}" y2="${staffBottom + 8}" stroke="#ccc" stroke-width="1"/>`;
    // 谱号位：泰文名 + 中文名 + 调值
    svg += `<text x="${cx}" y="20" text-anchor="middle" font-size="13" font-weight="bold" fill="${color}">${t.th}</text>`;
    svg += `<text x="${cx}" y="36" text-anchor="middle" font-size="11" fill="#666">${t.zh} ${t.val}</text>`;
    // 音高曲线
    const pts = TONE_CONTOUR[t.key].map(([u, p]) => [x0 + 16 + u * (segW - 32), yOf(p)]);
    const d = pts.map((pt, j) => (j ? 'L' : 'M') + pt[0].toFixed(1) + ' ' + pt[1].toFixed(1)).join(' ');
    svg += `<path class="contour" d="${d}" stroke="${color}" style="animation-delay:${(i * 0.15).toFixed(2)}s"/>`;
    svg += `<circle cx="${pts[0][0]}" cy="${pts[0][1]}" r="5" fill="${color}"/>`;
    const last = pts[pts.length - 1];
    svg += `<circle cx="${last[0]}" cy="${last[1]}" r="5" fill="#fff" stroke="${color}" stroke-width="2.5"/>`;
    // 谱下：例词 + IPA + 中文
    svg += `<text x="${cx}" y="${staffBottom + 34}" text-anchor="middle" font-size="22" fill="#c0392b" font-family="Leelawadee UI, Tahoma, sans-serif">${t.ex}</text>`;
    svg += `<text x="${cx}" y="${staffBottom + 54}" text-anchor="middle" font-size="12" fill="#2980b9">${t.exIpa}</text>`;
    svg += `<text x="${cx}" y="${staffBottom + 72}" text-anchor="middle" font-size="11" fill="#999">${t.exZh}</text>`;
    // 整小节可点击发音
    svg += `<rect x="${x0}" y="0" width="${segW}" height="${H}" fill="transparent" style="cursor:pointer" onclick="speak('${t.ex}')"><title>点击听 ${t.ex}</title></rect>`;
  });
  svg += '</svg>';
  host.innerHTML = svg;
}

// ---------- 元音 ----------
function renderVowels() {
  document.getElementById('vowelGrid').innerHTML = DATA.vowels.map(v => `
    <div class="vowel" onclick="speak('${v.ex}')">
      <div class="ch">${v.c}</div>
      <div class="th">${v.th}</div>
      <div class="zh">${v.zh}</div>
      <div class="ipa">${v.own}${v.say ? `<button class="ipa-play" title="听元音本身的发音（${v.say}）" onclick="event.stopPropagation();speak('${v.say}')">🔊</button>` : ''}</div>
      <div class="ex">例词 ${v.ex} <span style="font-size:12px;color:var(--accent2)">${v.ipa}</span></div>
      <div class="zh" style="margin-top:4px">${v.note}</div>
    </div>`).join('');
  document.getElementById('numeralGrid').innerHTML = DATA.numerals.map(n => `
    <div class="vowel" style="text-align:center" onclick="speak('${n.th}')">
      <div class="ch">${n.d}</div>
      <div class="zh">${n.n} · ${n.th}</div>
      <div class="ipa">${n.ipa}</div>
    </div>`).join('');
}

// ---------- 词汇 ----------
let curCat = 0;
function renderVocabCats() {
  const box = document.getElementById('vocabCats');
  box.innerHTML = DATA.vocab.map((c, i) =>
    `<button data-i="${i}" class="${i === 0 ? 'on' : ''}">${c.icon} ${c.name}</button>`).join('');
  box.querySelectorAll('button').forEach(b => b.onclick = () => {
    box.querySelectorAll('button').forEach(x => x.classList.remove('on'));
    b.classList.add('on');
    curCat = +b.dataset.i;
    renderVocabList();
  });
}
function renderVocabList() {
  const cat = DATA.vocab[curCat];
  document.getElementById('vocabList').innerHTML = cat.items.map(w => `
    <div class="word" onclick="speak('${w.th}')">
      <div class="th">${w.th}</div>
      <div class="meta"><div class="ipa">${w.ipa}</div><div class="zh">${w.zh}</div></div>
      <button class="play" onclick="event.stopPropagation();speak('${w.th}')">🔊</button>
    </div>`).join('');
}

// ---------- 句子 ----------
function renderSentences() {
  document.getElementById('sentenceList').innerHTML = DATA.sentences.map(s => `
    <div class="sentence">
      <div class="body">
        <div class="th">${s.th}</div>
        <div class="ipa">${s.ipa}</div>
        <div class="zh">${s.zh}</div>
      </div>
      <button class="play" onclick="speak('${s.th}')" title="播放">🔊</button>
    </div>`).join('');
}

// ---------- 手写五线格 ----------
const WRITE_CATS = [
  { id: 'consonant', name: '辅音（44）' },
  { id: 'vowel', name: '元音（21）' },
  { id: 'tone', name: '声调例词' },
  { id: 'word', name: '词汇 · 句子' }
];
const W_TIPS = {
  consonant: '① 起笔于字头小圈（หัวตัว），逆时针画圈后一笔连写主体，不回描；② 自上而下、从左到右；③ ป ฝ ฟ 等长尾字母最后向下收尾；④ ญ ฐ ฒ 的下伸部分从基线（第 5 线）垂到第 5 线以下。',
  vowel: '① 先写辅音主体，再按位置补写元音：上（ิ ี ั ็่ ้ ๊ ๋）、下（ุ ู）、右（า）、左（เ แ โ ไ ใ）；② 单独练写符号时按原形描红即可；③ 组合元音（如 เ-ีย、-ัว）先主体后附加。',
  tone: '① 先写辅音与元音主体；② 声调符号（่ ้ ๊ ๋）最后写，端正落在辅音（或上置元音）正上方；③ 例词按规则表推出声调，写完点 🔊 对照发音。',
  word: '① 按下方「字符顺序」编号从左到右逐字书写；② 每个音节先写辅音主体，再补上/下/左/右元音，最后加声调符号；③ 前置元音 เ แ โ ไ ใ 视觉在最左，可先写它再写辅音。'
};
let wCat = 'consonant', wIdx = 0, wTpl = true;

function writeItems(cat) {
  if (cat === 'consonant') return DATA.consonants.map(x => ({ th: x.c, ipa: '/' + x.ipa + '/', name: x.kw + ' · ' + x.zh + '（' + DATA.classInfo[x.cls].zh + '）', say: x.kw }));
  if (cat === 'vowel') return DATA.vowels.map(v => ({ th: v.c, ipa: v.own + '　例词 ' + v.ex + ' ' + v.ipa, name: v.th + ' · ' + v.zh + ' — ' + v.note, say: v.ex, own: v.say }));
  if (cat === 'tone') {
    const seen = new Set(), out = [];
    DATA.tones.forEach(t => { if (!seen.has(t.ex)) { seen.add(t.ex); out.push({ th: t.ex, ipa: t.exIpa, name: t.zh + ' · ' + t.exZh, say: t.ex }); } });
    DATA.toneRules.forEach(r => Object.values(r.cells).forEach(c => {
      if (!seen.has(c.ex)) { seen.add(c.ex); out.push({ th: c.ex, ipa: c.ipa, name: r.clsZh + ' · ' + r.type, say: c.ex }); }
    }));
    return out;
  }
  const out = [];
  DATA.vocab.forEach(c => c.items.forEach(w => out.push({ th: w.th, ipa: w.ipa, name: c.icon + ' ' + c.name + ' · ' + w.zh, say: w.th })));
  DATA.sentences.forEach(s => out.push({ th: s.th, ipa: s.ipa, name: '💬 句子 · ' + s.zh, say: s.th }));
  return out;
}

const TONE_CHARS = '่้๊๋็';
const DUAL_CHARS = 'อยว'; // 既可作辅音又可作元音组成部分
const CONS_SET = new Set(DATA.consonants.map(x => x.c));
const VOWEL_SET = new Set(DATA.vowels.flatMap(v => Array.from(v.c)));
function charInfo(ch) {
  if (TONE_CHARS.includes(ch)) return { cls: 'tone', label: '声调' };
  if (DUAL_CHARS.includes(ch)) return { cls: 'dual', label: '元/辅' };
  if (CONS_SET.has(ch)) return { cls: 'cons', label: '辅音' };
  if (VOWEL_SET.has(ch)) return { cls: 'vowel', label: '元音' };
  if ('๐๑๒๓๔๕๖๗๘๙'.includes(ch)) return { cls: 'num', label: '数字' };
  return { cls: 'other', label: '其他' };
}

function renderWrite() {
  const fb = document.getElementById('writeFilters');
  fb.innerHTML = WRITE_CATS.map(c => `<button data-c="${c.id}" class="${c.id === wCat ? 'on' : ''}">${c.name}</button>`).join('');
  fb.querySelectorAll('button').forEach(b => b.onclick = () => { wCat = b.dataset.c; wIdx = 0; renderWrite(); });
  const items = writeItems(wCat);
  if (wIdx >= items.length) wIdx = 0;
  const ownBtn = document.getElementById('staffOwn');
  if (ownBtn) {
    const showOwn = wCat === 'consonant' || (wCat === 'vowel' && items[wIdx].own);
    ownBtn.style.display = showOwn ? '' : 'none';
    ownBtn.textContent = wCat === 'vowel' ? '🔈 元音本身音' : '🔈 辅音本身音';
  }
  const box = document.getElementById('writeChips');
  box.innerHTML = items.map((it, i) =>
    `<button data-i="${i}" class="${i === wIdx ? 'on' : ''}${Array.from(it.th).length > 4 ? ' long' : ''}">${it.th}</button>`).join('');
  box.querySelectorAll('button').forEach(b => b.onclick = () => { wIdx = +b.dataset.i; renderWrite(); });
  const it = items[wIdx];
  const order = Array.from(it.th).map((ch, i) => {
    const info = charInfo(ch);
    return `<span class="ord ${info.cls}"><b>${i + 1}</b>${ch}<i>${info.label}</i></span>`;
  }).join('');
  document.getElementById('writeInfo').innerHTML = `
    <div class="w-big">${it.th}</div>
    <div class="w-ipa">${it.ipa}</div>
    <div class="w-name">${it.name}</div>
    <div class="ord-title">🔤 字的顺序（从左到右，编号即书写顺序）</div>
    <div class="ords">${order}</div>`;
  document.getElementById('strokeInfo').innerHTML = `<b>✍️ 笔顺要点 · ${WRITE_CATS.find(c => c.id === wCat).name}</b><br>${W_TIPS[wCat]}`;
  redrawStaff();
}

// --- 五线格画布 ---
function staffCtxSetup() {
  const cv = document.getElementById('staffCanvas');
  const box = cv.parentElement;
  const w = box.clientWidth || 600, h = 200;
  const dpr = window.devicePixelRatio || 1;
  cv.width = w * dpr; cv.height = h * dpr;
  cv.style.width = w + 'px'; cv.style.height = h + 'px';
  const ctx = cv.getContext('2d');
  ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
  return { cv, ctx, w, h };
}
// 手写五线格：5 条浅灰细线等距通栏排列（与标准字帖一致），两端无竖线
// 版式：字身占第 1–5 线，第 5 线为基线；声调/上置元音在第 1 线上方，下加符垂到第 5 线下方
function staffLines(ctx, w, h) {
  const gap = 24, staffH = gap * 4;
  const top = Math.round((h - staffH) / 2) + 0.5;
  const ys = [0, 1, 2, 3, 4].map(i => top + i * gap);
  ctx.strokeStyle = '#d8d8d8';
  ctx.lineWidth = 1;
  ys.forEach(y => {
    ctx.beginPath(); ctx.moveTo(0, y); ctx.lineTo(w, y); ctx.stroke();
  });
  return ys;
}
function redrawStaff() {
  if (!document.getElementById('tab-write')) return;
  const { cv, ctx, w, h } = staffCtxSetup();
  ctx.clearRect(0, 0, w, h);
  const ys = staffLines(ctx, w, h);
  const items = writeItems(wCat);
  const it = items[wIdx];
  if (wTpl && it) {
    // 字身占第 1–5 线：先用真实墨迹高度标定字号，使「ก」的字身正好等于 4 格
    const bodyH = ys[4] - ys[0];
    ctx.font = '100px "Leelawadee UI","Tahoma",sans-serif';
    const asc = ctx.measureText('ก').actualBoundingBoxAscent || 0;
    let size = asc > 20 ? Math.round(100 * bodyH / asc) : Math.round(bodyH * 1.4);
    ctx.font = size + 'px "Leelawadee UI","Tahoma",sans-serif';
    while (ctx.measureText(it.th).width > w - 40 && size > 32) {
      size -= 4;
      ctx.font = size + 'px "Leelawadee UI","Tahoma",sans-serif';
    }
    ctx.fillStyle = 'rgba(192,57,47,.16)';
    ctx.textAlign = 'center';
    ctx.textBaseline = 'alphabetic';
    ctx.fillText(it.th, w / 2, ys[4]); // 基线压在第 5 线
  }
  // 画笔样式（画线后保留给手写用）
  ctx.strokeStyle = '#1a5276';
  ctx.lineWidth = 3;
  ctx.lineCap = 'round';
  ctx.lineJoin = 'round';
}
function initWriteCanvas() {
  const cv = document.getElementById('staffCanvas');
  let drawing = false;
  const pos = e => {
    const r = cv.getBoundingClientRect();
    return { x: e.clientX - r.left, y: e.clientY - r.top };
  };
  cv.addEventListener('pointerdown', e => {
    drawing = true;
    const ctx = cv.getContext('2d'), p = pos(e);
    ctx.beginPath(); ctx.moveTo(p.x, p.y); ctx.lineTo(p.x + .1, p.y); ctx.stroke();
  });
  cv.addEventListener('pointermove', e => {
    if (!drawing) return;
    e.preventDefault();
    const ctx = cv.getContext('2d'), p = pos(e);
    ctx.lineTo(p.x, p.y); ctx.stroke();
  });
  ['pointerup', 'pointerleave', 'pointercancel'].forEach(ev => cv.addEventListener(ev, () => drawing = false));
  document.getElementById('staffClear').onclick = redrawStaff;
  document.getElementById('staffTpl').onclick = e => {
    wTpl = !wTpl;
    e.target.textContent = wTpl ? '👁 隐藏模板' : '👁 显示模板';
    redrawStaff();
  };
  document.getElementById('staffPlay').onclick = () => {
    const it = writeItems(wCat)[wIdx];
    speak(it.say || it.th);
  };
  document.getElementById('staffOwn').onclick = () => {
    const it = writeItems(wCat)[wIdx];
    if (wCat === 'vowel' && it.own) { speak(it.own); return; }
    speak(it.th + 'ะ'); // 辅音本身发音：辅音 + สระอะ 最小音节
  };
  window.addEventListener('resize', () => {
    if (document.getElementById('tab-write').classList.contains('on')) redrawStaff();
  });
}

// ---------- 测验 ----------
const quiz = { list: [], idx: 0, score: 0, total: 0, answered: false };
function allWords() {
  return DATA.vocab.flatMap(c => c.items.map(w => Object.assign({ cat: c.name }, w)));
}
function shuffle(a) { for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1));[a[i], a[j]] = [a[j], a[i]]; } return a; }

function buildQuiz() {
  const qs = [];
  const words = shuffle(allWords().slice());
  // 词汇题：泰→中 / 中→泰
  words.slice(0, 6).forEach(w => {
    const wrong = shuffle(allWords().filter(x => x.zh !== w.zh)).slice(0, 3).map(x => x.zh);
    qs.push({ type: 'th2zh', q: w.th, ipa: w.ipa, answer: w.zh, options: shuffle([w.zh].concat(wrong)) });
  });
  words.slice(6, 10).forEach(w => {
    const wrong = shuffle(allWords().filter(x => x.th !== w.th)).slice(0, 3).map(x => x.th);
    qs.push({ type: 'zh2th', q: w.zh, ipa: '', answer: w.th, options: shuffle([w.th].concat(wrong)) });
  });
  // 辅音题
  shuffle(DATA.consonants.slice()).slice(0, 4).forEach(c => {
    const wrong = shuffle(DATA.consonants.filter(x => x.kw !== c.kw)).slice(0, 3).map(x => x.kw);
    qs.push({ type: 'letter', q: c.c, ipa: '/' + c.ipa + '/', answer: c.kw, options: shuffle([c.kw].concat(wrong)) });
  });
  // 听力题
  shuffle(allWords().slice()).slice(0, 3).forEach(w => {
    const wrong = shuffle(allWords().filter(x => x.th !== w.th)).slice(0, 3).map(x => x.th);
    qs.push({ type: 'listen', q: '🔊', ipa: '', answer: w.th, options: shuffle([w.th].concat(wrong)), audio: w.th });
  });
  return shuffle(qs).slice(0, 12);
}
function startQuiz() {
  quiz.list = buildQuiz();
  quiz.idx = 0; quiz.score = 0; quiz.total = quiz.list.length; quiz.answered = false;
  document.getElementById('quizStart').style.display = 'none';
  document.getElementById('quizBox').style.display = 'block';
  renderQuestion();
}
function renderQuestion() {
  quiz.answered = false;
  const q = quiz.list[quiz.idx];
  const label = { th2zh: '选择正确的中文意思', zh2th: '选择正确的泰文', letter: '选择该辅音的记忆词', listen: '听发音，选出正确的词' }[q.type];
  document.getElementById('quizQ').textContent = `第 ${quiz.idx + 1} / ${quiz.total} 题 · ${label}`;
  document.getElementById('quizWord').textContent = q.q;
  document.getElementById('quizIpa').textContent = q.ipa || '';
  const box = document.getElementById('quizOptions');
  box.innerHTML = q.options.map((o, i) => `<button data-i="${i}">${o}</button>`).join('');
  box.querySelectorAll('button').forEach(b => b.onclick = () => answer(b, q));
  if (q.type === 'listen') setTimeout(() => speak(q.audio), 300);
}
function answer(btn, q) {
  if (quiz.answered) return;
  quiz.answered = true;
  const ok = btn.textContent === q.answer;
  const box = document.getElementById('quizOptions');
  box.querySelectorAll('button').forEach(b => {
    if (b.textContent === q.answer) b.classList.add('right');
    else if (b === btn) b.classList.add('wrong');
    b.onclick = null;
  });
  if (ok) quiz.score++;
  setTimeout(() => {
    quiz.idx++;
    if (quiz.idx < quiz.list.length) renderQuestion();
    else finishQuiz();
  }, 900);
}
function finishQuiz() {
  store.quizTaken++;
  store.quizTotal += quiz.total;
  store.quizCorrect += quiz.score;
  if (quiz.score > store.quizBest) store.quizBest = quiz.score;
  store.history.unshift({ d: new Date().toLocaleString('zh-CN'), s: quiz.score, t: quiz.total });
  store.history = store.history.slice(0, 10);
  save(); renderStats();
  document.getElementById('quizBox').style.display = 'none';
  document.getElementById('quizStart').style.display = 'block';
  document.getElementById('quizResult').style.display = 'block';
  document.getElementById('quizResult').innerHTML =
    `<div class="quiz-q">本次成绩</div><div class="quiz-word" style="font-size:44px">${quiz.score} / ${quiz.total}</div>
     <div class="quiz-ipa">${quiz.score === quiz.total ? '🎉 完美！' : quiz.score >= quiz.total * 0.7 ? '👍 不错！' : '💪 继续加油！'}</div>
     <button class="big-btn" onclick="restartQuiz()">再来一次</button>`;
}

// ---------- 进度 ----------
function renderStats() {
  const mastered = Object.keys(store.mastered).length;
  const acc = store.quizTotal ? Math.round(store.quizCorrect / store.quizTotal * 100) : 0;
  document.getElementById('statGrid').innerHTML = `
    <div class="item"><div class="num">${mastered}/44</div><div class="label">已学辅音</div>
      <div class="progress-bar"><i style="width:${mastered / 44 * 100}%"></i></div></div>
    <div class="item"><div class="num">${store.quizTaken}</div><div class="label">测验次数</div></div>
    <div class="item"><div class="num">${store.quizBest}</div><div class="label">单次最高分（满分12）</div></div>
    <div class="item"><div class="num">${acc}%</div><div class="label">总正确率</div></div>`;
  document.getElementById('historyBox').innerHTML = store.history.length
    ? '<div class="history">' + store.history.map(h => `<div>${h.d} — <b>${h.s}/${h.t}</b></div>`).join('') + '</div>'
    : '<div class="history">暂无测验记录</div>';
}

function restartQuiz() {
  document.getElementById('quizResult').style.display = 'none';
  startQuiz();
}

// ---------- 启动 ----------
window.addEventListener('DOMContentLoaded', () => {
  // PWA 离线缓存：仅 http/https 下注册，file:// 本地打开不受影响
  if ('serviceWorker' in navigator && /^https?:$/.test(location.protocol)) {
    navigator.serviceWorker.register('sw.js').catch(() => {});
  }
  initTabs();
  initFilters();
  renderConsonants('all');
  renderTones();
  renderToneStaff();
  renderRuleTable();
  renderVowels();
  renderVocabCats();
  renderVocabList();
  renderSentences();
  renderWrite();
  initWriteCanvas();
  renderStats();
  document.getElementById('quizStart').onclick = startQuiz;
  document.getElementById('quizAgain').onclick = () => {
    document.getElementById('quizResult').style.display = 'none';
    startQuiz();
  };
  document.getElementById('resetBtn').onclick = () => {
    if (confirm('确定清除全部学习进度？')) {
      store = { mastered: {}, quizTaken: 0, quizBest: 0, quizTotal: 0, quizCorrect: 0, history: [] };
      save(); renderStats();
    }
  };
});
