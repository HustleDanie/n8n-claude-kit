# Changelog

The canonical changelog lives at [`VERSION.md`](https://github.com/HustleDanie/n8n-claude-kit/blob/main/VERSION.md) in the repo. This page mirrors it for readers browsing the docs site.

## 0.1.0 — Initial release

### Bundled skills (7)
- `n8n-mcp-tools-expert`
- `n8n-workflow-patterns`
- `n8n-node-configuration`
- `n8n-validation-expert`
- `n8n-expression-syntax`
- `n8n-code-javascript`
- `n8n-code-python`

### Subagents (3)
- `n8n-workflow-builder`
- `n8n-workflow-validator`
- `n8n-workflow-deployer`

### Slash commands (1)
- `/n8n-init`

### Distribution
- Self-hosted marketplace manifest at `.claude-plugin/marketplace.json`
- Install: `/plugin marketplace add HustleDanie/n8n-claude-kit` → `/plugin install n8n-claude-kit`
- Per-project credentials — no globally-stored n8n keys
