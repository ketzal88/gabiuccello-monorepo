---
{
  "slug": "what-is-vibe-coding",
  "par": "que-es-vibe-coding",
  "fecha": "2026-12-21", "modificado": "2026-12-30", "banner": "pedidos",
  "orden": 1,
  "minutos": 6,
  "tema": "Building with AI",
  "keyword": "vibe coding",
  "title": "What Is Vibe Coding? How to Start Without Knowing Code",
  "h1": "What is vibe coding? How to start without knowing how to code",
  "pregunta": "What is vibe coding?",
  "description": "What vibe coding is, where the term came from, how I do it with Claude, and the three rules I use so what I build doesn't break the first time it's used.",
  "intro": "Vibe coding is building software by telling an AI what you want in plain language and accepting the code it writes without reading it line by line. You judge it by whether it works. It's how I build almost everything today, with Claude, and I've learned where it tends to break. So besides explaining what it is and who came up with the name, I'll show you how I do it and the rules I gave Claude so that what I build holds up.",
  "corto": [
    "In vibe coding you describe what you want, the AI writes the code, and you check whether the result does what you asked.",
    "Andrej Karpathy coined the term in a post on February 2, 2025, and he was talking about weekend projects.",
    "It usually breaks because the AI calls something done without testing it, exposes a key or repeats an old mistake.",
    "You can prevent most of that with rules the AI follows on every request, written in plain language."
  ],
  "faq": [
    ["Is vibe coding the same as coding with AI?", "Not quite. A developer using AI reads every change before accepting it. With vibe coding you don't review the code. You check whether what was built does what you asked and, if it doesn't, you say so in your own words."],
    ["Do I need to know how to code to do vibe coding?", "No, but you do need to be able to explain what you want and who it's for. Knowing how to code helps you understand what's happening underneath, although the rules that prevent serious mistakes are written in plain language."],
    ["Is it good for real projects or only for experiments?", "Karpathy was talking about throwaway weekend projects. I use it for software people use every day, like this website, the app for my book and my agency's internal system, but with rules for testing, for keys and for remembering past mistakes."],
    ["Which tool should I use?", "I use Claude Code from the Claude desktop app, which requires a paid plan. You can do the same with ChatGPT through Codex, and both the requests and the rules carry over."]
  ],
  "cta": {"titulo": "Start vibe coding with the rules already set up", "texto": "The Build with AI Kit is the project I use to build with Claude: rules, checks and a memory of past mistakes, with a step-by-step guide. USD 50, one-time payment.", "boton": "See the kit", "url": "/en/kit/?utm_source=blog&utm_medium=article&utm_campaign=what-is-vibe-coding", "segundo": {"boton": "Or book a 1:1 consulting session", "url": "/en/consulting/?utm_source=blog&utm_medium=article&utm_campaign=what-is-vibe-coding"}}
}
---
## What vibe coding is, in one definition

Vibe coding is a way of building software where you describe what you want and an AI writes the code. You don't read that code or fix it by hand. You try what it built and, if something doesn't work, you say so in your own words.

A developer who uses AI as an assistant still reads every change before accepting it. With vibe coding the only review is using the thing: you press the button and either it does what it should or it doesn't. That's why people who have never written code can do it. If you can explain an idea, you can start building it.

## Where the term vibe coding came from

The term comes from AI researcher Andrej Karpathy, who used it in [a post on X on February 2, 2025](https://x.com/karpathy/status/1886192184808149383). He described how he was programming: he talked to the model by voice, accepted every change without reading the diffs and pasted error messages back without comment. When something wouldn't get fixed, he worked around it or asked for random changes until the problem went away.

In the same post there's a caveat that gets quoted much less. Karpathy said this was fine for "throwaway weekend projects," so he wasn't presenting it as the way to build something other people rely on every day.

I care about that caveat more than about the name, because I do build things people rely on. The idea is still the one he described, but the tools have changed since then, and now you can make what you build this way hold up.

## How I do vibe coding with Claude

Today I build almost everything with [Claude Code](https://code.claude.com/docs/en/overview), the version of Claude that works on your project's files, so it can read them, edit them, run commands and test what it did. You can use it from the Claude desktop app without opening a terminal. I always follow the same four steps.

### 1. A request written the way you'd explain it to a person

The app for my book started with this:

> An app for the book: 7 steps, goals and a 180-day log.

It's now live at [libro.gabiuccello.com](https://libro.gabiuccello.com) (the book is in Spanish). As you can see, the request only says what I wanted and what it was for. How to build it was Claude's problem.

### 2. The plan before the code

Before it writes anything, I ask it to tell me which screens it's going to make, what data it will store and where it will be published. If I change my mind at that point, it costs me one message. If I change it once everything is built, there goes the afternoon.

### 3. The test is part of the request

I always say how to check that the thing works. This is a real request from an online store:

> Show how much they save when they buy more units, and test that the cart charges that price.

### 4. Use it yourself first

Once it works, I use it for a few days before showing anyone. What I find in that week is what a user would have found on day one.

## Where vibe coding breaks

If you do it exactly as Karpathy described it, vibe coding fails in predictable places:

| Problem | What happens |
|---|---|
| "Done" without testing | The AI says it's finished and the button does nothing |
| Exposed keys | A password for one of your accounts ends up in the published code |
| Mistakes that come back | Something gets fixed and breaks again a week later, because nobody wrote down why it failed |
| Code nobody understands | The project grows until every change breaks something else |

You won't solve any of these by learning to code over a weekend. What does help is giving the AI rules that it always follows.

## The rules I give Claude

I worked as a senior JavaScript developer before founding Worker, a digital marketing agency in Argentina, so I could review every line Claude writes. I don't. I gave it rules instead, in plain language, and they apply to every request:

1. **Nothing is done without a test.** Claude has to show me what it built working, and if it can't test it, it has to tell me.
2. **Keys never go in the code or the chat.** Passwords and credentials live somewhere else, and before anything is published there's a check that none slipped in.
3. **Every fixed mistake goes into memory.** Claude reads that memory before working, so it doesn't repeat something we already fixed.

With those rules in place, Claude also stops when something doesn't add up. While it was loading promotions for an online store, it warned me, without my asking, that two discounts were stacking: up to 32% off in the worst case. We caught it before launch instead of finding out with the first sale.

Those rules are the core of how I build the agency's own systems, like Worker Brain. They come ready to use in the [Build with AI Kit](/en/kit/?utm_source=blog&utm_medium=article&utm_campaign=what-is-vibe-coding&utm_content=mention). If you want to do it yourself, the full step by step is in [how to build an app with AI without coding](/en/blog/build-an-app-with-ai/), and in [Claude Code for marketing](/en/blog/claude-code-for-marketing/) I explain how I run Worker with the same setup.

## What you need to start vibe coding

You need Claude on the Pro plan or higher, because the free plan doesn't include Claude Code (current plans are on [Claude's official pricing page](https://claude.com/pricing)), and the Claude desktop app, for Mac or Windows. Open a free GitHub account too. That's where the history of every change is kept, so you can go back if something breaks.

And start with something small. "An app to track my monthly expenses" is a good first project. "An Amazon clone" isn't.
