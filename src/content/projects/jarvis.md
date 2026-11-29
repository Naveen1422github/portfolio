---
title: Jarvis
tagline: A local voice assistant for Windows that shows exactly what it heard, never cuts you off, and hands your words to any app or AI.
status: in-progress
order: 2
note: Personal tool · private repo
tech: [Python, Speech-to-text, Parakeet (sherpa-onnx), openWakeWord, Claude, Tkinter]
---

## The problem

Voice modes in ChatGPT and Gemini mishear me, and I can't see what they heard. They also jump in the moment I pause to think. I wanted voice input I could see and trust, that waits until I'm done, and that I can send to whatever I'm working in: a code editor, Claude Code or an LLM.

## How it works

1. Say **"Hey Jarvis"**. A beep plays and a small overlay appears at the bottom of the screen.
2. Talk, with as many pauses as you need. Each sentence is transcribed live and locked in, so you can watch the text form as you speak.
3. End with a spoken command: **"okay Jarvis"** to send, **"cancel Jarvis"** to throw it away, or **"paste Jarvis"** to paste what you have so far and keep going.
4. The text is pasted into the window you were in when you started, and your clipboard is restored afterwards.

- Speech-to-text runs **on the laptop's CPU**, using NVIDIA's Parakeet 0.6B model (int8). It's chosen from a shoot-out on my own voice for accuracy and memory use.
- The model loads on first use and unloads after 10 idle minutes, so it stays light on RAM.
- Spoken commands are matched against the transcript. The word lists include real mishearings like "Janice" and "Davis", so it still works when the model gets my wake word wrong.
- A talk mode sends what I say to an AI (Claude) and shows the reply. Every AI call is logged so I can build an evaluation set from real use.
- Around 900 automated tests.
