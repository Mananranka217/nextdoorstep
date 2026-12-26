# Nextdoorstep

A property business in Bengaluru that helped people buy, sell and rent homes, with AI agents doing much of the daily work. I co-founded it, and this repo is its website.

**[Visit nextdoorstep.in](https://nextdoorstep.in)** · **[Read the proptech thesis](https://nextdoorstep.in/blogs/proptech-thesis/)**

![Nextdoorstep home page: buy, sell and rent, done properly](docs/home.jpg)

## Why we built it

People looking for a home hear from many agents a day, and whoever replies late loses them. Resale was harder still: the bank, the lawyer, the buyer and the seller each worked separately, and nobody owned the whole deal.

So we did two things. AI agents replied first, and one team owned each resale deal until the keys changed hands.

## What happened in thirteen months

| | Result |
|---|---|
| Deals closed | 60-plus, mostly rentals |
| Revenue | Over ₹30 lakh |
| Time to close a resale home | From over 100 days to under 60 |
| First reply to a new lead | Under 1 minute, by an AI agent |
| Leads who booked a visit | From 15% to 25% with the AI agent |

The AI agents ran alongside this site. Their code is not in this repo.

## What's on the site

**Nexus** is our service for resale buyers. It covers legal checks, loan help, registration and the ownership transfer, with one team in charge.

![Nexus page](docs/nexus.jpg)

**Home loan calculator.** It shows the monthly EMI, where the money goes each year, how much extra payments save, and how two bank offers compare.

![Home loan calculator](docs/loan.jpg)

**Proptech thesis.** My research on how Indian property moved from local brokers to portals to tech-led firms, with predictions to 2030.

![Proptech thesis](docs/thesis.jpg)

There are also pages for [owners](https://nextdoorstep.in/owners/), [tenants and buyers](https://nextdoorstep.in/tenants-buyers/), [pricing](https://nextdoorstep.in/pricing/) and [questions](https://nextdoorstep.in/faq/).

## Run it yourself

```bash
npm install
npm run dev      # opens on http://localhost:3000
npm run build    # writes the finished site to out/
```

The enquiry form sends to our live sheet. Set `NEXT_PUBLIC_SHEET_URL` to your own before you test it.

| Folder | What's inside |
|---|---|
| `app/` | One folder per page |
| `components/` | The sections each page is made of |
| `content/` | Prices, areas, questions and contact details |
| `public/blogs/proptech-thesis/` | The thesis, as a single page |

Every push to `main` puts the site live through GitHub Actions.

## Who made it

Manan Ranka, co-founder. [Portfolio](https://mananranka217.github.io/) · [LinkedIn](https://www.linkedin.com/in/mananranka/)
