---
layout: home
hero:
  name: n8n-claude-kit
  text: Zero-to-workflow n8n scaffolding for Claude Code
  tagline: One-time install. 90-second bootstrap. Active workflow in 3 minutes.
  actions:
    - theme: brand
      text: Quickstart
      link: /quickstart
    - theme: alt
      text: What's in the box
      link: /subagents
features:
  - title: One-command bootstrap
    details: /n8n-init prompts for your project description and n8n credentials, then writes CLAUDE.md, .mcp.json, and permissions — under 90 seconds.
  - title: 7 n8n skills bundled
    details: MCP tools expert, workflow patterns, node configuration, validation, expression syntax, JavaScript and Python Code nodes — all installed with the plugin.
  - title: 3 purpose-built subagents
    details: Builder, validator, and deployer agents know the mandatory build loop and the nodeType format gotchas so you don't have to.
  - title: Per-project credentials
    details: No global n8n URL or API key. Every project enters its own — safe for multi-instance and multi-client work.
---

## Who this is for

You work with Claude Code and n8n. You're tired of writing the same plumbing (build-loop CLAUDE.md, MCP config, API key paste) every time you start a new workflow project. You want to describe the workflow and have the agent build it — not spend 10 minutes on setup first.

## The flow in one diagram

```
one-time (per machine):
    /plugin marketplace add HustleDanie/n8n-claude-kit
    /plugin install n8n-claude-kit
              │
              ▼
per project (≤ 3 minutes):
    mkdir project && cd project && claude
    /n8n-init
      → "what is this project for?"
      → "n8n URL?"
      → "n8n API key?"
              │
              ▼
    CLAUDE.md + .mcp.json + .claude/settings.json + .gitignore
              │
              ▼
    plan mode — describe workflow, approve plan, agent builds
              │
              ▼
    workflow active in n8n
```
