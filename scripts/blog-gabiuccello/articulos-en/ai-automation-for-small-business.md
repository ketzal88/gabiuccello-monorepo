---
{
  "slug": "ai-automation-for-small-business",
  "par": "automatizacion-con-ia-para-pymes",
  "fecha": "2027-01-18",
  "orden": 1,
  "minutos": 7,
  "tema": "AI in business",
  "keyword": "ai automation for small business",
  "title": "AI Automation for Small Business: What to Automate First",
  "h1": "AI automation for small business: what to automate first",
  "pregunta": "What should a small business automate first with AI?",
  "description": "How to pick what to automate with AI in a small business: frequency, time and risk, real cases from my agency, tools, what it costs and the common mistakes.",
  "intro": "If you're looking into AI automation for small business, start with something your team does over and over, that takes real time and that doesn't break anything if it goes wrong. Leave whatever touches money or talks to customers for later, and keep a person reviewing it. That's how I decide what to automate at Worker, the marketing agency I founded in Argentina, and below I tell you what we've automated so far, with which tools, and the mistakes I see most.",
  "corto": [
    "Before you pick a tool, look at how often each task happens, how long it takes and what happens if it goes wrong.",
    "Pulling data, building reports and loading catalogs are good places to start, because they repeat a lot and little can go wrong.",
    "If it moves money or talks to a customer, the automation has to stop and wait for a person.",
    "People look at the subscription price and underestimate the time it takes to explain the process and review the output."
  ],
  "faq": [
    ["Where do I start if I've never automated anything?", "Pick a task your team does several times a week, that takes real time and has nothing to do with money or customers. Pulling data from several platforms into one report is usually a good first one, because if it fails you just do it by hand that day."],
    ["Do I need to know how to code?", "No. You ask Claude Code in plain language and it writes the program and tests it. Knowing how to code helps when you review, but it matters more that you explain the process well and write down when the automation should stop and ask."],
    ["Is AI automation worth it for a very small team?", "Yes, and often more than in a large company, because in a small team the person doing the repetitive work is the same one who sells, answers customers or buys stock. If you choose the task well, you notice it within the week."],
    ["What shouldn't I automate?", "I wouldn't let anything move money without review, message customers without someone reading it first, or handle personal data without clear rules. AI can help inside those tasks, but a person has the final say."]
  ],
  "cta": {"titulo": "Not sure what to automate first?", "texto": "Tell me which tasks eat your team's week. In a 60-minute 1:1 session we list them, pick the first one to automate, and you leave knowing how to do it.", "boton": "See the consulting session", "url": "/en/consulting/?utm_source=blog&utm_medium=article&utm_campaign=ai-automation-for-small-business"}
}
---
## What AI automation for small business actually means

Automation used to mean fixed rules: if this happens, do that. With AI, the program can also read a text, understand a request written the way you'd say it to a person, and decide the next step within the limits you set.

For a small business, what changes most is who builds it. You used to need a developer for every rule. Now you explain the process to [Claude Code](https://docs.claude.com/en/docs/claude-code/overview), and it writes the program, tests it and leaves it running. I worked as a JavaScript developer for years and I still use that when I review the work, but most of what I describe here came out of requests in plain language.

## How to choose: frequency, time and risk

Before you open any tool, write down the tasks your team does in a week. Next to each one, put how many times it happens and how long it takes, because multiplying those two tells you where the hours are going.

Then write what happens if it goes wrong. Maybe you lose money, or a customer gets the wrong message, or someone's data ends up exposed. A risky task can still be automated, but that answer tells you how much of it to leave in a person's hands. This is how it looks at the agency:

| Type of task | Frequency and time | Risk | How I automate it |
|---|---|---|---|
| Pulling data from several platforms | High | Low | Fully, no one in the loop |
| Loading products or promotions | High | Medium | With a check before publishing |
| Drafting replies to customers | High | High | AI drafts, a person sends |
| Changing ad budgets | Medium | High | I don't: it asks for an OK every time |

Start with something like the first row. You get hours back in the first week, and if it fails one day, nothing breaks.

## Four AI automation for small business examples I use every day

### Reports and alerts with Worker Brain

We manage a lot of accounts, and checking them used to mean opening one platform after another. So we built our own system, Worker Brain, which has 45 client accounts in one place. Every day it pulls the data from eight integrations, raises alerts per channel and sends summaries to Slack, and there's an AI analyst that works on each client's data. Now the team starts the day reading what changed and where.

### A 384-product catalog read through an API

For Básicos de Algodón, the store I use to experiment, the wholesaler had an API, which is a door that lets other systems read its catalog. Claude wrote a program that downloaded all 384 products and their 963 images in one go, so nobody had to go through them one by one. While doing it, it noticed that the supplier didn't publish the fabric composition, and a store that sells cotton basics can't leave that out. The whole story is in [how I built an online store with AI](/en/blog/online-store-with-ai/).

### Loading the store from the browser

Some platforms don't have an API, and sometimes the one they have fails. The store runs on Tiendanube, a Latin American platform similar to Shopify, and there I used [Claude in Chrome](https://support.claude.com/en/articles/12012173-getting-started-with-claude-in-chrome). Claude went into the store admin and set up categories and promotions the way a person would. Before loading one of the promotions it stopped to tell me that two discounts stacked and that, in the worst case, a customer would get 32% off the list price. If you automate anything that touches prices, make sure it stops like that.

### Orders over WhatsApp with Hacé tu pedido

Hacé tu pedido ("place your order") is an ordering engine we built at Worker. The customer goes through the business's catalog and builds the order alone, and the shop gets it already written as a WhatsApp message, with a ticket printed at the counter. Nobody retypes anything. It works on top of WhatsApp's official [click to chat](https://faq.whatsapp.com/5913398998672934) links, and when a new business joins we only have to add a row with its data.

## Tools to get started

I'd start in the regular Claude chat, which is enough to map out a process, write the instructions and draft text. When you want a program that connects to your platforms and keeps running, you move to Claude Code. And for the things that can only be done inside a platform's admin, there's Claude in Chrome.

Check whether your platform has an API too. [Shopify](https://shopify.dev/docs/api/admin-graphql) and [Tiendanube](https://tiendanube.github.io/api-documentation/) both publish theirs. If there is one, use it, because an automation that clicks through a browser depends on nobody moving a button.

## What AI automation for small business costs

First there's the AI subscription. As of December 2026, Claude Pro costs USD 20 a month billed monthly and includes Claude Code and Claude in Chrome, according to [Claude's pricing page](https://claude.com/pricing).

Then the automation has to run somewhere, and that can mean hosting, a database or a different plan on your platform. It depends on the project, so check each provider's plans before you start.

And then there's your time, which is the part almost everyone underestimates. You have to explain the process, test it and review what comes out during the first few weeks. Until someone has done that review, I don't consider an automation finished.

## Common mistakes

One is starting with the flashy part. A chatbot on your website looks good, but if your team loses hours building reports, the money is in the reports.

Another is automating money and leaving nobody to approve. Prices, budgets and payments need a person, and at Worker changing an ad budget needs an explicit OK, change by change. Something similar happens with data. AI will fill in a number it doesn't have if you let it, so our system's instructions say that if a number doesn't come from a source it checked, it doesn't get written.

It's also common to automate a process that was already broken. If your team does the same task three different ways, agree on one first. And ask the AI to document what the automation does, which data it uses and what to check, because the day it fails someone has to be able to fix it.

If you want to see the rules and connectors I use to run the agency, they're in [Claude Code for marketing](/en/blog/claude-code-for-marketing/).
