from concurrent.futures import ThreadPoolExecutor, as_completed
import hashlib
import json
import os
import time
from gtts import gTTS

TARGETS_PATH = os.path.join("assets", "audio", "_targets.json")
PACK_PATH = os.path.join("assets", "audio", "pack.json")
AUDIO_DIR = os.path.join("assets", "audio")


def synth_one(item):
    key = item["key"]
    lang = item["lang"]
    text = item["text"]
    h = hashlib.sha1(key.encode("utf-8")).hexdigest()[:12]
    filename = f"{lang}_{h}.mp3"
    out_path = os.path.join(AUDIO_DIR, filename)

    if os.path.exists(out_path) and os.path.getsize(out_path) > 500:
        return key, f"./assets/audio/{filename}", True

    for attempt in range(3):
        try:
            tts = gTTS(text=text, lang="th" if lang == "th" else "en", tld="com", slow=False)
            tts.save(out_path)
            if os.path.exists(out_path) and os.path.getsize(out_path) > 100:
                return key, f"./assets/audio/{filename}", True
        except Exception as exc:
            if attempt == 2:
                print(f"Failed {key}: {exc}")
            time.sleep(0.5)
    return key, None, False


def main():
    with open(TARGETS_PATH, "r", encoding="utf-8") as f:
        targets = json.load(f)

    pack = {}
    if os.path.exists(PACK_PATH):
        try:
            with open(PACK_PATH, "r", encoding="utf-8") as f:
                pack = json.load(f)
        except Exception:
            pack = {}

    ok_count = 0
    with ThreadPoolExecutor(max_workers=6) as pool:
        futures = [pool.submit(synth_one, item) for item in targets]
        for fut in as_completed(futures):
            key, rel_path, ok = fut.result()
            if ok and rel_path:
                pack[key] = rel_path
                ok_count += 1

    with open(PACK_PATH, "w", encoding="utf-8") as f:
        json.dump(pack, f, ensure_ascii=False, indent=2)

    print(f"Generated {ok_count}/{len(targets)} MP3 files into {PACK_PATH}")


if __name__ == "__main__":
    main()
