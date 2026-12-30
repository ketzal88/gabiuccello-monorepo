---
{
  "slug": "online-store-with-ai",
  "par": "tienda-online-con-claude",
  "fecha": "2026-12-22", "banner": "lati",
  "orden": 1,
  "minutos": 8,
  "tema": "0 to 100 series",
  "keyword": "online store with ai",
  "title": "How I Built an Online Store with AI (and Where It Stopped)",
  "h1": "How I built an online store with AI, and where it stopped",
  "pregunta": "What does AI do and what does a person do when building an online store?",
  "description": "Name, catalog, pricing, brand, photos and store setup: what Claude did to build an online store from scratch, with the real numbers from the build.",
  "intro": "I set out to take an online store with AI from 0 to 100 sales. It's called Básicos de Algodón (Cotton Basics) and it's in Argentina. The deal is that Claude does everything that happens on a screen, while I put up the money, sign the legal paperwork, buy the stock and ship the orders. This is what it did before launch, with the numbers from the build, and also the places where it got stuck and I had to step in.",
  "corto": [
    "Claude did the research, pricing, branding, photos and store setup, and it even built a custom app.",
    "I put up the money, signed the legal paperwork, bought the stock and handled shipping.",
    "What helped me most was a warning I hadn't asked for: two discounts were stacking, and we saw it before it cost money.",
    "It got stuck on anything that needs a signature or an account in my name."
  ],
  "faq": [
    ["Can AI run an online store on its own?", "It can do almost all the screen work, like research, design, product uploads, promotions and analysis. But if something requires a signature, a bank account or a payment in your name, you have to do it yourself. And someone has to buy the stock and ship the orders."],
    ["Which platform is the store on?", "Tiendanube, an ecommerce platform widely used in Latin America. Claude set it up from the browser, the way a person would, and when the platform didn't have the volume discount I wanted, it built a custom app for it."],
    ["How long did the build take?", "The work in this article runs from November 10 to 22, 2026, according to the store's log. The brand and the store design took one afternoon, and the custom app was what took the most rounds."],
    ["Where can I follow the series?", "On Instagram and YouTube, as @gabiuccello. In each episode I show one step with the real screen recording, and the order counter, which comes straight from Tiendanube without rounding."]
  ],
  "cta": {"titulo": "Want to build your store the same way?", "texto": "The Build with AI Kit has the rules and checks I use to build with Claude, plus sales and design skills. You install it yourself with a step-by-step guide. USD 50, one-time payment.", "boton": "See the kit", "url": "/en/kit/?utm_source=blog&utm_medium=article&utm_campaign=online-store-with-ai", "segundo": {"boton": "Or book a 1:1 consulting session", "url": "/en/consulting/?utm_source=blog&utm_medium=article&utm_campaign=online-store-with-ai"}}
}
---
## The rules for building an online store with AI

At Worker, the digital marketing agency I founded, we work on other people's stores. This one is mine, and before starting I wrote down some rules so the experiment would actually prove something:

1. **"100% Claude" has a definition.** Claude does everything that happens on a screen: research, pricing, design, setup, copy, ads and analysis. I put up the money, sign the legal paperwork, buy the stock and ship.
2. **The counter isn't rounded.** Orders come from Tiendanube as they are.
3. **Sales that come from the series itself are counted separately**, with a coupon or a tagged link. If someone buys because they saw the video, that sale doesn't prove the store can sell on its own.
4. **What goes wrong is shown too.**

## The name: search data instead of ideas

I asked Claude for a name and, instead of a list of ideas, it came back with search data. It had compared three options by Google search volume: "Básicos de algodón" had 10 searches a month and the other two had zero. Then it checked that the domain was available. If people already type your name into Google, that's traffic you don't have to pay for.

## The catalog: 384 products read in one go

The wholesaler has an API, which is a door that lets other systems read its catalog. So instead of going through the products one by one, Claude wrote a program that downloaded all 384 of them, with their 963 images.

Along the way it found a problem I would have missed by hand, which is that the supplier doesn't publish the fabric composition. If your store is called "Cotton Basics", you can't leave that out.

## Pricing: a spreadsheet that warns you before a discount loses money

Claude built a pricing spreadsheet with the margin of every product at every discount level. It also has the break-even ROAS, which is how much each dollar of advertising has to sell so you don't lose money.

While it was setting that up, it warned me that the 15% bank transfer discount stacked on top of the volume discount. In the worst case, a customer could get 32% off the list price. I hadn't asked it to check that. We ran that scenario across the 26 products in the catalog, and since the tightest one kept a 37.9% margin and none went negative, we left the promotion as it was. But we decided it looking at the number, before opening, and not after a first sale at a loss.

## Brand, photos and setting up the online store with AI

The brand and the store took one afternoon, and that includes the color palette, the logo, the brand guide, the home page and the product page.

For the photos there was no photographer. Claude wrote three prompts per product (flat lay, on a model and unboxing) and we generated them with Gemini, using models whose faces aren't shown.

Then it had to set everything up in the [Tiendanube](https://www.tiendanube.com/) admin. With [Claude in Chrome](https://support.claude.com/en/articles/12012173-getting-started-with-claude-in-chrome), it went in through the browser and created the categories and promotions the way a person would.

## The app Tiendanube didn't have

I wanted a volume discount, where the price per unit goes down as you buy more and you can see it in the cart. Tiendanube didn't do it the way I needed, so Claude built a custom app, connected it to the [Tiendanube API](https://tiendanube.github.io/api-documentation/) and tested it in the real cart. It took more rounds than anything else in the build: from November 13 to 22.

## What Claude couldn't do

If you're thinking of doing something similar, look at this table before you start:

| Blocker | Why |
|---|---|
| Activating the payment method | It requires the owner's details and signature |
| Transferring the store to my name | It's an account procedure, not something in the admin panel |
| Using one part of the Tiendanube API | It returned an error on the platform's side |

Two of the three need a person with a name and a signature, and the other was a failure on the platform's side. The rest of the work on screen, Claude did.

## What's next

The series continues live from launch, with the order counter in every video, on [Instagram](https://www.instagram.com/gabiuccello/) and [YouTube](https://www.youtube.com/@gabiuccello). If you're curious about the technical side, the process is in [how to build an app with AI without coding](/en/blog/build-an-app-with-ai/), and in [Claude Code for marketing](/en/blog/claude-code-for-marketing/) I explain the system running behind it.
