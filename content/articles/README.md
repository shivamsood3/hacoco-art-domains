# How to add an article

Each file in this folder is one article on investwithhacoco.com. This file is ignored.

1. Make a new file here. Its name becomes the address, so `buying-land-near-jewar.md` appears at
   `/market-intelligence/buying-land-near-jewar`. Use small letters, numbers and hyphens. Do not
   rename a file once it is live, because Google knows its address.
2. Paste the block below, fill it in, and write underneath.
3. Save it to the `main` branch. The site rebuilds and the article appears in the list, the
   sitemap and llms.txt on its own. If something is missing, the build stops, names the file and
   says what to fix. The live site is not affected.

```
---
title: Buying land near Jewar airport
description: One or two sentences for Google and for the list of articles. About 150 characters.
date: 2027-01-15
topic: Land
image: /images/articles/jewar.jpg
imageAlt: What the picture shows, in a few words
keywords:
  - Jewar land
summary:
  - The first thing a reader should take away.
  - The second.
checklist:
  - A question the buyer should be able to answer.
related:
  - /markets/jewar-yeida-land
---

The opening paragraph.

## A heading

Normal text, with **bold words** and [a link](/contact).

- A list
- Of points

![What the picture shows](/images/articles/road.jpg)
```

Needed: `title`, `description`, `date`, `topic`. Everything else can be left out.

- `topic` is one of: Land, Delhi, Goa, Dubai, New projects, Planning.
- `updated: 2027-03-01` shows that an article was revised.
- `draft: true` keeps an article off the site.
- Pictures go in `public/images/articles`. Use your own photos or ones you have the right to use,
  at least 1600 pixels wide, taken in the place the article is about.
