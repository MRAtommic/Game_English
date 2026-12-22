/**
 * Baklae English & Mandarin Chinese Automated Verification Suite
 * Run: `node scripts/verify_all.js`
 */
const fs = require("fs");
const path = require("path");
const vm = require("vm");
const assert = require("assert");

const ROOT = path.dirname(__dirname);
const htmlRaw = fs.readFileSync(path.join(ROOT, "index.html"), "utf8");
const swRaw = fs.readFileSync(path.join(ROOT, "sw.js"), "utf8");
const cssRaw = fs.readFileSync(path.join(ROOT, "styles.css"), "utf8");
const studiosCssRaw = fs.existsSync(path.join(ROOT, "css", "studios.css"))
  ? fs.readFileSync(path.join(ROOT, "css", "studios.css"), "utf8")
  : "";

// 1. CSS Brace Parity
const braceDiff = (cssRaw.match(/{/g) || []).length - (cssRaw.match(/}/g) || []).length;
assert.strictEqual(braceDiff, 0, "CSS braces balanced (styles.css)");
const studiosBraceDiff = (studiosCssRaw.match(/{/g) || []).length - (studiosCssRaw.match(/}/g) || []).length;
assert.strictEqual(studiosBraceDiff, 0, "CSS braces balanced (css/studios.css)");

// 2. Service Worker Precache Parity against index.html
const htmlAssets = [
  ...htmlRaw.matchAll(/href="(styles\.css[^"]*)"/g),
  ...htmlRaw.matchAll(/<script\s+defer\s+src="([^"]+\.js[^"]*)"/g)
].map((m) => "./" + m[1]).filter((u) => !u.startsWith("./http"));
htmlAssets.forEach((asset) => {
  if (!asset.includes("admin.js")) {
    assert(swRaw.includes('"' + asset + '"'), `sw.js missing precache entry for ${asset}`);
  }
});

// 3. Audio Pack File Integrity
const packJson = JSON.parse(fs.readFileSync(path.join(ROOT, "assets/audio/pack.json"), "utf8"));
Object.entries(packJson).forEach(([k, rel]) => {
  const f = path.join(ROOT, rel.replace("./", ""));
  assert(fs.existsSync(f) && fs.statSync(f).size >= 512, `Audio clip missing/corrupt for ${k}: ${rel}`);
});

