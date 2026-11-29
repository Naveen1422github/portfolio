---
title: Collab MCP
tagline: Shared memory for AI coding agents — decisions, handoffs and search that survive across sessions and laptops.
status: live
featured: true
order: 1
note: Open source (MIT) · in team use
links:
  github: https://github.com/Naveen1422github/internal_tools
tech: [TypeScript, Node.js, SQLite, FTS5, MCP, CRDT sync]
---

## The problem

AI coding agents forget everything between sessions. When several agents (and people) work on the same codebase, decisions, gotchas and handoffs get lost in chat history — so the same analysis is paid for again and again.

## How it works

- A local SQLite store with full-text search holds decisions, gotchas, handoffs and reviews as small, linkable entries.
- Agents read and write it through the Model Context Protocol (MCP), so any MCP-capable agent can use it.
- Entries are grouped into modules with a "hub" note, so a new session can resume a whole project from one entry.
- Laptops sync through a lightweight relay so a team shares one memory.
- Works with Claude Code, Codex, Cursor and other MCP clients.
- Schema migrations, superseded-entry chains, rollup and archive, and an integrity lint keep the memory trustworthy as it grows.
- A React web UI for everyday use, with a Groq-powered AI hint.

## How I use it

This portfolio's own design decisions were logged in it while it was being built.
