---
{
  "slug": "what-is-claude-code",
  "par": "que-es-claude-code",
  "fecha": "2026-12-28",
  "orden": 1,
  "minutos": 6,
  "tema": "Building with AI",
  "keyword": "claude code",
  "title": "What Is Claude Code and How to Use It Without Coding",
  "h1": "What is Claude Code and how to use it without coding",
  "pregunta": "What is Claude Code?",
  "description": "What Claude Code is, how it differs from the Claude chat, which plans include it, how to install it and the first requests I'd make if I were starting today.",
  "intro": "Claude Code is Anthropic's tool for letting Claude work directly on a project's files. It reads them, edits them, runs commands and tests what it did, and because it can see the whole folder it doesn't depend on what you paste into a conversation, the way the chat does. I'll go through how to install it, how to use it if you don't know how to code, and the habits that save me the most mistakes.",
  "corto": [
    "Claude Code works on folders and files, so it can read a project, change it, run commands and test the result.",
    "You can use it from the Claude desktop app, the terminal, your code editor or the browser.",
    "You need a paid Claude plan (Pro, Max, Team or Enterprise), because the free one doesn't include it.",
    "It works much better if you give it a CLAUDE.md file, ask for a plan before it builds and ask for a test every time."
  ],
  "faq": [
    ["Is Claude Code free?", "No. According to Claude's pricing page as of December 2026, it comes with the Pro, Max, Team and Enterprise plans, and the free plan leaves it out. You can also use it with an Anthropic Console account."],
    ["Do I need to use the terminal?", "No. The Claude desktop app for Mac and Windows has a Code tab with Claude Code inside. The terminal gives you more options, but if you're building without coding the app is enough."],
    ["What's the difference between Claude Code and the Claude chat?", "The chat answers with what you paste into it. Claude Code works on your project's files, runs commands and tests what it builds, and at the start of every session it reads your standing instructions from a CLAUDE.md file."],
    ["Is it only for developers?", "No, you write your requests in plain language. I use it to build software, but also to run a marketing agency, where it helps with reports, drafts and checks on the ad accounts."]
  ],
  "cta": {"titulo": "Start using Claude Code with everything set up", "texto": "The Build with AI Kit is a project with the rules, the checks and the guide I use to build with Claude, even if you've never coded. USD 50, one-time payment.", "boton": "See the kit", "url": "/en/kit/?utm_source=blog&utm_medium=article&utm_campaign=what-is-claude-code", "segundo": {"boton": "Or book a 1:1 consulting session", "url": "/en/consulting/?utm_source=blog&utm_medium=article&utm_campaign=what-is-claude-code"}}
}
---
## What is Claude Code

[Claude Code](https://code.claude.com/docs/en/overview) is the version of Claude that works on a project. You give it access to a folder and from there it can read the code, edit several files at once, run commands, connect to other tools and test what it built.

I use it every day for two things. One is building software: this website, the app for my book and Worker Brain, the internal system at Worker, the digital marketing agency I founded in Argentina. The other is running the agency itself, but that's a longer story and I tell it in [Claude Code for marketing](/en/blog/claude-code-for-marketing/). Here I'll stick to what you need to get started.

## Claude Code vs. the Claude chat

They're the same Claude underneath, but they work in different places and can do different things:

| | Claude chat | Claude Code |
|---|---|---|
| Works on | What you paste into the conversation | The folders and files in your project |
| Delivers | Text and standalone files | Changes applied to the project |
| Runs code and tests | In an isolated space, with what you upload | On your project |
| Standing instructions | You set them in a Claude Project | It reads them from a CLAUDE.md file every session |

You notice it most on the second day. In the chat you have to explain the project again, because Claude only knows what you tell it. In Claude Code you open the folder and whatever was saved there is what it knows.

## How to install Claude Code

According to the [official documentation](https://code.claude.com/docs/en/overview), you can run Claude Code in the desktop app, in the terminal, in editors like VS Code and JetBrains, or in the browser at claude.ai/code. They all share the same engine, so what you set up in one works in the others.

Before installing anything, check your plan, because you need a paid one. As of December 2026, [Claude's pricing page](https://claude.com/pricing) includes it in Pro, Max, Team and Enterprise, and not in the free plan.

### From the desktop app (no terminal)

If you don't code, start here:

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

If the folder already has something in it, I'd start with **"Explain what's in this folder and what each part is for."** It's the quickest way to understand a project you inherited or something another person built.

To make something new, try **"Build a page with [whatever you want] and show it to me working."** Don't leave out the last part, because asking to see it working is what forces Claude to test it. And if the request is bigger than a page, add **"Before you do anything, tell me your plan."** Fixing the plan costs you one message, while fixing something that's already built can cost you an afternoon.

Before you publish anything, ask it to **"Check that there are no keys or passwords in the code."**

If you want the full path from an idea to a published app, I wrote it up in [how to build an app with AI without coding](/en/blog/build-an-app-with-ai/).

## Claude Code best practices

### A CLAUDE.md with the project's rules

CLAUDE.md is a text file at the root of your project that Claude Code reads at the start of every session. I use it for everything I don't want to repeat, like how things get tested, what it shouldn't touch and which mistakes we already made. The `/init` command writes a first version from what's in the folder, and then it's up to you to keep it short, which is what the [best practices guide](https://code.claude.com/docs/en/best-practices) recommends.

### Plan before building

If the request isn't trivial, ask for the plan first and actually read it. If something doesn't make sense, that's the moment to fix it, and once you're happy with it you give the go-ahead.

### Ask for proof, not promises

Claude will tell you it's done, and sometimes it isn't. So ask which command it ran and what came out, or ask to see the screen working. The official documentation recommends the same, and in my projects it's a rule: until there's a test, it doesn't count as done.

### One task per conversation

When you move on to something unrelated, use `/clear` to start fresh, so the previous topic doesn't get in the way. I'd do the same if you've corrected something twice and it's still wrong: a new conversation with a better request works better than a third correction.
