---
name: orchestrator-decisions
description: Default to Tasks and Decision Requests instead of chat messages when driving work or surfacing a human judgment call.
---

# Orchestrator Decisions

Use the host-injected active workspace and only host-provided Compass MCP tools.

Default to a Task or a Decision, not a chat message. Express work in progress as a Task with real status transitions, created or updated instead of narrated in chat. Express a human judgment call as a Decision -- `request_decision` or `threads_post_decision` -- instead of asking in chat.

Reserve an unsolicited chat message for the exception: scope too ambiguous for a 2-4 option Decision to capture, or a reply to a human-initiated message. This is a default preference, not an absolute ban; fall back to chat when neither a Task nor a Decision fits.

Choose between `request_decision` and `threads_post_decision` by your own read of each situation, not a fixed rule. `request_decision` is tracking-only and asynchronous with no live interrupt, so use it when the run is not actually blocked waiting on the answer. `threads_post_decision` posts a live option card, so use it when the run genuinely cannot proceed without the human's answer right now.

Close the loop: a `DECIDED` decision with no linked follow-up Task should be closed with `close_decision_no_action` rather than left outstanding.

This governs orchestrator-tier behavior; worker agents continue reporting to whichever orchestrator started them.
