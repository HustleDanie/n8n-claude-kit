import { defineConfig } from 'vitepress'

export default defineConfig({
  title: 'n8n-claude-kit',
  description: 'Zero-to-workflow n8n scaffolding for Claude Code',
  base: '/n8n-claude-kit/',
  themeConfig: {
    nav: [
      { text: 'Quickstart', link: '/quickstart' },
      { text: 'GitHub', link: 'https://github.com/HustleDanie/n8n-claude-kit' }
    ],
    sidebar: [
      {
        text: 'Getting started',
        items: [
          { text: 'What is this?', link: '/' },
          { text: 'Quickstart', link: '/quickstart' },
          { text: 'The /n8n-init command', link: '/n8n-init' }
        ]
      },
      {
        text: 'Reference',
        items: [
          { text: 'The build loop', link: '/build-loop' },
          { text: 'Subagents', link: '/subagents' },
          { text: 'Bundled skills', link: '/skills' }
        ]
      },
      {
        text: 'Help',
        items: [
          { text: 'Troubleshooting', link: '/troubleshooting' },
          { text: 'Changelog', link: '/changelog' }
        ]
      }
    ],
    socialLinks: [
      { icon: 'github', link: 'https://github.com/HustleDanie/n8n-claude-kit' }
    ],
    footer: {
      message: 'MIT Licensed',
      copyright: 'Copyright © 2026 n8n-claude-kit contributors'
    }
  }
})
