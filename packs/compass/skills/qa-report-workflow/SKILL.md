---
name: qa-report-workflow
description: Save a QA report as a Compass Doc linked to the delivery Task, with private screenshots and a NOT VERIFIED list.
---

# QA Report Workflow

Use the host-injected active workspace and host-provided Compass MCP tools. Compass is the sole persistence layer: if a tool returns a real error, report the exact error and stop; do not look for another place to save the report.

1. **Resolve the Task.** Use the existing delivery Task for this change (`list_tasks`). If none fits, say so in the report. Never invent an association.
2. **Write the Doc.** Call `write_doc` with kind `QA_REPORT` and path `QA Reports/<YYYY-MM-DD> <title>`. Content: heading `## QA Report - <HH:MM>`; per viewport or mode pass or fail; commands run with their real pass and fail counts and the machine they ran on; screenshots; a NOT VERIFIED list; PR and preview references.
3. **Observed output only.** Record what was actually seen. Anything skipped, blocked or inferred goes under NOT VERIFIED with the reason.
4. **Link it.** Call `link_task` on the Task with linked type DOC and the Doc id. Post a Task comment `QA Report: <doc reference> - PASS|FAIL`. When a Solution is known, post the same comment on the Solution.
5. **Embed screenshots.** Inspect each image for secrets and unrelated private data first. Use `prepare_doc_image_upload` for a private upload and embed the returned Markdown. Label each capture with tested commit or version, capture date, environment (local, preview or production), viewport and state. Never publish upload tokens and never use public hosting to bypass workspace access controls.
6. **Read back.** Read the saved Doc and confirm every embedded image renders for an authorized reader. A successful upload response alone is not display verification. If upload or display checking is blocked, report "screenshot publication incomplete" with the reason, separately from the test results.
7. **Finish.** State the Doc reference and the Task it is linked to.
