"""
Voice Pack Generator for Baklae English
=======================================
Builds offline-ready MP3 voice packs in assets/audio/ for:
  - en:<phrase>         -> English (en-US-JennyNeural / gTTS)
  - en-male:<phrase>    -> English Male conversational (en-US-AndrewNeural)
  - th:<phrase>         -> Legacy Thai default (female neural / gTTS)
  - th-female:<phrase>  -> Thai Female (th-TH-PremwadeeNeural / gTTS)
  - th-male:<phrase>    -> Thai Male (th-TH-NiwatNeural, softened warm prosody)

If assets/audio/_targets.json does not exist (or --rebuild-targets is passed),
this script scans existing pack.json entries, core beginner data files, and
UI voice toggle / dialect dialogue strings to build _targets.json automatically.

Examples:
  python scripts/generate_voice_pack.py --rebuild-targets --export-targets-only
  python scripts/generate_voice_pack.py --engine edge --gender both --rebuild-targets --force-prefix th-male --limit 300
"""

import argparse
import asyncio
import hashlib
import json
import os
import re
import time
from typing import Dict, List, Tuple

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
OUT_DIR = os.path.join(ROOT, "assets", "audio")
TARGETS_PATH = os.path.join(OUT_DIR, "_targets.json")
PACK_PATH = os.path.join(OUT_DIR, "pack.json")

EDGE_VOICES = {
    "en": "en-US-JennyNeural",
    "en-male": "en-US-AndrewNeural",
    "th": "th-TH-PremwadeeNeural",
    "th-female": "th-TH-PremwadeeNeural",
    "th-male": "th-TH-NiwatNeural",
    "zh": "zh-CN-XiaoxiaoNeural",
    "zh-female": "zh-CN-XiaoxiaoNeural",
    "zh-male": "zh-CN-YunxiNeural",
}

EDGE_RATE_OVERRIDES = {
    "th-male": "-7%",
    "th-female": "-2%",
    "en-male": "-3%",
    "zh-male": "-3%",
}

CORE_DATA_FILES = [
    os.path.join(ROOT, "data", "vocab.js"),
    os.path.join(ROOT, "data", "vocab-extra.js"),
]

# Essential interactive voice settings & toggle phrases for instant gender/speed switching offline
UI_THAI_PHRASES = [
    "เปลี่ยนเป็นเสียงผู้หญิงแล้วค่ะ",
    "เปลี่ยนเป็นเสียงผู้ชายแล้วครับ",
    "ปรับเป็นเสียงความเร็วกลางแล้วค่ะ",
    "ปรับเป็นเสียงความเร็วกลางแล้วครับ",
    "ปรับเป็นเสียงช้าแล้วค่ะ",
    "ปรับเป็นเสียงช้าแล้วครับ",
    "ปรับเป็นเสียงเร็วแล้วค่ะ",
    "ปรับเป็นเสียงเร็วแล้วครับ",
    "ทดสอบเสียงพูดค่ะ ฟังเป็นธรรมชาติขึ้นไหมคะ",
    "ทดสอบเสียงพูดของบักแหล่ครับ ฟังเป็นธรรมชาติขึ้นไหมครับ",
    "ทดสอบเสียงบักแหล่ ม่วนบ่จ้า",
    "ทดสอบเสียงบักแหล่ ม่วนบ่ครับ",
    "เปิดเสียงพูดของบักแหล่แล้วครับ",
    "เปิดเสียงบักแหล่แล้วเด้อ",
    "เปิดเสียงอู้ของบักแหล่แล้วเน้อ",
    "เปิดเสียงแหลงของบักแหล่แล้วนะ",
    "สวัสดีครับ ผมชื่อ บักแหล่ ยินดีต้อนรับนะครับ มาเริ่มต้นฝึกคำศัพท์ภาษาอังกฤษง่ายๆ ไปด้วยกันทีละคำเลย",
    "สวัสดีเน้อ! ข้าเจ้าจื้อ บักแหล่ ยินดีต้อนฮับเน้อ มาฝึกคำศัพท์ภาษาอังกฤษง่ายๆ ไปตวยกั๋นทีละคำเต๊อะ",
    "หวัดดีครับ! ผมชื่อ บักแหล่ ยินดีต้อนรับนะ มาฝึกคำศัพท์ภาษาอังกฤษง่ายๆ ไปด้วยกันทีละคำเลยเหอ",
    "สบายดีเด้อ! ข่อยซื่อ บักแหล่ มาเด้อมาฝึกคำศัพท์ภาษาอังกฤษง่ายๆ นำกัน บ่ต้องย่านผิด เฮาค่อยๆ ฝึกไปทีละคำ",
    "เปลี่ยนมาพูดภาษาไทยกลางแล้วครับ มีคำไหนสงสัยถามบักแหล่ได้เลยนะ",
    "เปลี่ยนมาเว่าภาษาอีสานแล้วเด้อ มีคำใด๋งึดหรืองง ถามบักแหล่มาโลด",
    "เปลี่ยนมาอู้กำเมืองแล้วเน้อ มีคำไหนสงสัยถามบักแหล่มาได้เลยเน้อ",
    "เปลี่ยนมาแหลงใต้แล้วนะ มีคำไหนสงสัยถามบักแหล่มาได้เลยต๊ะ",
]


