---
name: figma-workbench
description: Answer Figmote installation, connection, usage and troubleshooting questions; read, create, edit, and visually verify native Figma designs with the local companion and CLI.
---

## User help

For questions about Figmote, read `references/user-guide.md` (or run `figmote guide`), then the relevant `help-features` (all tools and prompt examples), `help-connection`, `help-design`, `help-motion` or `help-troubleshooting` chapter. These files are bundled with the installed package and need no running service, connected Figma file or MCP. Use the installed CLI's absolute path if it is not on PATH. Answer in the user's language with short steps and an example request. Do not change canvas or settings for an informational question. Check live status only when the question depends on actual connection state; documentation is not evidence of the current installation.

During installation or first connection only, briefly introduce capabilities and two examples after confirming installation, then give the actual manifest path and connection steps. Distinguish installed, service running and Figma connected. Do not create an unsolicited demo or repeat onboarding during routine design tasks.

## Design work

Use a single FIGMOTE_SESSION value for the conversation. Use the same workspace for all calls. Run figmote status to inspect connected files, then figmote select CONNECTION_ID when multiple files are open or a previous binding disconnected. Read the current selection only when the user's request depends on it. Inspect a tool's arguments with figmote tools NAME.

Read references/plugin-api.md before authoring a script. Put JavaScript in a file and use figmote exec FILE. Return touched node IDs. For repeatable writes, use figmote call use_figma --args-file PATH with a stable idempotencyKey and the intended fileKey. Refer to the current design reference and reuse components and variables when appropriate.

For a reproduction, preserve intended layout behavior and inspect a real render against the reference. Test size or content changes in areas meant to adapt. After a meaningful edit request get_screenshot for the returned node and open the image in the host. A successful write or image export proves only that step.

If a write fails, read the reported execution state and follow reconcile. Inspect partial or unknown results before editing again. If only screenshot generation or saving failed, retry the screenshot separately.

For companion featureVersion 8, read `figmote guide builder-batch` for planned component and variable edits, scoped queries and ordered verification. After a partial capture, use the returned read-only reconcile arguments and open each image by its reported index. For project reuse, read `figmote guide design-to-code`.
