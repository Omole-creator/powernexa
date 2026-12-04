@AGENTS.md

# PowerNexa Solutions — project brief

Full detail lives in `docs/PRD.md` and `docs/SPEC.md`. Read those before making
product or architecture changes. Summary:

- Lagos-only solar, inverter, and battery installation business.
- **Live site:** https://www.powernexasolutions.site (real domain, bought and registered through Vercel, DNS fully propagated). Apex domain redirects to the www version, which is the canonical URL used everywhere (`NEXT_PUBLIC_SITE_URL`).
- **Vercel project:** `omole-creator-s-projects/powernexa`, linked locally via `vercel link --repo`. Deploys automatically on every push to `main` on GitHub (`Omole-creator/powernexa`).
- Brand: navy `#092B4C`, orange `#F58220`, solar yellow `#FFC857`, white background, charcoal `#17212B` text. Fonts: Archivo (display, swapped from Space Grotesk per owner feedback), IBM Plex Sans (body), IBM Plex Mono (numbers, stats).
- Hero headline (final, owner-approved): "Solar and inverter power that never blinks." Do not change without being asked, the owner went through several rounds on this.
- Signature visual motif: the waveform (`src/components/marketing/Waveform.tsx`), a line that resolves from jagged grid power into a smooth sine curve. No longer in the homepage hero (the hero now fades into white under the photo collage, per the owner's template), still used in the CTA band, section dividers elsewhere, and to explain pure vs modified sine wave inverters on the inverter service page.
- Real installation photos live in `public/images/`: `hero.jpg` (hero background) plus 6 owner-supplied photos (`solar-panel-inverter-wiring.jpg`, `inverter-battery-stack.jpg`, `inverter-wall-mounted.jpg`, `installation-battery-room-1.jpg`, `installation-battery-room-2.jpg`, `installation-distribution-board.jpg`). Per owner rule, **2+ of these images must never appear together in the same section/moment**. **One owner-requested exception (Sept 2026):** the homepage hero shows `installation-battery-room-2.jpg`, `solar-panel-inverter-wiring.jpg` (middle) and `installation-battery-room-1.jpg` together as an overlapping 3-photo collage (`src/components/marketing/HeroCollage.tsx`). Don't reuse any of those three elsewhere on the homepage. The other homepage photos (`installation-distribution-board.jpg`, `inverter-battery-stack.jpg`) stay in their own isolated single-image sections. About and each of the 5 service pages carry exactly one more, in its own isolated section. Alt text is intentionally generic ("a technician wiring...") since the source photos show placeholder brand names (NG Power, Soltarc, Phoenix) that are not confirmed real equipment brands PowerNexa installs, don't caption them as if they were.
- Phone/WhatsApp: 0813 209 7317 (`+2348132097317`), and a second number 0708 695 0312 (`+2347086950312`, replaced 0906 556 0594 in Sept 2026, the old number must not appear anywhere). Both numbers are shown side by side everywhere a phone number appears on the site (header, mobile menu, footer, CTA band, contact page, `/get-a-quote`, terms of service, privacy policy) via `PHONE_DISPLAY`/`PHONE_E164` and `PHONE_DISPLAY_2`/`PHONE_E164_2` in `src/lib/constants.ts`. General "chat with us" WhatsApp links (header, footer, float button, mobile menu, contact page, CtaBand) still open on the first number (`WHATSAPP_NUMBER`). When `QuoteForm` submits, the WhatsApp message it opens (`src/actions/quote.ts`) goes to 0708 695 0312 (owner changed it from 0813 209 7317 on 10 Nov 2026), via `QUOTE_WHATSAPP_NUMBER`, which falls back to `WHATSAPP_NUMBER_2` (`NEXT_PUBLIC_QUOTE_WHATSAPP_NUMBER` env override, not set in Vercel). In the footer, the top contact line is a WhatsApp link to 0708 695 0312 ("WhatsApp: 0708 695 0312", owner, 10 Nov 2026), with 0813 209 7317 below it as a call line. The Google Business Profile number 0904 874 4395 was **removed from the website** on 10 Nov 2026 (owner request, `HomeFooterPhone.tsx` deleted); it stays the only number on social media posts. Contact email: powernexas@gmail.com (also the admin login email). Social media (added Sept 2026): X, TikTok and Instagram, all `@powernexas`, in `SOCIAL_LINKS` in `src/lib/constants.ts`. Shown as icon buttons in the footer (`src/components/layout/SocialIcon.tsx`, inline SVG, no icon library), also used for `sameAs` in the business JSON-LD and the `twitter:site` meta tag. Every blog post has share buttons (`src/components/marketing/ShareButtons.tsx`): WhatsApp, Facebook, X, LinkedIn, copy link, plus the phone's own share sheet where the browser supports it (the only way to reach Instagram/TikTok, which have no web share links). Shown under the post's date line and again after the article, before the lead magnet.
- Office (service area, not a showroom): 11 Idris Ogunlaja Drive, Sangotedo, Lagos.
- Copy on this site follows `COPYWRITING-PLAYBOOK.md` section 0.1 house style: no em dashes, plain 8th-grade words, short paragraphs, every claim provable. Avoid AI-sounding filler ("real", "seamless", "delve", "crucial", bold mini-heading lists, forced triads). For headline/emotional copy, mine actual Lagos voice-of-customer language (Nairaland, Nigerian Twitter) before writing, terms like "NEPA take light," "up NEPA," "wahala" carry more weight than generic English. Run new copy through the `humanizer` skill before it ships.
- Testimonials on the site are placeholders (fake names, real Lagos neighborhoods), marked with `PLACEHOLDER TESTIMONIAL` comments in `src/lib/testimonials-data.ts`. Replace with real reviews when available. No Review/AggregateRating schema is attached to them while they're placeholders.
- Database is Supabase (Postgres), accessed only from the server via the service role key (`src/lib/supabase.ts`). Schema and dashboard SQL functions live in `supabase/schema.sql`, meant to be pasted once into the Supabase SQL editor. RLS is enabled on every table with no public policies, since the browser never talks to Supabase directly.
- Admin login is created by running `npm run seed:admin` (reads `ADMIN_EMAIL` / `ADMIN_PASSWORD` from `.env.local`). Blog launch content is created by running `npm run seed:blog` (safe to re-run, skips existing slugs, does not update already-published posts, edit those directly in `/admin/blog` or patch Supabase if the seed data changes later).
- Admin dashboard shows human-only metrics with no toggle to include bots (owner explicitly asked for this, don't re-add an "include bots" switch). It also shows a "unique visits" stat: one visitor counts once per calendar day, a repeat visit the next day counts again. This is computed client-side in `getUniqueVisitCount()` (`src/lib/analytics.ts`) from raw rows, not a SQL function.
- Quote form (`src/components/marketing/QuoteForm.tsx`) is intentionally colored: mist-tinted inputs, thick orange focus ring, navy bold labels, gradient accent bar. Do not revert to plain white/gray styling.
- Scroll/load-in animation: wrap section content in `<Reveal>` (`src/components/ui/Reveal.tsx`) for a staggered fade-up on load and on scroll. Applied to the homepage, service pages, location pages, pricing, FAQ, testimonials, blog listing, contact, and about. `SectionHeading` (`src/components/ui/Container.tsx`) takes a `light` prop for use on navy/dark backgrounds, always pass it there or text is invisible.
- Design system is "elevated cards": `ServiceCard`, `LocationCard`, `TestimonialCard`, and `BlogCard` (all in `src/components/marketing/`) use soft ambient box-shadows (no visible border), `rounded-[28px]`, a gradient icon badge or decorative accent shape, and a hover lift + shadow-growth micro-interaction. `GlowOrb` (`src/components/ui/GlowOrb.tsx`) is a blurred background accent circle used behind key sections (Services, "How it works", Locations, the quote form) for ambient depth, keep new sections in this same visual language rather than reverting to flat bordered cards. `ServiceCard`'s `featured` variant (used once, for `SERVICES[0]` on the homepage) renders as a horizontal split card, icon/title/copy on the left and a navy-to-navy-ink visual panel with a large ghost icon + gradient icon badge on the right, sized to one grid row, `lg:col-span-2` with no `row-span` — it used to span 2 rows to match the height of the two cards beside it and left a large dead-white area under its short content; don't reintroduce a multi-row featured span without redesigning its internal content to actually fill that height. `TestimonialCard` gives each quote a gradient initials-avatar circle (derived from `testimonial.name`) and a faint decorative quote-mark, instead of plain name/location text, to avoid the generic "5 stars + quote + name" template look. `SectionHeading` (`src/components/ui/Container.tsx`) uses tight tracking/leading (`leading-[1.1] tracking-tight`) for a more premium type feel, keep new headings on that component rather than raw `<h2>` tags. The homepage's "How it works" section renders as four connected numbered circles (with a horizontal joining line on desktop) instead of a plain text list, since the steps are a genuine sequence.
- The brand logo source (`public/images/logo.png`) is a flat RGB PNG with a white background baked in, no alpha channel. Pages with a white background (header, admin login) use it directly. Anywhere with a navy background (footer, admin sidebar) uses `public/images/logo-transparent.png` (the same artwork with the white background alpha-matted out via a one-off `sharp` script) inside a small white rounded chip, not `brightness-0 invert` filter — that filter turns the whole non-transparent bounding box solid white, which is why both the footer and the admin sidebar logo were invisible white blocks before this was fixed. If the source logo is ever replaced, regenerate `logo-transparent.png` the same way (or export a proper transparent PNG from the design file) before wiring it into either spot.
- All 6 launch blog posts were audited against the site's own `computeSeoChecklist()` logic and score 71-88/100 with zero keyword-placement failures (title, meta description, slug, first 100 words, at least one heading, image alt all contain the focus keyword). If you add more posts, run the same check before publishing.
- Admin blog content editor (`src/components/admin/BlogContentEditor.tsx`, used by `PostEditorForm`) is a Markdown editor with a formatting toolbar (bold, italic, H2/H3, lists, quote, link), a Write/Preview tab (Preview renders through the same `MarkdownContent` component the public blog uses), and image insertion: the Image toolbar button, drag-and-drop onto the textarea, and pasting an image from the clipboard all upload to Supabase Storage and insert `![alt](url)` at the cursor. Posts are still stored as plain Markdown in `blog_posts.content`, this is not a WYSIWYG/HTML editor. Uploads go through `POST /api/admin/blog-image` (admin-session gated, 5MB cap, images only), into a public `blog-images` bucket that the route auto-creates on first use, no manual Supabase Storage setup needed. `MarkdownContent` renders Markdown images as a plain `<img>` (not `next/image`, since dimensions are unknown ahead of time) with rounded corners and a soft shadow to match the elevated-card look. The featured image is uploaded the same way (`FeaturedImageField`, upload button or drag-and-drop, no URL box) and is used in three places: a 16:9 `rounded-[28px]` frame at the top of the post, the `BlogCard` thumbnail (cards without one keep the navy gradient header), and the social share preview. Uploads (body and featured) are scaled down in the browser to 1920px on the long edge as ~85% JPEG before sending (`src/lib/blog-image-upload.ts`), so phone photos fit under the 5MB cap; `sharp` isn't a direct dependency, so don't move resizing to the server without adding it. The field warns when an image is under 1200px wide, since that's what made the first featured image (a 610px Google Images thumbnail link on the inverter vs generator post) look blurry.
- Lead magnet: "21 Questions to Ask Before You Pay an Inverter Installer in Lagos" (`public/downloads/lagos-inverter-installer-checklist.pdf`, filename/slug kept as-is even after the title changed), a 2-page black-and-white checklist (navy used only for the title and stage headings, per owner instruction, everything else stays pure black and white) built from real Nairaland/X complaint research (installers vanishing after a deposit, no load calculation, no written warranty, counterfeit parts, wiring/changeover mistakes). The 21 in the title is a real count of the checklist's tick-boxes across its 5 stages (4+5+3+5+4), not a round number picked for effect, so don't add or remove a checklist item without updating the title (or vice versa). Gated behind `LeadMagnetGate` (`src/components/marketing/LeadMagnetGate.tsx`), placed at the end of every blog post and in its own homepage section between the locations grid and the "what you're buying" proof section. Submitting saves to a `lead_magnet_signups` table (separate from `leads`, since these are top-of-funnel email/phone captures with no property/budget data) and opens the PDF in a new tab. Admin view is `/admin/subscribers`, same CSV export pattern as `/admin/leads`. It also has its own shareable page, `/free-checklist` (`src/app/free-checklist/`, own share-preview image, share buttons, in the sitemap), linked **only from the footer** (Company column), not the main nav, per owner (Sept 2026). The homepage section stays where it is. Share that page, never the direct PDF link, which skips the signup form. Its "What's inside" is 7 curiosity (fascination) bullets (`TEASERS`, owner asked to keep it short) ending in "And lots more!", each tied to a real question or red flag in the PDF but not giving the answer away. If the PDF content changes, re-check every bullet is still true. The registry of magnets (currently just one) lives in `src/lib/lead-magnets.ts`, add new entries there rather than hardcoding a slug/file path in a component. If you write more magnet content, run it through the `humanizer` skill and avoid "real," "actually," and similar filler the way the checklist copy does.
- The site now says explicitly, in three places, that PowerNexa buys and brings every panel, inverter, and battery itself, the customer never has to source parts: the homepage "How it works" step 3 body (`src/app/page.tsx`), a 5th card in the About page's "What you can expect from us" grid (`src/app/about/page.tsx`), and a 4th bullet in the "What happens next" list on `/get-a-quote`. This was an explicit owner request ("we handle everything while the client just sits and watch"), not inferred, keep it in these three spots rather than the hero (hero copy is locked) or as a new standalone section.
- Equipment pricing (`/admin/pricing`) has two parts. (1) **Job cost calculator** (`src/components/admin/PricingCalculator.tsx`, math in `src/lib/costing.ts`), built from the owner's `solar_pricing_guide.docx`: supplier cost plus owner-set markups (inverter 10%, battery 20%, panels 10%, mounting / cables and MC4 / breakers, isolators and SPD / earthing 35% each, set by the owner in Sept 2026, don't change these usual rates without being asked; since 15 Nov 2026 each one can also be changed per job in the calculator's Markup column, with "Set all to 0%" and "Back to usual rates" buttons, saved with the quote as `markupPercents`, passed to `estimateJob()` as `markups`), then labour, transport and site survey. Those three are editable per job in the calculator (they change job to job); the starting figures are labour ₦30k per kVA (min ₦60k), transport ₦60k, survey ₦20k. Final price = equipment price + labour + transport + survey. Warranty reserve, overhead, naira buffer, bank charges and the VAT checkbox were **removed at the owner's request (Sept 2026)**, customers push back on them, don't re-add them. Running costs are tracked in `/admin/accounts` instead. Package presets (`PACKAGES`) are the guide's 1.5/3.5/5/10kVA pairings plus a 5kVA tubular budget option. With "Other brands" selected it picks the cheapest price on file per item (several units of one model allowed, up to 4). The inverter, battery and panel costs can also be typed in by hand per job (a collapsible "Type equipment costs by hand" block: inverter total, battery total, price of one panel; `manual` in `estimateJob()`), so a job can be priced without any supplier list. A blank box falls back to the price lists. Markups still apply to hand-typed costs. (2) **Supplier price lists** (`supplier_price_items` table, `src/lib/supplier-prices.ts`), typed in by hand, editable in the admin (price, in-stock toggle, delete, add item / new supplier). Each supplier's table is a collapsible `<details>` block, closed by default. Bundled lists live in `SUPPLIER_PRICE_LISTS` in `src/lib/supplier-seed-data.ts`, each gets a one-click import button until loaded. Nexus (owner's Sept 2026 sheet, 18 items) and **LUXSUN** (owner's Sept 2026 list plus LUXSUN's product flyer, 8 items, loaded live 23 Sept 2026) are in. LUXSUN sizes follow the flyer's exact models (4.2/6.2/8.2/12kVA hybrids, 5.12/10.24/16/17kWh lithium); the owner's 10kVA and 15kWh had no price and the flyer's 1.2kVA, 20kVA three-phase, 2.56/7.68/8kWh have none yet, add them when LUXSUN quotes. The 5.12kWh price needs confirming as 24V or 48V. **SRNE** (owner's Sept 2026 dealer list, 23 items: 13 inverters, 10 lithium batteries, loaded live 24 Sept 2026). SRNE rates inverters in kW, stored as the size the calculator reads as kVA; battery warranty (EOS05B/10B/15B 10 years, the rest 5) is in each item's notes. The **Itel Solar live-rate sync was removed (Sept 2026)**: Itel's Cloudflare blocked Vercel, so it never synced; the cron, `vercel.json`, `itel-catalog.ts` and `price-benchmarks.ts` are gone, the `equipment_price_benchmarks` table is unused. If Itel prices are wanted, type them in as a supplier list. **Cworth Solar Energy** (`cworthsolarenergy.com.ng`) is a client-rendered React/Supabase app with no public product API, don't scrape it or pull API keys from its JS bundle to query its backend, that's unauthorized access to another company's database. All of this is internal: the customer never sees a price range or estimate, their number always comes from the site visit.
- **Accounts** (`/admin/accounts`, labelled "Revenue & Expenses" in the admin menu and linked from a card on the Dashboard, owner request Sept 2026): work done (`business_jobs`: date, customer, work done, job value = revenue, paid so far, balance), expenses (`business_expenses`: date, name, category, amount x quantity, paid by) and founder loans (`founder_repayments`). Each record can be added, edited and deleted. Monthly / Quarterly / Yearly selector; shows revenue, expenses, net profit or loss, net and gross margin (gross = after job-cost categories: equipment, installer labour, transport), jobs done, average job, money customers still owe, money the business owes founders, growth vs the previous period (MoM / QoQ / YoY) and vs the same period last year, a revenue-vs-expenses bar chart, a profit/loss chart, a period table and an expense breakdown. Math is pure in `src/lib/accounts-math.ts`, data in `src/lib/accounts.ts`, actions in `src/actions/accounts.ts`, UI in `src/components/admin/accounts/`. **Founder loans:** the two founders are Omole (Founder A) and Idowu (Founder B) (`FOUNDERS`, keys `omole`/`idowu` are stored in the DB and in a SQL check constraint). An expense with "Paid by" set to a founder still counts as a business expense and is also a loan the business owes that founder; repayments reduce it. Shown all time, per founder, with what they paid for, so nobody is short-changed.
- **Written promises (owner-approved, Sept 2026)** live in `src/lib/promises.ts` (`PROMISE_TERMS`, `PROMISES`), the single source for the website, every customer quote and every My System page: (1) fixed price, the quote price only changes if the customer adds appliances; (2) 30-day carry guarantee, if the system can't power the quote's load list for the listed hours, we adjust or add at our cost; (3) staged payment, the deposit covers the equipment, the balance is paid after installation once they see it working; (4) 1-year written workmanship warranty (owner cut it from 2 years so it covers the same first year as the check-ups, Sept 2026); (5) two free check-ups in the first year, at 6 and 12 months; (6) WhatsApp reply within 2 hours **any time of day** (owner: "we respond anytime"), technician on site within 48 hours. Remote/app monitoring was offered and **declined by the owner** (no time for it), and "we handle warranty claims" / "proof of genuine parts" were not chosen, don't advertise them. Shown in the `Promises` section (homepage after How it works, and on `/pricing`), the FAQ, About, get-a-quote, location and service pages. The track record's old "24/7 customer support" card now reads "2hr / WhatsApp reply, technician in 48hr" from `PROMISE_TERMS`. Change a figure in `promises.ts`, not in page copy. Competitor research behind this (Sept 2026, ~8 Lagos installers' sites): most don't state a workmanship length, those that do say 1 year, none state a response time.
- **Customer quote** (`/admin/pricing`, "Customer quote" block under the calculator, `CustomerQuoteBuilder.tsx`, logic in `src/lib/quote.ts`): customer details, customer-facing equipment wording and maker's warranty, the load list from the site assessment (what the carry guarantee covers), optional fuel figures (fuel now, generator hours/day after, litres/hour, price/litre, giving monthly saving and payback months), and the assessment fee already paid (deducted). "Open customer quote" opens `/admin/quote?d=<base64url JSON>` (admin-only, outside the sidebar layout) rendered by `QuoteDocument`, with a Download PDF button (browser print to PDF, A4 `@page` rules in `globals.css`). **Costs and markups are hidden by design, selling prices are shown (owner request, 29 Sept 2026):** `CustomerQuote` carries each equipment item with quantity, unit price and amount, all *after* markup (`priceItems()` in `src/lib/quote.ts` scales the marked-up line prices so they add up exactly to the rounded equipment total, unit prices in whole ₦1,000s, the rounding leftover goes on a single-unit line), the equipment total (rounded price minus labour/transport/survey) and installation (labour + transport + survey, shown as one "Installation and commissioning" line with the note "Includes workmanship, transport to your site, setup and testing", owner chose to fold transport in so there is no separate figure to haggle over, matching how Nigerian installers usually quote). Quotes saved before this have no item prices and print as a plain list. The calculator has a quantity box next to the inverter and battery size (`inverterCount`/`batteryCount` on `SystemSpec`, size is per unit; the hand-typed costs are the price of one unit). The deposit always covers the equipment (owner rule, 29 Sept 2026): it's a 70/30 split whenever 70% of the amount due covers the equipment, otherwise the deposit is the equipment total and the balance the rest (`splitPayment()` in `src/lib/quote.ts`, used by the calculator, builder and PDF, each showing both %). Every equipment line has a maker's warranty box, and that builder section opens by default. Accessories are cost of one x quantity in the calculator (`accessoryEach`/`accessoryQty` in the saved calc; mounting starts at one set per panel via `defaultAccessoryQuantities()`, the rest at 1; older saved quotes stored line totals in `accessoryOverrides` and reopen as quantity 1). The builder takes everything it can from the calculator so nothing is typed twice: item wording is the size from the calculator ("5kVA inverter", "550W solar panel", locked) with a **brand box in front** for the inverter, battery and panels (`draft.brands`), prefilled with the supplier picked as the calculator's price source and empty under **"Other brands"** (the price source option formerly "Cheapest on file", owner Sept 2026: it still uses the cheapest price on file as a guide cost, but the quote shows the sizes and quantities typed into the calculator, never that listed model's size or the supplier's name; with a supplier chosen, the quote shows that supplier's model sizes and unit counts). Accessory names are locked; every line has a maker's warranty box, and the assessment fee is a "Customer has already paid" tick box that deducts the calculator's site assessment fee (`draft.feeAlreadyPaid`; old quotes' typed `feePaid` counts as ticked). Left to type in the builder: customer details, brands, maker's warranties, load list, fuel figures, notes. The calculator's "Site assessment fee" line is the same money as the builder's "Assessment fee paid": it's in the total, and if already paid it's deducted, so the customer pays it once. **Saved quotes:** "Save quote" stores the customer quote plus every calculator and builder input in `customer_quotes` (`src/lib/saved-quotes.ts`, `src/actions/saved-quotes.ts`); the collapsible "Saved quotes" list at the top of `/admin/pricing` reopens one for editing (`?quote=<id>`), opens its PDF (`/admin/quote?id=<id>`) or deletes it, and marks it "Installed" once a My System page is made from it. The builder's sections (customer details, equipment wording, load list, fuel and fee, notes) are collapsible. The builder updates live from the calculator (equipment list, both totals, deposit, payback; the one-line system summary only while left empty); customer details, the load list and any hand-typed wording stay as typed. Its buttons are always visible: **Send PDF on WhatsApp** (`src/components/quote/ShareQuoteButton.tsx`: renders the quote off-screen, captures it block by block with `html-to-image` into an A4 `jspdf` file, about 3 seconds and ~650KB, then opens the phone's/Windows' share sheet with the file so WhatsApp is one tap away; if the browser took too long to still count the tap it turns into "PDF ready: tap to send"; browsers that can't share files download it and show an "Open WhatsApp with <customer>" link; also on `/admin/quote` next to Download PDF, which still prints). `QuoteDocument` uses container queries (`@2xl:`), not `sm:`, so a PDF made on a phone has the same two-column layout. Preview and Save, greyed out with the reason until the customer name and one appliance are filled in. Reopening a saved quote rebuilds the price from today's price lists, so if the equipment or installation total no longer matches what was saved, a red "The price has changed since this quote was saved" box shows both figures, and saving asks for confirmation. The Saved quotes PDF link always shows the quote exactly as saved. Never add supplier costs, markup rates or supplier names to that type. **Installation-only quotes** (equipment total ₦0, customer has their own equipment, owner request 2 Oct 2026): the price isn't rounded up to ₦50k (`quotedPrice()` in `src/lib/costing.ts`), and the PDF keeps the item table at ₦0 and the price section as Equipment and materials ₦0, Labour, Total, with no "includes workmanship..." note, no deposit/balance, no "Our promises to you" section and no carry-guarantee line under the load list (`isInstallationOnly()` in `src/lib/quote.ts`). `parseQuote()` keeps a ₦0 item price (it used to drop it, which turned the whole price table into a plain list). The bank details box in `QuoteDocument` is wrapped in a plain `<div>` on purpose: the WhatsApp PDF paints a white background onto each top-level block it captures, which hid the white bank and account name on the navy box. The rounding leftover in `priceItems()` only ever goes on a line that already has a price, never a ₦0 line (that's what once showed a ₦0 inverter as ₦20,000).
- **Fuel calculator** (`/admin/fuel-calculator`, menu item under Equipment Pricing, `FuelSpendCalculator.tsx`, owner request 5 Oct 2026): for a customer or business that doesn't know what they spend on fuel. Generator hours a day x days a month x litres an hour x price per litre gives the spend a day, month and year. Nothing is saved, and it's deliberately kept out of the customer quote builder; type the monthly figure into the quote's "Current fuel spend a month" by hand.
- **My System pages** (`/admin/systems`, customer page `/my-system/<token>`): one private page per installed customer, created from a quote ("Customer said yes" button on the quote page) or by hand. Shows the system, promise dates (warranty end, carry guarantee end, check-up due/done), equipment with serials, load list, installation photos, service log and their quote (downloadable at `/my-system/<token>/quote`). Token is 24 random chars, no login; pages are noindex, disallowed in robots, have no site chrome or analytics (`ConditionalChrome`), and send `no-referrer`. Photos go to a **private** `system-photos` bucket (auto-created) via `POST /api/admin/system-photo`, shown through 1-hour signed URLs. **Installation status:** each page (and each row on `/admin/systems`) has an `InstallStatus` control: "Not installed yet" with a date and a green "Yes, installed" button, then "Installed <date>" with Change date / Not installed. That date starts the warranty, carry guarantee and check-up countdown. The edit form deliberately has no date box (only the "add a customer" form does), and saving details leaves the date alone (`installedOn` undefined). Every row has Open / edit and Delete; each page has Edit details and Delete this page at the top. Logging a "Free check-up" in the service log marks the next check-up done. `/admin/systems` lists check-ups due in the next 30 days, with a countdown per customer. **Check-up alerts:** every admin page has a bell (`CheckupAlerts`, fed by `listDueCheckups()` in the protected admin layout) that blinks and pops open by itself once per session when a check-up is due within 14 days (`CHECKUP_ALERT_DAYS`) or overdue, until it's logged as a "Free check-up"; the "My System Pages" menu item blinks too. No paper documents: everything reaches the customer through this link on WhatsApp ("Send on WhatsApp" button). SQL: `CUSTOMER_SYSTEMS_SQL` in `src/lib/customer-systems.ts` (also in `supabase/schema.sql`); the admin page shows it until it's run.
- The quote form has an optional "What do you want to power?" select (`LOAD_PROFILES` in `src/lib/costing.ts`), stored on `leads.load_profile` as a package key. `/admin/leads` shows an "Est. job value" column (the rounded in-house price for that package, linking to `/admin/pricing?package=...`). Offices/estates and "not sure" show "Needs visit". If the `load_profile` column is missing, `createLead` saves the lead anyway with the answer put into the message.
- **New-lead email alerts (Sept 2026):** every quote form submission emails powernexas@gmail.com (subject "New quote request: <name>, <area>", with the lead's details and a wa.me link). Sent through the owner's own Gmail with an app password via `nodemailer` (`src/lib/notify.ts`, called with `after()` in `src/actions/quote.ts`, so it never slows or fails the customer's submission). Env: `GMAIL_USER`, `GMAIL_APP_PASSWORD` (in `.env.local` and all three Vercel environments), optional `LEAD_NOTIFY_EMAIL`. No Resend or other paid service. If alerts stop, the app password was probably revoked or 2-Step Verification was turned off: make a new one at myaccount.google.com/apppasswords and replace the env var.
- Site visits are **not free** (owner decision, Sept 2026). Public copy calls it a "site assessment" with "a small fee" that comes off the installation price if the customer goes ahead, and says the amount is given before booking. Never state the reason for the fee on the site (it's to stop people taking the design to another installer, that's in-house only), and don't write "free site visit" or "free quote" anywhere, including blog posts (all 6 launch posts were patched in Supabase too). Asking questions by WhatsApp/phone is still free. CTAs read "Get a Quote".
- Homepage hero is modelled on designskonstruct.com (owner's chosen template, Sept 2026): centred pill badge, the locked headline (white-to-white/65 gradient text), subtext, "Get a Quote" and "See Our Services" on one line even on phones (`flex-nowrap`, `flex-1` below `sm`), then `HeroCollage`, three overlapping 4:5 photo cards (sides tilted ±6° and tucked behind a larger centre card) that rise in one by one and drift slightly on scroll, over a bottom fade to white. Entrance animations are the `.hero-fade-in` / `.hero-rise` / `.hero-zoom` classes in `globals.css` (reduced-motion safe). There is no stat strip under the hero any more. Section order after it: TrustedBy, Services, **Our track record** (`TrackRecord.tsx`, navy, 4 glass stat cards counting up from 1: 125+ projects completed, 99%+ customer satisfaction, 100% installation warranty, 24/7 customer support, the owner's own figures, don't point it at a single project), **Featured Projects** (`FeaturedProjects.tsx`, "A look at work we've completed", a scroll-snap video carousel with a prev/next arrow at each end, 4:5 cropped cards via `ProjectVideoCard compact`, starting one video pauses the others), then How it works, and so on. `Reveal` transitions `translate`/`scale`/`filter` (Tailwind v4 uses those standalone properties, not `transform`, so listing only `transform` made everything jump into place).
- Projects: `/projects` (in the main nav) shows the owner's install videos from `PROJECT_VIDEOS` in `src/lib/projects-data.ts`, framed as a small sample of the total (`PROJECTS_COMPLETED`, currently 125, the owner's count, also used by the track record). Videos in `public/videos/projects/` are 720p re-encodes with the PowerNexa logo burned in, faint (about 28% opacity) and centred, plus a poster JPG. Make new ones the same way (ffmpeg overlay of an alpha-faded crop of `logo-transparent.png` at 380px wide, `-crf 28 -maxrate 850k`, `+faststart`). Keep the source phone videos out of git (`/*.mp4` is gitignored). The videos are downloadable (owner request, Sept 2026, since they're watermarked): each `ProjectVideoCard` has a "Download video" link (saves as `powernexa-<slug>.mp4`), and the player's own download option and right-click menu are no longer blocked. Labels use only the owner's own captions; Mowe-Ibafo came with a location only, so its label names visible parts without sizes.

- **AI search visibility (ChatGPT, Perplexity, Copilot), Sept 2026:** ChatGPT search pulls most web results from Bing, and in Sept 2026 Bing had indexed no pages from the site, so Bing is the priority. `robots.ts` names the AI/search crawlers (OAI-SearchBot, ChatGPT-User, GPTBot, bingbot, PerplexityBot, ClaudeBot, Google-Extended) as allowed. `/llms.txt` (`src/app/llms.txt/route.ts`) is a plain-text business summary built from constants, promises and published posts. The business JSON-LD (`businessJsonLd()` in `src/lib/seo.ts`) carries a description, both phone numbers, `knowsAbout` and an offer catalogue of the 5 services. **IndexNow:** after any deploy that adds or changes pages (new blog post), run `npm run indexnow`; it submits every sitemap URL to Bing. The sitemap is meant to revalidate every 5 minutes (and does on any admin post change), but after `npm run seed:blog` on 3 Oct 2026 it stayed stale for 25+ minutes and only picked up the new post after a production redeploy (Vercel dashboard, Redeploy). So after seeding, check `sitemap.xml` for the new slug; if it's missing, redeploy, then run IndexNow. The key file `public/a093c2344b29b2b23e3437cbd5675213.txt` must stay live, don't delete it. The site was imported into Bing Webmaster Tools from Google Search Console on 28 Sept 2026.

## Social media ("post for today")

When the owner types **"post for today"**, act as brand/content strategist and
senior social media manager and make one finished post for @powernexas
(Instagram, TikTok, X) by following `marketing/STRATEGY.md` section 9: pick the
funnel stage (top 50%, middle 30%, bottom 20%, section 4, replaces the old pillars, owner 28 Nov 2026) and series from the rotation and `marketing/POSTS-LOG.md`, write the copy
(humanizer, house style, provable claims only), build HTML slides on
`marketing/templates/inhouse.css`, render them to PNG with
`node marketing/render.mjs <folder>` (headless Edge), check each PNG, write
`caption.md` and log it. **Carousels are 3 slides at most.** Every image and carousel follows the in-house template (`marketing/inhouse design.jpg`, built on `marketing/templates/inhouse.css`, owner 27 Oct 2026): one people photo melting into a navy/orange wash, Title Case headline in the template's font (Inter Tight), "Read Caption" pill, logo bottom-left, WhatsApp pill bottom-right, brand colours only. Slides and captions use plain 5th-grade English, **no pidgin** (owner, 27 Oct 2026; NEPA, gen and light are fine), that sounds like a person talking (no AI filler), and **captions are 100 words or less**, each given in its own code block so it copies in one go. The only phone number on any social post is **0904 874 4395** (owner, 29 Sept 2026), never the website's 0813/0708 numbers. Captions keep the "Is Zobo Good for Diabetes?" shape from the blog (owner, 29 Sept 2026), cut down to fit the 100 words (`marketing/STRATEGY.md` section 7). **Supply and install, not repair (owner, 14 Nov 2026):** every post and video positions PowerNexa as the company that supplies and installs inverter, solar and battery systems and handles everything from start to finish (market terms only: "supply and install", never "source" or "power needs"). No repair offers, no "send us your fault", no fault-fixing how-to as the main topic, and CTAs point to a quote for an installation (`marketing/STRATEGY.md` section 7).

**All social media assets stay off GitHub** (owner, Sept 2026): the whole
`marketing/` folder is gitignored and lives only on the owner's computer. Never
commit or push anything from it, and never put social media files anywhere
else in the repo.

**AI videos** (Sept 2026): short problem-solving videos made in Flow (free,
8-second clips) and joined in CapCut, aimed at 8 installations a month. The
playbook, hook formula ("You guys, ... zero idea ..."), the Presenter Card that
keeps clips consistent, and the script batches live in
`marketing/VIDEO-SCRIPTS.md` (`STRATEGY.md` section 10). The presenter speaks
for PowerNexa, never as a made-up customer, and posts carry the AI-generated
label. When the owner types **"video scripts"**, write the next batch there.

**Story scripts** (Sept 2026): when the owner types **"todays script"**, write
one finished Flow story script straight away. **Start with "The approved
pattern" section of `marketing/VIDEO-SCRIPTS.md` (owner, 4 Oct 2026, it
overrides the older comedy/pidgin rules below): a fresh voice-of-customer
research pass first, plain English drama, "PowerNexa Solutions" in full,
14 to 18 words per clip, emotion matched to each line, every clip opening on
the last one's final pose.** Otherwise follow the "Story scripts"
section of `marketing/VIDEO-SCRIPTS.md`, whose shape comes from a breakdown of 17 top
Nigerian skit and solar-seller videos (`marketing/research/VIDEO-RESEARCH.md`,
Sept 2026): premise text on screen from frame 1, open mid-conflict, one
problem played as comedy with one punchline, NEPA allowed as a character,
PowerNexa enters inside the story once, twist ending, then a sales CTA
(comment keyword, follow for the next part, or WhatsApp 0904 874 4395, per
the CTA rules there); exactly 4 clips (owner rule, 2 Oct 2026, also for
presenter videos) told as one connected story (one main room, each clip
picking up where the last stopped; clips 3 and 4 are one continuous moment,
clip 4 answering clip 3's last line and running straight into the CTA), each
one continuous 8-second shot with no cuts, 14 to 18 words per clip (one
speaker, or a line plus a short reply), emotions inside
the action lines, the same family (father, mother, little girl) and the
installer with their saved image prompts. **No character names anywhere in
a clip or image label** (owner rule, 2 Oct 2026: Flow printed them on screen
as name tags): call each one by role and outfit ("the father in the faded
wine-red T-shirt"), no names in the dialogue, label images FATHER / MOTHER /
GIRL / INSTALLER, and end every clip with "no name tags, no names on
screen". Faces stay the same because the same saved images are attached to
every clip in Flow (Ingredients or first frame) and clip 4 is an Extend of
clip 3, not because of @ tags. **Before replying, read the script through
as a Lagos viewer** (owner rule, 2 Oct 2026): every action has a visible
reason, every line is said to someone who can answer, the fix is
believable, the twist is planted earlier, the pidgin is how people talk;
fix anything that fails first. The chat reply is one single copy-paste text block
(premise text, character image prompts, CLIP 1 to 4) with nothing
unnecessary around it; caption, CTA and CapCut notes go in the saved file.
Growth goal (owner, 30 Sept 2026): every page to 10k followers by 31 Dec
2026 while hitting the sales target (8 installations a month); the plan is
in the same file.

## Blog topic roadmap (SEO content, re-validated Sept 2026)

Full evidence, the owner's top-50 keyword list, and the rules below are in
`docs/KEYWORD-RESEARCH.md`. The old "top 30" list was never checked against real
searches; in Sept 2026 each topic was checked against Nigerian Google autocomplete
(`gl=ng`), current search results and Nairaland, and the list below replaced it.
The owner's top-50 list is a Google Keyword Planner export set to Lagos (bucketed
50/500/5,000 volumes). Its broad 5,000/month terms ("solar panels for home",
"solar energy for home") are shop-heavy results, so they're targeted by the home
page, service pages and one pillar post (#3 below); the blog's long-tail posts
come from autocomplete evidence.

Rules for every post:
- **Only problem and how-to posts** (owner rule, 28 Sept 2026): every topic
  is a problem or a "how to" that Lagos homeowners and businesses search for in
  large numbers, e.g. "inverter beeping", "inverter battery not giving backup",
  "how to calculate inverter battery backup time". No comparisons ("X vs Y"),
  area posts, brand posts or "what size for a 3-bedroom" guides as standalone
  topics. Before proposing one, show the Nigerian Google autocomplete
  (`gl=ng`) evidence; the more variations autocomplete returns for the problem,
  the more it's searched. Skip DIY installation how-tos ("how to connect solar
  panel to inverter", "how to make inverter"): those searchers install it
  themselves and never hire.
- **Lagos areas in every post** (owner rule, 28 Sept 2026, replaces the old
  "one area per title" rule): embed different parts of Lagos strategically,
  first in the headline (e.g. "Inverter Beeping? What the Beeps Mean in Lekki,
  Ikeja and Across Lagos"), then in several H2s ("...From a Generator in
  Ikorodu or Ajah", "What to Tell a Technician in Surulere, Ajah or Anywhere
  in Lagos"), and in the body where a heading can't take it ("your flat in
  Yaba"). Rotate areas across posts (Lekki, Ajah, Sangotedo, VI, Ikoyi, Ikeja,
  Surulere, Yaba, Gbagada, Ikorodu, Magodo, Festac...). Use them as where the
  reader lives, never as a claim about that area (no "Ajah gets less light")
  unless it's provable. Keep the focus keyword in the title.
- **Images in every post** (owner request, 28 Sept 2026): a featured image plus
  at least one in-body image, from Unsplash (free Unsplash License only, never
  Unsplash+ / premium). Unsplash's site blocks scripted search, so find photos
  with web search/WebFetch of unsplash.com pages, then download from
  images.unsplash.com (`?w=1920&q=80&fm=jpg`) into `public/images/blog/<slug>-*.jpg`
  and look at each one before using it. Featured image is set via
  `featuredImage` (absolute www URL) in the seed data; body images are Markdown
  with a `*Photo: Unsplash*` line under them. Alt text stays generic and must
  not present a stock photo as PowerNexa's own work or equipment. Push the
  images and let Vercel deploy **before** running `npm run seed:blog`, or the
  post goes live with broken images.
- "Near me" keywords belong on the home page, `/locations`, location pages and the
  Google Business Profile, not in blog titles.
- Use Nigerian phrasing: kVA sizes, "can it carry", "NEPA", "light", "pumping machine".
- No public price posts until the owner decides (see `docs/KEYWORD-RESEARCH.md` section 6).
- Run each post through `computeSeoChecklist()` and the `humanizer` skill before publishing.

**Blog tone (owner rule, 28 Sept 2026, applies to every new post):** model the
owner's reference post ("Is Zobo Good for Diabetes?"). What that means here:
- Open by explaining the thing in one or two plain sentences, then ask the
  reader's own question in their words ("But if NEPA takes light every night,
  you may be wondering: ..."). Answer it straight away, with the honest
  condition ("The answer depends largely on ...").
- H2s are the real questions people search, phrased as questions. The first
  line under each one answers it directly: "Yes, ...", "Not necessarily.",
  "They can, but ...". Then explain.
- Calm, measured and honest. Say what something can do and where it stops.
  Never overclaim ("will cut your bill in half"); name the limits and why
  results vary from home to home. Separate "can fit your needs" from "fixes
  everything."
- Correct common local mix-ups gently, the way the zobo post explains that
  "zobo leaf" is really the calyx (e.g. kVA vs watts, "inverter battery" vs
  lithium bank).
- Use "Better choice / Less suitable choice" style lists where a reader is
  choosing between options.
- Safety note where it applies, in the same calm voice as "don't replace your
  medication": don't open the inverter, call a technician.
- One soft, one-line product mention mid-post (like "check GluFloat for
  personalised food guidance"), e.g. "If you're not sure what your home needs,
  PowerNexa can size it for you." Plus the normal end-of-post lead magnet. No
  hard selling.
- End with "The Bottom Line: <title question>?": restate the answer, give the
  single simplest distinction on its own line, and close on a reassuring,
  practical note.
- Short paragraphs, often one sentence. Plain words. "You", not "customers".
  House style still applies (no em dashes, provable claims only).

**Position: we supply and install, not repair (owner rule, 14 Nov 2026,
overrides anything above):** the troubleshooting posts were bringing in too
many repair and complaint requests. Every post must position PowerNexa as the
company that supplies and installs inverter, solar and battery systems and
handles everything from start to finish. Wording: use the market's own terms. Say PowerNexa "supplies and installs" inverters and solar and "handles everything from start to finish" (owner, 14 Nov 2026). Don't say "source"/"sourcing" or "power needs"/"what you need to power": customers don't use or understand them. Talk about inverter installation, solar installation, batteries, kVA and light, the way Lagos buyers do. The one-line product mention and the ending point
to getting the right system supplied and installed (`/get-a-quote`,
`/services/inverter-installation`, `/services/solar-panel-installation`).
Never link to `/services/solar-maintenance-repair`, never invite readers to
send us fault photos or book a repair, and don't put "send these to us on
WhatsApp" next to a fault. Safety notes still say "call a qualified
technician", in general terms and not us. When choosing topics, favour
problems whose real fix is a correctly sized new system (undersized inverter,
backup too short, fuel spend, light bill) over pure repair topics. All 14 live posts that had repair links or "send it to us" lines were
rewritten this way on 14 Nov 2026 (seed file and Supabase rows, then a
production redeploy, since patching rows directly doesn't refresh the cached
pages). The 5 service pages still include maintenance and repair; only the
blog and social media changed.

**Published (22, all in `src/lib/blog-seed-data.ts`, seeded via `npm run seed:blog`):**
solar panel installation cost in Lagos; best solar installers in Lagos; solar and
inverter installation in Lagos (complete guide); inverter vs generator in Lagos;
lithium vs tubular battery in Lagos; how long solar installation takes in Lagos;
what can a 3.5kVA inverter carry (`/blog/what-can-a-3-5kva-inverter-carry`, SEO
score 92, the slug check warns only because slugify strips the dot); what can a
5kVA inverter carry (`/blog/what-can-a-5kva-inverter-carry`, score 100); solar
energy for home in Lagos (`/blog/solar-energy-for-home-in-lagos`, the pillar post
for the 5,000/month home terms, score 100); what size inverter do I need
(`/blog/what-size-inverter-do-i-need`, score 100). All four went live 23 Sept 2026. Inverter not charging (`/blog/inverter-not-charging`, score 100, a 7-step fault checklist with safety notes and when to call a technician) went live 26 Sept 2026; Unsplash featured + 2 body images added 28 Sept 2026. Inverter beeping (`/blog/inverter-beeping`, score 100, the first post in the zobo tone with Lagos areas in the headline and H2s, and Unsplash featured + body images) went live 28 Sept 2026. Inverter overload (`/blog/inverter-overload`, score 100, zobo tone, Gbagada/Festac in the headline, Magodo/Sangotedo/VI/Ikoyi in H2s and body, Unsplash power strip featured + pressing iron body image) went live 3 Oct 2026.  Inverter battery not giving backup (`/blog/inverter-battery-not-giving-backup`, score 100, zobo tone, Surulere/Yaba in the headline, Ikorodu/Ajah/Isolo/Ojodu/Ikeja/Lekki in H2s, battery terminals featured + candle body image from Unsplash, runtime figures match the 3.5kVA post) went live 9 Oct 2026. Inverter showing fault (`/blog/inverter-showing-fault`, score 100, zobo tone, Ogba/Ajah in the headline, Ikotun/Egbeda/Maryland/Ilupeju/Lekki/Chevron in H2s, red meter display featured + breakers and technician body images from Unsplash; codes 01-09 and 51-58 come from the common Voltronic-family hybrid fault table, presented as a guide with "check your manual", error 15 is deliberately not defined) went live 14 Oct 2026. Inverter keeps tripping (`/blog/inverter-keeps-tripping`, score 100, zobo tone, Ketu/Sangotedo in the headline, Ogudu/Oshodi/Agege/Ikota in H2s and Abule Egba in the body; covers which switch trips, breaker, earth leakage, tripping when NEPA brings light, tripping while charging, switching on and off, blowing fuses; Unsplash breaker panel featured (cropped to 16:9) + plugs and opened socket body images) went live 17 Oct 2026. Solar panel not charging battery (`/blog/solar-panel-not-charging-battery`, score 100, zobo tone, Ikorodu/Lekki in the headline, Gbagada/Festac/Yaba/Surulere/Isolo/Ojodu in H2s and body; covers how to read PV voltage/power on the screen, solar breaker, charger source priority, MC4 connectors and chewed cables, dirt and shade, daytime load eating the solar, rain and harmattan, separate charge controllers, lithium BMS; per-panel figures use the same ~1.6kWh/day (1.2 in July/August) assumptions; Unsplash rooftop featured + panel cleaning and wet panels body images) went live 26 Oct 2026. The sitemap again stayed stale after seeding; the first production redeploy failed on a transient Google Fonts fetch in Turbopack, a retry worked. Inverter not turning on (`/blog/inverter-not-turning-on`, score 100, zobo tone, Magodo/Victoria Island in the headline, Ojota/Igando/Ipaja/Ebute Metta/Opebi in H2s and Ilasamaja in the body; covers dead vs on-but-no-output, battery breaker and terminals, flat battery, lithium BMS asleep, not working after power cut (priority setting, changeover), output breaker, not turning on automatically, after overload/short circuit, after lightning (SPD); Unsplash power-symbol featured + lightning body image) went live 10 Nov 2026. Can an inverter carry a pumping machine (`/blog/can-an-inverter-carry-a-pumping-machine`, score 100, zobo tone, focus keyword "inverter carry a pumping machine" since the checklist needs an exact match and "can inverter carry pumping machine" won't fit a readable title; Ikeja/Badore in the headline, Ikorodu/Ojodu/Lekki/Isheri/Agege/Alimosho/Gbagada in H2s, Surulere/Ogba/Akoka/Ikota in the body; covers start-up surge, pump HP vs watts, size by size 1.5kVA to 5kVA for 0.5HP to 2HP, borehole vs surface pump, "inverter pumping machine" (soft-start pump) mix-up, battery use, pumping on solar, float switches, pure sine wave; pump watt figures match the 3.5kVA/5kVA posts; Unsplash water-from-pipe featured (cropped to 16:9) + rooftop tank body image) went live 14 Nov 2026. The sitemap stayed stale again and a production redeploy fixed it. How many solar panels do I need (`/blog/how-many-solar-panels-do-i-need`, score 100, zobo tone, Ikoyi/Isolo in the headline, Surulere/Yaba/Lekki/Magodo/Ikorodu/Gbagada/Ajah/Festac/Sangotedo/VI in H2s, Ojodu in the body; panel counts per inverter follow `PACKAGES` (2/4/6/12) plus 3 for 2-2.5kVA, 24V 200Ah and 5kWh battery sums, 600W panels, a 3-step worked example, roof space, adding panels later; same ~1.6kWh/1.2kWh per 550W panel assumptions; Unsplash house roof featured + cropped panel close-up body image) went live 27 Nov 2026. Band A tariff in Lagos (`/blog/band-a-tariff-in-lagos`, score 100, zobo tone, Lekki/Ikeja in the headline, Surulere/Ikoyi/Yaba/Gbagada/Ajah/Festac/Magodo/Sangotedo/VI in H2s, Ikorodu in the body; covers what Band A is (bands A-E by hours), the rate (₦209.50/kWh before 7.5% VAT, the published rate in late 2026, with a "check your DisCo's tariff page" line since LASERC now regulates Lagos), why bills went up (April 2024 ₦68 to ₦225, then ₦206.80, then ₦209.50), how to check your band, no choosing your band, the 7-day downgrade rule and complaints, appliance cost table, cutting the bill, solar savings at ~1.6kWh/day per 550W panel with honest limits, a no-meter-bypass safety note; Unsplash meter wall featured + AC outdoor unit body image) went live 4 Dec 2026. If the Band A rate changes, update the figures in that post (seed file and Supabase row).
Home-size starting points in these posts follow the owner's `PACKAGES` in
`src/lib/costing.ts` (1.5kVA + 2 panels, 3.5kVA + 4, 5kVA + 6, 10kVA + 12, all
550W), so keep future posts on the same pairings. The 5kVA post's panel range was
changed to 6 to 10 to match. Live posts are only updated by patching Supabase
(the seed script skips existing slugs), so edit both the seed file and the row. Their battery-runtime and panel-count figures
assume ~4 peak sun hours/day (about 3 in July/August), 75% panel yield, 10%
inverter loss, tubular used to 50% and lithium to ~85%; keep later kVA posts
(1.5kVA, 10kVA) on the same assumptions so the numbers agree across posts.

**Next, in this order** (problem/how-to only, re-planned 28 Sept 2026 from
Nigerian autocomplete; focus keyword in brackets, then the autocomplete variants
the post should answer as H2 questions):

1. (published 28 Sept 2026, was: Why Is My Inverter Beeping?)
2. (published 3 Oct 2026 as `/blog/inverter-overload`, score 100, was: Inverter Showing Overload)
3. (published 9 Oct 2026 as `/blog/inverter-battery-not-giving-backup`, score 100, was: Inverter Battery Not Giving Backup? Why It Drains Fast)
4. (published 14 Oct 2026 as `/blog/inverter-showing-fault`, score 100, was: Inverter Showing Fault or Red Light)
5. (published 17 Oct 2026 as `/blog/inverter-keeps-tripping`, score 100, was: Why Does My Inverter Keep Tripping or Switching On and Off?)
6. (published 26 Oct 2026 as `/blog/solar-panel-not-charging-battery`, score 100, was: Solar Panel Not Charging Battery)
7. (published 1 Nov 2026 as `/blog/how-to-calculate-inverter-battery-backup-time`, score 100, was: How to Calculate Inverter Battery Backup Time)
8. (published 10 Nov 2026 as `/blog/inverter-not-turning-on`, score 100, was: Inverter Not Turning On: What to Check)
9. (published 14 Nov 2026 as `/blog/can-an-inverter-carry-a-pumping-machine`, score 100, was: Can an Inverter Carry a Pumping Machine?)

Re-planned 14 Nov 2026 under the "supply and install, not repair" rule: pure
repair topics (lithium battery not communicating, inverter making noise,
inverter heating up) were dropped. Buying-intent problems and how-tos come
first. Autocomplete (`gl=ng`) checked 14 Nov 2026:

10. (published 27 Nov 2026 as `/blog/how-many-solar-panels-do-i-need`, score 100, was: How Many Solar Panels Do I Need?) [how many solar panels do i need] (for a 1.5kVA / 2kVA / 3.5kVA / 5kVA / 10kVA inverter, to charge a 24V 200Ah battery, calculator; keep panel counts on the `PACKAGES` pairings and the ~4 sun-hour assumptions)
11. (published 4 Dec 2026 as `/blog/band-a-tariff-in-lagos`, score 100, was: Band A Tariff in Lagos: Why Your Light Bill Went Up and What You Can Do) [band a tariff in lagos] (band a tariff ikeja electric / ekedc, band a tariff rate, how to reduce electricity bill at home)
12. How to Run AC on Solar [how to run ac on solar] (at night, without battery, on solar panel, solar power)
13. How to Know an Original Lithium Battery [how to know original lithium battery] (how to know a good inverter battery; autocomplete also shows brand variants, don't name brands)
14. How to Know a Good Inverter Before You Buy [how to know a good inverter] (how to find best inverter for home, what to look for when buying an inverter, how do I know if my inverter is bad)
15. How to Charge an Inverter Battery With a Generator [how to charge inverter battery with generator] (can generator charge inverter battery, how to charge inverter battery at home; frame toward solar so the generator runs less)
16. Inverter Battery Water: How and When to Top It Up [inverter battery water] (water level, refill, which water to use; frame toward a lithium upgrade that needs no water)

**Instead of new posts, fold these searches into live posts:** "can 3.5kva
inverter carry ac" into the 3.5kVA post, "can 5kva inverter carry ac / freezer /
pressing iron" into the 5kVA post, "how to calculate inverter load / size" into
"what size inverter do I need", "solar companies in lagos" into "best solar
installers in Lagos".

**Dropped 28 Sept 2026** (not problems/how-tos): hybrid vs normal inverter, area
posts (Lekki, Ajah, VI, Ikeja; location pages cover them), grade A lithium,
3-bedroom sizing, 1.5kVA and 10kVA "what can it carry", diesel vs solar for
business, solar for offices, solar warranty, mono vs poly, how long solar panels
last, brand comparisons.

**Volumes:** autocomplete shows what's searched, not how much. For exact Lagos
numbers, run the focus keywords through the owner's Google Keyword Planner.

## Deployment (already done, for reference)

1. Supabase project created (`sxdhtbzzadbtsygwruyj`), `supabase/schema.sql` run in its SQL editor.
2. Env vars set in `.env.local` and in Vercel (`vercel env add`, all three environments: production, preview, development). See `.env.example` for the full list.
3. `npm run seed:admin` and `npm run seed:blog` run once locally against the live Supabase project.
4. Project linked to Vercel (`vercel link --repo`) and deployed. Custom domain `powernexasolutions.site` (and `www.`) purchased and attached through Vercel, DNS auto-configured since Vercel is the registrar.

To make further changes live: commit and push to `main`, Vercel auto-deploys.
To change an env var, use `vercel env rm <name> <environment>` then
`vercel env add <name> <environment>` (reads the value from stdin), for all
three environments, then push or redeploy to pick it up. The Vercel CLI is
occasionally flaky with transient "fetch failed" / "Not able to load teams"
errors, just retry the exact same command.

## Known open items

- My System SQL (`customer_systems`, `customer_system_events`,
  `customer_system_photos`, `customer_quotes`) was run in Supabase and
  confirmed by the owner on 26 Sept 2026. The full flow (save and reopen a
  quote, quote PDF, create a My System page, check-up alert, photo upload,
  customer page, logging a check-up, deletes) was tested end to end in a
  headless Edge browser the same day, and the QA records were deleted.
- A QA admin login exists, `qa@powernexasolutions.site` (name "QA Tester"),
  created 26 Sept 2026 for browser testing. The owner has the password.
  Delete it from `admin_users` if it's no longer wanted.

- Supplier price SQL (`supplier_price_items`, `leads.load_profile`) was run
  in Supabase and the Nexus Sept 2026 list (18 items) loaded, Sept 2026.
  Two Nexus entries still need owner confirmation: the 600W panel (sheet
  said ₦13,000, entered as ₦130,000) and the lithium batteries (sheet said
  "Not available" above them). Fix either in `/admin/pricing`.
- Accounts SQL (`business_jobs`, `business_expenses`, `founder_repayments`)
  was run in Supabase and confirmed on 23 Sept 2026.

- `analytics_events` table may still contain test rows from development and
  smoke-testing (curl calls, manual verification). The owner asked for these
  to be cleared so the dashboard starts clean at launch. Bulk deletes against
  Supabase get blocked by Claude Code's auto-mode safety classifier; the owner
  was given `delete from analytics_events;` to run themselves in the Supabase
  SQL editor. Unconfirmed whether they've run it yet, check before assuming
  the dashboard is clean.
- Owner asked twice for more FAQs "based on research" beyond the current set
  (4 on the homepage, more on `/faq`). Not yet actioned, do proper Lagos-specific
  research (forums, common objections) before writing new ones, not invented Q&As.
- Leads can be edited and archived from `/admin/leads` (archiving sets
  `archived_at` instead of deleting the row, hard delete was deliberately left
  out). Dashboard (`/admin`) has a Day/Month/Quarter/Year period dropdown
  (`src/components/admin/DashboardPeriodFilter.tsx`, `src/lib/date-range.ts`).
  The SQL for both (`archived_at` column, `dashboard_*` functions taking
  `start_ts, end_ts`) was confirmed live in Sept 2026.
