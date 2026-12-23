# Gilnova Properties: Design Package (v1)

> **Revisions on 2026-12-22 (these override the sections below):**
> - Font: **Outfit** for everything (headings, body, labels). Cinzel, Instrument Sans and IBM Plex Mono are gone. Labels are Outfit, uppercase and spaced, in the action green. The logo shows as an image (mark plus wordmark) in the header and footer.
> - The site-plan frames (lines and corner pillars around photos, the hero and the footer) and the corner ticks on listing cards are **removed**. Section 4's signature no longer applies.
> - The "turn the key" section (6.3) is **removed**. The stories section now closes with: "Most of it comes down to paying before you know. We help you check first, with land searches and ownership verification before any money moves."
> - Footer rebuilt on the Regalia layout: light background, logo plus short description, then Explore, Services and Contact columns, and a bottom bar with the copyright and an "I'm interested" button.
> - Contact: phone and WhatsApp 050 387 7111, email gilnovaproperties@gmail.com.

Written before the build as its plan: the design decisions and the v1 copy for every section.
It lives outside the deploy folder (`site/`), so it is never uploaded.

Approach:
- **Motion:** GSAP + ScrollTrigger as the animation system and Lenis as the only smooth-scroll engine. Icons are the Solar set through Iconify.
- **Layout:** a search-led marketplace home (search in the hero, featured listings, trust, a call to action for owners), with designed empty states, 44px touch targets and 4.5:1 text contrast.
- **Honest content:** no invented stats, testimonials, awards or partner logos, and every decorative layer has to earn its place.
- **Feel:** spring-shaped easing, a velocity-aware swipe in the photo gallery, and reduced motion kept as simple fades.
- **Photos:** free-licence Unsplash stand-ins for the sample listings until the client sends real ones (credits in `CREDITS.md`).

---

## 1. The brand premise

**Know before you pay.**

In Ghana anyone can show you a house. The hard part is knowing who to believe: viewing fees for a look at a gate, two years of rent demanded up front, plots sold to two buyers. Every one of those stories starts with paying before you know. Gilnova's whole site teaches and sells one idea: see it properly, know who owns it, check the papers, get it in writing, then pay. The interactive moment performs it (four checks turn the key), and the closing CTA asks for the first step (tell us what you need).

## 2. The palette as CSS tokens

Sampled from the client's green logo (ink #083317, highlights #456B37, paper #FFFAF5). Committed monochrome: deep green ink on survey-paper cream, one action green. Cream is a common choice, so it has to come from somewhere real: here it is the client's own logo world (green Roman capitals on cream), with Ghana-specific listing data and a non-template layout around it.

```css
:root{
  --canvas:#F5F0E6;      /* survey-paper cream, tinted from the logo paper toward green, never pure white */
  --paper:#FBF8F1;       /* cards and raised surfaces */
  --panel:#ECE5D6;       /* recessed bands */
  --ink:#0B2A16;         /* logo ink, headings and body */
  --ink-2:#465747;       /* secondary text, 6.8:1 on canvas */
  --ink-3:#586758;       /* small labels and placeholders, 5.3:1 on canvas, 4.8:1 on panel */
  --line:rgba(11,42,22,.14);   /* hairlines */
  --line-strong:#7B8C7B;       /* interactive borders, 3.1:1 */
  --accent:#1F5A2A;      /* CTA, focus, rare emphasis, 7.2:1 as text */
  --accent-hover:#174A21;
  --accent-muted:#9DB09A;      /* plan lines and pillars at whisper level */
  --deep:#0B2A16;        /* dark sections */
  --on-deep:#F3EEE3;
  --on-deep-2:#B7C4B3;   /* 8.5:1 on deep */
}
```

## 3. The type trio

- **Display:** Cinzel 500/600/700. Roman inscriptional capitals, the same family of letter as the GILNOVA wordmark. Lowercase renders as small caps, so sentence-case headlines read like the logo.
- **Body:** Instrument Sans 400/500/600. Quiet, modern, good figures for prices.
- **Mono:** IBM Plex Mono 500. Listing references, plan labels, small facts.

## 4. The signature element: the site plan

In Ghana, land and houses change hands on a **site plan**: a drawn boundary with numbered corner pillars. The site borrows that drawing. Thin plan lines with square pillars at the corners frame the hero, the listing photos and the "how it works" path, and they draw themselves as they arrive. Without it the page becomes generic photo cards; with it, every frame says "this has been measured and checked", which is the premise.

## 5. Hero (v1 static, film slot ready)