def clean_thai_speech_text(raw: str) -> str:
    text = re.sub(r'["\'“”‘’()]', " ", str(raw or ""))
    text = re.sub(r"\n+", " , ", text)
    text = re.sub(r"[•·]", " , ", text)
    text = text.replace("—", " , ")
    text = re.sub(r"\s+", " ", text).strip()
    return text


def prepare_tts_input(text: str, lang: str) -> str:
    """Soften punctuation slightly when sending Thai text to neural TTS for warmer pacing."""
    if lang.startswith("th"):
        softened = text.replace("!", ", ").replace("?", ", ")
        softened = re.sub(r"\s+", " ", softened).strip()
        return softened
    return text


def _extract_beginner_words_from_js(file_path: str) -> Tuple[List[str], List[str]]:
    en_phrases: List[str] = []
    th_phrases: List[str] = []
    if not os.path.exists(file_path):
        return en_phrases, th_phrases
    with open(file_path, "r", encoding="utf-8") as fh:
        content = fh.read()
    pattern = re.compile(
        r'w\(\s*"[^"]+"\s*,\s*"([^"]+)"\s*,\s*"([^"]+)"\s*,\s*"[^"]*"\s*,\s*"[^"]*"\s*,\s*"([^"]+)"'
    )
    for m in pattern.finditer(content):
        word, _phonetic, example_en = m.group(1).strip(), m.group(2).strip(), m.group(3).strip()
        if word:
            en_phrases.append(word)
        if example_en:
            en_phrases.append(example_en)
    return en_phrases, th_phrases


def _extract_chinese_starter_phrases() -> Tuple[List[str], List[str]]:
    tone_pairs: List[str] = ["妈", "麻", "马", "骂", "汤", "糖", "躺", "烫", "买", "卖", "是", "四", "家", "请", "谢谢", "去"]
    all_words: List[str] = []
    male_starter: List[str] = []
    examples: List[str] = []
    zh_vocab_path = os.path.join(ROOT, "data", "chinese-vocab.js")
    if os.path.exists(zh_vocab_path):
        with open(zh_vocab_path, "r", encoding="utf-8") as fh:
            content = fh.read()
        pat = re.compile(
            r'zw\(\s*"([^"]+)"\s*,\s*"([^"]+)"\s*,\s*"[^"]*"\s*,\s*"[^"]*"\s*,\s*"[^"]*"\s*,\s*"[^"]*"\s*,\s*"([^"]+)"'
        )
        for m in pat.finditer(content):
            wid, word, example_zh = m.group(1).strip(), m.group(2).strip(), m.group(3).strip()
            if word:
                all_words.append(word)
            if "-b" in wid:
                if word:
                    male_starter.append(word)
                if example_zh:
                    examples.append(example_zh)
    return tone_pairs + all_words + examples[:24], tone_pairs + male_starter + examples[:24]


def _extract_baklae_fx_quotes() -> List[str]:
    fx_path = os.path.join(ROOT, "js", "baklae-fx.js")
    phrases: List[str] = []
    if not os.path.exists(fx_path):
        return phrases
    with open(fx_path, "r", encoding="utf-8") as fh:
        content = fh.read()
    m_block = re.search(r"var QUOTES\s*=\s*\{([\s\S]*?)\n  \};", content)
    if not m_block:
        return phrases
    for m in re.finditer(r'"([^"]+)"', m_block.group(1)):
        txt = m.group(1).strip()
        if txt and any("\u0e00" <= ch <= "\u0e7f" for ch in txt):
            phrases.append(txt)
    return phrases


