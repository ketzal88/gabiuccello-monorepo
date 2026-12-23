---
{
  "slug": "online-store-with-ai",
  "par": "tienda-online-con-claude",
  "fecha": "2026-12-22",
  "orden": 1,
  "minutos": 8,
  "tema": "0 to 100 series",
  "keyword": "online store with ai",
  "title": "How I Built an Online Store with AI (and Where It Stopped)",
  "h1": "How I built an online store with AI, and where it stopped",
  "description": "Name, catalog, pricing, brand, photos and store setup: what Claude did to build an online store from scratch, with the real numbers from the build.",
  "intro": "I set out to take an online store with AI from 0 to 100 sales: Básicos de Algodón (Cotton Basics), in Argentina. The rule is that Claude does everything that happens on a screen, and I put up the money, sign the legal paperwork, buy the stock and ship the orders. This is what it did before launch, step by step, with the numbers from the build.",
  "corto": [
    "Claude did the research, pricing, branding, photos, store setup and a custom app.",
    "I put up the money, signed the legal paperwork, bought the stock and handled shipping.",
    "The most useful part wasn't speed: it was flagging, on its own, that two discounts stacked, before that cost money.",
    "What it couldn't do was anything that needs a signature or an account in my name."
  ],
  "faq": [
    ["Can AI run an online store on its own?", "It can do almost all the screen work: research, design, product uploads, promotions and analysis. Anything that requires a signature, a bank account or a payment in your name you have to do yourself. And someone has to buy the stock and ship the orders."],
    ["Which platform is the store on?", "Tiendanube, an ecommerce platform widely used in Latin America. Claude set it up from the browser, the way a person would, and for what the platform didn't offer out of the box it built a custom app with a volume discount."],
    ["How long did the build take?", "The work in this article runs from November 10 to 22, 2026, according to the store's log. The brand and the store design took one afternoon; the custom app was what took the most rounds."],
    ["Where can I follow the series?", "On Instagram and YouTube, as @gabiuccello. Each episode shows one step with the real screen recording and the order counter, which comes straight from Tiendanube without rounding."]
  ],
  "cta": {"titulo": "Want to build your store the same way?", "texto": "In a 60-minute 1:1 session we go over your store or your idea and you leave with the setup and the first steps, in order.", "boton": "See the consulting session", "url": "/en/consulting/?utm_source=blog&utm_medium=article&utm_campaign=online-store-with-ai"}
}
---
## The rules for building an online store with AI

Before starting, I wrote down the rules, so the experiment would actually prove something:

1. **"100% Claude" has a definition.** Claude does everything that happens on a screen: research, pricing, design, setup, copy, ads and analysis. I put up the money, sign the legal paperwork, buy the stock and ship.
2. **The counter isn't rounded.** Orders come from Tiendanube as they are.
3. **Sales that come from the series itself are counted separately**, with a coupon or a tagged link. Otherwise, people who buy because they saw the video inflate the number, and the experiment stops proving that the store sells on its own.
4. **What goes wrong is shown too**, not just what goes right.

## The name: search data instead of ideas

I asked for a name and it didn't brainstorm: it brought search data. It compared three options by Google search volume. "Básicos de algodón" had 10 searches a month; the other two had zero. Then it checked that the domain was available. A name people already type into Google is traffic you don't have to pay for.

## The catalog: 384 products read in one go

The wholesaler has an API, which is a door that lets other systems read its catalog. Instead of going through products one by one, Claude wrote a program that downloaded all 384 products and their 963 images.

Along the way it found a problem I would have missed by hand: the supplier doesn't publish the fabric composition. In a store called "Cotton Basics", that detail can't be missing.

## Pricing: a spreadsheet that warns you before a discount loses money

Claude built a pricing spreadsheet with break-even ROAS, which is how much each dollar of advertising has to sell to avoid losing money, and the margin of every product at every discount level.

The best part happened during setup. Claude flagged on its own that the 15% bank transfer discount stacked on top of the volume discount: in the worst case, 32% off the list price. We ran that scenario across the 26 products in the catalog. The tightest one kept a 37.9% margin and none went negative, so the promotion stayed as it was. The difference is that the decision was made with the number in front of us, not after seeing the first sale at a loss.

## Brand, photos and setting up the online store with AI

- **Brand and store in one afternoon.** Color palette, logo, brand guide, home page and product page.
- **Photos without a photographer.** Claude wrote three prompts per product (flat lay, on a model and unboxing) to generate the photos with Gemini, with models whose faces aren't shown.
- **Setup from the browser.** With [Claude in Chrome](https://support.claude.com/en/articles/12012173-getting-started-with-claude-in-chrome), Claude went into the [Tiendanube](https://www.tiendanube.com/) admin and set up categories and promotions the way a person would.

## The app Tiendanube didn't have

I wanted a volume discount: more units, lower price per unit, visible in the cart. Tiendanube didn't do it the way I needed, so Claude built a custom app, connected to the [Tiendanube API](https://tiendanube.github.io/api-documentation/), and tested it in the real cart. It was the part that took the most rounds: from November 13 to 22.

## What Claude couldn't do

This part teaches more than the wins, because it shows the real limit:

| Blocker | Why |
|---|---|
| Activating the payment method | It requires the owner's details and signature |
| Transferring the store to my name | It's an account procedure, not something in the admin panel |
| Using one part of the Tiendanube API | It returned an error on the platform's side |

The pattern is clear: Claude gets stuck where a legal identity is required or where the platform fails. Everything else on screen, it did.

## What's next

The series continues live from launch, with the order counter in every video, on [Instagram](https://www.instagram.com/gabiuccello/) and [YouTube](https://www.youtube.com/@gabiuccello). If you're interested in the technical side, [how to build an app with AI without coding](/en/blog/build-an-app-with-ai/) has the step-by-step process. And [Claude Code for marketing](/en/blog/claude-code-for-marketing/) covers the system running behind it.