Static image hero (all devices in v1). A scroll-scrubbed hero film is planned for a later version, once the client approves it.

- Kicker: "Real estate sales & rentals · Ghana"
- Headline: "Know before you pay."
- Subline: "Homes, apartments, land and offices to buy or rent. We help you find the right place, see every room and sign knowing exactly what you're paying for."
- Search: Buy / Rent, Where, Type, Budget, "Search"
- Link: "Not sure yet? Tell us what you need"

Proposed hero film concepts (not made yet):
1. **From plan to keys (recommended):** a site-plan drawing on paper; the camera pushes into it and the lines rise into a real home at golden hour; it settles on an open front door. Captions: "Know before you pay." / "See every room." / "Then the keys are yours."
2. **Accra at dusk:** a slow aerial glide over the city that descends into a quiet gated street and settles on a lit home.
3. **The walk-through:** gate opens, a slow walk through the living room to the balcony at sunset; rests on the view.

## 6. Below the fold, in order (copy verbatim)

### 6.1 On the market (featured listings)
- Kicker: "On the market"
- H2: "Places we're showing now"
- Lede: "Every listing has a reference number. Quote it on WhatsApp and we'll know exactly which one you mean."
- Link: "See all properties"

### 6.2 The stories (buyers' own pains, from research)
- Kicker: "House-hunting here"
- H2: "You've heard the stories."
- Lines: "The agent who took a viewing fee, then showed you a gate." / "The landlord who wanted two years' rent before you could move in." / "The plot that was sold to two buyers at once."
- Close: "Most of it comes down to paying before you know. Here's what should be true before any money moves."

### 6.3 The one interactive moment: turn the key
- Kicker: "Before you pay"
- H2: "Four checks, then the keys."
- Instruction: "Press and hold the key. Each check lights up as it turns."
- Checks:
  1. "You've been inside." / "Every room, the water supply and the meter. Not just the gate."
  2. "You know who owns it." / "You've met the owner, or an agent they've appointed in writing."
  3. "The papers match." / "For a sale: the site plan, the indenture or land title, and a Lands Commission search. For a rental: a tenancy agreement signed by the landlord."
  4. "It's in writing." / "The price, the advance, what's included and the move-in date."
- Done: "Now the keys are yours." / "That's how we work through every deal with you." / CTA "Book a viewing"
- Mechanics: progress builds while held, eases back on early release (spring), completion lights the checks in order. Keyboard: hold Space or Enter. Reduced motion: finished state, no hold.

### 6.4 What we do
- Kicker: "What we do"
- H2: "Buy, rent or let, with someone on your side."
- "Property sales" / "Houses, apartments and land, matched to your budget and the way you live. We help you compare, view and close." / "Homes for sale"
- "Property rentals" / "Apartments, houses and offices to rent. Every rental we list shows the rent and the advance up front." / "Places to rent"
- "Property search help" / "Tell us what you're after. We shortlist places that fit and set up the viewings." / "Send your brief"

### 6.5 How it works
- Kicker: "How it works"
- H2: "From first message to keys."
- 1 "Tell us what you need." / "Buy or rent, the area, your budget and when you want to move."
- 2 "Get a shortlist." / "Places that fit, with photos and the full price, sent to your WhatsApp."
- 3 "View in person or on video." / "We walk you through every room. Abroad? We do it on a video call."
- 4 "Sign and move in." / "Papers checked, terms in writing, keys in your hand."

### 6.6 Living abroad
- Kicker: "Living abroad?"
- H2: "Buy or rent at home without flying in for every step."
- Body: "Most of the search can happen from wherever you are. We do viewings on video calls, share the documents before you pay so your own lawyer in Ghana can check them, and can show the place to someone you trust."
- Points: "Video viewings" / "Documents before payment" / "Your lawyer, your choice"
- CTA: "Start on WhatsApp"

### 6.7 Owners
- Kicker: "Own a property?"
- H2: "We'll find the right buyer or tenant."
- Body: "Send us the details and a few photos of the house, apartment, land or office you want to sell or let. We'll call you back to talk price, timing and the next steps."
- CTA: "List your property"

