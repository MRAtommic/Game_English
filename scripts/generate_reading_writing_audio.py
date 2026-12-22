import asyncio
import hashlib
import json
import os
import subprocess
import edge_tts

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
OUT_DIR = os.path.join(ROOT, "assets", "audio")
PACK_PATH = os.path.join(OUT_DIR, "pack.json")
VOICE = "en-US-JennyNeural"

def extract_texts():
    node_code = """
    global.window = {};
    require('./data/reading-articles.js');
    require('./data/reading-articles-extra.js');
    require('./data/writing-prompts.js');
    require('./data/dictation-sets.js');
    require('./data/connected-speech.js');
    const texts = [];
    for (const cs of (window.BAKLAE_CONNECTED_SPEECH || [])) {
      for (const it of (cs.items || [])) {
        if (it && it.ex) texts.push(String(it.ex).trim());
      }
    }
    for (const ds of (window.BAKLAE_DICTATION_SETS || [])) {
      for (const it of (ds.items || [])) {
        if (it && it.text) texts.push(String(it.text).trim());
      }
    }
    for (const a of (window.BAKLAE_READING_ARTICLES || [])) {
      for (const p of (a.paragraphs || [])) {
        if (p && p.en) texts.push(String(p.en).trim());
      }
      if (a.glossary) {
        for (const w of Object.keys(a.glossary)) {
          if (w && w.trim()) texts.push(w.trim());
        }
      }
    }
    for (const wp of (window.BAKLAE_WRITING_PROMPTS || [])) {
      if (wp && wp.sampleNatural) texts.push(String(wp.sampleNatural).trim());
    }
    console.log(JSON.stringify([...new Set(texts)]));
    """
    out = subprocess.check_output(["node", "-e", node_code], cwd=ROOT, text=True, encoding="utf-8")
    return json.loads(out)

async def main():
    os.makedirs(OUT_DIR, exist_ok=True)
    with open(PACK_PATH, "r", encoding="utf-8") as fh:
        pack = json.load(fh)

    texts = extract_texts()
    pending = []
    skipped = 0
    for txt in texts:
        key = f"en:{txt.lower()}"
        h = hashlib.sha1(key.encode("utf-8")).hexdigest()[:12]
        rel = pack.get(key) or f"./assets/audio/en_{h}.mp3"
        out_abs = os.path.join(ROOT, rel.replace("./", "").replace("/", os.sep))
        if os.path.exists(out_abs) and os.path.getsize(out_abs) > 512:
            pack[key] = rel
            skipped += 1
            continue
        pending.append((key, txt, rel, out_abs))

    print(f"Total extracted: {len(texts)} | Already cached: {skipped} | To generate: {len(pending)}")
    sem = asyncio.Semaphore(6)
    done = 0
    failed = 0

    async def worker(key, txt, rel, out_abs):
        nonlocal done, failed
        async with sem:
            try:
                comm = edge_tts.Communicate(text=txt, voice=VOICE, rate="+0%")
                await comm.save(out_abs)
                pack[key] = rel
                done += 1
            except Exception as e:
                failed += 1
                print(f"FAIL: {txt[:40]} -> {e}")

    await asyncio.gather(*(worker(*p) for p in pending))

    with open(PACK_PATH, "w", encoding="utf-8") as fh:
        json.dump(pack, fh, ensure_ascii=False, indent=2)
    print(f"DONE: generated={done}, failed={failed}, total_pack={len(pack)}")

if __name__ == "__main__":
    asyncio.run(main())