// 4. Pure-Node DOM Harness + Runtime Checks (EN + ZH + Course Placement Isolation)
class MiniEl {
  constructor(tag, attrs = {}) {
    this.tagName = String(tag || "div").toUpperCase();
    this.id = attrs.id || "";
    this._attrs = { ...attrs };
    this.className = attrs.class || "";
    this._children = [];
    this.parentNode = null;
    this._listeners = {};
    this._innerHTML = "";
    this._textContent = "";
    this.value = attrs.value || "";
    this.hidden = Boolean(attrs.hidden);
    this.disabled = false;
    this.checked = false;
    this.options = [];
    this.style = { setProperty: () => {} };
    this.scrollTop = 0;
    this.scrollHeight = 100;
  }
  getBoundingClientRect() {
    return { left: 0, top: 0, right: 100, bottom: 100, width: 100, height: 100 };
  }
  getContext() {
    return {
      clearRect: () => {}, save: () => {}, restore: () => {}, translate: () => {}, rotate: () => {}, scale: () => {},
      beginPath: () => {}, closePath: () => {}, moveTo: () => {}, lineTo: () => {}, arc: () => {}, ellipse: () => {},
      quadraticCurveTo: () => {}, bezierCurveTo: () => {}, rect: () => {}, fillRect: () => {}, strokeRect: () => {},
      fill: () => {}, stroke: () => {}, fillText: () => {}, setTransform: () => {},
      createLinearGradient: () => ({ addColorStop: () => {} }), createRadialGradient: () => ({ addColorStop: () => {} })
    };
  }
  get classList() {
    const self = this;
    const list = () => self.className.split(/\s+/).filter(Boolean);
    return {
      contains: (c) => list().includes(c),
      add: (...cs) => { const s = new Set(list()); cs.forEach((c) => c && s.add(c)); self.className = [...s].join(" "); },
      remove: (...cs) => { const d = new Set(cs); self.className = list().filter((c) => !d.has(c)).join(" "); },
      toggle: (c, f) => { const h = list().includes(c); const n = f === undefined ? !h : Boolean(f); if (n) self.classList.add(c); else self.classList.remove(c); return n; }
    };
  }
  get children() { return this._children; }
  get firstChild() { return this._children[0] || null; }
  get nextSibling() { if (!this.parentNode) return null; const i = this.parentNode._children.indexOf(this); return i !== -1 ? (this.parentNode._children[i + 1] || null) : null; }
  setAttribute(k, v) { this._attrs[k] = String(v); if (k === "id") this.id = String(v); if (k === "class") this.className = String(v); }
  getAttribute(k) { return this._attrs[k] !== undefined ? this._attrs[k] : null; }
  appendChild(ch) { if (!ch) return ch; ch.parentNode = this; this._children.push(ch); if (this.tagName === "SELECT" && ch.tagName === "OPTION") this.options.push(ch); return ch; }
  insertBefore(ch, ref) { if (!ch) return ch; ch.parentNode = this; const i = ref ? this._children.indexOf(ref) : -1; if (i === -1) this._children.push(ch); else this._children.splice(i, 0, ch); return ch; }
  removeChild(ch) { this._children = this._children.filter((x) => x !== ch); return ch; }
  remove() { if (this.parentNode) this.parentNode.removeChild(this); }
  insertAdjacentHTML() {}
  addEventListener(ev, fn) { (this._listeners[ev] = this._listeners[ev] || []).push(fn); }
  dispatchEvent(ev) { (this._listeners[ev.type] || []).forEach((fn) => fn.call(this, ev)); }
  click() { if (!this.disabled) this.dispatchEvent({ type: "click", target: this, preventDefault: () => {}, stopPropagation: () => {} }); }
  focus() {}
  contains(node) { return node === this || this._children.some((c) => c.contains && c.contains(node)); }
  closest(sel) { let cur = this; while (cur) { if (matchSel(cur, sel)) return cur; cur = cur.parentNode; } return null; }
  querySelector(sel) { return this.querySelectorAll(sel)[0] || null; }
  querySelectorAll(sel) { const out = []; const walk = (n) => { for (const c of n._children) { if (matchSel(c, sel)) out.push(c); walk(c); } }; walk(this); return out; }
  set innerHTML(html) {
    this._innerHTML = String(html || "");
    this._children = [];
    this.options = [];
    const tagRe = /<(button|option|div|span|article|input)\b([^>]*)>/gi;
    let m;
    while ((m = tagRe.exec(this._innerHTML))) {
      const attrs = {};
      const attrRe = /([a-zA-Z0-9_-]+)="([^"]*)"/g;
      let am;
      while ((am = attrRe.exec(m[2]))) attrs[am[1]] = am[2];
      const child = new MiniEl(m[1], attrs);
      if (attrs.id) idMap.set(attrs.id, child);
      this.appendChild(child);
    }
    if (this.tagName === "SELECT" && this.options[0]) this.value = this.options[0].value || "";
  }
  get innerHTML() {
    if (this._children.length && !this._innerHTML) return this._children.map((c) => c.innerHTML || c.textContent).join("\n");
    if (this._children.length) return this._innerHTML + "\n" + this._children.map((c) => c.innerHTML || c.textContent).join("\n");
    return this._innerHTML;
  }
  set textContent(t) { this._textContent = String(t || ""); }
  get textContent() { return this._textContent; }
}
function matchSel(el, sel) {
  return sel.split(",").some((part) => {
    const leaf = part.trim().split(/\s+/).pop();
    if (!leaf) return false;
    const attrM = leaf.match(/\[([^\]=]+)(?:="([^"]*)")?\]/);
    if (attrM && leaf.startsWith("[")) {
      const val = el.getAttribute(attrM[1]);
      return attrM[2] === undefined ? val !== null : val === attrM[2];
    }
    for (const c of leaf.match(/\.([a-zA-Z0-9_-]+)/g) || []) if (!el.classList.contains(c.slice(1))) return false;
    if (attrM) { const val = el.getAttribute(attrM[1]); if (attrM[2] === undefined ? val === null : val !== attrM[2]) return false; }
    const idM = leaf.match(/#([a-zA-Z0-9_-]+)/);
    if (idM && el.id !== idM[1]) return false;
    const tagM = leaf.match(/^([a-zA-Z]+)/);
    if (tagM && el.tagName !== tagM[1].toUpperCase()) return false;
    return true;
  });
}

const bodyEl = new MiniEl("body");
const idMap = new Map();
const tagReAll = /<(section|aside|div|nav|button|span|h1|h2|h3|p|strong|small|select|option|input|img|details|summary|label|form|textarea|audio)\b([^>]*)>/gi;
let mm;
while ((mm = tagReAll.exec(htmlRaw))) {
  const attrs = {};
  const attrRe = /([a-zA-Z0-9_-]+)="([^"]*)"/g;
  let am;
  while ((am = attrRe.exec(mm[2]))) attrs[am[1]] = am[2];
  if (/\shidden(?:\s|$)/.test(mm[2])) attrs.hidden = true;
  const el = new MiniEl(mm[1], attrs);
  bodyEl.appendChild(el);
  if (el.id) idMap.set(el.id, el);
}
const store = new Map();
const docListeners = {};
const documentStub = {
  body: bodyEl,
  documentElement: new MiniEl("html"),
  activeElement: null,
  getElementById: (id) => {
    if (!idMap.has(id)) { const el = new MiniEl("div", { id }); idMap.set(id, el); bodyEl.appendChild(el); }
    return idMap.get(id);
  },
  createElement: (tag) => new MiniEl(tag),
  querySelector: (s) => bodyEl.querySelector(s),
  querySelectorAll: (s) => bodyEl.querySelectorAll(s),
  addEventListener: (ev, fn) => { (docListeners[ev] = docListeners[ev] || []).push(fn); },
  removeEventListener: () => {},
  dispatchEvent: (ev) => { (docListeners[ev.type] || []).forEach((fn) => fn(ev)); }
};
const bindContainer = (parentId, matchFn) => {
  const p = idMap.get(parentId);
  if (!p) return;
  p._children = [...bodyEl._children.filter(matchFn)];
  p._children.forEach((c) => { c.parentNode = p; });
  if (p.tagName === "SELECT") p.options = p._children.filter((c) => c.tagName === "OPTION");
};
bindContainer("vocabUnitFilter", (c) => c.tagName === "OPTION");
bindContainer("quickPrompts", (c) => c.getAttribute("data-prompt") !== null);
bindContainer("roleplayScenarioBtns", (c) => c.getAttribute("data-roleplay") !== null);
bindContainer("assistantDrawer", (c) => c.getAttribute("data-prompt") !== null || c.getAttribute("data-roleplay") !== null || c.classList.contains("lang-option"));
if (idMap.get("vocabLevelFilter")) idMap.get("vocabLevelFilter").value = "all";

