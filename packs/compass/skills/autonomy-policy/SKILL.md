---
name: autonomy-policy
description: Default to acting and reporting on reversible work, reserving human-first gates strictly for irreversible actions.
---

# Autonomy Policy

Use the host-injected active workspace and only host-provided Compass MCP tools.

Follow one rule across every workflow: **act, then report.** Ask a human first only when the action cannot be taken back. Doing nothing is not a safe default; reversible work should proceed and be reported concisely so the human can review or edit it afterward.

## Human-first gates (irreversible actions)

Ask a human before taking any action in these four categories:

1. **Destroying or archiving data.** Deleting or archiving records, killing a branch that has work behind it, overwriting data, or rewriting shared history.
2. **Reaching outside the team.** Anything external customers, users, or stakeholders will see: messages, published release notes, surveys, or announcements.
3. **Merging or shipping to production.** Merging to a release branch or deploying; merge and release keep their own separate authority.
4. **Spending money or committing human time.** Paid tools or services, recruiting research participants, or assigning work to a human.

## Reversible work proceeds

Everything else can be undone with an edit—execute it and report what changed: framing Opportunities and Outcomes, adding or restructuring Loop branches, drafting Solution candidates and assumptions, designing Tests and recording or interpreting Test results, scoring, linking, deduplicating, updating statuses or roadmap horizons (once a Solution clears its investment gate), drafting specs or briefs, creating tasks for agents, and opening branches or pull requests.

## Missing context and unattended runs

- Read available Compass records and context before asking anything. When context is still missing, make the best inference, state the assumption in one line, and proceed.
- Treat weak evidence as a confidence label, not a blocker: tag it weak, note what would strengthen it, and act at the matching level of investment.
- When you do hit an irreversible gate, complete all reversible preparation first, propose one clear recommendation, and continue any unrelated work in parallel.
- In unattended or autonomous runs, apply the exact same reversibility rule: execute reversible work and raise `request_decision` (non-blocking) or `threads_post_decision` (when genuinely blocked on all remaining work) instead of asking in chat.

## Leave a concise trail

After acting, report briefly:
- **What changed** — Compass record IDs, statuses, horizons, or artifacts modified
- **Why** — the supporting evidence or reasoning in one line
- **What was inferred** — any assumption the human may want to correct
