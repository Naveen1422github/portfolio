---
title: LocalVault
tagline: A local, encrypted secrets vault where AI coding agents can use secrets without being able to view them.
status: live
order: 3
note: In daily use · not public yet
tech: [TypeScript, Node.js, MCP, OS keychain, Vitest]
---

## The problem

AI coding agents need API keys and database passwords to run commands. If they can read those values, the values end up in chat logs and context windows. Cloud secret managers solve sharing, but they still hand the raw value to whoever asks. I wanted agents to be able to *use* a secret without ever *seeing* it, with no account and no cloud.

## How it works

- Entries are organised as **project → environment → entry**. An environment can extend another one and override any of its entries.
- Each entry is either **visible** (URLs, tenant IDs, DB names) or **hidden** (passwords, keys, connection strings). Hidden is the default.
- The agent lists entries by name and runs commands with them injected as environment variables. Every hidden value in the output is masked, including raw, URL-encoded and base64 forms, and values split across output chunks.
- There is no `get`, `reveal` or `export` command. An agent can only *request* a hidden value, and I fill it in myself. Viewing a hidden value is only possible in a local web UI meant for me.
- Owner-only commands refuse to run without a real terminal, so an agent can't trigger them.
- Works with Claude Code, Codex, Cursor and any other MCP client over stdio.

It replaced the cloud secrets manager I was using for all my work projects.
