---
name: Denis Šaško
description: A fifteen-year frontend career drawn as one elevation route on cool map paper, and printed as a CV from the same page.
colors:
  route: "#2a3bff"
  route-deep: "#1a27c9"
  marker: "#ff5b1f"
  ground: "#f2f3ee"
  ground-deep: "#e7e9e1"
  ink: "#111418"
  ink-soft: "#3a4039"
  muted: "#535a52"
  contour: "#9da396"
  hairline: "#c9ccc4"
  paper: "#ffffff"
typography:
  display:
    fontFamily: "Archivo Variable, Archivo, system-ui, sans-serif"
    fontSize: "clamp(2.75rem, 10vw, 6rem)"
    fontWeight: 860
    lineHeight: 0.92
    letterSpacing: "-0.015em"
    fontVariation: "'wdth' 68"
  contact-display:
    fontFamily: "Archivo Variable, Archivo, system-ui, sans-serif"
    fontSize: "clamp(1.625rem, 5.4vw, 3.75rem)"
    fontWeight: 820
    lineHeight: 1.05
    letterSpacing: "-0.01em"
    fontVariation: "'wdth' 70"
  headline:
    fontFamily: "Archivo Variable, Archivo, system-ui, sans-serif"
    fontSize: "clamp(1.75rem, 3.6vw, 2.5rem)"
    fontWeight: 800
    lineHeight: 1.02
    letterSpacing: "-0.01em"
    fontVariation: "'wdth' 72"
  project-link:
    fontFamily: "Archivo Variable, Archivo, system-ui, sans-serif"
    fontSize: "clamp(1.375rem, 2.4vw, 1.75rem)"
    fontWeight: 780
    lineHeight: 1.15
    fontVariation: "'wdth' 80"
  title:
    fontFamily: "Archivo Variable, Archivo, system-ui, sans-serif"
    fontSize: "clamp(1.25rem, 2.2vw, 1.5rem)"
    fontWeight: 750
    lineHeight: 1.2
    fontVariation: "'wdth' 88"
  body:
    fontFamily: "Archivo Variable, Archivo, system-ui, sans-serif"
    fontSize: "1.0625rem"
    fontWeight: 400
    lineHeight: 1.6
    fontVariation: "'wdth' 100"
  lead:
    fontFamily: "Archivo Variable, Archivo, system-ui, sans-serif"
    fontSize: "clamp(1.0625rem, 2vw, 1.375rem)"
    fontWeight: 400
    lineHeight: 1.35
    fontVariation: "'wdth' 92"
  label-years:
    fontFamily: "Archivo Variable, Archivo, system-ui, sans-serif"
    fontSize: "1rem"
    fontWeight: 700
    letterSpacing: "0.01em"
    fontFeature: "'tnum' 1, 'lnum' 1"
    fontVariation: "'wdth' 118"
  label:
    fontFamily: "Archivo Variable, Archivo, system-ui, sans-serif"
    fontSize: "0.9375rem"
    fontWeight: 650
    lineHeight: 1.6
    fontVariation: "'wdth' 92"
  alongside:
    fontFamily: "Archivo Variable, Archivo, system-ui, sans-serif"
    fontSize: "0.8125rem"
    fontWeight: 500
    letterSpacing: "0em"
    fontVariation: "'wdth' 100"
  route-label:
    fontFamily: "Archivo Variable, Archivo, system-ui, sans-serif"
    fontSize: "14px"
    fontWeight: 720
    fontFeature: "'tnum' 1, 'lnum' 1"
    fontVariation: "'wdth' 78"
rounded:
  focus: "2px"
  button: "3px"
  portrait-tight: "clamp(10px, 0.6rem + 1vw, 20px)"
  portrait-open: "clamp(18px, 0.75rem + 3vw, 48px)"
