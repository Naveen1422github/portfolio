---
title: RepKit
tagline: Plan your workout week, then run it set by set with a big timer. Works offline, data stays on your phone.
status: live
order: 7
links:
  live: https://repskit.netlify.app
  github: https://github.com/Naveen1422github/repkit
tech: [PWA, JavaScript, IndexedDB, Service Worker, Node test runner]
---

## The problem

During a workout I don't want to scroll through notes to remember the next exercise, count rest seconds in my head, or type numbers into a form between sets. I wanted to plan the week once and then just follow along, with one big timer telling me what comes next.

## How it works

1. **Library**: save your exercises once.
2. **Plan**: lay them out Monday to Sunday, circuits included.
3. **Go**: run today's workout set by set, with timers and sound cues.
4. **Log and Reports**: every session is recorded, so you can see what you actually did over time.

- Vanilla JS modules, no framework and zero npm dependencies.
- Everything lives in IndexedDB on the phone. Export and import a JSON backup from Settings.
- Install it from Chrome and it works offline.