def build_targets(gender: str = "both") -> List[Dict[str, str]]:
    existing_pack: Dict[str, str] = {}
    if os.path.exists(PACK_PATH):
        with open(PACK_PATH, "r", encoding="utf-8") as fh:
            existing_pack = json.load(fh)

    seen_keys = set()
    targets: List[Dict[str, str]] = []

    def add_target(lang: str, text: str) -> None:
        clean_text = clean_thai_speech_text(text) if lang.startswith("th") else text.strip()
        if not clean_text:
            return
        key = f"{lang}:{clean_text.lower() if lang.startswith('en') else clean_text}"
        if key in seen_keys:
            return
        seen_keys.add(key)
        targets.append({"key": key, "lang": lang, "text": clean_text})

    # 1. Ensure high-priority UI voice toggle, hero & Baklae FX reaction phrases are present for BOTH Thai genders
    for phrase in UI_THAI_PHRASES + _extract_baklae_fx_quotes():
        if gender in ("both", "female"):
            add_target("th-female", phrase)
        if gender in ("both", "male"):
            add_target("th-male", phrase)

    # 2. Preserve & mirror existing pack entries across genders
    for key in existing_pack.keys():
        if ":" not in key:
            continue
        lang, text = key.split(":", 1)
        if lang in ("en", "en-male"):
            add_target(lang, text)
        elif lang in ("th", "th-female", "th-male"):
            add_target(lang, text)
            if gender in ("both", "male"):
                add_target("th-male", text)

    # 3. Add core starter A1 beginner English clips (AndrewNeural male + JennyNeural default)
    vocab_primary_en, _ = _extract_beginner_words_from_js(CORE_DATA_FILES[0])
    if gender in ("both", "male"):
        for phrase in vocab_primary_en[:48]:
            add_target("en-male", phrase)

    for data_file in CORE_DATA_FILES:
        en_list, _th_list = _extract_beginner_words_from_js(data_file)
        for phrase in en_list:
            add_target("en", phrase)

    # 4. Add Mandarin Chinese offline pack (all 240 headwords female + tone pairs/beginner male)
    zh_female_all, zh_male_starter = _extract_chinese_starter_phrases()
    for phrase in zh_female_all:
        add_target("zh", phrase)
    if gender in ("both", "male"):
        for phrase in zh_male_starter:
            add_target("zh-male", phrase)

    return targets


def target_output_relpath(lang: str, key: str) -> str:
    h = hashlib.sha1(key.encode("utf-8")).hexdigest()[:12]
    safe_prefix = lang.replace("-", "_")
    return f"./assets/audio/{safe_prefix}_{h}.mp3"


async def synthesize_with_edge(text: str, lang: str, voice: str, out_abs_path: str) -> None:
    import edge_tts

    tts_text = prepare_tts_input(text, lang)
    rate = EDGE_RATE_OVERRIDES.get(lang, "+0%")
    communicate = edge_tts.Communicate(text=tts_text, voice=voice, rate=rate)
    await communicate.save(out_abs_path)


def synthesize_with_gtts(text: str, lang_prefix: str, out_abs_path: str) -> None:
    from gtts import gTTS

    if lang_prefix.startswith("zh"):
        tts_lang = "zh-CN"
    elif lang_prefix.startswith("en"):
        tts_lang = "en"
    else:
        tts_lang = "th"
    gTTS(text=text, lang=tts_lang, slow=False).save(out_abs_path)


