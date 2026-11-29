---
title: Jarvis
tagline: A local voice assistant for Windows that shows exactly what it heard, never cuts you off, and hands your words to any app or AI.
status: in-progress
order: 2
note: Personal tool · private repo
tech: [Python, Speech-to-text, Parakeet (sherpa-onnx), AWS Bedrock (Claude), Groq, Ollama, LLM evaluation]
---

## The problem

Voice modes in ChatGPT and Gemini mishear me, and I can't see what they heard. They also jump in the moment I pause to think. I wanted voice input I could see and trust, that waits until I'm done, and that I can send to whatever I'm working in: a code editor, Claude Code or an LLM.

## How it works

1. Say **"Hey Jarvis"**. A beep plays and a small overlay appears at the bottom of the screen.
2. Talk, with as many pauses as you need. Each sentence is transcribed live and locked in, so you can watch the text form as you speak.
3. End with a spoken command: **"okay Jarvis"** to send, **"cancel Jarvis"** to throw it away, or **"paste Jarvis"** to paste what you have so far and keep going.
4. The text is pasted into the window you were in when you started, and your clipboard is restored afterwards.

## Engineering

- **Offline speech-to-text on a CPU-only laptop**, within a 2.5–3 GB RAM budget: NVIDIA Parakeet 0.6B (int8) via sherpa-onnx, loaded on first use and unloaded after 10 idle minutes.
- **Benchmarked 6 speech-to-text models on my own voice.** Parakeet transcribed 36 s of audio in 5.7 s using 794 MB; the others took 11–27 s.
- A multi-threaded pipeline with wake word, hotword biasing, speaker ID, echo cancellation (WebRTC AEC3) and text-to-speech.
- Spoken commands are matched against the transcript. The word lists include real mishearings like "Janice" and "Davis", so it still works when the model gets my wake word wrong.
- **LLM layer:** Claude Haiku 4.5 on AWS Bedrock, with Groq and Ollama as fallbacks. A tool-calling agent asks for consent before writing notes. Every AI call is logged to build an evaluation set from real use.
- 910 unit tests.

## Model evaluation: local Qwen3.5-0.8B vs Groq gpt-oss-120b

Blind-scored test cases built from real transcripts (8 explanation, 6 tool):

- On explanations, Groq scored 41/64 and Qwen 20/64.
- Qwen's thinking mode scored 0/64: all 2,048 tokens went to reasoning, leaving no answer.
- Groq's 3/12 tool score traced back to a conflicting prompt. A proper agent prompt reached 11/12 at 0.68 s median latency.
