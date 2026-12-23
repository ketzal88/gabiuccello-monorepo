---
{
  "slug": "claude-code-for-marketing",
  "par": "claude-code-agencia-de-marketing",
  "fecha": "2026-12-22",
  "orden": 2,
  "minutos": 8,
  "tema": "AI in the agency",
  "keyword": "claude code for marketing",
  "title": "Claude Code for Marketing: How I Run My Agency With It",
  "h1": "Claude Code for marketing: how I run my agency with it",
  "description": "How the system I use to run Worker is built: a history for every client, connectors to the ad accounts, skills, and the rules that keep Claude honest.",
  "intro": "At Worker, the agency I founded, I use Claude Code for marketing operations, not as a chat that writes copy. It's where I work from: it reads each client's history, checks the ad accounts, writes deliverables and logs what it did. Here is how it's built and the rules I gave it so it doesn't make up numbers or decide for me.",
  "corto": [
    "Claude Code works on files: every client has a profile and a log of everything that was done.",
    "It connects to the agency's tools to check real data instead of guessing it.",
    "The agency's know-how lives in skills: written processes Claude applies to every request.",
    "Money, ads and client messages still go through a person."
  ],
  "faq": [
    ["What's the difference between Claude Code and the Claude chat?", "The chat answers with what you paste into the conversation. Claude Code works on folders and files on your computer, runs commands and connects to other tools. That's why it can read a client's full history before answering, instead of depending on what you remember to tell it."],
    ["Is it safe to give it access to ad accounts?", "In my setup, connectors are read-only by default. Changing anything requires explicit authorization, and publishing ads or changing budgets needs my OK every time. Keys live outside the notes and Claude doesn't read them."],
    ["Does it work if I can't code?", "Yes. Everything I describe is set up with plain-language requests. Knowing how to code helps you understand what happens behind the scenes, but the important rules, like not making up metrics or asking before spending money, are written in plain language."],
    ["Does it replace the agency team?", "No. Worker has more than 20 people. Claude takes the repetitive part: finding data, drafting, counting characters, logging what was done. The judgment about what to recommend to a client stays with the team."]
  ],
  "cta": {"titulo": "Want to set up something like this in your business?", "texto": "In a 60-minute 1:1 session we look at what your team does today and you leave knowing which processes to move to Claude first.", "boton": "See the consulting session", "url": "/en/consulting/?utm_source=blog&utm_medium=article&utm_campaign=claude-code-for-marketing"}
}
---
## Why I use Claude Code for marketing instead of the chat

[Claude Code](https://docs.claude.com/en/docs/claude-code/overview) is the version of Claude that works on folders and files. It reads documents, edits them, runs commands and connects to other tools. The difference from the chat is working memory: in the chat, Claude knows what you paste; in Claude Code, it knows what is saved in the folder.

In an agency, that changes everything. A reply to a client without their history is a generic reply. With the history, Claude knows what was tested, what worked and what was promised.

## Claude Code for marketing starts with one folder per client

Everything starts in a vault of notes in [Obsidian](https://obsidian.md/), which are plain text files. Each client has two core files:

- **A profile** with the business, goals, accounts and that client's specific rules.
- **A work log**, where every action is recorded with a date: what changed, why and what is still pending.

Rule number one is written into Claude's instructions: before giving an opinion about a client, read their profile and their log. Without that, no opinion. It sounds obvious, but it prevents most agency mistakes: recommending something that was already tested, or contradicting what was agreed the week before.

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

The rule that comes with the connectors is the most important in the whole system: **no number comes from memory**. If a figure doesn't come from a source Claude checked in that same session, it doesn't get written. And before saying something "doesn't exist" or "isn't set up", it verifies. If it can't, it says so.

## Skills: the agency's know-how in files

A skill is a written process: how to build a Meta ad copy deck, how to read a Search Console report, how to diagnose an account that stopped selling. Today there are more than 150.

On every request, an automatic check suggests which skills apply. Claude reads the right one and follows it. When it delivers, it names the skill it used. That way, copy written on a Tuesday night follows the same rules as copy written by the best writer on the team: every field length counted with code, not by eye, no stock phrases, in the client's own voice.

## Two models depending on the task

Not every request needs the same level of reasoning. For reading, searching and closed tasks I use Sonnet, which is fast and cheap. For work that needs judgment (copy, proposals, strategy, diagnosis) I switch to Opus. Picking the model per task lowers the cost without lowering quality where it matters.

## What I don't delegate

There are three things Claude doesn't do without a person:

1. **Spending money.** Changing a budget or turning on a campaign needs my explicit OK, change by change.
2. **Publishing ads.** Claude can upload them paused; turning them on is the team's decision.
3. **Talking to clients.** Claude writes drafts. Anything that goes out is reviewed by someone.

On top of that, no personal data from our clients' customers (names, phone numbers, emails) goes into the notes or the replies.

This is the same system I use to build software without writing code. I explain it in [how to build an app with AI without coding](/en/blog/build-an-app-with-ai/). The rest of the processes are on [the blog](/en/blog/).
