"""Demo video: Playwright screen recording per segment + edge-tts narration (AI voice, disclosed) + ffmpeg."""
import asyncio, json, subprocess, pathlib, shutil
from playwright.async_api import async_playwright

HERE = pathlib.Path(__file__).parent
WORK = HERE / "work"
BASE = "https://sitefirst-ai.pages.dev"
VOICE = "en-NG-AbeoNeural"

SEGMENTS = [
    ("home", "/", "SiteFirst is an AI agent that builds small businesses a better website, before anyone asks. "
     "It has run every day since the twenty fourth of December: over twelve hundred businesses checked, and seventy three websites built, "
     "in the UK, New Zealand and Nigeria.", [("wait", 2500), ("scroll", 300)]),
    ("how", "/#how", "Every day it finds local businesses on Google Places, checks their websites, builds a better one from their own facts and reviews, "
     "publishes a preview, emails the owner, and reads the replies.", [("scroll", 250), ("wait", 1500), ("scroll", 250)]),
    ("before", "/demo/before/", "Here is a full run on a fictional demo clinic in Akure. This is its old website. "
     "It is not built for phones, you cannot book online, and the footer still says twenty sixteen.", [("wait", 2500), ("scroll", 300)]),
    ("audit", "/#examples", "The real SiteFirst audit engine scored it thirty four out of a hundred, and found these problems, "
     "starting with no business details that Google or ChatGPT can read.", [("scroll", 380), ("wait", 3000)]),
    ("after", "/demo/after/", "And this is the website SiteFirst built for it. Tap to call, directions, reviews, opening hours, "
     "services and answers to common questions, all written from the business's own facts.", [("wait", 1500), ("scroll", 700), ("scroll", 700), ("scroll", 700)]),
    ("mobile", "/demo/after/", "It is mobile first, because that is how customers find a local business.", [("wait", 1000), ("scroll", 500)]),
    ("llms", "/demo/after/llms.txt", "Behind the scenes it adds structured business data and an llms dot t x t file, so AI assistants can read the business and recommend it.", [("wait", 2000), ("scroll", 300)]),
    ("close", "/#why", "Every email can be seen and stopped from a phone dashboard, and every email has an opt out. "
     "I'm Olarinre Blessing from Nigeria. Thank you for watching.", [("scroll", 250), ("wait", 2000)]),
]


def dur(path):
    out = subprocess.run(["ffprobe", "-v", "error", "-show_entries", "format=duration", "-of", "json", str(path)],
                         capture_output=True, text=True).stdout
    return float(json.loads(out)["format"]["duration"])


async def record(p, name, path, actions, seconds):
    mobile = name == "mobile"
    vp = {"width": 390, "height": 844} if mobile else {"width": 1280, "height": 720}
    b = await p.chromium.launch()
    ctx = await b.new_context(viewport=vp, record_video_dir=str(WORK / name), record_video_size=vp,
                              color_scheme="light", device_scale_factor=1)
    pg = await ctx.new_page()
    await pg.goto(BASE + path, wait_until="networkidle")
    budget = seconds * 1000 + 600
    steps = len(actions)
    for kind, val in actions:
        if kind == "wait":
            await pg.wait_for_timeout(val)
            budget -= val
        else:
            await pg.mouse.wheel(0, val)
            await pg.wait_for_timeout(900)
            budget -= 900
    if budget > 0:
        await pg.wait_for_timeout(budget)
    await ctx.close()
    await b.close()
    return next((WORK / name).glob("*.webm"))


async def main():
    shutil.rmtree(WORK, ignore_errors=True)
    WORK.mkdir()
    parts = []
    async with async_playwright() as p:
        for name, path, text, actions in SEGMENTS:
            mp3 = WORK / f"{name}.mp3"
            subprocess.run(["edge-tts", "--voice", VOICE, "--rate", "+0%", "--text", text, "--write-media", str(mp3)], check=True)
            secs = dur(mp3) + 0.6
            webm = await record(p, name, path, actions, secs)
            seg = WORK / f"{name}.mp4"
            pad = "scale=1280:720:force_original_aspect_ratio=decrease,pad=1280:720:(ow-iw)/2:(oh-ih)/2:color=0x0b2a26"
            subprocess.run(["ffmpeg", "-y", "-loglevel", "error", "-i", str(webm), "-i", str(mp3), "-vf", pad + ",fps=30",
                            "-af", "apad", "-t", f"{secs:.2f}", "-c:v", "libx264", "-pix_fmt", "yuv420p", "-c:a", "aac", "-ar", "44100",
                            str(seg)], check=True)
            parts.append(seg)
            print(name, round(secs, 1), "s")
    lst = WORK / "list.txt"
    lst.write_text("".join(f"file '{x.as_posix()}'\n" for x in parts))
    out = HERE / "SiteFirst demo.mp4"
    subprocess.run(["ffmpeg", "-y", "-loglevel", "error", "-f", "concat", "-safe", "0", "-i", str(lst), "-c", "copy", str(out)], check=True)
    print("video", out, round(dur(out), 1), "s")

asyncio.run(main())
