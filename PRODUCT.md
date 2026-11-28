# Product

<!-- impeccable:product-schema 1 -->

## Platform

web

## Users
Two audiences, weighted equally:
- Recruiters and hiring managers evaluating Denis for senior or lead frontend roles. They skim the site, then print or save it as a PDF CV and pass it along.
- Small businesses and individuals considering Denis (through Fenom ltd.) to build their web presence.
Peers and former colleagues also drop by.

## Product Purpose
A personal one-pager for Denis Šaško, a Software Engineer (Frontend) from Zagreb, Croatia. On screen it tells who he is and how he got here. In print it is his production-ready CV: printing the page (or saving it as PDF) is the main way the CV gets made and shared. Success means a visitor understands his trajectory in seconds and the printed output can be sent to an employer without editing.

## Positioning
A career since 2010 that builds on itself: web developer at small studios (2010), then senior frontend roles, then tech lead at Productive.io, and now Software Engineer at Super Technologies on player generosity, with his own studio Fenom running alongside since 2017. He started in design and still works in design tools, and he tinkers with servers, networks and 3D printing. The career timeline is the main story; the designer roots and tinkering add to it.

## Operating Context
- Visitors arrive from LinkedIn, GitHub, job applications and client referrals.
- Print/PDF is the main use: the page must paginate cleanly on A4/Letter, keep link URLs visible, and stamp the generation date.
- Static Astro site deployed to GitHub Pages (dsasko.github.io). Rybbit analytics (self-hosted, rybbit.nnx.duckdns.org) loads in production only.

## Capabilities and Constraints
- Single page: `src/pages/index.astro`, layout in `src/layouts/BaseLayout.astro`, SCSS in `src/styles/`.
- Print stylesheet must keep producing the CV; `print-only` / `screen-only` / `pg-break` behaviour is part of the product.
- Personal details (date and place of birth, residential address, mobile phone) appear only in print, not on the public screen layout. Email shows in both.
- Copy is factual CV content; do not invent roles, metrics or claims.

## Brand Commitments
- Name: Denis Šaško. Handle: dsasko.
- Existing in-joke: the "A byte/8 about me" heading (byte vs. bit). Keep it.
- Profile photo at `public/img/shifter.jpg`.

## Evidence on Hand
- Full work history 2010 to present, education, certifications, languages and tech stack (all in `src/pages/index.astro`).
- Latest projects with live URLs: Superbet.rs, Productive.io, Franck.eu, Bik-travel.com.
- No testimonials, metrics or case studies exist; do not fabricate them.

## Product Principles
1. The printed CV is a first-class output, not an afterthought.
2. Show the trajectory: each role reads as a step on one path.
3. Facts over claims: dates, companies, stacks and links do the persuading.
4. Fast and accessible, the way a frontend engineer's own site should be.
