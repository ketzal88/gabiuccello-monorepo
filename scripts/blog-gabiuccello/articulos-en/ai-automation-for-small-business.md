---
{
  "slug": "ai-automation-for-small-business",
  "par": "automatizacion-con-ia-para-pymes",
  "fecha": "2027-02-02",
  "orden": 1,
  "minutos": 7,
  "tema": "AI in business",
  "keyword": "ai automation for small business",
  "title": "AI Automation for Small Business: What to Automate First",
  "h1": "AI automation for small business: what to automate first",
  "description": "How to pick what to automate with AI in a small business: frequency, time and risk, real cases from my agency, tools, what it costs and the common mistakes.",
  "intro": "AI automation for small business works best when you start with tasks that repeat often, take real time and don't break anything if they go wrong. Anything that touches money or talks to customers comes later, with a person reviewing it. Here is how I decide what to automate at Worker, the Argentine marketing agency I founded, with real examples, the tools I use and the mistakes I see most.",
  "corto": [
    "Rank your tasks by frequency, time and risk before you pick a tool.",
    "Start with repetitive, low-risk work: pulling data, building reports, loading catalogs.",
    "Anything that moves money or talks to a customer gets automated with a brake and a human review.",
    "The cost people underestimate isn't the subscription: it's the time spent explaining and reviewing."
  ],
  "faq": [
    ["Where do I start if I've never automated anything?", "With a task your team does several times a week, that takes real time and doesn't touch money or customers. Pulling data from several platforms into one report is usually a good first automation: if it fails, nothing breaks."],
    ["Do I need to know how to code?", "No. Claude Code writes the program from a plain-language request and tests it. Knowing how to code helps when you review, but what matters most is explaining the process well and writing down when the automation should stop and ask."],
    ["Is AI automation worth it for a very small team?", "Yes, often more than for a large company. In a small team every repetitive hour comes out of someone who also sells, answers customers or buys stock. One well-chosen automation shows up within the week."],
    ["What shouldn't I automate?", "Anything that moves money without review, talks to customers without anyone reading it first, or handles personal data without clear rules. Those tasks can have AI inside, but a person has the final say."]
  ],
  "cta": {"titulo": "Not sure what to automate first?", "texto": "In a 60-minute 1:1 session we list the tasks that eat your team's week and you leave with the first one to automate and how to do it.", "boton": "See the consulting session", "url": "/en/consulting/?utm_source=blog&utm_medium=article&utm_campaign=ai-automation-for-small-business"}
}
---
## What AI automation for small business actually means

Automation used to mean fixed rules: if this happens, do that. AI adds something rules never had. It reads text, understands a request written the way you'd say it to a person, and decides the next step within limits you set.

The practical difference is who writes the automation. You used to need a developer for every rule. Now you explain the process to [Claude Code](https://docs.claude.com/en/docs/claude-code/overview), and it writes the program, tests it and leaves it running. I started out as a JavaScript developer and still use that to review the work, but most of what I describe here was built from plain-language requests.

## How to choose: frequency, time and risk

Before you open any tool, list the tasks your team does in a week and write three things next to each one:

- **Frequency:** how many times a week it happens.
- **Time:** how long it takes each time.
- **Risk:** what happens if it goes wrong. Do you lose money? Does a customer get the wrong message? Is data exposed?

Frequency times time tells you how many hours go there. Risk tells you how to automate, not whether to.

| Type of task | Frequency and time | Risk | How I automate it |
|---|---|---|---|
| Pulling data from several platforms | High | Low | Fully, no one in the loop |
| Loading products or promotions | High | Medium | With a check before publishing |
| Drafting replies to customers | High | High | AI drafts, a person sends |
| Changing ad budgets | Medium | High | I don't: it asks for an OK every time |

Start with the first row. A frequent, low-risk task gives you hours back in the first week, and if it fails, nothing breaks.

## Four AI automation for small business examples I use every day

### Reports and alerts with Worker Brain

At Worker we built Worker Brain, the agency's own system. It brings 45 client accounts into one place: eight integrations in a daily snapshot, alerts per channel, digests in Slack and an AI analyst over each client's data. That work used to mean opening one platform after another. Now the team starts the day reading what changed and where.

### A 384-product catalog read through an API

For Básicos de Algodón, my experiment store, the wholesaler had an API: a door that lets other systems read its catalog. Claude wrote a program that downloaded all 384 products and their 963 images at once, instead of going through them one by one. Along the way it noticed that the supplier didn't publish fabric composition, which a store selling cotton basics can't leave out. The full story is in [how I built an online store with AI](/en/blog/online-store-with-ai/).

### Loading the store from the browser

Not everything has an API, and sometimes the API fails. The store runs on Tiendanube, a Latin American ecommerce platform similar to Shopify. With [Claude in Chrome](https://support.claude.com/en/articles/12012173-getting-started-with-claude-in-chrome), Claude went into the store admin and set up categories and promotions the way a person would. Before loading one promotion it stopped and flagged that two discounts stacked: in the worst case, 32% off the list price. That kind of brake belongs in any automation that touches prices.

### Orders over WhatsApp with Hacé tu pedido

Hacé tu pedido ("place your order") is an engine we built at Worker. It shows each business's catalog and hands over the order already written as a WhatsApp message, with a ticket printed at the counter. Adding a new business is adding one row. The customer builds the order alone and the shop gets the full message, with nobody retyping anything. It sits on top of WhatsApp's official [click to chat](https://faq.whatsapp.com/5913398998672934) links.

## Tools to get started

- **Claude chat:** to map out a process, write instructions and draft text.
- **Claude Code:** to have AI write programs that connect to your platforms and keep running.
- **Claude in Chrome:** for work that can only be done inside a platform's admin.
- **Your platform's API:** [Shopify](https://shopify.dev/docs/api/admin-graphql) and [Tiendanube](https://tiendanube.github.io/api-documentation/) both publish theirs.

If your platform has an API, use it. An automation built on an API is more stable than one that clicks through a browser, because it doesn't depend on someone moving a button.

## What AI automation for small business costs

The cost has three parts:

1. **The AI subscription.** As of December 2026, Claude Pro costs USD 20 a month billed monthly and includes Claude Code and Claude in Chrome, according to [Claude's pricing page](https://claude.com/pricing).
2. **Where your automation runs.** Hosting, a database or your platform's plan. It depends on the project, so check each provider's plans before you start.
3. **Your time.** Explaining the process, testing and reviewing the output for the first few weeks. It's the most underestimated cost, and an automation nobody reviewed isn't finished.

## Common mistakes

- **Starting with the flashy part.** A chatbot on your website looks good, but if your team loses hours building reports, that's where the money is.
- **Automating money without a brake.** Prices, budgets and payments need a person who approves. At Worker, changing an ad budget needs an explicit OK, change by change.
- **Letting AI fill in data it doesn't have.** If a number doesn't come from a source it checked, it doesn't get written. That rule is written into our system's instructions.
- **Not writing the process down.** If nobody knows what the automation does, nobody can fix it the day it fails. Ask the AI to document what it does, with which data and what to check.
- **Automating a broken process.** If your team does the task three different ways today, agree on one first.

The full system I use to run the agency, with its rules and connectors, is in [Claude Code for marketing](/en/blog/claude-code-for-marketing/).
