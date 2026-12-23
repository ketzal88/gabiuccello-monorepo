---
{
  "slug": "what-is-claude-code",
  "par": "que-es-claude-code",
  "fecha": "2027-01-12",
  "orden": 1,
  "minutos": 6,
  "tema": "Building with AI",
  "keyword": "claude code",
  "title": "What Is Claude Code and How to Use It Without Coding",
  "h1": "What is Claude Code and how to use it without coding",
  "description": "What Claude Code is, how it differs from the Claude chat, which plans include it, how to install it and the first requests I'd make if I were starting today.",
  "intro": "Claude Code is Anthropic's tool that lets Claude work directly on a project's files: it reads them, edits them, runs commands and tests what it did. Unlike the chat, it doesn't depend on what you paste into the conversation, because it can see the whole folder. Here is how to install it, how to use it without knowing how to code, and the habits that save me the most mistakes.",
  "corto": [
    "Claude Code works on folders and files: it reads, edits, runs commands and tests.",
    "You can use it from the Claude desktop app, the terminal, your code editor or the browser.",
    "It's included in Claude's paid plans (Pro, Max, Team and Enterprise), not in the free plan.",
    "It works best with a CLAUDE.md file, a plan before building and a test on every request."
  ],
  "faq": [
    ["Is Claude Code free?", "No. According to Claude's pricing page as of December 2026, it's included in the Pro, Max, Team and Enterprise plans, and not in the free plan. You can also use it with an Anthropic Console account."],
    ["Do I need to use the terminal?", "No. The Claude desktop app for Mac and Windows has a Code tab that includes Claude Code. The terminal gives you more options, but to build without coding the app is enough."],
    ["What's the difference between Claude Code and the Claude chat?", "The chat answers with what you paste into it. Claude Code works on your project's files, runs commands, tests what it builds and reads standing instructions from a CLAUDE.md file at the start of every session."],
    ["Is it only for developers?", "No. Requests are written in plain language. I use it to build software and also to run a marketing agency: reports, drafts and checks on the ad accounts."]
  ],
  "cta": {"titulo": "Starting out with Claude Code?", "texto": "In a 60-minute 1:1 session we set up how you'll use Claude Code for what you want to build, and you leave with the first steps in order.", "boton": "See the consulting session", "url": "/en/consulting/?utm_source=blog&utm_medium=article&utm_campaign=what-is-claude-code"}
}
---
## What is Claude Code

[Claude Code](https://code.claude.com/docs/en/overview) is the version of Claude that works on a project. You give it access to a folder and from there it reads the code, edits several files at once, runs commands, connects to other tools and tests what it built.

I use it every day for two things. One is building software: this website, the app for my book and Worker Brain, the internal system at Worker, the digital marketing agency I founded in Argentina. The other is running the agency itself, which I explain in detail in [Claude Code for marketing](/en/blog/claude-code-for-marketing/). Here I'll stick to the basics: what it is, how to install it and how to get started.

## Claude Code vs. the Claude chat

What changes is where each one works and what it can do:

| | Claude chat | Claude Code |
|---|---|---|
| Works on | What you paste into the conversation | The folders and files in your project |
| Delivers | Text and standalone files | Changes applied to the project |
| Runs commands and tests | No | Yes |
| Standing instructions | You repeat them in every chat | It reads them from a CLAUDE.md file every session |

The practical difference: in the chat, Claude knows what you tell it. In Claude Code, it knows what's saved in the folder.

## How to install Claude Code

According to the [official documentation](https://code.claude.com/docs/en/overview), Claude Code runs in four places: the desktop app, the terminal, editors like VS Code and JetBrains, and the browser at claude.ai/code. They all share the same engine, so what you set up in one works in the others.

You need a paid plan. As of December 2026, [Claude's pricing page](https://claude.com/pricing) includes it in Pro, Max, Team and Enterprise, and not in the free plan.

### From the desktop app (no terminal)

This is what I recommend if you don't code:

1. Download the Claude app for Mac or Windows from [claude.ai/download](https://claude.ai/download).
2. Sign in with your account.
3. Go to the **Code** tab and open your project.

### From the terminal

If you already use the terminal, installing it takes one command. On Mac or Linux:

```
curl -fsSL https://claude.ai/install.sh | bash
```

On Windows, from PowerShell:

```
irm https://claude.ai/install.ps1 | iex
```

Then go into your project folder and type `claude`. The first time, it asks you to sign in.

## First useful requests in Claude Code

With the folder open, these are the requests I'd start with:

- **"Explain what's in this folder and what each part is for."** Useful for inherited projects or for understanding what someone else built.
- **"Build a page with [whatever you want] and show it to me working."** The "show it to me working" part forces it to test.
- **"Before you do anything, tell me your plan."** Fixing the plan costs one message; fixing what's built costs an afternoon.
- **"Check that there are no keys or passwords in the code."** Worth running before you publish anything.

If you want the full path from an idea to a published app, it's in [how to build an app with AI without coding](/en/blog/build-an-app-with-ai/).

## Claude Code best practices

### A CLAUDE.md with the project's rules

CLAUDE.md is a text file at the root of your project that Claude Code reads at the start of every session. It's where the rules you don't want to repeat go: how things get tested, what not to touch, which mistakes already happened. The `/init` command generates a first version from what's in the folder, and the [best practices guide](https://code.claude.com/docs/en/best-practices) recommends keeping it short.

### Plan before building

For any request that isn't trivial, plan first and code second. Read the plan, fix what doesn't make sense and only then give the go-ahead.

### Ask for proof, not promises

"Done" isn't enough. Ask for the evidence: which command it ran and what came out, or the screen working. The official documentation recommends the same. In my projects it's a rule: nothing counts as done without a test.

### One task per conversation

When you move on to something unrelated, use `/clear` to start fresh. If you've corrected the same thing twice and it's still wrong, starting over with a better request also works better than a third correction.
