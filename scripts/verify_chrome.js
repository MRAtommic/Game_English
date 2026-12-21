/**
 * Real Headless Chrome E2E & Mobile Layout Bounding-Box Verification
 * Zero npm dependencies: spawns Python http.server + Chrome headless CDP (Node 24 built-in WebSocket)
 * Run: `node scripts/verify_chrome.js`
 */
const assert = require("assert");
const { spawn } = require("child_process");
const fs = require("fs");
const http = require("http");
const os = require("os");
const path = require("path");

const ROOT = path.dirname(__dirname);
const CHROME_CANDIDATES = [
  "C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe",
  "C:\\Program Files (x86)\\Microsoft\\Edge\\Application\\msedge.exe"
];
const BROWSER_EXE = CHROME_CANDIDATES.find((p) => fs.existsSync(p));
if (!BROWSER_EXE) {
  console.error("No Chrome/Edge executable found");
  process.exit(1);
}

const HTTP_PORT = 8779;
const CDP_PORT = 9229;
const TMP_PROFILE = fs.mkdtempSync(path.join(os.tmpdir(), "baklae-chrome-"));

function sleep(ms) {
  return new Promise((r) => setTimeout(r, ms));
}

function getJson(url) {
  return new Promise((resolve, reject) => {
    http.get(url, (res) => {
      let data = "";
      res.on("data", (c) => { data += c; });
      res.on("end", () => {
        try { resolve(JSON.parse(data)); } catch (e) { reject(e); }
      });
    }).on("error", reject);
  });
}

class CdpClient {
  constructor(wsUrl) {
    this.ws = new WebSocket(wsUrl);
    this.id = 0;
    this.pending = new Map();
    this.errors = [];
  }
  async connect() {
    await new Promise((resolve, reject) => {
      this.ws.addEventListener("open", resolve);
      this.ws.addEventListener("error", reject);
    });
    this.ws.addEventListener("message", (ev) => {
      const msg = JSON.parse(String(ev.data));
      if (msg.id && this.pending.has(msg.id)) {
        const { resolve, reject } = this.pending.get(msg.id);
        this.pending.delete(msg.id);
        if (msg.error) reject(new Error(msg.error.message));
        else resolve(msg.result);
      } else if (msg.method === "Runtime.exceptionThrown") {
        this.errors.push(JSON.stringify(msg.params.exceptionDetails));
      } else if (msg.method === "Runtime.consoleAPICalled" && msg.params.type === "error") {
        this.errors.push(msg.params.args.map((a) => a.value || a.description).join(" "));
      }
    });
    await this.send("Page.enable");
    await this.send("Runtime.enable");
    await this.send("DOM.enable");
  }
  send(method, params = {}) {
    const id = ++this.id;
    return new Promise((resolve, reject) => {
      this.pending.set(id, { resolve, reject });
      this.ws.send(JSON.stringify({ id, method, params }));
    });
  }
  async eval(expression) {
    const res = await this.send("Runtime.evaluate", { expression, returnByValue: true, awaitPromise: true });
    if (res.exceptionDetails) throw new Error(res.exceptionDetails.text + ": " + JSON.stringify(res.exceptionDetails));
    return res.result ? res.result.value : undefined;
  }
  close() {
    try { this.ws.close(); } catch (e) { }
  }
}

