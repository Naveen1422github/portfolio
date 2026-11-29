---
title: Kharchly
tagline: One-tap expense and lend/borrow tracker with budgets and Google Drive backup.
status: live
order: 5
links:
  live: https://kharchly.netlify.app
tech: [PWA, JavaScript, IndexedDB, Node test runner]
---

## The problem

Expense apps make logging the same chai or auto ride a multi-step form, and most of them push you into an account and a cloud you don't control. I wanted to log a frequent spend in one tap, see who owes whom at a glance, and keep my data on my phone, with a backup I can actually open and read.

## How it works

- Money stored as integer paise, so totals never drift.
- Budgets per category or item, by day/week/month, warning at 80% and 100%.
- Lend/borrow ledger kept separate from spending, partial repayments included.
- Backup and restore to a visible Google Drive folder: a readable summary, monthly CSVs and a restore file.
- Vanilla JS modules, no framework and zero npm dependencies.