### 6.8 FAQ
- Kicker: "Good questions" / H2: "Before you ask."
- "How much rent advance will I have to pay?" / "It depends on the landlord. The Rent Act limits advance rent to six months, but many landlords still ask for a year or two. Every rental we list shows the advance, so you know before you view."
- "Can I buy property in Ghana if I live abroad?" / "Yes. Ghanaian citizens can buy wherever they live. Non-citizens can lease land for up to 50 years at a time, and the lease can be renewed. Most of the search can happen over video and WhatsApp, and we'll work with your own lawyer."
- "What papers should I check before buying land or a house?" / "At least the site plan, the indenture or land title certificate, and a search at the Lands Commission that shows who owns it. Ask your lawyer to do the search. Don't pay a deposit until it comes back clean."
- "How do I start?" / "Send us a WhatsApp message or fill in the short form below. Tell us if you want to buy or rent, the area, your budget and when you want to move, and we'll come back with options."

### 6.9 The one CTA: the brief
- Kicker: "Start here" / H2: "Tell us what you need."
- Lede: "A few details and we'll come back with places that fit. The button opens WhatsApp with your message ready, so nothing is sent until you press send."
- Fields: I want to (Buy / Rent / Sell or let my property), Type of property, Area, Budget, Bedrooms, When, Your name, Phone or WhatsApp, Anything else?
- Button: "Send on WhatsApp"
- Success: "WhatsApp should be open with your message. If it didn't open, call us on 024 421 5052."
- Form handling (static site): composes a WhatsApp message to the business number. Nothing is stored on the site.

### 6.10 Footer
Mark, wordmark, "Your trusted real estate partner.", Explore links, phone and WhatsApp, "© 2026 Gilnova Properties · Ghana". While sample listings are on: "Listings marked Sample are for preview only." Photo credit line.

### 6.11 Services (added 2026-12-17, from the client's service list)
- Home "What we do" now shows the client's five headline services ("Our service") as a serif index list. A photo follows the pointer over it (fine pointers); phones get inline thumbnails. A link leads to the full list.
  - Kicker "What we do" / H2 "Property, land and building, with one team." / Lede "From finding the plot to looking after the finished building."
  - 01 Land acquisition and sales: "Finding, buying and selling plots, with the papers checked."
  - 02 Property valuation and market assessment: "Know what a property is worth before you buy, sell or borrow against it."
  - 03 Facility management and supervision: "Day-to-day care of your building, from repairs to supervision."
  - 04 Land registration, processing and site planning: "Title registration, land searches and site plans, handled for you."
  - 05 Architectural and building design: "Plans and designs for new homes, extensions and commercial buildings."
- New page `services.html`: H1 "From the plot to the keys." Six groups in the client's order (real estate, property management, land, construction, architecture and design, project management), each item linking to the brief form with that service picked. A sticky "On this page" index tracks the group in view.
- Photos on the Services page reveal their colour on hover: a muted survey-print tone with the true colour under an eased spotlight that follows the pointer. Touch, reduced motion and no-JavaScript visitors see full colour.
- The brief form gains a fourth choice, "Other services", with a grouped list of every service.
- Copy that the service list now backs: the key moment's follow-up ("We do land searches, ownership checks and title registration." / CTA "Get the papers checked"), the abroad section (land searches, design, build and project management), the owners band (valuation and management), two new FAQs (building; looking after a let property).

## 7. The vector layer plan

- Site-plan frames: SVG boundary lines + square corner pillars with mono labels; draw on arrival (stroke-dashoffset), pillars settle after.
- Corner ticks on every listing photo; they extend on hover.
- The "how it works" boundary path joins four pillars and draws with scroll.
- Environment layer: one fixed survey-grid + paper-grain layer behind everything, drifting on a 90s cycle, paused on hidden tabs.
- Reduced motion: every line drawn, every pillar placed, drift stopped.

## 8. The engineering list

GSAP + ScrollTrigger reveals (once), Lenis smooth scroll wired to the GSAP ticker (off under reduced motion and when GSAP is missing), word-split headings with an unsplit accessible name, transform/opacity-only animation, off-screen and hidden-tab pausing, `overflow-x: clip` on html and body, skip link, landmarks, `:focus-visible` in the accent, 44px targets under coarse pointer, real titles and meta, og tags and canonical links with the live address, content complete with JavaScript off (except data-driven listing grids, which show a call-us note), no console errors.

Hero film engineering (for the later version): the video loads as a Blob behind a loading ring with a 20-second timeout, scrubbing uses frame-rate-independent easing with throttled seeks and DOM writes only when something changes, captions stay legible over every frame, and the page stays complete without the video.

## 9. Copy rules

Plain, specific language that sounds like the business talking. The pages use the copy above word for word and are checked before anyone sees them: no em dashes, no stock marketing words (leverage, seamless, empower, unlock, robust, actionable, data-driven, solutions), no "not just X, it's Y" lines, no vague claims and no generic big finish. The line that carries the site stays: "Know before you pay."
