---
{
  "slug": "claude-code-for-marketing",
  "par": "claude-code-agencia-de-marketing",
  "fecha": "2026-12-22", "modificado": "2026-12-30",
  "orden": 2,
  "minutos": 8,
  "tema": "AI in the agency",
  "keyword": "claude code for marketing",
  "title": "Claude Code for Marketing: How I Run My Agency With It",
  "h1": "Claude Code for marketing: how I run my agency with it",
  "pregunta": "How do you use Claude Code for marketing at an agency?",
  "description": "How the system I use to run Worker is built: a history for every client, connectors to the ad accounts, skills, and the rules that keep Claude honest.",
  "intro": "I use Claude Code for marketing at Worker, the agency I founded, and I don't mean a chat that writes copy. It reads each client's history, checks the ad accounts, writes deliverables and logs what it did, so it has become the place I work from. I'll show you how it's built, and also the rules I had to give it so it doesn't make up numbers or make decisions that are mine.",
  "corto": [
    "Every client has a profile and a log of everything that was done, and Claude Code reads both before it answers.",
    "It's connected to the agency's tools, so it looks up the real data instead of guessing it.",
    "What the agency knows how to do is written down in skills, which are processes Claude follows on every request.",
    "A person still decides on money, ads and anything we send to a client."
  ],
  "faq": [
    ["What's the difference between Claude Code and the Claude chat?", "The chat answers with what you paste into the conversation. Claude Code works on folders and files on your computer, runs commands and connects to other tools, so it can read a client's full history before answering and you don't have to remember to tell it everything."],
    ["Is it safe to give it access to ad accounts?", "In my setup, connectors are read-only by default. To change anything it needs explicit authorization, and publishing ads or changing budgets needs my OK every time. The keys live outside the notes and Claude doesn't read them."],
    ["Does it work if I can't code?", "Yes, you can set up everything I describe here with plain-language requests. Knowing how to code helps you understand what happens behind the scenes, but the rules that matter most, like not making up metrics or asking before spending money, are written in plain language."],
    ["Does it replace the agency team?", "No. There are 5 of us at Worker. Claude takes the repetitive part, like finding data, drafting, counting characters and logging what was done, and the team decides what to recommend to each client."]
  ],
  "cta": {"titulo": "Build your own system with Claude", "texto": "The Build with AI Kit gives you a project with the rules, the checks and the memory of mistakes already set up, plus sales and design skills. USD 50, one-time payment.", "boton": "See the kit", "url": "/en/kit/?utm_source=blog&utm_medium=article&utm_campaign=claude-code-for-marketing", "segundo": {"boton": "Or book a 1:1 consulting session", "url": "/en/consulting/?utm_source=blog&utm_medium=article&utm_campaign=claude-code-for-marketing"}}
}
---
## Why I use Claude Code for marketing instead of the chat

[Claude Code](https://docs.claude.com/en/docs/claude-code/overview) is the version of Claude that works on folders and files. It reads documents, edits them, runs commands and connects to other tools. In the chat, Claude knows what you paste. Here it knows whatever is saved in the folder, and for an agency that makes a big difference.

Think of a client who writes in with a question. If you answer without their history, you'll give them the same answer you'd give anyone. With the history, Claude knows what we tested, what worked and what we promised them.

## Claude Code for marketing starts with one folder per client

Everything lives in a vault of notes in [Obsidian](https://obsidian.md/), which are plain text files. Each client has a profile with the business, the goals, the accounts and the rules that apply only to them. They also have a work log, where we record every action with its date: what changed, why, and what is still pending.

The first rule in Claude's instructions is that before giving an opinion about a client, it has to read their profile and their log. If it hasn't read them, it doesn't get to have an opinion. It sounds obvious, but it saves us from recommending something we already tested, or from contradicting what we agreed with the client the week before.

## Connectors: Claude checks, it doesn't guess

Claude Code connects to the tools we use every day:

| Need | Tool |
|---|---|
| Metrics, leads and alerts for every client | Worker Brain, the agency's own system |
| Ads | Meta Ads |
| Email and calendar | Gmail and Google Calendar |
| Client files | Google Drive |
| Clients and deals | The CRM |
| Stores | Shopify |
| Websites and databases | Vercel and Supabase |
| Anything without a direct connection | The browser |

The rule I care about most in the whole system comes with those connectors: **no number comes from memory**. If Claude didn't get a figure from a source it checked in that same session, it doesn't write it. The same goes for saying that something "doesn't exist" or "isn't set up". It has to verify it first, and if it can't, it says so.

## Skills: the agency's know-how in files

A skill is a process written down in a file: how to build a Meta ad copy deck, how to read a Search Console report, how to diagnose an account that stopped selling. Today there are more than 150.

On every request, an automatic check suggests which skills apply. Claude reads the right one, follows it and, when it delivers the work, tells me which one it used. So copy written on a Tuesday night follows the same rules as copy written by the best writer on the team. It sounds like the client, it doesn't use stock phrases, and the length of every field is counted with code, because counting characters by eye goes wrong.

## Two models depending on the task

For reading, searching and closed tasks I use Sonnet, which is fast and cheap. When the work needs judgment, like copy, proposals, strategy or a diagnosis, I switch to Opus. That way I pay for the expensive model only where the quality depends on it.

## What I don't delegate

Claude doesn't spend money. Changing a budget or turning on a campaign needs my explicit OK, change by change. It can upload ads, but it leaves them paused and the team decides when to turn them on. And it doesn't talk to clients: it writes the draft, and someone reviews anything that goes out.

We also keep the personal data of our clients' customers (names, phone numbers, emails) out of the notes and the replies.

I build software without writing code using this same system, and I explain how in [how to build an app with AI without coding](/en/blog/build-an-app-with-ai/). Its rules and checks come ready to use in the [Build with AI Kit](/en/kit/?utm_source=blog&utm_medium=article&utm_campaign=claude-code-for-marketing&utm_content=mention). The rest of the processes are on [the blog](/en/blog/).
