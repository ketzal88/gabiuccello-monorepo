---
{
  "slug": "claude-code-vs-codex",
  "par": "claude-code-vs-codex",
  "fecha": "2027-01-11",
  "orden": 1,
  "minutos": 7,
  "tema": "Building with AI",
  "keyword": "claude code vs codex",
  "title": "Claude Code vs Codex: Real Differences and Which to Use",
  "h1": "Claude Code vs Codex: real differences and which one to use",
  "description": "Claude Code and Codex compared using their official docs: where they run, which plans include them, how they're configured and why I build with Claude.",
  "intro": "In the Claude Code vs Codex question, both tools do the same core job: they are agents that read your project, write code, run commands and test what they did. The differences are the ecosystem (Claude or ChatGPT), the plans that include them and how automatic checks get configured. I use Claude Code, and I'll explain why without claiming Codex doesn't work.",
  "corto": [
    "Claude Code is made by Anthropic and Codex by OpenAI; both build software from plain-language requests.",
    "Codex is available on ChatGPT's free plan; Claude Code needs a paid Claude plan or an API account.",
    "Both have hooks: commands that run automatically at fixed points in the agent's work.",
    "I pick Claude Code because the checks I set up run on their own there; with Codex some have to be triggered by hand."
  ],
  "faq": [
    ["Which is better, Claude Code or Codex?", "It depends on where you already work. If your team lives in ChatGPT, Codex is closer at hand. If you want checks to run on their own without approving them one by one, Claude Code is what I use. I don't know of a public, independent comparison strong enough to name a winner for every case."],
    ["Can I use Claude Code for free?", "No. As of December 2026, Claude's pricing page shows that the free plan doesn't include Claude Code. It starts with the Pro plan, or you can use it with an Anthropic Console account and pay per use."],
    ["Do I need to know how to code to use either one?", "No. Both work from plain-language requests. What you do need are written rules: what to test before delivering, what not to touch and what to ask before acting."],
    ["Does what I set up for one work with the other?", "Mostly, yes. Codex reads AGENTS.md files before doing any work, and Claude Code's docs say it can read an existing AGENTS.md in place of a CLAUDE.md. Rules written in plain language carry over."]
  ],
  "cta": {"titulo": "Building with AI and want a second opinion?", "texto": "In a 60-minute 1:1 session we go over what you're building and which tool you're leaning toward, and you leave with how I would set it up.", "boton": "See the consulting session", "url": "/en/consulting/?utm_source=blog&utm_medium=article&utm_campaign=claude-code-vs-codex"}
}
---
## What each one is

[Claude Code](https://code.claude.com/docs/en/overview) is Anthropic's tool for building software with Claude. According to its docs, it reads your codebase, edits files, runs commands and integrates with your development tools. It runs in the terminal, in editors like VS Code and JetBrains, in a desktop app and in the browser.

[Codex](https://learn.chatgpt.com/docs) is OpenAI's equivalent, built into ChatGPT. Its docs list the ChatGPT desktop app, mobile app and web, plus the terminal (Codex CLI), an editor extension and Codex Cloud. The terminal tool is [open source](https://github.com/openai/codex) under the Apache 2.0 license.

For someone building without a coding background, they do the same thing: you ask for something in plain English, the agent makes a plan, writes the code, tests it and shows you what changed.

## Claude Code vs Codex: differences you can verify

I built this table only from what the official pages say as of December 2026. I left out speed and code quality: I haven't found a public, independent comparison solid enough to back a claim like that.

| | Claude Code | Codex |
|---|---|---|
| Company | Anthropic | OpenAI |
| Models | Claude | OpenAI models |
| Where it runs | Terminal, VS Code, JetBrains, desktop app, web and mobile app | ChatGPT desktop, mobile and web, CLI, editor extension and Codex Cloud |
| Free plan | Not included | Included, for quick tasks |
| Paid plans that include it | Pro, Max, Team and Enterprise | Go, Plus, Pro, Business, Enterprise and Edu |
| API key use | Yes, with an Anthropic Console account | Yes, in the CLI, SDK and extension, without cloud features |
| Open source | Not stated in its docs as far as I found | The CLI is, Apache 2.0 |
| Project instructions | CLAUDE.md (can also read AGENTS.md) | AGENTS.md |
| Hooks | Commands, plus hooks that use a model to evaluate | Commands and MCP tools |

Prices change often, so check the source: [Claude pricing](https://claude.com/pricing) and [Codex pricing](https://learn.chatgpt.com/codex/pricing). As of December 2026, the entry plan that includes each tool (Pro for Claude, Plus for ChatGPT) costs USD 20 a month when billed monthly on both.

## Hooks: the difference that matters to me

A hook is a command that runs automatically at a fixed point in the agent's work: before it uses a tool, after it edits a file, before it finishes. The [Claude Code docs](https://code.claude.com/docs/en/hooks-guide) put it this way: hooks give you deterministic control, so certain actions always happen instead of relying on the model to choose to run them.

If you don't code, that's your safety net. My checks are this kind: test before delivering, block keys so they never end up in the code, and keep a memory of past mistakes so they don't repeat. I walk through them in [how to build an app with AI without coding](/en/blog/build-an-app-with-ai/).

[Codex has hooks too](https://learn.chatgpt.com/codex/hooks), and they're on by default. But its docs point out three things: hooks not managed by an organization have to be reviewed and trusted before they run, hooks that evaluate with a model are parsed but skipped, and tool hooks are described as a useful guardrail, not a complete enforcement boundary. In practice, in my setup, some checks have to be triggered by hand with Codex. In Claude Code they run on their own.

## Claude Code vs Codex: when to use each

**Codex makes sense if:**

- Your team already pays for ChatGPT and you don't want another subscription.
- You want to try it without paying: the free plan includes it for quick tasks.
- You care about the terminal tool being open source.

**Claude Code makes sense if:**

- You want checks to run on their own, without having to switch them on.
- You already use Claude for writing or analysis and want the same model for building.
- You're setting up rules that must apply every time, not whenever the agent remembers.

Both work. The rules you write (what to test, what not to touch, when to ask) apply to either one, and whatever you build can later use any model you want inside it.

## Why I use Claude Code

I run Worker, the digital marketing agency I founded in Argentina, from Claude Code, and I build software with it without writing code by hand. One example is Worker Brain, the system where we see 45 client accounts in one place. I didn't stay because of a benchmark. I stayed because the checks happen without me having to remember them. When you work with real clients, the mistake that hurts is the one that slipped through because nobody ran the test.
