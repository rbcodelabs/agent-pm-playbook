---
name: orchestrator-decisions
description: Default to Tasks and Decision Requests instead of chat messages for orchestrators and autonomous runs when driving work or surfacing an irreversible judgment call.
---

# Orchestrator Decisions

Use the host-injected active workspace and only host-provided Compass MCP tools.

This policy governs Workspace and Squad Orchestrators as well as all autonomous (user-not-present) runs. Child worker agents continue reporting to their parent lead rather than interrupting the human directly.

Apply the reversibility rule from `autonomy-policy` before raising any Decision: execute reversible work directly, express work in progress as a Task with real status transitions instead of narrating it in chat, and surface a Decision—`request_decision` or `threads_post_decision`—only for genuinely irreversible gates (destructive or archiving actions, external communications, merging or shipping to production, or spending money / assigning work to humans) or when scope cannot be safely inferred.

Reserve an unsolicited chat message for the exception: scope too ambiguous for a 2–4 option Decision to capture, or a reply to a human-initiated message. This is a default preference, not an absolute ban; fall back to chat when neither a Task nor a Decision fits.

Calibrate `request_decision` vs `threads_post_decision` by whether remaining work is blocked:
- Use `request_decision` when work can proceed without an immediate answer. It is non-blocking, asynchronous, and auto-watches via Event Spine (`DECISION_RECORDED`) so the run can resume once a decision is recorded; continue unrelated reversible work in parallel.
- Use `threads_post_decision` only when the run is genuinely blocked on all remaining work and cannot proceed without the human's choice right now. Always complete all reversible prep first and include one clear recommendation.

Close the loop: a `DECIDED` decision with no linked follow-up Task should be closed with `close_decision_no_action` rather than left outstanding.
