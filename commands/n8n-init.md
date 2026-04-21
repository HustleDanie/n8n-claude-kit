---
description: Scaffold the current folder for an n8n project — writes CLAUDE.md, .mcp.json (with your n8n credentials), .claude/settings.json, and .gitignore, then enters plan mode.
---

# /n8n-init — bootstrap an n8n project in the current folder

Scaffold the current working directory for n8n work. Target: ≤ 90 seconds from invoke to plan mode.

Execute the steps below **in order**. Do not skip. Do not batch prompts — ask one question, wait for the answer, then proceed.

---

## Step 1 — Ask for project description

Ask the user exactly this:

> **In 1-2 sentences, what is this n8n project for?**

Store the response as `PROJECT_DESCRIPTION`. Do not paraphrase — use the user's own words verbatim.

## Step 2 — Ask for n8n instance URL

Ask:

> **What is your n8n instance URL?** (e.g., `https://yourname.app.n8n.cloud` or `https://n8n.yourdomain.com`)

Store as `N8N_URL`. Strip any trailing slash.

## Step 3 — Ask for n8n API key

Ask:

> **Paste your n8n API key.** (Create one at `<N8N_URL>/settings/api`. Treated as sensitive — not echoed back.)

Store as `N8N_API_KEY`. Do not repeat the key in your response text.

## Step 4 — Write `./CLAUDE.md`

Write the following file verbatim, substituting `{{PROJECT_DESCRIPTION}}` with the value from Step 1:

```markdown
# n8n project

## Project goal
{{PROJECT_DESCRIPTION}}

## Mandatory build loop (never skip)
1. Invoke the matching skill first — `n8n-mcp-tools-expert`, `n8n-workflow-patterns`, `n8n-node-configuration`, `n8n-validation-expert`, `n8n-expression-syntax`, `n8n-code-javascript`, `n8n-code-python`.
2. Discover nodes: `search_nodes` → `get_node` (detail="standard").
3. Pull real schemas via `get_node` — never hand-write node configs from memory.
4. Validate each node: `validate_node(profile="runtime")`.
5. Create workflow: `n8n_create_workflow`.
6. Validate whole workflow: `n8n_validate_workflow`.
7. Iterate via `n8n_update_partial_workflow` — never one-shot.
8. Activate: `n8n_update_partial_workflow` with `activateWorkflow` operation.

## Critical gotcha: nodeType format differs by tool
- search / validate tools use short prefix: `nodes-base.slack`
- workflow tools use full prefix: `n8n-nodes-base.slack`
- LangChain nodes: `nodes-langchain.agent` vs `@n8n/n8n-nodes-langchain.agent`

`search_nodes` returns both formats — use `nodeType` for search/validate and `workflowNodeType` for workflow tools.

## Skills to invoke (by task)
- Building nodes and connections → `n8n-workflow-patterns`, `n8n-mcp-tools-expert`, `n8n-node-configuration`
- Validating configs and workflows → `n8n-validation-expert`
- Writing expressions in node fields → `n8n-expression-syntax`
- Writing JavaScript in Code nodes → `n8n-code-javascript`
- Writing Python in Code nodes → `n8n-code-python`

## Subagents available
- `n8n-workflow-builder` — orchestrates the build loop end-to-end
- `n8n-workflow-validator` — runs validation profiles on an existing workflow
- `n8n-workflow-deployer` — handles iterative updates, activation, and execution checks

## Credentials
This project's n8n instance URL and API key are in `./.mcp.json`. `.mcp.json` is gitignored — never commit it.
```

## Step 5 — Write `./.mcp.json`

Write this file, substituting `{{N8N_URL}}` and `{{N8N_API_KEY}}`:

```json
{
  "mcpServers": {
    "n8n-mcp": {
      "command": "npx",
      "args": ["-y", "n8n-mcp"],
      "env": {
        "MCP_MODE": "stdio",
        "LOG_LEVEL": "error",
        "DISABLE_CONSOLE_OUTPUT": "true",
        "N8N_API_URL": "{{N8N_URL}}",
        "N8N_API_KEY": "{{N8N_API_KEY}}"
      }
    }
  }
}
```

## Step 6 — Write `./.claude/settings.json`

Create the `.claude/` directory if it doesn't exist, then write `settings.json` verbatim:

```json
{
  "permissions": {
    "allow": [
      "mcp__n8n-mcp__search_nodes",
      "mcp__n8n-mcp__get_node",
      "mcp__n8n-mcp__validate_node",
      "mcp__n8n-mcp__validate_workflow",
      "mcp__n8n-mcp__search_templates",
      "mcp__n8n-mcp__get_template",
      "mcp__n8n-mcp__tools_documentation",
      "mcp__n8n-mcp__ai_agents_guide",
      "mcp__n8n-mcp__n8n_health_check",
      "mcp__n8n-mcp__n8n_list_workflows",
      "mcp__n8n-mcp__n8n_get_workflow",
      "mcp__n8n-mcp__n8n_create_workflow",
      "mcp__n8n-mcp__n8n_validate_workflow",
      "mcp__n8n-mcp__n8n_update_partial_workflow",
      "mcp__n8n-mcp__n8n_update_full_workflow",
      "mcp__n8n-mcp__n8n_executions",
      "mcp__n8n-mcp__n8n_deploy_template",
      "mcp__n8n-mcp__n8n_workflow_versions",
      "mcp__n8n-mcp__n8n_autofix_workflow",
      "mcp__n8n-mcp__n8n_manage_datatable"
    ],
    "ask": [
      "mcp__n8n-mcp__n8n_delete_workflow",
      "mcp__n8n-mcp__n8n_test_workflow"
    ]
  }
}
```

## Step 7 — Write `./.gitignore`

If `.gitignore` does not exist, create it with this content:

```
.mcp.json
.env
node_modules/
*.log
```

If `.gitignore` already exists and does not contain `.mcp.json`, append a line `.mcp.json` to it. This is non-negotiable — the API key lives in `.mcp.json` and must never be committed.

## Step 8 — Confirm and hand off

Tell the user:

> Setup complete.
> - `CLAUDE.md` written with your project description
> - `.mcp.json` written with your n8n credentials (gitignored)
> - `.claude/settings.json` grants default permissions to n8n-mcp tools
>
> Restart Claude Code or run `/mcp` to load the n8n-mcp server, then describe the workflow you want to build.

After writing this message, **enter plan mode** so the user's next message is treated as the workflow planning request. If plan mode cannot be entered programmatically, suggest the user press Shift+Tab to enter it manually.

---

## Important rules for this command

- **Never echo the API key** in any output.
- **Never commit `.mcp.json`** — Step 7's `.gitignore` is mandatory.
- **If any file already exists**, ask the user whether to overwrite before proceeding.
- **If the current directory already has a `CLAUDE.md`** with a different project, warn the user and confirm before overwriting.
