---
title: I built a Chrome extension that audits Shopify storefronts — 466 installs, 3 weekly users, and what that taught me
tags: showdev, chromeextension, shopify, buildinpublic
---

Auditing a Shopify storefront by hand is slow, invisible work. Which pixels are actually firing? Which apps are installed — and which ones were uninstalled but left scripts behind? What does the catalog look like, price-wise? Every freelancer or agency doing client or competitor research repeats the same archaeology in DevTools.

So I built ShopPulse, a Chrome extension that answers those questions in one click, entirely locally in the browser.

## How it works

Click the icon on any Shopify store tab and it reports:

- Store overview: permanent myshopify.com domain, active theme, currency, country, Shopify Plus signals
- 12 advertising/analytics pixels with their public IDs (Meta, TikTok, GA4, GTM, Pinterest, Snapchat, Clarity, Klaviyo, Triple Whale, Northbeam, Elevar, Postscript)
- 20+ installed apps by category (reviews, subscriptions, upsells, loyalty, SMS, support)
- Catalog and pricing summary from the store's public product feed
- CSV/JSON export of the public catalog; the Pro tier adds Markdown competitor audit briefs

## The privacy decision that costs me data

The extension only runs when you click it, only on the current tab, with minimal permissions. No analytics, no account, no remote code, nothing leaves the browser.

That is the right call for a tool that inspects other people's stores — but it means I have almost no telemetry. I don't know who uses it, how often, or where they drop off. The Chrome Web Store dashboard is basically my only instrument.

## The numbers, honestly

- 466 installs in the last 30 days
- 3 weekly active users
- 0 reviews
- $0 revenue so far (Pro is $15/month or $120/year)

Installs are not users. That gap — 466 vs. 3 — is the whole lesson so far: being listed in a store is not distribution, and a tool nobody opens twice might as well not exist.

## What I'm testing now

Instead of building more features, I'm spending the next weeks purely on distribution:

- Offering free storefront audits to 5 stores in Shopify's official community, in exchange for honest feedback
- Answering questions in that community without pitching — being useful first
- Fixing the store listing copy and landing page SEO so search can actually find it
- Listing in directories and writing posts like this one, with real numbers

## My question for you

If you've shipped a browser extension or a niche dev tool: how did you get your first 10 real, returning users? Not installs — people who came back. I'd genuinely like to hear what worked and what was a waste of time.

---

*Disclosure: I'm the maker of ShopPulse. This post was drafted with AI assistance and edited by me.*