async function run() {
  const srv = spawn("python", ["-m", "http.server", String(HTTP_PORT), "--bind", "127.0.0.1"], {
    cwd: ROOT,
    stdio: "ignore"
  });
  const browser = spawn(BROWSER_EXE, [
    "--headless=new",
    "--disable-gpu",
    "--no-first-run",
    "--no-default-browser-check",
    `--remote-debugging-port=${CDP_PORT}`,
    `--user-data-dir=${TMP_PROFILE}`,
    "about:blank"
  ], { stdio: "ignore" });

  let cdp = null;
  try {
    let targetWs = "";
    for (let i = 0; i < 30; i++) {
      try {
        const list = await getJson(`http://127.0.0.1:${CDP_PORT}/json/list`);
        const page = list.find((t) => t.type === "page");
        if (page && page.webSocketDebuggerUrl) {
          targetWs = page.webSocketDebuggerUrl;
          break;
        }
      } catch (e) { }
      await sleep(200);
    }
    if (!targetWs) throw new Error("Chrome CDP did not start in time");

    cdp = new CdpClient(targetWs);
    await cdp.connect();

    // 1. Mobile 375x812 viewport check
    await cdp.send("Emulation.setDeviceMetricsOverride", { width: 375, height: 812, deviceScaleFactor: 2, mobile: true });
    await cdp.send("Page.navigate", { url: `http://127.0.0.1:${HTTP_PORT}/?nocache=e2e` });
    for (let w = 0; w < 60; w++) {
      await sleep(250);
      const readyCount = await cdp.eval(`document.readyState === "complete" && window.LINGO_AUDIO ? document.querySelectorAll('#unitsContainer .unit-summary-card').length : 0`);
      if (readyCount > 0) break;
    }

    const mobileEnAudit = await cdp.eval(`(() => {
      const boxes = ['.brand', '#targetLangControl', '#langMenuBtn', '#btnSoundToggle', '#btnThemeToggle', '#btnGuestRename'].map(sel => {
        const el = document.querySelector(sel);
        const r = el ? el.getBoundingClientRect() : null;
        return { sel, rect: r ? { x: Math.round(r.left), y: Math.round(r.top), w: Math.round(r.width), h: Math.round(r.height), r: Math.round(r.right), b: Math.round(r.bottom) } : null };
      });
      const overlaps = [];
      for (let i = 0; i < boxes.length; i++) {
        for (let j = i + 1; j < boxes.length; j++) {
          const a = boxes[i].rect, b = boxes[j].rect;
          if (!a || !b || a.w === 0 || b.w === 0) continue;
          const ox = Math.max(0, Math.min(a.r, b.r) - Math.max(a.x, b.x));
          const oy = Math.max(0, Math.min(a.b, b.b) - Math.max(a.y, b.y));
          if (ox > 1 && oy > 1) overlaps.push(boxes[i].sel + ' <-> ' + boxes[j].sel + ' (' + ox + 'x' + oy + ')');
        }
      }
      return {
        scrollWidth: document.documentElement.scrollWidth,
        innerWidth: window.innerWidth,
        overlaps,
        enUnitCount: document.querySelectorAll('#unitsContainer .unit-summary-card').length,
        boxes
      };
    })()`);

    assert(mobileEnAudit.scrollWidth <= mobileEnAudit.innerWidth, `Mobile EN overflow: ${mobileEnAudit.scrollWidth} > ${mobileEnAudit.innerWidth}`);
    assert.strictEqual(mobileEnAudit.overlaps.length, 0, `Mobile header overlap detected: ${mobileEnAudit.overlaps.join(", ")}`);
    if (mobileEnAudit.enUnitCount !== 32) {
      const diag = await cdp.eval(`({ href: location.href, readyState: document.readyState, hasData: Boolean(window.LINGO_DATA), hasAudio: Boolean(window.LINGO_AUDIO), hasApp: Boolean(document.querySelector('#unitsContainer')) })`);
      console.error("DIAG:", diag, "CDP errors:", cdp.errors);
    }
    assert.strictEqual(mobileEnAudit.enUnitCount, 32, "Chrome Mobile rendered 32 EN unit cards");

    // 2. Click Chinese switch on Mobile & verify zero overlap + Pinyin rendering + Matrix tab
    await cdp.eval(`document.querySelector('[data-target-lang="zh"]').click();`);
    await sleep(300);

    const mobileZhAudit = await cdp.eval(`(() => {
      const a = document.querySelector('.brand').getBoundingClientRect();
      const b = document.querySelector('#targetLangControl').getBoundingClientRect();
      const ox = Math.max(0, Math.min(a.right, b.right) - Math.max(a.left, b.left));
      const oy = Math.max(0, Math.min(a.bottom, b.bottom) - Math.max(a.top, b.top));
      return {
        scrollWidth: document.documentElement.scrollWidth,
        innerWidth: window.innerWidth,
        brandTargetOverlap: ox > 1 && oy > 1,
        targetRowBelowBrand: b.top >= a.bottom - 1,
        zhUnitCount: document.querySelectorAll('#unitsContainer .unit-summary-card').length,
        courseSub: document.getElementById('brandCourseSub').textContent
      };
    })()`);

    assert(!mobileZhAudit.brandTargetOverlap && mobileZhAudit.targetRowBelowBrand, "Mobile ZH target switcher cleanly sits below brand with 0 overlap");
    assert.strictEqual(mobileZhAudit.zhUnitCount, 15, "Chrome Mobile rendered 15 Chinese unit cards");
    assert(mobileZhAudit.scrollWidth <= mobileZhAudit.innerWidth, "Mobile ZH zero horizontal overflow");

    // Open Unit 1 + Study Card (verify Pinyin) + Pronunciation Matrix Tab
    await cdp.eval(`document.querySelector('#unitsContainer .unit-summary-card').click();`);
    await sleep(200);
    await cdp.eval(`document.getElementById('btnUnitDetailStudy').click();`);
    await sleep(200);
    const studyHtml = await cdp.eval(`document.getElementById('studyWord').innerHTML`);
    assert(studyHtml.includes("word-showcase-pinyin") && studyHtml.includes("tone-"), "Chrome Study Flashcard displays tone-colored Pinyin");

    await cdp.eval(`document.getElementById('btnExitStudy').click();`);
    await cdp.eval(`document.getElementById('tabSurvival').click(); document.getElementById('btnOpenPronFromSurvival').click();`);
    await cdp.eval(`document.getElementById('btnPronTabMatrix').click();`);
    await sleep(200);
    const matrixCount = await cdp.eval(`document.querySelectorAll('#pronLabStage .pron-matrix-cell').length`);
    assert(matrixCount >= 14, `Chrome Pinyin Matrix tab rendered ${matrixCount} clickable tone/initial tiles`);

    // 3. Desktop 1280x800 check
    await cdp.send("Emulation.setDeviceMetricsOverride", { width: 1280, height: 800, deviceScaleFactor: 1, mobile: false });
    await sleep(250);
    const desktopAudit = await cdp.eval(`(() => {
      document.getElementById('tabLearn').click();
      return {
        scrollWidth: document.documentElement.scrollWidth,
        innerWidth: window.innerWidth,
        grammarCount: (document.getElementById('tabGrammar').click(), document.querySelectorAll('#grammarStagesGrid .unit-summary-card').length),
        storyCount: (document.getElementById('tabStory').click(), document.querySelectorAll('#storyCardsGrid .story-card').length),
        trapCount: document.querySelectorAll('#tinglishSetsGrid .unit-summary-card').length
      };
    })()`);
    assert(desktopAudit.scrollWidth <= desktopAudit.innerWidth, "Desktop zero horizontal overflow");
    assert.strictEqual(desktopAudit.grammarCount, 9, "Desktop Grammar renders 9 Chinese stages");
    assert.strictEqual(desktopAudit.storyCount, 10, "Desktop Story hub renders 10 Chinese stories");
    assert.strictEqual(desktopAudit.trapCount, 5, "Desktop Trap section renders 5 sets");

    // 4. Verify Story Stage renders BOTH animated Player & NPC full-body characters (ZH + EN)
    await cdp.eval(`document.querySelector('#storyCardsGrid .story-card-btn')?.click();`);
    await sleep(250);
    const zhStoryActors = await cdp.eval(`(() => {
      const stage = document.getElementById('storyVisualStage').getBoundingClientRect();
      const p = document.querySelector('#storyVisualStage .story-actor-player svg');
      const n = document.querySelector('#storyVisualStage .story-actor-npc svg');
      const tag = document.querySelector('#storyVisualStage .story-actor-tag');
      const pr = p ? p.getBoundingClientRect() : null;
      const nr = n ? n.getBoundingClientRect() : null;
      const tr = tag ? tag.getBoundingClientRect() : null;
      return {
        hasPlayer: Boolean(pr && pr.width > 20 && pr.height > 20),
        hasNpc: Boolean(nr && nr.width > 20 && nr.height > 20),
        tagNotClipped: Boolean(tr && tr.bottom <= stage.bottom + 1)
      };
    })()`);
    assert(zhStoryActors.hasPlayer && zhStoryActors.hasNpc && zhStoryActors.tagNotClipped, "ZH Story scene renders Player, NPC, and unclipped name tags");

    await cdp.eval(`document.querySelector('[data-target-lang="en"]').click(); document.getElementById('tabStory').click();`);
    await sleep(200);
    await cdp.eval(`document.querySelector('#storyCardsGrid .story-card-btn')?.click();`);
    await sleep(250);
    const enStoryActors = await cdp.eval(`(() => {
      const p = document.querySelector('#storyVisualStage .story-actor-player svg');
      const n = document.querySelector('#storyVisualStage .story-actor-npc svg');
      const pr = p ? p.getBoundingClientRect() : null;
      const nr = n ? n.getBoundingClientRect() : null;
      return {
        hasPlayer: Boolean(pr && pr.width > 20 && pr.height > 20),
        hasNpc: Boolean(nr && nr.width > 20 && nr.height > 20)
      };
    })()`);
    assert(enStoryActors.hasPlayer && enStoryActors.hasNpc, "EN Story scene renders both Player and NPC characters");

    // Ignore harmless 404/network log if favicon/telemetry not configured offline; verify 0 JS exceptions
    assert.strictEqual(cdp.errors.length, 0, "Zero Chrome console/runtime errors: " + cdp.errors.join("; "));
    console.log("CHROME HEADLESS E2E + MOBILE PIXEL QA PASSED:", {
      mobileEn: `${mobileEnAudit.innerWidth}px (0 overlaps, ${mobileEnAudit.enUnitCount} units)`,
      mobileZh: `${mobileZhAudit.innerWidth}px (0 overlaps, ${mobileZhAudit.zhUnitCount} units, row2 below brand: ${mobileZhAudit.targetRowBelowBrand})`,
      pinyinMatrixTiles: matrixCount,
      desktop: `${desktopAudit.innerWidth}px (${desktopAudit.grammarCount} grammar, ${desktopAudit.storyCount} stories, ${desktopAudit.trapCount} traps)`,
      storyActors: { en: enStoryActors, zh: zhStoryActors }
    });
  } finally {
    if (cdp) cdp.close();
    try { browser.kill("SIGKILL"); } catch (e) { }
    try { srv.kill("SIGKILL"); } catch (e) { }
    try { fs.rmSync(TMP_PROFILE, { recursive: true, force: true }); } catch (e) { }
  }
}

run().catch((err) => {
  console.error(err);
  process.exit(1);
});
