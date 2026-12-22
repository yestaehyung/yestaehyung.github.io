#!/usr/bin/env python3
"""Render a video page to MP4, or a contact sheet of stills.

  python3 video/engine/render.py triple-aaai --stills /tmp/stills
  python3 video/engine/render.py triple-aaai --out public/aaai26-triple/static/video/triple.mp4
"""
import argparse
import multiprocessing
import os
import signal
import subprocess
import tempfile
from pathlib import Path

from playwright.sync_api import sync_playwright

FPS = 30
VIDEO_DIR = Path(__file__).resolve().parent.parent
ENCODE = ["-c:v", "libx264", "-preset", "slow", "-crf", "17", "-pix_fmt", "yuv420p",
          "-colorspace", "bt709", "-color_primaries", "bt709", "-color_trc", "bt709"]
TO_709 = ["-vf", "scale=out_color_matrix=bt709:out_range=tv"]


def open_page(playwright, name):
    browser = playwright.chromium.launch(channel="chrome")
    page = browser.new_page(viewport={"width": 1920, "height": 1080})
    page.on("pageerror", lambda err: print("PAGE ERROR", err, flush=True))
    page.goto((VIDEO_DIR / name / "index.html").as_uri())
    page.evaluate("VIDEO.ready()")
    return browser, page


def kill_descendants(pid):
    found = subprocess.run(["pgrep", "-P", str(pid)], capture_output=True, text=True, check=False)
    for child in map(int, found.stdout.split()):
        kill_descendants(child)
        try:
            os.kill(child, signal.SIGKILL)
        except ProcessLookupError:
            pass  # already gone, e.g. pgrep itself


def render_segment(job):
    name, first, last, path = job
    cmd = ["ffmpeg", "-y", "-loglevel", "error", "-f", "image2pipe", "-framerate", str(FPS),
           "-c:v", "png", "-i", "-", *TO_709, *ENCODE, path]
    with sync_playwright() as p:
        browser, page = open_page(p, name)
        encoder = subprocess.Popen(cmd, stdin=subprocess.PIPE)
        for frame in range(first, last):
            page.evaluate("t => VIDEO.renderAt(t)", frame / FPS)
            encoder.stdin.write(page.screenshot(type="png"))
        encoder.stdin.close()
        status = encoder.wait()
        # browser.close() can hang after a long capture, so kill it instead.
        kill_descendants(os.getpid())
        os._exit(status)


def render_video(name, out, workers):
    with sync_playwright() as p:
        browser, page = open_page(p, name)
        total = round(page.evaluate("VIDEO.duration()") * FPS)
        browser.close()
    out.parent.mkdir(parents=True, exist_ok=True)
    with tempfile.TemporaryDirectory() as tmp:
        edges = [round(i * total / workers) for i in range(workers + 1)]
        jobs = [(name, a, b, f"{tmp}/{i:02d}.mp4") for i, (a, b) in enumerate(zip(edges, edges[1:]))]
        procs = [multiprocessing.Process(target=render_segment, args=(job,)) for job in jobs]
        for proc in procs:
            proc.start()
        for proc in procs:
            proc.join()
        failed = [job[1:3] for job, proc in zip(jobs, procs) if proc.exitcode != 0]
        if failed:
            raise RuntimeError(f"Rendering failed for frame ranges {failed}")
        parts = [job[3] for job in jobs]
        listing = Path(tmp) / "parts.txt"
        listing.write_text("".join(f"file '{part}'\n" for part in parts))
        subprocess.run(["ffmpeg", "-y", "-loglevel", "error", "-f", "concat", "-safe", "0", "-i", str(listing),
                        "-c", "copy", "-movflags", "+faststart", str(out)], check=True)
    print(f"{out}: {total} frames, {total / FPS:.1f}s, {out.stat().st_size / 1e6:.1f} MB")


def render_stills(name, folder, times):
    folder.mkdir(parents=True, exist_ok=True)
    with sync_playwright() as p:
        browser, page = open_page(p, name)
        print(page.evaluate("VIDEO.timeline()"), page.evaluate("VIDEO.duration()"))
        for t in times:
            page.evaluate("t => VIDEO.renderAt(t)", t)
            page.screenshot(path=str(folder / f"{t:06.1f}.png"))
        browser.close()


def main():
    parser = argparse.ArgumentParser(description=__doc__, formatter_class=argparse.RawDescriptionHelpFormatter)
    parser.add_argument("name", help="folder under video/")
    parser.add_argument("--out", type=Path)
    parser.add_argument("--stills", type=Path)
    parser.add_argument("--times", type=float, nargs="*", default=[])
    parser.add_argument("--workers", type=int, default=6)
    args = parser.parse_args()
    if args.stills:
        render_stills(args.name, args.stills, args.times)
    if args.out:
        render_video(args.name, args.out, args.workers)


if __name__ == "__main__":
    main()
