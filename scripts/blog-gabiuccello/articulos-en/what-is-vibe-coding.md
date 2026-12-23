---
{
  "slug": "what-is-vibe-coding",
  "par": "que-es-vibe-coding",
  "fecha": "2027-01-05",
  "orden": 1,
  "minutos": 6,
  "tema": "Building with AI",
  "keyword": "vibe coding",
  "title": "What Is Vibe Coding? How to Start Without Knowing Code",
  "h1": "What is vibe coding? How to start without knowing how to code",
  "description": "What vibe coding is, where the term came from, how I do it with Claude, and the three rules I use so what I build doesn't break the first time it's used.",
  "intro": "Vibe coding is building software by telling an AI what you want in plain language and accepting the code it writes without reading it line by line. What matters is whether the result works, not how it's written. Here is where the term came from, how I do it with Claude, and the rules I gave it so what I build holds up.",
  "corto": [
    "Vibe coding means describing what you want and letting the AI write the code, judging the result instead of the lines.",
    "Andrej Karpathy coined the term in a post on February 2, 2025, and framed it for weekend projects.",
    "It breaks in predictable places: calling things done without testing, exposing keys, and repeating mistakes.",
    "Those problems are fixed with rules the AI follows on every request, not by learning to code."
  ],
  "faq": [
    ["Is vibe coding the same as coding with AI?", "Not quite. A developer using AI reads every change before accepting it. With vibe coding you don't review the code: you check whether what was built does what you asked and, if it doesn't, you say so in your own words."],
    ["Do I need to know how to code to do vibe coding?", "No. You need to be able to explain what you want and who it's for. Coding knowledge helps you understand what's happening underneath, but the rules that prevent serious mistakes are written in plain language."],
    ["Is it good for real projects or only for experiments?", "Karpathy framed it for throwaway weekend projects. With rules for testing, keys and a memory of past mistakes, I use it for software people use every day: this website, the app for my book and my agency's internal system."],
    ["Which tool should I use?", "I use Claude Code from the Claude desktop app, which requires a paid plan. You can do the same with ChatGPT through Codex; the requests and the rules are the same."]
  ],
  "cta": {"titulo": "Want to try vibe coding with rules?", "texto": "In a 60-minute 1:1 session we go over what you want to build and you leave with how I would start it with Claude, rules included.", "boton": "See the consulting session", "url": "/en/consulting/?utm_source=blog&utm_medium=article&utm_campaign=what-is-vibe-coding"}
}
---
## What vibe coding is, in one definition

Vibe coding is a way of building software where you describe what you want and an AI writes the code. You don't read it or fix it by hand: you check whether it works and, if it doesn't, you say so in your own words.

The difference from coding with AI assistance is who does the review. A developer using AI reads every change before accepting it. With vibe coding, the result is the test: the button does what it should, or it doesn't.

That's why it opened the door to people who have never written code. If you can explain an idea, you can start building it.

## Where the term vibe coding came from

The term was put into circulation by AI researcher Andrej Karpathy in [a post on X on February 2, 2025](https://x.com/karpathy/status/1886192184808149383). He described a new way of programming: talking to the model by voice, accepting every change without reading the diffs, pasting error messages back without comment and, when something wouldn't get fixed, working around it or asking for random changes until the problem went away.

The same post carried a caveat that gets quoted much less: Karpathy said this was fine for "throwaway weekend projects." He wasn't presenting it as the way to build something other people rely on every day.

That caveat is the part I care about most. What has changed since then isn't the idea. It's the tooling that lets things built this way hold up.

## How I do vibe coding with Claude

Today I build almost everything with [Claude Code](https://code.claude.com/docs/en/overview), the version of Claude that works on your project's files: it reads them, edits them, runs commands and tests what it did. You can use it from the Claude desktop app without opening a terminal. The process has four steps.

### 1. A request written the way you'd explain it to a person

The app for my book started with this:

> An app for the book: 7 steps, goals and a 180-day log.

It's now live at [libro.gabiuccello.com](https://libro.gabiuccello.com) (the book is in Spanish). The request says what and for whom. Claude works out the how.

### 2. The plan before the code

Before it writes anything, I ask it to tell me what it's going to do: which screens, what data it stores, where it gets published. Fixing an idea in the plan costs one message. Fixing it once everything is built costs an afternoon.

### 3. The test is part of the request

Every request says how to check that it works. A real example from an online store:

> Show how much they save when they buy more units, and test that the cart charges that price.

### 4. Use it yourself first

Once it works, I use it for a few days before showing anyone. What I find in a week is what a user would find on day one.

## Where vibe coding breaks

Done by the book, vibe coding fails in predictable places:

| Problem | What happens |
|---|---|
| "Done" without testing | The AI says it's finished and the button does nothing |
| Exposed keys | A password for one of your accounts ends up in the published code |
| Mistakes that come back | Something gets fixed and breaks again a week later, because nobody wrote down why it failed |
| Code nobody understands | The project grows until every change breaks something else |

None of these is solved by learning to code over a weekend. They're solved with rules the AI always follows.

## The rules I give Claude

I worked as a senior JavaScript developer before founding Worker, a digital marketing agency in Argentina, and I still don't review every line Claude writes. What I do is give it rules, written in plain language, that apply to every request:

1. **Nothing is done without a test.** Claude has to show what it built working. If it can't test it, it says so.
2. **Keys never go in the code or the chat.** Passwords and credentials live separately, and before anything is published there's a check that none slipped in.
3. **Every fixed mistake goes into memory.** Claude reads it before working, so it doesn't repeat a mistake that was already fixed.

With those rules, Claude also stops when something doesn't add up. While loading promotions for an online store, it flagged on its own that two discounts were stacking: up to 32% off in the worst case. We caught it before launch, not with the first sale.

Those three rules are the core of the framework I use to build the agency's own systems, like Worker Brain. The full step by step is in [how to build an app with AI without coding](/en/blog/build-an-app-with-ai/), and how I use the same setup to run Worker is in [Claude Code for marketing](/en/blog/claude-code-for-marketing/).

## What you need to start vibe coding

- **Claude on the Pro plan or higher.** Claude Code isn't included in the free plan. Current plans are on [Claude's official pricing page](https://claude.com/pricing).
- **The Claude desktop app**, for Mac or Windows.
- **A free GitHub account**, to keep the history of every change and roll back if something breaks.
- **A small idea.** "An app to track my monthly expenses" works. "An Amazon clone" doesn't.
