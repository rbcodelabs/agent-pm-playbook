---
name: qa-report
description: >-
  Write the durable QA report for a change: per-viewport pass/fail, commands with real
  counts, labeled screenshots, a NOT VERIFIED list and PR links, saved through the
  configured reporting provider and linked to the delivery Task. Invoke after tests or
  visual verification and before reporting completion or opening a PR.
metadata:
  priority: 2
retrieval:
  aliases:
    - qa report
    - write qa report
    - test report
    - verification report
    - screenshot evidence
    - pr qa summary
  intents:
    - I finished testing and need to record the results
    - publish my screenshots with the report
    - write up what I verified
    - add a QA summary to the pull request
---

# QA Report

Write a durable QA report whenever tests were run or visual verification was performed.
**Chat summaries are invisible to the user when this work runs inside a background agent;
the written report is the only durable record.** Do not skip it because you plan to
summarize in conversation.

## 1. Resolve where it goes

Use [integration-routing](../integration-routing/SKILL.md); never assume a provider.

| Capability | Used for |
|---|---|
| `reporting_archive` | Where the QA report is saved |
| `delivery` | The Task this change delivers; the report is linked to it |

Find the existing delivery Task for this branch or PR and reuse it. If none fits, say so in
the report instead of inventing an association. Load the resolved provider's adapter below.

## 2. Report contents

Record only **observed** output. Anything not run or not seen is **NOT VERIFIED**.

- **Heading:** `## QA Report - <HH:MM>` plus overall PASS or FAIL.
- **Per viewport or mode:** pass or fail against the checks in the project's PR guidelines;
  when something failed and was fixed, what was actually different.
- **Commands run:** each command, its real pass/fail counts copied from the output, and the
  machine it ran on (local or configured compute offload).
- **Screenshots:** the images themselves, each labeled with tested commit or version,
  capture date, environment (local, preview, production), viewport, and state. Inspect them
  for secrets and unrelated private data first. Local-only files do not satisfy a shared
  report's evidence requirement.
- **NOT VERIFIED:** every check skipped, blocked, or inferred, with the reason.
- **Links:** the PR and any preview deployment.

## 3. Provider adapters

Each adapter applies only when its provider resolved for the capability.

### Compass Docs

Save a Doc of kind `QA_REPORT` at `QA Reports/<YYYY-MM-DD> <title>`, link it to the Task as
a DOC, and comment `QA Report: <doc reference> - PASS|FAIL` on the Task (and on the
Solution when one is known). Embed screenshots with the workspace-private image upload, not
public hosting. The pack workflow `qa-report-workflow` has the exact steps.

### Obsidian or Markdown

Append a `## QA Report - <HH:MM>` section to the run note for this change (create one if
today has none), using a vault-relative path. Save screenshots under an attachments folder
and embed them, for example `![[Attachments/QA/example-app/2026-03-14-login/desktop.png]]`.
Link the note from the Task or daily note per the team's conventions.

### JPD

Add the report as a comment or linked page on the idea that tracks this change, with
screenshots attached through the provider's attachment feature. Put the same sections and
labels in the body.

## 4. No silent fallback

If the resolved provider returns a real error (not merely slow), write a clearly labeled
fallback note containing the **actual error text**, for example:

```
FALLBACK: reporting_archive provider unavailable
ERROR: <exact error returned>
```

Report the fallback location when you finish and back-fill the provider once it recovers.
Never describe a fallback note as the provider's record.

## 5. Verify delivery

Read the saved report back and confirm each screenshot renders for an authorized reader.
An upload response or saved Markdown alone is not display verification. If upload or display
checking is blocked, report **screenshot publication incomplete** with the reason,
separately from test results; do not widen access to make images load.

## 6. Optional PR summary block

Add a short summary to the PR body inside stable markers so reruns replace it instead of
appending a duplicate:

```markdown
<!-- qa-report:start -->
## QA Report

**Status:** PASS | FAIL

| Check | Result | Evidence |
|---|---|---|
| Unit tests | PASS | `npm test` - 42 passed, 0 failed |
| Visual verification | N/A | No UI changes |

**NOT VERIFIED:** None.
**Detailed report:** <link or path to the saved report>
<!-- qa-report:end -->
```

If a PR exists, replace the content between the markers (append the block when absent),
preserve the rest of the body, and read it back. If no PR exists yet, keep the block for the
PR-creation step. If publishing fails, return the exact error and the ready-to-paste block.

## 7. Finish

When reporting completion, state the report's location and the Task it is linked to; that is
the proof the verification happened.
