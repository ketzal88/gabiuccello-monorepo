---
{
  "slug": "build-an-app-with-ai",
  "par": "crear-app-con-claude-sin-saber-programar",
  "fecha": "2026-12-22",
  "orden": 3,
  "minutos": 7,
  "tema": "Building with AI",
  "keyword": "build an app with ai",
  "title": "How to Build an App with AI Without Coding (Using Claude)",
  "h1": "How to build an app with AI without coding",
  "description": "What you need, how to ask Claude for things and where it breaks. The process I use to build apps, websites and automations without writing code.",
  "intro": "Yes, you can build an app with AI without knowing how to code. I do it with Claude: you install the Claude app, describe what you want the app to do, and Claude writes the code, tests it and publishes it. What you bring is judgment: what problem it solves, who it is for and how you can tell it works. This guide is the process I use every day.",
  "corto": [
    "You need Claude on the Pro plan or higher, a free GitHub account and a Mac or Windows computer.",
    "You don't write code: you describe what you want the way you would explain it to a person.",
    "The risk isn't that Claude can't code. It's that it calls something done without testing it.",
    "Start with a small app that you will use yourself first."
  ],
  "faq": [
    ["Do I need to know how to code to build an app with AI?", "No. You describe what you want in plain language and Claude writes the code. What you do need is a clear problem to solve and the habit of checking the result like a user would: click every button, enter real data and confirm it does what you asked."],
    ["What do I need to get started?", "Claude on the Pro plan or higher, the Claude desktop app, a free GitHub account to store the code and a Mac or Windows computer. That is enough to build and publish a first app."],
    ["Can I do this with ChatGPT?", "Yes, with Codex, ChatGPT's tool for building software. The requests and the rules are the same. I use Claude because the checks I set up run automatically there, while with Codex some of them have to be triggered by hand."],
    ["How long does it take to have something working?", "It depends on the size. The brand guide, home page and product page of an online store took me one afternoon. An app with users, payments and data takes more rounds of testing and fixing."]
  ],
  "cta": {"titulo": "Want to build your own app with AI?", "texto": "In a 60-minute 1:1 session we go over what you want to build and you leave with the setup, the tools and the order of the first steps.", "boton": "See the consulting session", "url": "/en/consulting/?utm_source=blog&utm_medium=article&utm_campaign=build-an-app-with-ai"}
}
---
## What you need to build an app with AI

The list is short, and most of it is free or you already have it:

- **Claude on the Pro plan or higher.** Current plans and prices are on the [official Claude pricing page](https://claude.com/pricing).
- **The Claude desktop app**, for Mac or Windows. Download it from [claude.ai/download](https://claude.ai/download). You work from there without opening a terminal.
- **A free GitHub account.** It's where your app's code and the history of every change are stored. If something breaks, you go back to the previous version. GitHub has an [official guide to creating an account](https://docs.github.com/en/get-started/start-your-journey/creating-an-account-on-github).
- **A small, concrete idea.** "An app to track my monthly expenses" works better than "an app like Amazon".

The tool that writes and tests the code is [Claude Code](https://docs.claude.com/en/docs/claude-code/overview). It reads your project files, changes them, runs tests and shows you the result.

## Step by step: build an app with AI from scratch

### 1. Write the request the way you would explain it to a person

You don't need technical vocabulary. The request that started the app for my book was this:

> An app for the book: 7 steps, goals and a 180-day log.

That app is live today at [libro.gabiuccello.com](https://libro.gabiuccello.com). What matters in the request is the what and the who, not the how.

### 2. Ask for the plan before it builds anything

Before it writes a single line, ask Claude to tell you what it is going to do: which screens, what data it stores, where it gets published. It's the cheapest moment to change your mind. Changing an idea in the plan costs one message; changing it once the app is built costs an afternoon.

### 3. Have it test before showing you

This is the step that separates an app that works from one that only looks like it works. In every request, include how to test it. A real example from an online store:

> Show how much they save if they buy more units, and test that the cart charges that price.

Claude didn't just add the discount: it tested it in the real checkout and showed me the result.

### 4. Publish it and use it yourself first

Once it works, Claude publishes it and gives you a link. Use it for a few days before showing it to anyone. The bugs you find in a week are the ones your users would find on day one.

## Where it breaks (and how I prevent it)

Claude codes well. Problems show up in three places, and all three are solved with rules, not with coding skills:

| Problem | What happens | The rule that prevents it |
|---|---|---|
| Calls something done without testing | It says "done" and the button does nothing | Nothing is done without a test that shows it working |
| Exposes keys | A password for one of your accounts ends up in published code | Keys never go in the code or in the chat |
| Repeats mistakes | It fixes something and breaks it again a week later | Every fixed mistake is written into a memory it reads before working |

With rules like these, Claude also flags things that don't add up. While setting up the promotions for an online store, it pointed out on its own that the bank transfer discount stacked on top of the volume discount: up to 32% off in the worst case. With that warning we ran the numbers for the whole catalog before opening, instead of finding out with the first sale.

## What you can build

I built all of this by asking Claude:

| Type | Real example |
|---|---|
| Website | This site, gabiuccello.com |
| App | The app for my book, with goals and a 180-day log |
| Automation | Setting up an online store on Tiendanube from the browser |
| Internal software | Worker Brain, the system my agency uses for metrics, alerts and reports |

The pattern repeats: a request in plain language, a plan, a test and a release. Only the size changes.

## Claude or ChatGPT for building

Both work. With ChatGPT you build from Codex, and the requests and rules are the same. I use Claude because the checks run on their own there: testing before delivery, blocking keys and the memory of past mistakes. Whatever you build can later use ChatGPT, Gemini or any model you want inside it.

If you want to see how I use Claude day to day in an agency, I wrote about [Claude Code for marketing and how I run my agency with it](/en/blog/claude-code-for-marketing/). The rest of the processes are on [the blog](/en/blog/).
