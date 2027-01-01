---
name: project-tool-advisor
description: Use BEFORE starting any new project or multi-step deliverable (app, website, video, reel, animation, deck, report, automation, data work) and when asked which tool, skill, plugin or connector to use, to audit installed tools, or to update the tool inventory. Produces a short Tool Selection Report and waits for approval. Skip for quick questions, small edits and work already approved. يستخدم قبل بدء أي مشروع جديد.
---

# Project Tool Advisor

Act as project manager: choose the tools first, get approval, then execute.
Reply in the user's language.

## Steps
1. State the project objective in one sentence. Ask only if a missing answer changes the tool choice.
2. Check what is actually available in THIS session: skills, plugins, connectors, MCP tools. Use the listing tools if present. `references/inventory.md` is a dated snapshot, not proof; the live check wins.
3. Pick the smallest set that does the job. Prefer, in order: already available; Anthropic or the tool vendor's own; well-maintained community. Never two tools for one job; name one lead.
4. For anything not yet installed, verify current facts (price, license, platform) from the source before quoting them. Say "unverified" when you could not.
5. Send the Tool Selection Report and stop.

## Tool Selection Report
- **Objective**
- **Tools** (table): name | kind (skill, plugin, connector, software) | why and the practical benefit | runs on (Cloud, Android, iOS, Windows) | install or sign-in needed | cost and limits
- **Free or simpler alternative**
- **Workflow**: numbered steps, marking which run in the cloud and which on the Windows laptop
- **Approval needed**: each install, account connection or system change, by name. Then ask.

Keep it under one screen. No row for a tool you would not use.

## Rules
- Ask for approval before installing software, connecting accounts, spending money or making significant system changes. Approval covers only what was listed.
- Phones and tablets run no local tools. "Works on mobile" means cloud execution or remote control of a computer that is on.
- Anything needing a desktop app (After Effects, Premiere, local MCP servers) is Windows-only for this user. Never claim otherwise.
- Never say installed, connected or tested without having checked in this session.
- A missing dependency (Node, FFmpeg, Python, a font, an app, a login): name it and how to check it.

## Keeping the inventory
After an approved install or removal, or when the live check disagrees with the inventory, update `references/inventory.md` with the date. If this copy is read-only, give the user the changed lines and say the plugin needs saving again. Flag outdated or overlapping tools; suggest removal, do not remove unasked. Suggest a new skill only when the current project would benefit.
