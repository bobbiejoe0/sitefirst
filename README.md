# SiteFirst

An AI agent that finds small businesses with no website or a weak one, audits them, builds each a better website and offers it to the owner.

Live demo: https://sitefirst-ai.pages.dev
Demo video: https://youtu.be/27-YgUF7fa0
Built for Beyond Tomorrow Summit, Chapter 02 (Future of Work track) by Olarinre Blessing, Nigeria.

## What is in this repository

This repository holds the public demo of SiteFirst. The production engine runs privately on my server (it holds API keys, email credentials and real business data), so it is described here rather than published.

| Path | What it is |
|---|---|
| `public/` | The demo website on Cloudflare Pages |
| `public/demo/before/` | The old website of a fictional clinic, Bright Smile Dental, Akure |
| `public/demo/after/` | The website the real SiteFirst builder produced for it, plus its `llms.txt` |
| `demo_build.py` | The script that ran the real SiteFirst audit engine and site builder on the fictional business |
| `deck/build.js` | Generates the pitch deck (pptxgenjs) |
| `video/make_video.py` | Records the demo video (Playwright + Edge TTS + ffmpeg) |
| `media/` | Screenshots |

The demo business is fictional so that no real business is exposed. The audit score (34/100) and findings come from the real audit engine; the new website comes from the real builder.

## How SiteFirst works

```
Google Places ──> Find (niche + city, rating filters)
                    │
                    ▼
                 Audit (HTTPS, mobile, tap to call, booking, meta description,
                    │   LocalBusiness JSON-LD, outdated content)
                    ▼
                 Build (LLM copy from the business's own facts and reviews,
                    │   JSON-LD + llms.txt, demo chat assistant)
                    ▼
                 Publish (Cloudflare Pages preview per business)
                    │
                    ▼
                 Reach out (personal email, local price, opt out)
                    │
                    ▼
                 Follow up (LLM reads replies, offers meeting times, stops on no)

State: PostgreSQL (Supabase) · Runs: systemd timers on a 512 MB DigitalOcean server
Email: HTTPS relay on Vercel (SMTP ports are blocked) · Oversight: phone dashboard
```

### Engineering details

- **Safe fetching.** Request timeouts only apply per socket read, so a website that drips bytes or sends a huge page could hang the daily run or exhaust memory. The fetch layer reads every body as a stream with a 25 second total limit and a 2 MB cap.
- **Per business time limits.** Each business gets a hard time budget; a slow site is skipped and logged, never blocking the run.
- **Facts only.** The model only receives the business's real listing data and review quotes and is told never to add prices or claims.
- **Email law per country.** Opt out in every email, UK emails only to registered companies (Companies House API), no US emails without a postal address.
- **A person in the loop.** Every site and email is visible on a phone dashboard and can be stopped.

## Results (production, since 24 Dec 2026)

1,243 businesses checked · 58 websites built (plus 15 AI receptionist demos) · UK, New Zealand, Nigeria · 17 owners emailed so far.

## Tech

Python, PostgreSQL (Supabase), Google Places API, Groq LLMs, Cloudflare Pages, DigitalOcean, systemd, Vercel, JSON-LD, llms.txt, Playwright.

## Contributors

Olarinre Blessing. Built with help from Claude Code as an AI coding assistant.