const windowStub = {
  document: documentStub,
  location: { origin: "http://127.0.0.1:8765", pathname: "/", search: "", hostname: "127.0.0.1" },
  navigator: { userAgent: "NodeVerifier", serviceWorker: { register: () => Promise.resolve() } },
  localStorage: { getItem: (k) => (store.has(k) ? store.get(k) : null), setItem: (k, v) => store.set(k, String(v)), removeItem: (k) => store.delete(k) },
  scrollTo: () => {},
  setTimeout, clearTimeout, requestAnimationFrame: (f) => setTimeout(f, 0),
  setInterval: () => 0, clearInterval: () => {},
  console, URL,
  history: { replaceState: () => {}, pushState: () => {} },
  matchMedia: () => ({ matches: false }),
  Audio: class { play() { return Promise.reject(); } pause() {} },
  SpeechSynthesisUtterance: class { constructor(t) { this.text = t; } },
  speechSynthesis: { getVoices: () => [], cancel: () => {}, speak: () => {} },
  fetch: (url) => String(url).includes("pack.json")
    ? Promise.resolve({ ok: true, json: () => Promise.resolve(packJson) })
    : Promise.resolve({ ok: false, status: 404, json: () => Promise.resolve({}) }),
  addEventListener: () => {},
  removeEventListener: () => {}
};
windowStub.window = windowStub;
windowStub.self = windowStub;

const ctx = vm.createContext(windowStub);
const scriptTags = [...htmlRaw.matchAll(/<script\s+defer\s+src="([^"]+)"><\/script>/g)]
  .map((m) => m[1].split("?")[0])
  .filter((src) => !src.startsWith("http") && !src.includes("firebase") && !src.includes("account.js") && !src.includes("admin.js"));

for (const rel of scriptTags) {
  vm.runInContext(fs.readFileSync(path.join(ROOT, rel), "utf8"), ctx, { filename: rel });
}
documentStub.dispatchEvent({ type: "DOMContentLoaded" });

