"""Synchronize ?v=<N> asset cache versions across index.html and sw.js."""

import argparse
import os
import re

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
INDEX_PATH = os.path.join(ROOT, "index.html")
SW_PATH = os.path.join(ROOT, "sw.js")


def sync_versions(target_ver: int) -> None:
    with open(INDEX_PATH, "r", encoding="utf-8") as fh:
        html = fh.read()

    # Collect local CSS/JS asset refs referenced in index.html
    html_new = re.sub(r'(\b(?:styles\.css|(?:js|data)/[a-zA-Z0-9_.-]+\.js))\?v=\d+', rf'\1?v={target_ver}', html)
    with open(INDEX_PATH, "w", encoding="utf-8") as fh:
        fh.write(html_new)

    with open(SW_PATH, "r", encoding="utf-8") as fh:
        sw = fh.read()

    sw_new = re.sub(r'CACHE_NAME\s*=\s*"baklae-english-v\d+"', f'CACHE_NAME = "baklae-english-v{target_ver}"', sw)
    sw_new = re.sub(r'(\./(?:styles\.css|(?:js|data)/[a-zA-Z0-9_.-]+\.js))\?v=\d+', rf'\1?v={target_ver}', sw_new)
    with open(SW_PATH, "w", encoding="utf-8") as fh:
        fh.write(sw_new)

    audio_path = os.path.join(ROOT, "js", "audio.js")
    if os.path.exists(audio_path):
        with open(audio_path, "r", encoding="utf-8") as fh:
            audio_js = fh.read()
        audio_new = re.sub(r'pack\.json\?v=\d+', f'pack.json?v={target_ver}', audio_js)
        with open(audio_path, "w", encoding="utf-8") as fh:
            fh.write(audio_new)

    print(f"Synced version v{target_ver} across index.html, sw.js, and js/audio.js")


if __name__ == "__main__":
    parser = argparse.ArgumentParser()
    parser.add_argument("version", type=int, help="Target integer version (e.g. 69)")
    args = parser.parse_args()
    sync_versions(args.version)
