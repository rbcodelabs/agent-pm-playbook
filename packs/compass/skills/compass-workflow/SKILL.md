---
name: compass-workflow
description: Read and maintain product discovery state through host-owned Compass tools.
---

# Compass Workflow

Use the host-injected active workspace and only host-provided Compass MCP tools. Use stable object IDs returned by tools. Read current state immediately before a mutation; for reversible creates, updates, links, and status changes, act and then report what changed along with any inferred assumptions. Pause for a human first only on irreversible actions (deleting or archiving records, external communications, merging or shipping to production, or spending money / assigning work to humans).

Preserve the Loop hierarchy: Opportunity, Outcome, Key Result, Solution, Test (with assumptions attached to Solutions). Compass is mid-migration to the Loop, so map each level to whatever native Compass objects exist today and never flatten the chain: keep every parent link, and when a level or link is not yet native, say exactly which operation is unsupported rather than collapsing levels together. Keep roadmap items, feedback, insights, and delivery tasks linked to that product state where supported; feedback and insights attach to Opportunities.

Never delete learning merely because it is no longer active; obtain human confirmation before deleting or archiving a record, and when confirmed use the available archive or terminal status and record the reason. Do not infer success from a tool call alone: inspect its result and report any partial or rejected operation.

If an operation is not present in the host tool catalog, state the exact unsupported operation. Do not simulate persistence in the response or claim that Compass changed.

Attach evidence to the Opportunity, Solution, or assumption it supports, never to a Key Result. Store a prototype as a first-class Artifact linked to the Solution it demonstrates, and to any Decision it informs; do not substitute a Doc that describes it. Verify the stored Artifact and its links after publishing.