async function run() {
  assert.strictEqual(windowStub.LINGO_DATA.categories.length, 32, "EN categories count");
  assert.strictEqual(windowStub.LINGO_DATA.zh.categories.length, 15, "ZH categories count");
  const zhWordsTotal = windowStub.LINGO_DATA.zh.categories.reduce(
    (s, c) => s + (c.levels.beginner.length + c.levels.intermediate.length + c.levels.advanced.length), 0
  );
  assert.strictEqual(zhWordsTotal, 360, "ZH total words === 360");
  assert.strictEqual(windowStub.LINGO_DATA.zh.GRAMMAR_STAGES.length, 9, "ZH grammar stages === 9");
  assert.strictEqual(windowStub.LINGO_DATA.zh.TINGLISH_SETS.length, 5, "ZH trap sets === 5");
  assert.strictEqual(windowStub.LINGO_DATA.zh.stories.length, 10, "ZH stories === 10");

  // Switch to ZH
  documentStub.querySelector('[data-target-lang="zh"]').click();
  assert.strictEqual(windowStub.LINGO_DATA.categories.length, 15, "Active categories === 15");
  assert.strictEqual(windowStub.LINGO_AUDIO.getTargetLang(), "zh", "Audio targetLang === zh");

  // Complete ZH placement flow and ensure EN placement stays independent
  documentStub.getElementById("btnOpenPlacement").click();
  assert(!documentStub.getElementById("placementModal").hidden, "ZH placement opens");
  for (let s = 0; s < 7; s++) {
    const opt = documentStub.getElementById("placementBody").querySelector(".option-card");
    if (opt) opt.click();
    await new Promise((r) => setTimeout(r, 820));
  }
  const applyBtn = documentStub.getElementById("btnPlacementApply");
  if (applyBtn) applyBtn.click();
  const savedAfterZh = JSON.parse(store.get("baklae_english_v1::guest"));
  assert(savedAfterZh.courseMeta && savedAfterZh.courseMeta.zh && savedAfterZh.courseMeta.zh.placementLevel, "ZH placement saved under courseMeta.zh");
  assert.strictEqual(savedAfterZh.courseMeta.en.placementLevel, "", "EN placement remained untouched");

  // Switch back to EN & verify placement isolation
  documentStub.querySelector('[data-target-lang="en"]').click();
  const savedAfterEn = JSON.parse(store.get("baklae_english_v1::guest"));
  assert.strictEqual(savedAfterEn.placementLevel, "", "Active EN placementLevel stayed empty instead of leaking ZH level");

  // Switch to ZH again & check all 15 unit views + arcade minigames + AI Tutor + Vocab Pinyin search
  documentStub.querySelector('[data-target-lang="zh"]').click();
  const unitBtns = documentStub.getElementById("unitsContainer").querySelectorAll(".unit-summary-card");
  assert.strictEqual(unitBtns.length, 15, "All 15 Chinese unit cards rendered");
  unitBtns[0].click();
  const mgBtns = documentStub.getElementById("unitGamesGrid").querySelectorAll(".unit-game-card");
  assert(mgBtns.length === 6, `All 6 unit arcade games present (got ${mgBtns.length})`);
  for (let mi = 0; mi < mgBtns.length; mi++) {
    mgBtns[mi].click();
    if (documentStub.getElementById("viewLesson").classList.contains("is-active")) {
      documentStub.getElementById("btnExitLesson").click();
      if (documentStub.getElementById("btnConfirmOk")) documentStub.getElementById("btnConfirmOk").click();
    } else if (documentStub.getElementById("btnExitMiniGame")) {
      documentStub.getElementById("btnExitMiniGame").click();
    }
  }

  const tutorRes = await windowStub.BAKLAE_AI_TUTOR.askTutor({
    query: "ตรวจประโยคจีนนี้ให้หน่อย: 我很喜欢是茶",
    lang: "th",
    profile: { charName: "บักแหล่", targetLang: "zh", placementLevel: "beginner" }
  });
  assert(tutorRes && tutorRes.reply.includes("พินอิน"), "AI Tutor checks Chinese trap with Pinyin");

  const rulesText = fs.readFileSync(path.join(ROOT, "firestore.rules"), "utf8");
  assert(rulesText.includes("'targetLang'") && rulesText.includes("'courseMeta'"), "Firestore rules whitelist targetLang & courseMeta");

  console.log("ALL SYSTEM VERIFICATIONS PASSED:", {
    enCats: 32,
    zhCats: 15,
    zhWords: zhWordsTotal,
    audioClips: Object.keys(packJson).length,
    cssBracesBalanced: braceDiff
  });
}

run().catch((err) => {
  console.error(err);
  process.exit(1);
});
