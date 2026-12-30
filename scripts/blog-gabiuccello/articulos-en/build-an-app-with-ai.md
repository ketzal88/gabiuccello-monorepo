---
{
  "slug": "build-an-app-with-ai",
  "par": "crear-app-con-claude-sin-saber-programar",
  "fecha": "2026-12-22", "modificado": "2026-12-30", "banner": "pedidos",
  "orden": 3,
  "minutos": 7,
  "tema": "Building with AI",
  "keyword": "build an app with ai",
  "title": "How to Build an App with AI Without Coding (Using Claude)",
  "h1": "How to build an app with AI without coding",
  "pregunta": "How do you build an app with AI without coding?",
  "description": "What you need, how to ask Claude for things and where it breaks. The process I use to build apps, websites and automations without writing code.",
  "intro": "Yes, you can build an app with AI without knowing how to code. I do it with Claude. You install the Claude app and describe what you want, and Claude writes the code, tests it and publishes it. Your part is knowing what problem the app solves, who it's for and how you'll tell if it works. This is the process I use every day, including the places where it tends to go wrong.",
  "corto": [
    "You need Claude on the Pro plan or higher, a free GitHub account and a Mac or Windows computer.",
    "You don't write code. You describe what you want the way you would explain it to a person.",
    "Claude codes well, but it can tell you something is done without having tested it, so ask for the test every time.",
    "Start with a small app that you will use yourself first."
  ],
  "faq": [
    ["Do I need to know how to code to build an app with AI?", "No. You describe what you want in plain language and Claude writes the code. But you do need a clear problem to solve, and the habit of checking the result like a user would: click every button, enter real data and confirm it does what you asked."],
    ["What do I need to get started?", "Claude on the Pro plan or higher, the Claude desktop app, a free GitHub account to store the code and a Mac or Windows computer. With that you can build and publish a first app."],
    ["Can I do this with ChatGPT?", "Yes, with Codex, ChatGPT's tool for building software. The requests and the rules are the same. I use Claude because the checks I set up run automatically there, while with Codex I have to trigger some of them by hand."],
    ["How long does it take to have something working?", "It depends on the size. The brand guide, home page and product page of an online store took me one afternoon. An app with users, payments and data takes more rounds of testing and fixing."]
  ],
  "cta": {"titulo": "Build with AI Kit: the system I use to build with Claude", "texto": "It's a project you install yourself, with the rules, the checks and the memory of mistakes from this article already set up. USD 50, one-time payment.", "boton": "See the kit", "url": "/en/kit/?utm_source=blog&utm_medium=article&utm_campaign=build-an-app-with-ai", "segundo": {"boton": "Or book a 1:1 consulting session", "url": "/en/consulting/?utm_source=blog&utm_medium=article&utm_campaign=build-an-app-with-ai"}}
}
---
## What you need to build an app with AI

You need Claude on the Pro plan or higher (current plans and prices are on the [official Claude pricing page](https://claude.com/pricing)) and the Claude desktop app, for Mac or Windows, which you download from [claude.ai/download](https://claude.ai/download). You work from there without opening a terminal.

You also need a free GitHub account, because that's where your app's code and the history of every change are stored. If something breaks, you go back to the previous version. GitHub has an [official guide to creating an account](https://docs.github.com/en/get-started/start-your-journey/creating-an-account-on-github).

And you need an idea, better if it's small. "An app to track my monthly expenses" works better than "an app like Amazon".

The tool that writes the code is [Claude Code](https://docs.claude.com/en/docs/claude-code/overview), which comes inside the desktop app. It reads your project files, changes them, runs tests and shows you the result.

## Step by step: build an app with AI from scratch

### 1. Write the request the way you would explain it to a person

You don't need technical vocabulary. The request that started the app for my book was this:

> An app for the book: 7 steps, goals and a 180-day log.

That app is live today at [libro.gabiuccello.com](https://libro.gabiuccello.com). I said what I wanted and what it was for, and I left the how to Claude.

### 2. Ask for the plan before it builds anything

Before it writes a single line, ask Claude which screens it's going to make, what data it will store and where it will publish the app. If you're going to change your mind, do it now, while it costs one message. Once the app is built, the same change can cost you an afternoon.

### 3. Have it test before showing you

An app can look finished and not work at all, so in every request I include how to test it. This one is from an online store:

> Show how much they save if they buy more units, and test that the cart charges that price.

Claude added the discount, went to the real checkout to test it and showed me the result.

### 4. Publish it and use it yourself first

Once it works, Claude publishes it and gives you a link. Use it for a few days before showing it to anyone, because the bugs you find in a week are the ones your users would find on day one.

## Where it breaks (and how I prevent it)

I've seen the same three problems come up, and I solved them by giving Claude rules, which you can do without knowing how to code:

| Problem | What happens | The rule that prevents it |
|---|---|---|
| Calls something done without testing | It says "done" and the button does nothing | Nothing is done without a test that shows it working |
| Exposes keys | A password for one of your accounts ends up in published code | Keys never go in the code or in the chat |
| Repeats mistakes | It fixes something and breaks it again a week later | Every fixed mistake is written into a memory it reads before working |

With rules like these, Claude also warns you when something doesn't add up. While it was setting up the promotions for an online store, it told me that the bank transfer discount stacked on top of the volume discount, up to 32% off in the worst case. Thanks to that we ran the numbers for the whole catalog before opening, instead of finding out with the first sale.

You can write those rules yourself or start with mine: they come ready to use in the [Build with AI Kit](/en/kit/?utm_source=blog&utm_medium=article&utm_campaign=build-an-app-with-ai&utm_content=mention), along with the checks and the memory of mistakes.

## What you can build

I built all of this by asking Claude:

| Type | Real example |
|---|---|
| Website | This site, gabiuccello.com |
| App | The app for my book, with goals and a 180-day log |
| Automation | Setting up an online store on Tiendanube from the browser |
| Internal software | Worker Brain, the system my agency uses for metrics, alerts and reports |

They're very different in size, but I made them all the same way: I asked in plain language, read the plan, had it tested and published it.

## Claude or ChatGPT for building

Both work. With ChatGPT you build from Codex, and you can use the same requests and rules. I stay with Claude because there the checks run on their own, so it tests before delivering, blocks keys and reads its past mistakes without me having to ask. And choosing one for building doesn't tie you down, because your app can use ChatGPT, Gemini or any model you want inside it.

I also founded a marketing agency, Worker, and I run it with this same tool. If you want to see what that looks like day to day, I wrote about it in [Claude Code for marketing and how I run my agency with it](/en/blog/claude-code-for-marketing/). The rest of the processes are on [the blog](/en/blog/).
