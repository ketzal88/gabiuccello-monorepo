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
  "pregunta": "What is the difference between Claude Code and Codex?",
  "description": "Claude Code and Codex compared using their official docs: where they run, which plans include them, how they're configured and why I build with Claude.",
  "intro": "If you're deciding on Claude Code vs Codex, the first thing to know is that both do the same core job: they're agents that read your project, write code, run commands and test what they did. What changes is the ecosystem (Claude or ChatGPT), the plans that include them and how you set up automatic checks. I use Claude Code, and I'll tell you why, but Codex works too and for some people it makes more sense.",
  "corto": [
    "Anthropic makes Claude Code and OpenAI makes Codex, and with both you build software by asking in plain language.",
    "You can try Codex on ChatGPT's free plan. For Claude Code you need a paid Claude plan or an API account.",
    "Both have hooks, which are commands that run automatically at fixed points in the agent's work.",
    "I stay with Claude Code because the checks I set up run on their own there, and with Codex I have to trigger some of them by hand."
  ],
  "faq": [
    ["Which is better, Claude Code or Codex?", "It depends on where you already work. If your team lives in ChatGPT, you have Codex closer at hand. If you want checks to run on their own without approving them one by one, I use Claude Code for that. I don't know of a public, independent comparison strong enough to name a winner for every case."],
    ["Can I use Claude Code for free?", "No. As of December 2026, Claude's pricing page shows that the free plan doesn't include Claude Code. You get it from the Pro plan up, or you can use it with an Anthropic Console account and pay per use."],
    ["Do I need to know how to code to use either one?", "No, both work from plain-language requests. But you do need to write down some rules, like what to test before delivering, what not to touch and what to ask before acting."],
    ["Does what I set up for one work with the other?", "Mostly, yes. Codex reads AGENTS.md files before doing any work, and Claude Code's docs say it can read an existing AGENTS.md in place of a CLAUDE.md. If you wrote your rules in plain language, they carry over."]
  ],
  "cta": {"titulo": "Build with the checks already set up", "texto": "The Build with AI Kit works with Claude and with Codex. It brings the rules, the checks and the memory of mistakes I use to build. USD 50, one-time payment.", "boton": "See the kit", "url": "/en/kit/?utm_source=blog&utm_medium=article&utm_campaign=claude-code-vs-codex", "segundo": {"boton": "Or book a 1:1 consulting session", "url": "/en/consulting/?utm_source=blog&utm_medium=article&utm_campaign=claude-code-vs-codex"}}
}
---
## What each one is

[Claude Code](https://code.claude.com/docs/en/overview) is Anthropic's tool for building software with Claude. According to its docs, it reads your codebase, edits files, runs commands and integrates with your development tools. You can use it in the terminal, in editors like VS Code and JetBrains, in a desktop app and in the browser.

[Codex](https://learn.chatgpt.com/docs) is OpenAI's equivalent, and it's built into ChatGPT. Its docs list the ChatGPT desktop app, mobile app and web, plus the terminal (Codex CLI), an editor extension and Codex Cloud. The terminal tool is [open source](https://github.com/openai/codex) under the Apache 2.0 license.

If you don't come from coding, you'll use them in the same way. You ask for something in plain English, and the agent makes a plan, writes the code, tests it and shows you what changed.

## Claude Code vs Codex: differences you can verify

I built this table only from what the official pages say as of December 2026. You won't find speed or code quality in it, because I haven't seen a public, independent comparison solid enough to back a claim like that.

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

Prices change often, so check them at the source: [Claude pricing](https://claude.com/pricing) and [Codex pricing](https://learn.chatgpt.com/codex/pricing). As of December 2026, Claude Pro and ChatGPT Plus cost USD 20 a month each when billed monthly. ChatGPT also has a cheaper plan, Go, so check how much Codex usage it gives you before you pick it.

## Hooks: the difference that matters to me

A hook is a command that runs automatically at a fixed point in the agent's work, for example before it uses a tool, after it edits a file or before it finishes. The [Claude Code docs](https://code.claude.com/docs/en/hooks-guide) explain that hooks give you deterministic control, so certain actions always happen instead of relying on the model to choose to run them.

If you don't code, that's your safety net, because you can't look at the code and notice that something is wrong. Mine make Claude test before delivering, block keys so they never end up in the code, and keep a memory of past mistakes so they don't repeat. I walk through them in [how to build an app with AI without coding](/en/blog/build-an-app-with-ai/).

[Codex has hooks too](https://learn.chatgpt.com/codex/hooks), and they're on by default, but its docs mention some limits. If an organization doesn't manage the hooks, you have to review and trust them before they run. Hooks that evaluate with a model are parsed but skipped. And the docs describe tool hooks as a useful guardrail, not a complete enforcement boundary. In my setup, that means I have to trigger some checks by hand with Codex, while in Claude Code they run on their own.

## Claude Code vs Codex: when to use each

I'd go with **Codex** if your team already pays for ChatGPT and you don't want another subscription, or if you want to try this without paying, since the free plan includes it for quick tasks. It's also the one to choose if you care about the terminal tool being open source.

I'd go with **Claude Code** if you already use Claude for writing or analysis and want the same model for building. And above all if you're setting up rules that have to apply every time, because there the checks run without you having to switch them on or hope the agent remembers.

Whichever you choose, the rules you write (what to test, what not to touch, when to ask) work in both, and whatever you build can later use any model you want inside it.

## Why I use Claude Code

I run Worker, the digital marketing agency I founded in Argentina, from Claude Code, and I also use it to build software without writing code by hand. One example is Worker Brain, the system where we see 45 client accounts in one place.

I didn't choose it because of a benchmark. I stayed because the checks happen even when I forget about them, and when you work with real clients, the mistake that hurts is the one that slipped through because nobody ran the test.
