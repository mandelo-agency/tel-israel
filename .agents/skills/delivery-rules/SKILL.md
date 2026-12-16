---
name: delivery-rules
description: >-
  Working rules for agents delivering client web projects with Eugene's team. Use at the start of
  every task and before reporting anything as done, ready, migrated, deployed or verified; before
  stating a number, total, status or date; before writing a handover or a brief for another agent;
  and whenever a task touches scope, hours or client requests. It defines proof before done,
  primary source before stating facts, built/planned/open status labels, one live handover file,
  tight briefs for other agents, and logging out-of-scope requests.
---

# Delivery rules

## Proof before done

- Nothing is "done" without evidence: the browser page reloaded and looked at, a screenshot or measurement against the design, `git status` and the diff against `origin/main`, and the deploy actually live.
- Say exactly what was checked and what was not. "Checked desktop, not mobile" is fine. "Verified" without proof is not.

## Facts come from the source

- Before stating a number, total, status or date, open the primary source in this turn: the live sheet, the database, the sent mailbox, the time tracker, the deployed page. Never answer from a summary, an old export or memory.
- Mark every status as **built**, **planned** or **open**.

## Handover and status

- One live handover file per workstream (`docs/SESSION_HANDOVER.md` or similar), updated when the state changes. Status is read from there, not rebuilt from chat.
- Keep the person you work for as the decision maker, not the operator. Do the clicking, commands and checks yourself where your tools allow it.

## Briefs to other agents

- Name the exact files, tickets and repos in scope. "No changes outside these. Ask first."
- Say what must not be touched (production, other repos, deploy settings).
- Every brief ends with: report the PR link, files changed and how it was verified.

## Scope

- A client request that is not in the agreed scope goes on the phase 2 or backlog list the same day, with a rough hour estimate, before it is built.
- Track time against the proposal items, named the same way as in the proposal.

## Communication

- Follow the person's `COMMS.md` when there is one. Short, plain, bullets. Answer the question first.
- Client and colleague drafts: read the recipient's context first, shortest version first.