async def run_generation(args: argparse.Namespace) -> None:
    os.makedirs(OUT_DIR, exist_ok=True)

    if args.rebuild_targets or not os.path.exists(TARGETS_PATH):
        targets = build_targets(gender=args.gender)
        with open(TARGETS_PATH, "w", encoding="utf-8") as fh:
            json.dump(targets, fh, ensure_ascii=False, indent=2)
        print(f"Wrote {len(targets)} targets to {os.path.relpath(TARGETS_PATH, ROOT)}")
    else:
        with open(TARGETS_PATH, "r", encoding="utf-8") as fh:
            targets = json.load(fh)

    if args.export_targets_only:
        return

    pack: Dict[str, str] = {}
    if os.path.exists(PACK_PATH):
        with open(PACK_PATH, "r", encoding="utf-8") as fh:
            pack = json.load(fh)

    has_edge = False
    if args.engine in ("auto", "edge"):
        try:
            import edge_tts  # noqa: F401
            has_edge = True
        except ImportError:
            has_edge = False
            if args.engine == "edge":
                raise RuntimeError("edge-tts is not installed. Run: pip install edge-tts")

    force_prefixes = set(args.force_prefix or [])
    only_prefixes = set(args.only_prefix or [])
    pending: List[Tuple[str, str, str, str, str]] = []
    skipped = 0

    for item in targets:
        key = item["key"]
        lang = item["lang"]
        text = item["text"]

        if only_prefixes and lang not in only_prefixes:
            continue
        if args.gender == "male" and lang in ("th", "th-female"):
            continue
        if args.gender == "female" and lang in ("th-male", "en-male", "zh-male"):
            continue

        rel = pack.get(key) or target_output_relpath(lang, key)
        out_abs = os.path.join(ROOT, rel.replace("./", "").replace("/", os.sep))

        force_regen = lang in force_prefixes
        if not force_regen and os.path.exists(out_abs) and os.path.getsize(out_abs) > 512:
            pack[key] = rel
            skipped += 1
            continue

        if args.limit > 0 and len(pending) >= args.limit:
            continue

        pending.append((key, lang, text, rel, out_abs))

    sem = asyncio.Semaphore(max(1, args.concurrency))
    created = 0
    failed = 0

    async def process_one(job: Tuple[str, str, str, str, str]) -> Tuple[str, str, bool]:
        key, lang, text, rel, out_abs = job
        async with sem:
            last_exc = None
            max_attempts = 2 if (args.engine == "auto" and lang not in ("th-male", "en-male", "zh-male")) else 3
            for attempt in range(max_attempts):
                try:
                    if has_edge and lang in EDGE_VOICES:
                        await synthesize_with_edge(text, lang, EDGE_VOICES[lang], out_abs)
                    elif lang in ("th-male", "en-male", "zh-male"):
                        return key, rel, False
                    else:
                        synthesize_with_gtts(text, lang, out_abs)
                    await asyncio.sleep(0.1)
                    return key, rel, True
                except Exception as exc:
                    last_exc = exc
                    try:
                        if os.path.exists(out_abs) and os.path.getsize(out_abs) < 512:
                            os.remove(out_abs)
                    except OSError:
                        pass
                    await asyncio.sleep(0.8 + attempt * 0.6)
            print(f"FAIL {key}: {last_exc}")
            if args.engine == "auto" and lang not in ("th-male", "en-male", "zh-male"):
                try:
                    synthesize_with_gtts(text, lang, out_abs)
                    return key, rel, True
                except Exception:
                    pass
            return key, rel, False

    batch_size = max(10, args.concurrency * 3)
    for start in range(0, len(pending), batch_size):
        chunk = pending[start : start + batch_size]
        results = await asyncio.gather(*(process_one(job) for job in chunk))
        for key, rel, ok in results:
            if ok:
                pack[key] = rel
                created += 1
            else:
                failed += 1
        with open(PACK_PATH, "w", encoding="utf-8") as fh:
            json.dump(pack, fh, ensure_ascii=False, indent=2)
        print(f"Progress: created={created}/{len(pending)}, failed={failed}")

    print(f"Done: created={created}, skipped={skipped}, failed={failed}, total_pack={len(pack)}")


def main() -> None:
    parser = argparse.ArgumentParser(description="Generate multilingual audio pack for Baklae English")
    parser.add_argument("--engine", choices=["auto", "edge", "gtts"], default="auto")
    parser.add_argument("--gender", choices=["both", "male", "female"], default="both")
    parser.add_argument("--limit", type=int, default=0, help="Max new files to synthesize in this run (0 = no limit)")
    parser.add_argument("--concurrency", type=int, default=1, help="Concurrent TTS synthesis workers (default 1 avoids rate-limit)")
    parser.add_argument("--force-prefix", action="append", default=[], help="Re-synthesize targets matching lang prefix (e.g. th-male)")
    parser.add_argument("--only-prefix", action="append", default=[], help="Process only targets matching lang prefix (e.g. th-female)")
    parser.add_argument("--rebuild-targets", action="store_true", help="Regenerate _targets.json before running")
    parser.add_argument("--export-targets-only", action="store_true", help="Only build _targets.json without downloading audio")
    args = parser.parse_args()
    asyncio.run(run_generation(args))


if __name__ == "__main__":
    main()
