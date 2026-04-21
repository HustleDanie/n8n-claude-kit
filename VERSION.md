# Changelog

## 0.1.0 — Initial release

### Bundled skills (7)
- `n8n-mcp-tools-expert` — tool selection guide, nodeType formats, common mistakes
- `n8n-workflow-patterns` — 5 core architectural patterns (webhook, HTTP, DB, AI agent, scheduled)
- `n8n-node-configuration` — operation-aware node configuration guidance
- `n8n-validation-expert` — validation error interpretation, profile selection
- `n8n-expression-syntax` — `{{ }}` syntax, `$json` / `$node` access
- `n8n-code-javascript` — JavaScript in Code nodes (`$input`, `$json`, `$helpers`)
- `n8n-code-python` — Python in Code nodes (`_input`, `_json`, stdlib)

### Subagents (3)
- `n8n-workflow-builder`
- `n8n-workflow-validator`
- `n8n-workflow-deployer`

### Slash commands (1)
- `/n8n-init` — bootstrap a folder for n8n work (90s target)

### Distribution
- Marketplace manifest at `.claude-plugin/marketplace.json`
- Users install via `/plugin marketplace add HustleDanie/n8n-claude-kit` → `/plugin install n8n-claude-kit`
- No global credential storage — every project enters its own n8n URL + API key

---

## Release process

Any change to `skills/` bumps the minor version. Any breaking change to subagent contracts or the `/n8n-init` flow bumps the major version. Patches are for fixes and doc-only updates.

1. Update `skills/` or other files.
2. Bump version in `.claude-plugin/plugin.json` and `.claude-plugin/marketplace.json`.
3. Add a section to this file describing what changed.
4. Tag and push; users run `/plugin update n8n-claude-kit`.

### Upstream skill sync

Bundled skills track upstream versions from their original sources. To sync:
1. Diff `C:/Users/DELL/.claude/skills/n8n-*` against `skills/` in the repo.
2. Copy changed files; note the upstream commit if known.
3. Bump minor version.