spacing:
  wrap: "1280px"
  gutter: "clamp(16px, 4vw, 48px)"
  section: "clamp(48px, 7vw, 104px)"
  jobs: "clamp(40px, 5vw, 56px)"
  rule-pad: "18px"
components:
  button-primary:
    backgroundColor: "{colors.route}"
    textColor: "{colors.paper}"
    typography: "{typography.label}"
    rounded: "{rounded.button}"
    padding: "0 22px"
    height: "48px"
  button-primary-hover:
    backgroundColor: "{colors.route-deep}"
    textColor: "{colors.paper}"
  button-quiet:
    textColor: "{colors.route}"
    typography: "{typography.label}"
    padding: "0 4px"
    height: "48px"
  button-quiet-hover:
    textColor: "{colors.route-deep}"
  link:
    textColor: "{colors.route}"
  link-hover:
    textColor: "{colors.route-deep}"
  section-heading:
    textColor: "{colors.ink}"
    typography: "{typography.headline}"
    padding: "18px 0 0"
  job-title:
    textColor: "{colors.ink}"
    typography: "{typography.title}"
  job-title-active:
    textColor: "{colors.route}"
  job-years:
    textColor: "{colors.muted}"
    typography: "{typography.label-years}"
  job-years-active:
    textColor: "{colors.route}"
  job-climb:
    textColor: "{colors.ink}"
    typography: "{typography.label-years}"
  project-link:
    textColor: "{colors.route}"
    typography: "{typography.project-link}"
  contact-mail:
    textColor: "{colors.route}"
    typography: "{typography.contact-display}"
  route-stop-label:
    textColor: "{colors.ink}"
    typography: "{typography.route-label}"
  route-stop-label-active:
    textColor: "{colors.route}"
  you-are-here:
    backgroundColor: "{colors.marker}"
    size: "14px"
---

# Design System: Denis Šaško

## Overview

**Creative North Star: "The Elevation Sheet"**

The page is a surveyor's sheet for one career. A cool, slightly green map-paper ground carries ink type and dotted contour hairlines, and a single ultramarine route climbs across it from 2010 to today. The height of the route is the count of technologies shipped in production, so each role reads as a named climb that builds on the one before. Everything else on the page (the masthead, the work list, the printed CV) is set in the same ink on the same paper, and hierarchy comes from Archivo's weight and width axes rather than from containers.

Density is editorial and calm: generous section spacing on screen, a tight two-column ledger in print. Nothing is boxed. Sections are separated by a single hairline rule above the title and body columns; the only filled shape on screen is the primary button. Ultramarine is the one active color and it means "this is the route, or you can press this." Orange appears once, at "you are here."

The system rejects the vertical dot timeline and the dark terminal developer portfolio. It is a light, printed-matter world: the screen and the A4 CV are the same document.

**Key Characteristics:**
- Map-paper ground, ink type, grey-green contour hairlines.
- One active hue (ultramarine) for the route, links, buttons and focus.
- One signal-orange marker, always ink-outlined, for "you are here."
- Archivo variable: condensed heavy for names and headings, expanded for years, tabular figures wherever numbers appear.
- No cards, no shadows, no tinted panels; hierarchy from weight, width, scale and ink.
- Print is a first-class rendering of the same page, not a separate design.

## Colors

A near-monochrome survey palette of greened greys on cool paper, with one saturated ultramarine and one signal-orange pin.

