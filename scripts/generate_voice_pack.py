"""
Voice Pack Generator for Baklae English
=======================================
Builds offline-ready MP3 voice packs in assets/audio/ for:
  - en:<phrase>         -> English (en-US-JennyNeural / gTTS)
  - th:<phrase>         -> Legacy Thai default (female neural / gTTS)
  - th-female:<phrase>  -> Thai Female (th-TH-PremwadeeNeural / gTTS)
  - th-male:<phrase>    -> Thai Male (th-TH-NiwatNeural)

If assets/audio/_targets.json does not exist (or --rebuild-targets is passed),
this script scans existing pack.json entries plus core beginner data files to
generate assets/audio/_targets.json automatically.

Examples:
  python scripts/generate_voice_pack.py --export-targets-only
  python scripts/generate_voice_pack.py --engine edge --gender male --limit 110
  python scripts/generate_voice_pack.py --engine auto --gender both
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
    "th": "th-TH-PremwadeeNeural",
    "th-female": "th-TH-PremwadeeNeural",
    "th-male": "th-TH-NiwatNeural",
}

CORE_DATA_FILES = [
    os.path.join(ROOT, "data", "vocab.js"),
    os.path.join(ROOT, "data", "vocab-extra.js"),
]


def _extract_beginner_words_from_js(file_path: str) -> Tuple[List[str], List[str]]:
    en_phrases: List[str] = []
    th_phrases: List[str] = []
    if not os.path.exists(file_path):
        return en_phrases, th_phrases
    with open(file_path, "r", encoding="utf-8") as fh:
        content = fh.read()
    # Match beginner section or general w("id", "Word", "phonetic", "meaning", "pos", "exampleEn", "exampleTh", ...)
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


def build_targets(gender: str = "both") -> List[Dict[str, str]]:
    existing_pack: Dict[str, str] = {}
    if os.path.exists(PACK_PATH):
        with open(PACK_PATH, "r", encoding="utf-8") as fh:
            existing_pack = json.load(fh)

    seen_keys = set()
    targets: List[Dict[str, str]] = []

    def add_target(lang: str, text: str) -> None:
        clean_text = text.strip()
        if not clean_text:
            return
        key = f"{lang}:{clean_text.lower() if lang == 'en' else clean_text}"
        if key in seen_keys:
            return
        seen_keys.add(key)
        targets.append({"key": key, "lang": lang, "text": clean_text})

    # 1. Preserve & mirror existing pack entries across genders
    for key in existing_pack.keys():
        if ":" not in key:
            continue
        lang, text = key.split(":", 1)
        if lang == "en":
            add_target("en", text)
        elif lang in ("th", "th-female", "th-male"):
            add_target(lang, text)
            if gender in ("both", "male"):
                add_target("th-male", text)
            if gender in ("both", "female") and lang == "th":
                add_target("th-female", text)

    # 2. Add starter English word + example sentence targets from core vocab JS
    for data_file in CORE_DATA_FILES:
        en_list, _th_list = _extract_beginner_words_from_js(data_file)
        for phrase in en_list:
            add_target("en", phrase)

    return targets


def target_output_relpath(lang: str, key: str) -> str:
    h = hashlib.sha1(key.encode("utf-8")).hexdigest()[:12]
    safe_prefix = lang.replace("-", "_")
    return f"./assets/audio/{safe_prefix}_{h}.mp3"


async def synthesize_with_edge(text: str, voice: str, out_abs_path: str) -> None:
    import edge_tts

    communicate = edge_tts.Communicate(text=text, voice=voice)
    await communicate.save(out_abs_path)


def synthesize_with_gtts(text: str, lang_prefix: str, out_abs_path: str) -> None:
    from gtts import gTTS

    tts_lang = "en" if lang_prefix == "en" else "th"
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

    created = 0
    skipped = 0
    failed = 0

    for item in targets:
        key = item["key"]
        lang = item["lang"]
        text = item["text"]

        if args.gender == "male" and lang in ("th", "th-female"):
            continue
        if args.gender == "female" and lang == "th-male":
            continue

        rel = pack.get(key) or target_output_relpath(lang, key)
        out_abs = os.path.join(ROOT, rel.replace("./", "").replace("/", os.sep))

        if os.path.exists(out_abs) and os.path.getsize(out_abs) > 512:
            pack[key] = rel
            skipped += 1
            continue

        if args.limit > 0 and created >= args.limit:
            continue

        try:
            if has_edge and lang in EDGE_VOICES:
                await synthesize_with_edge(text, EDGE_VOICES[lang], out_abs)
            elif lang == "th-male":
                # gTTS has no male Thai voice; skip th-male when edge-tts is unavailable
                continue
            else:
                synthesize_with_gtts(text, lang, out_abs)
                time.sleep(0.15)

            pack[key] = rel
            created += 1
            if created % 15 == 0:
                print(f"Generated {created} files...")
                with open(PACK_PATH, "w", encoding="utf-8") as fh:
                    json.dump(pack, fh, ensure_ascii=False, indent=2)
        except Exception as exc:
            failed += 1
            print(f"FAIL {key}: {exc}")
            if args.engine == "auto" and lang != "th-male":
                try:
                    synthesize_with_gtts(text, lang, out_abs)
                    pack[key] = rel
                    created += 1
                    failed -= 1
                except Exception:
                    pass

    with open(PACK_PATH, "w", encoding="utf-8") as fh:
        json.dump(pack, fh, ensure_ascii=False, indent=2)

    print(f"Done: created={created}, skipped={skipped}, failed={failed}, total_pack={len(pack)}")


def main() -> None:
    parser = argparse.ArgumentParser(description="Generate multilingual audio pack for Baklae English")
    parser.add_argument("--engine", choices=["auto", "edge", "gtts"], default="auto")
    parser.add_argument("--gender", choices=["both", "male", "female"], default="both")
    parser.add_argument("--limit", type=int, default=0, help="Max new files to synthesize in this run (0 = no limit)")
    parser.add_argument("--rebuild-targets", action="store_true", help="Regenerate _targets.json before running")
    parser.add_argument("--export-targets-only", action="store_true", help="Only build _targets.json without downloading audio")
    args = parser.parse_args()
    asyncio.run(run_generation(args))


if __name__ == "__main__":
    main()
