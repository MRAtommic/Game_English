"""Synchronize ?v=<N> asset cache versions across index.html, sw.js, js/audio.js, and js/lazy-loader.js."""

import argparse
import os
import re

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
INDEX_PATH = os.path.join(ROOT, "index.html")
SW_PATH = os.path.join(ROOT, "sw.js")
LAZY_PATH = os.path.join(ROOT, "js", "lazy-loader.js")


def sync_versions(target_ver: int) -> None:
    asset_re = r'((?:styles\.css|css/[a-zA-Z0-9_.-]+\.css|(?:js|data)/[a-zA-Z0-9_.-]+\.js))\?v=\d+'

    with open(INDEX_PATH, "r", encoding="utf-8") as fh:
        html = fh.read()

    html_new = re.sub(asset_re, rf'\1?v={target_ver}', html)
    with open(INDEX_PATH, "w", encoding="utf-8") as fh:
        fh.write(html_new)

    with open(SW_PATH, "r", encoding="utf-8") as fh:
        sw = fh.read()

    sw_new = re.sub(r'CACHE_NAME\s*=\s*"baklae-english-v\d+"', f'CACHE_NAME = "baklae-english-v{target_ver}"', sw)
    sw_new = re.sub(r'(\./(?:styles\.css|css/[a-zA-Z0-9_.-]+\.css|(?:js|data)/[a-zA-Z0-9_.-]+\.js))\?v=\d+', rf'\1?v={target_ver}', sw_new)
    with open(SW_PATH, "w", encoding="utf-8") as fh:
        fh.write(sw_new)

    if os.path.exists(LAZY_PATH):
        with open(LAZY_PATH, "r", encoding="utf-8") as fh:
            lazy_js = fh.read()
        lazy_new = re.sub(r'((?:js|data)/[a-zA-Z0-9_.-]+\.js)\?v=\d+', rf'\1?v={target_ver}', lazy_js)
        with open(LAZY_PATH, "w", encoding="utf-8") as fh:
            fh.write(lazy_new)

    audio_path = os.path.join(ROOT, "js", "audio.js")
    if os.path.exists(audio_path):
        with open(audio_path, "r", encoding="utf-8") as fh:
            audio_js = fh.read()
        audio_new = re.sub(r'pack\.json\?v=\d+', f'pack.json?v={target_ver}', audio_js)
        with open(audio_path, "w", encoding="utf-8") as fh:
            fh.write(audio_new)

    feedback_path = os.path.join(ROOT, "js", "feedback.js")
    if os.path.exists(feedback_path):
        with open(feedback_path, "r", encoding="utf-8") as fh:
            fb_js = fh.read()
        fb_new = re.sub(r'var APP_VERSION = "v\d+";', f'var APP_VERSION = "v{target_ver}";', fb_js)
        with open(feedback_path, "w", encoding="utf-8") as fh:
            fh.write(fb_new)

    print(f"Synced version v{target_ver} across index.html, sw.js, js/lazy-loader.js, js/audio.js, and js/feedback.js")


if __name__ == "__main__":
    parser = argparse.ArgumentParser()
    parser.add_argument("version", type=int, help="Target integer version (e.g. 69)")
    args = parser.parse_args()
    sync_versions(args.version)