### Primary
- **Survey Ultramarine** (route): the career route line, every link, the primary button fill, the quiet button text, the active state of a climb and its linked highlight (the work entry's title and years), the focus ring, and the native `accent-color`. 5.9:1 on ground, so it carries text.
- **Deep Ultramarine** (route-deep): hover and pressed state for anything ultramarine; also the link color in print, where it reads darker on white paper.

### Secondary
- **Pin Orange** (marker): the "you are here" dot at today on the route, and text selection. Nothing else. It is the complement of Survey Ultramarine, so today reads apart from the route at a glance. It holds only 2.78:1 against the ground, so it never carries text itself: it is always outlined in ink (2px) or sits under ink text (5.95:1).

### Neutral
- **Map Paper** (ground): the page background and `theme-color`. Also the fill of hollow route nodes, so they punch out of the line.
- **Deep Map Paper** (ground-deep): the placeholder behind the portrait while it loads. Not used as a panel color.
- **Survey Ink** (ink): body text, the name, headings, the climb tag on each work entry, the chart baseline and year ticks, node outlines, the tenure band row (at 0.3 opacity), the rule above the route chart, and the outline around the orange marker.
- **Soft Ink** (ink-soft): secondary prose (the role line, company after "@", responsibilities, project descriptions), year labels on the route axis, and the parallel-track label.
- **Field Grey** (muted): metadata (job years at rest, places, captions, `dt` labels, stack items already on the route, the text after the climb tag, footer) and every text mark inside the chart that is not a year or a role: contour values, the rotated "technologies shipped" axis title and the "roles" row title. 6.4:1 on ground; the lightest grey allowed for text.
- **Contour Grey-Green** (contour): dotted leader lines from climb labels to their nodes, list dashes, and the scrollbar thumb. A line color, not a text color.
- **Hairline** (hairline): section rules, the dotted contour lines across the chart, the footer rule, and the `/` separators in stack lists.
- **Paper White** (paper): text on the primary button, and the page background in print.

### Named Rules
**The One Route Rule.** Ultramarine is reserved for the route, its linked highlight, and what can be pressed, followed or focused. If an element is not the route, not lit by the route, and not interactive, it is not ultramarine.

**The One Pin Rule.** Orange marks exactly one place: today. It is always ink-outlined; selection highlight is its only other use.

**The Text Floor Rule.** Text never goes lighter than Field Grey (muted). Contour and Hairline are for lines, ticks and separators only.

## Typography

**Display Font:** Archivo Variable (with Archivo, system-ui, sans-serif)
**Body Font:** Archivo Variable (same family)

**Character:** One family doing every job through its width axis. Names and headings are compressed and heavy like map titling; years are stretched wide like an axis scale; prose sits at normal width. All weights are off-grid variable values (650, 720, 750, 780, 800, 820, 860), chosen per role.

### Hierarchy
- **Display** (860, clamp 2.75rem to 6rem, line-height 0.92, width 68%): the name in the masthead only. Keeps 0.12em top padding so the háček on Š clears.
- **Contact display** (820, clamp 1.625rem to 3.75rem, line-height 1.05, width 70%, 3px underline): the email address in the closing section; the one display-scale link.
- **Headline** (800, clamp 1.75rem to 2.5rem, line-height 1.02, width 72%): section titles in the left column. The "byte/8" in-joke uses a 300-weight muted slash and a 0.45em superscript inside the headline.
- **Project link** (780, clamp 1.375rem to 1.75rem, line-height 1.15, width 80%, 2px underline): project names.
- **Title** (750, clamp 1.25rem to 1.5rem, line-height 1.2, width 88%): job titles; the company follows at 450 in Soft Ink after "@".
- **Body** (400, 1.0625rem, line-height 1.6, width 100%): prose, capped at 60ch.
- **Lead** (400, clamp 1.0625rem to 1.375rem, line-height 1.35, width 92%): the role-and-city line under the name.
- **Years label** (700, 1rem, letter-spacing 0.01em, width 118%, tabular): the years column of each job, and the "+2 → 25" climb tag (in ink, at the 0.875rem metadata size). Expanded width is reserved for years and route counts.
- **Label** (650, 0.9375rem, width 92%): `dt` terms, button text (at body size), new-to-stack technologies. Metadata and captions sit at 0.875 to 0.9375rem in Field Grey.
- **Alongside** (500, 0.8125rem, width 100%): the one-word note under a parallel role's years ("alongside"). The smallest screen step.
- **Route label** (720, 14 user units on the wide chart, width 78%, rotated -90°): role names above each climb. Axis years in the chart are 600 at width 110%; the axis and row titles are 600 at width 90% with 0.02em tracking.

### Named Rules
**The Width Axis Rule.** Condensed means name or heading; expanded means a year. Do not stretch body text or condense prose.

**The Tabular Rule.** Every number (years, counts, axis values) uses tabular lining figures (`.num` or the chart's own setting).

## Layout

A single centered column with a 1280px measure plus a fluid gutter (16px to 48px). The masthead is a grid of portrait, name, identity line and actions: on phones the name spans the full width above a portrait-and-role row with actions below; from 720px the portrait sits beside the name; from 1024px the actions move to a right-hand column aligned to the name's baseline region.

The route chart runs full measure directly under the masthead, opened by a 1px ink rule. It has three renditions: a 1200-unit wide profile (every year labelled) from 720px up, a 400-unit compact one (every fifth year) below 720px, and a shorter 1200-unit print profile used only on paper.

Sections below use a 12-column grid from 1024px: a sticky title in columns 1 to 4 and the body in 5 to 12, both opened by a 1px hairline with 18px padding above. Below 1024px the title and body stack and only the title keeps the rule. Section spacing is fluid (48px to 104px). Jobs are a two-column ledger from 720px (9.5rem years column, then content) with 40px to 56px between entries. Projects go two-up from 720px; languages three-up.

**Work rail.** From 1024px the sticky title column of Work experience carries a compact copy of the route (max 400px, 32px below the heading, no rule, no draw animation). It is decorative and hidden from assistive tech; it travels with the list so the linked highlight stays in view while reading.

Breakpoints are 720px and 1024px.

**Print.** `@page` margins 13mm 14mm 14mm, white paper, 9.2pt body at line-height 1.36. The masthead becomes portrait (25mm), identity, and a print-only contact column (E-mail, Phone, Born, Address, Office, GitHub, LinkedIn) at 8.4pt with muted terms and 600-weight values; personal details live only there. The print route rendition runs as a strip with no animation. Sections switch to a 33mm title column beside content, separated by 0.6pt hairlines, and titles never strand (`break-after: avoid`). Work flows on without a forced page break: a long job (22mm years column) may continue on the next page, but its title, place and description stay with what follows, and list items never split. Projects, facts, entries and languages stay whole. Project links print their URL after the name, and the footer stamps the generation date. The CV runs to three pages on A4 and Letter. `print-only` and `screen-only` classes gate content between the two.

### Named Rules
**The Same Document Rule.** Screen and print are one page with one set of tokens; print changes sizes, columns and gating, never the palette or the type family.

## Elevation & Depth

Flat. There are no shadows, no blurred layers and no tinted surfaces. Depth on the page is cartographic: the area under the route is filled with a fine horizontal ink hatch (1px lines every 5 units at 32% opacity), contour levels are dotted hairlines, and hollow nodes punch through the line in ground color. Interaction changes color and dash state, never elevation.

### Named Rules
**The Flat Sheet Rule.** Depth is drawn (hatch, contour, rule), never cast. No `box-shadow`.

## Shapes

Square and ruled. Corners are effectively sharp: 3px on buttons and 2px on the focus ring, with one exception: the portrait is leaf-shaped, tight top-left/bottom-right corners and open top-right/bottom-left ones that grow with the viewport (about 13/22px on phones, 20/48px on desktop, 2.5/5mm in print). Separation comes from horizontal 1px rules (ink above the chart, hairline above sections and the footer). Round shapes exist only as data marks: route nodes (r 3.5), the parallel-track start node, and the orange "you are here" dot (r 7). The portrait is a square crop in greyscale (contrast 1.06) that turns to color on masthead hover. List items use a short 10px contour dash instead of bullets; stack lists separate items with a hairline `/`.

## Components

### Buttons
Plain, confident, and only two of them.
- **Shape:** nearly square corners (3px), 48px minimum height.
- **Primary:** Survey Ultramarine fill, Paper White text at 650, 0 22px padding. Used once, for "Email me."
- **Hover / Focus:** fill deepens to Deep Ultramarine over 160ms on the house ease-out; pressed nudges down 1px; focus is the global 2px ultramarine ring at 3px offset.
- **Quiet:** no fill, ultramarine text with an inline stroked SVG icon (18px); underlines on hover. Used for "Print CV." In the closing section the same action appears as an underlined text button styled as a link.

### Links
- **Style:** ultramarine with a 1px underline at 45% route opacity, offset 0.22em; hover goes to Deep Ultramarine with a solid underline. Display-scale links (email, project names) thicken the underline to 3px and 2px.

### Section heading
- Condensed heavy headline in the left column, sticky at 24px from 1024px, with a hairline rule and 18px padding above both it and its body.

### Work entry
- Two-column ledger row: expanded tabular years in Field Grey, then title, "@ company", place, description, a dashed responsibility list and a slash-separated stack line. Technologies this role added to the route are set in Survey Ink at 650; the rest stay Field Grey. A parallel role carries "alongside" under its years.
- **Climb tag:** a screen-only line reads the entry back onto the route: "+2 → 25" in ink at 700, width 118%, tabular, then "technologies shipped · new here: …" in Field Grey. No icon.
- **Active:** when its climb on the route is hovered or focused (or the entry is the URL target), the title and the years turn ultramarine over 200ms.

### Route Profile (signature)
- **Construction:** dotted hairline contours every 5 technologies with Field Grey values at left, under a rotated "technologies shipped" axis title; ink baseline with year ticks (longer every fifth year); a 3px ultramarine step line with round joins that ramps up half a year at each role start, over an ink-hatched area; role names rotated vertically above each climb, joined by dotted contour leaders to hollow nodes on the slope; a tenure band row under the axis in a single ink value at 0.3 opacity, labelled "roles"; the parallel studio as a dashed ink track with a hollow start node; the orange "you are here" dot with a dotted ink stem, positioned at the visitor's actual today.
- **Interaction:** hovering or focusing a climb (or its band or track) highlights its work entry, and hovering a work entry highlights its climb, including the copy on the work rail. Active state turns label, leader, node and band ultramarine; the leader goes solid.
- **Motion:** on load the main route draws itself once along its length (2.2s, house ease-out, 150ms delay). Disabled under reduced motion, on the work-rail copy, and in print.

## Do's and Don'ts

### Do:
- **Do** keep ultramarine (#2a3bff) for the route, its linked highlight and interactive elements only, with Deep Ultramarine (#1a27c9) for their hover state.
- **Do** outline the orange marker (#ff5b1f) in 2px ink wherever it appears.
- **Do** separate sections with a single 1px hairline (#c9ccc4) above the title and body, never with a container.
- **Do** set years in Archivo at width 118% with tabular lining figures, and names and headings condensed (68% to 88%) and heavy (750 to 860).
- **Do** keep text at Field Grey (#535a52) or darker.
- **Do** use the house ease-out (cubic-bezier(0.16, 1, 0.3, 1)) at 160ms for state changes, and turn every motion off under `prefers-reduced-motion`.
- **Do** design every new section for print too: give it a print column layout, a page-break decision that never strands a heading, and visible URLs for external links.

### Don't:
- **Don't** put content in cards, tinted panels or bordered boxes; the only filled shape is the primary button.
- **Don't** add shadows or glows.
- **Don't** introduce a second accent hue, and don't use the orange for anything but "you are here" and selection.
- **Don't** set text in Contour (#9da396) or Hairline (#c9ccc4).
- **Don't** draw the career as a vertical dot timeline or restyle the page as a dark terminal portfolio.
- **Don't** add a second typeface; Archivo's weight and width axes carry the hierarchy.
