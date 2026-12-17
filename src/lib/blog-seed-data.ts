import type { PostInput } from "./blog";

type SeedPost = Omit<PostInput, "status" | "noindex"> & { publishedDaysAgo: number };

export const BLOG_SEED_POSTS: SeedPost[] = [
  {
    slug: "solar-panel-installation-cost-in-lagos",
    title: "How Much Does Solar Panel Installation Cost in Lagos? (Price Guide)",
    excerpt:
      "A clear look at what actually drives solar and inverter installation cost in Lagos, so you can budget before you call anyone.",
    category: "Pricing",
    tags: ["pricing", "solar panels", "budgeting"],
    focusKeyword: "solar panel installation cost in lagos",
    metaTitle: "Solar Panel Installation Cost in Lagos (What Drives the Price)",
    metaDescription:
      "What actually determines solar panel installation cost in Lagos: load size, battery type, inverter rating, and more. Get a realistic budget before you request a quote.",
    featuredImageAlt: "Solar panel installation cost factors in Lagos, Nigeria",
    authorName: "PowerNexa Solutions Team",
    publishedDaysAgo: 60,
    content: `If you've searched for solar panel installation cost in Lagos, you've probably noticed something frustrating. Every installer quotes a different number, and none of the numbers explain themselves. This guide fixes that. We'll walk through exactly what drives the price up or down, so you can budget realistically before you request a quote.

## Why there's no single price

Two homes with the same number of bedrooms can need completely different systems. A family running two air conditioners, a deep freezer, and a home office draws far more power than a family running lights, a fridge, and a TV. Since the system is built around what you actually use, the price follows the load, not the size of your house.

This is also why we don't publish a fixed price list on this site. A number that doesn't apply to your situation isn't useful, it's misleading. Instead, here's what actually goes into your final quote.

## The six factors that set your price

### 1. Your load (what you're powering)

This is the single biggest driver of cost. Before anything else, we calculate the combined wattage of what you want to run at the same time: lights, fans, a fridge, a TV, a router, possibly an air conditioner or two, a washing machine, or office equipment. More load means a bigger inverter, more panels, and more battery capacity, which means a higher price.

### 2. Battery type and capacity

You'll usually choose between lithium (LiFePO4) and tubular batteries. Lithium costs more upfront but lasts significantly longer, charges faster, and needs almost no maintenance. Tubular costs less to buy today but needs regular attention and typically gets replaced more often. Read our full [lithium vs tubular battery comparison](/blog/solar-battery-types-lithium-vs-tubular) for a detailed breakdown. On top of chemistry, capacity (measured in Ah, or amp-hours) directly affects price: more backup hours means more battery capacity means a higher cost.

### 3. Inverter size and wave type

Inverters are rated in kVA. A small home running lights and a fridge might need a modest inverter, while a home running multiple air conditioners needs a much larger one. We only install pure sine wave inverters, which cost more than cheap modified sine wave units but protect your appliances properly. See our [inverter installation](/services/inverter-installation) page for more on why wave shape matters.

### 4. Panel wattage and count

More panels, or higher-wattage panels, generate more electricity and reduce how much you depend on the grid or a generator, but they also cost more upfront. Roof space and budget both play into how many panels make sense for your property.

### 5. Roof and installation conditions

The type of roof, how easy it is to access, and the distance between your panels, inverter, and battery room all affect labour and material costs. A straightforward bungalow roof is quicker and cheaper to work with than a complex multi-level roof with limited access.

### 6. Warranty and backup duration

A longer written warranty and a system designed to carry you through extended outages, not just a few hours, typically costs more than a basic short-backup setup. This is a trade-off worth discussing openly with your installer rather than discovering later.

## Three common starting points

Instead of fake prices, most Lagos households and businesses fall into one of three groups. Studio flats and small apartments usually go for essential backup: lights, fans, a fridge, and device charging, at a lower cost with a shorter backup time. Three to five bedroom homes usually want a whole-home system that also covers a TV, a router, and one or two air conditioners, at a mid-range cost with longer backup. Offices, clinics, schools, and multi-home estates fall under commercial and estate systems, which have critical equipment that can't afford downtime and get priced per project after a load assessment.

See our full [pricing guide](/pricing) for more detail on these tiers.

## How to get an accurate number

The only way to get a price that actually applies to you is a load assessment. We do a site assessment where we look at your appliances, your electricity bill, and your property, then hand you a written quote with everything explained. No pressure, no hidden line items.

If you're ready, [get a quote](/get-a-quote) or message us on WhatsApp with what you're trying to power, and we'll tell you what it will realistically take.

## A quick word on comparing installers

When you get quotes from different installers, don't just compare the bottom-line number. Ask what's included: panel brand and wattage, inverter brand and kVA rating, battery chemistry and capacity, warranty length, and installation timeline. Two quotes that look similar on price can be very different systems. For more on that, read [what to check before you hire a solar installer in Lagos](/blog/best-solar-installers-in-lagos-what-to-check).`,
  },
  {
    slug: "best-solar-installers-in-lagos-what-to-check",
    title: "Best Solar Installers in Lagos: What to Check Before You Pay Anyone",
    excerpt:
      "Solar is an expensive, long-term investment. Here's exactly what to check before you hand your money to any installer in Lagos.",
    category: "Guides",
    tags: ["installers", "trust", "checklist"],
    focusKeyword: "solar installers in lagos",
    metaTitle: "Best Solar Installers in Lagos: A Buyer's Checklist",
    metaDescription:
      "Before you hire any of the solar installers in Lagos, check their load calculation, written quotes, warranty terms, and battery specifics first.",
    featuredImageAlt: "Checklist for choosing among solar installers in Lagos",
    authorName: "PowerNexa Solutions Team",
    publishedDaysAgo: 55,
    content: `Solar installers in Lagos are easy to find and hard to tell apart. Solar and inverter systems are a serious investment, and Lagos has no shortage of installers competing for your money. Some are excellent. Some will sell you whatever is sitting in their store, regardless of whether it fits your home. Here's how to tell the difference before you pay a deposit.

## 1. Do they calculate your load, or just ask "how many rooms"?

A proper installer asks about your actual appliances: how many air conditioners, whether you run a freezer, how many hours of backup you want, whether you work from home. If an installer quotes you a system based only on the number of bedrooms in your house, that's a warning sign. Room count tells you almost nothing about power consumption.

## 2. Do they give you a written quote?

A verbal number is not a quote. A proper quote is written down and includes panel wattage and count, inverter brand and kVA rating, battery chemistry and capacity, labour cost, and timeline. If an installer is reluctant to put things in writing, ask yourself why.

## 3. Do they explain the trade-offs?

Every solar decision involves a trade-off: lithium costs more but lasts longer than tubular, more panels cost more but reduce grid dependence faster, a bigger battery bank costs more but gets you through longer outages. A trustworthy installer walks you through these trade-offs instead of just pushing the most expensive option, or the cheapest one.

## 4. What warranty do they actually offer?

Ask specifically: what's covered, for how long, and what voids it? A vague "we give warranty" answer isn't good enough. You want a written workmanship warranty separate from the manufacturer's warranty on the panels, inverter, and batteries. Read more in our guide on [what warranty to expect from a Lagos solar installer](/blog/solar-panel-installation-cost-in-lagos).

## 5. Can they show you how they'll wire the system?

Poor wiring is one of the most common causes of solar system failures and, in worse cases, fire risk. Ask how they plan to handle the changeover between grid and inverter power, how they'll earth the system, and whether they isolate circuits properly. An installer who can't answer clearly hasn't done this enough times.

## 6. Do they offer maintenance, or disappear after installation?

Solar and inverter systems need occasional maintenance: panel cleaning, connection checks, battery health tests. Ask whether the installer comes back to check the system, or only shows up again if something breaks. Every system we install gets two free check-ups in its first year, at 6 and 12 months.

## 7. Are they actually based in Lagos?

Response time matters. If your inverter starts beeping at 11pm or a battery connection comes loose, you want an installer who can reach you quickly, not one juggling jobs across multiple states. Ask where their team is actually based and how they handle emergency callouts.

## 8. Do they size for your area's specific conditions?

Lagos has its own quirks: harmattan dust that builds up on panels, heavy rainy-season downpours that test roof mounting and waterproofing, and estate-specific wiring rules in places like [VGC](/locations/vgc) or [Lekki Phase 1](/locations/lekki-phase-1). An installer who has actually worked in Lagos will factor these in without being asked.

## A simple test before you commit

Ask the installer this one question: "If I only wanted to power my fridge, lights, and phone charging for now, and add more later, could you design for that?" A good installer will say yes and explain how, because they understand systems can be designed to expand. An installer who only sells one fixed package, take that as a signal.

## Ready to compare?

If you want a written, load-based quote to compare against what you've already received, [request a quote](/get-a-quote) or message us on WhatsApp. We'll walk you through exactly what we're proposing and why, so you can make an informed decision either way.`,
  },
  {
    slug: "solar-and-inverter-installation-lagos-complete-guide",
    title: "Solar and Inverter Installation in Lagos: The Complete Homeowner's Guide",
    excerpt:
      "Everything a Lagos homeowner needs to know before installing solar panels, an inverter, and battery backup, in one guide.",
    category: "Guides",
    tags: ["solar", "inverter", "guide"],
    focusKeyword: "solar and inverter installation in lagos",
    metaTitle: "Solar and Inverter Installation in Lagos: Complete Guide",
    metaDescription:
      "A complete guide to solar and inverter installation in Lagos: how the components work together, what it costs, and how the process runs from start to finish.",
    featuredImageAlt: "Homeowner's guide to solar and inverter installation in Lagos",
    authorName: "PowerNexa Solutions Team",
    publishedDaysAgo: 50,
    content: `If you're starting to research solar and inverter installation in Lagos, you've probably realized there's more to it than picking a package off a price list. This guide covers the whole picture: how the components work together, what decisions you'll need to make, and how the installation process actually runs.

## The three components, explained simply

A backup power system for a Lagos home has three main parts, and it's worth understanding how they relate before you talk to any installer.

Solar panels generate electricity from sunlight. On their own, they don't store power or run your appliances directly, they just produce electricity while the sun is up.

The inverter does two jobs. It converts electricity into the form your appliances use, and it manages switching between power sources, solar, battery, generator, or grid, depending on what's available. See our [inverter installation](/services/inverter-installation) page for more detail.

The battery stores power so you have backup when the sun isn't shining or the grid is down. Without a battery, solar panels only help you during daylight hours while the sun is actually out.

Many Lagos homes start with just an inverter and battery for grid backup, then add solar panels later to reduce how much they depend on the grid and to extend backup time. Either approach is valid, and a good installer will tell you honestly which order makes sense for your budget.

## Step 1: Work out your load

Before you think about brands or specs, list out what you actually want to run: lights, fans, a fridge, a TV, a router, air conditioners, a washing machine, office equipment. Add up the wattage (usually printed on the appliance or its manual) and think about how many hours a day you'd realistically run each one. This single exercise saves more money than any negotiation on price, because it stops you from paying for capacity you'll never use, or worse, buying a system that can't actually carry your home.

## Step 2: Decide on backup duration

How many hours of backup do you want during an outage? A few hours to get through the evening is very different from wanting to run your whole home overnight. This decision drives your battery capacity directly.

## Step 3: Choose your battery type

Lithium (LiFePO4) batteries cost more upfront, last significantly longer, charge faster, and need almost no maintenance. Tubular batteries cost less to buy but need regular water top-ups and typically last fewer years before replacement. We cover this in detail in our [battery type comparison](/blog/solar-battery-types-lithium-vs-tubular).

## Step 4: Size your inverter

Your inverter's kVA rating needs to comfortably cover your combined load, with margin for appliances that draw extra power when they start up (like air conditioners and fridges). An undersized inverter trips constantly. An oversized one wastes money. This is exactly the kind of calculation a proper site visit is for.

## Step 5: Decide how many solar panels, if any

If you're adding panels, the count and wattage depend on how much of your daily consumption you want to offset, your roof space, and your budget. More panels mean faster payback on fuel and grid costs, but a higher upfront investment.

## What the installation process actually looks like

A properly run installation follows a predictable sequence:

1. Load and site assessment. An installer visits, reviews your appliances and electricity bill, and inspects your roof and wiring.
2. Written quote. You receive a document showing exactly what's being installed and why, with pricing broken down.
3. Mounting and wiring. Panels are mounted and earthed, the inverter and battery are installed, and the changeover wiring is set up.
4. Testing. The system is tested under its actual load before the installer calls the job complete.
5. Handover. You get a walkthrough of the system, your warranty documents, and a maintenance schedule.

Most residential jobs take one to three days on-site once equipment has arrived. Read more in our guide on [how long solar installation actually takes](/blog/how-long-does-solar-installation-take-in-lagos).

## Common mistakes to avoid

A roof full of panels is wasted if your inverter can't handle the output or your battery can't store it, so never buy panels without matching them to the rest of the system. Choosing based on price alone is another common trap: the cheapest quote often means the cheapest components, and that usually shows up later as more frequent repairs. Skipping the load calculation and guessing your system size from your house size or your old generator's kVA rating leads to systems that are either undersized or oversized. And always ask about warranty terms before you pay a deposit, not after something breaks.

## Where PowerNexa fits in

We install and maintain solar, inverter, and battery systems across Lagos, including [Victoria Island](/locations/victoria-island), [Lekki Phase 1](/locations/lekki-phase-1), [Ikoyi](/locations/ikoyi), [Ajah](/locations/ajah), and beyond. Every project starts with the load calculation described above, not a generic package. If you're ready to get specific numbers for your home, [request a quote](/get-a-quote) and we'll take it from there.`,
  },
  {
    slug: "inverter-vs-generator-lagos",
    title: "Inverter vs Generator in Lagos: Which Saves You More Money?",
    excerpt:
      "A honest comparison of inverter and battery systems against petrol and diesel generators for Lagos homes and businesses.",
    category: "Comparisons",
    tags: ["inverter", "generator", "comparison"],
    focusKeyword: "inverter vs generator in lagos",
    metaTitle: "Inverter vs Generator in Lagos: An Honest Comparison",
    metaDescription:
      "Comparing an inverter vs generator in Lagos: running cost, noise, maintenance, and lifespan, side by side, so you know which fits your home.",
    featuredImageAlt: "Comparing inverter systems and generators for Lagos homes",
    authorName: "PowerNexa Solutions Team",
    publishedDaysAgo: 45,
    content: `Choosing between an inverter vs generator in Lagos comes down to more than the price tag on day one. Almost every Lagos household has owned or currently owns a generator. It's a familiar, understood technology. An inverter and battery system is a bigger upfront decision, so it's worth comparing the two honestly, without exaggerating either side.

## Inverter vs generator in Lagos: upfront cost

Generators are cheaper to buy upfront, often by a wide margin, especially small petrol units. An inverter and battery system costs more to install initially, and that gap grows if you add solar panels on top. This is the main reason generators remain common despite their downsides.

## Running cost

This is where the comparison shifts. A generator needs fuel every single time you run it, petrol or diesel, and Lagos fuel prices are not something you control. An inverter and battery system draws its stored charge from the grid (topping up when power is available) or from solar panels if installed, with no daily fuel purchase. Over time, the ongoing fuel cost of a generator adds up in a way that a one-time equipment investment doesn't.

## Noise and fumes

A generator running in a compound is loud. Diesel or petrol fumes are also a genuine health concern, especially for households with children, the elderly, or anyone with respiratory issues. An inverter and battery system is silent. This alone is why many households upgrade after their first generator wears out.

## Maintenance

Generators need regular servicing, oil changes, and eventually part replacements as the engine wears from mechanical use. Inverter and battery systems need far less hands-on maintenance, mainly periodic checks on connections and battery health. There's no engine, so there's no oil to change or spark plug to replace.

## Lifespan

A well-maintained generator can last for years, but engine wear is constant with use and heavy daily running shortens its life considerably. A quality inverter, paired with the right battery (especially lithium), can run for many years with proper care. There are no moving engine parts, so daily wear is much lower.

## Reliability during outages

Both systems provide backup, but they behave differently. A generator needs to be manually started, or has an auto-start feature on higher-end units. Either way, it needs fuel on hand at all times, and that isn't always guaranteed during a fuel scarcity period. An inverter and battery system switches over automatically and instantly, with no dependence on having fuel in stock.

## Environmental impact

Generators burn fossil fuel directly in your compound. An inverter and battery system, especially paired with solar panels, has a much smaller day-to-day environmental footprint, since it either draws stored grid power or generates electricity from sunlight.

## Which one actually saves you money?

It depends on your time horizon and how often you experience outages. If outages are rare and short in your area, a generator's lower upfront cost might make sense for occasional use. If outages are frequent, as they are in most of Lagos, the ongoing fuel cost of a generator adds up quickly against the one-time cost of an inverter and battery system. Many households run both: an inverter and battery for daily, frequent backup, with a generator kept as a backup for extended outages or high-demand periods.

## A realistic middle ground

You don't have to choose one and abandon the other overnight. A common, sensible path is to install an inverter and battery system sized for your daily needs. Keep an existing generator as an occasional backup, then add solar panels later to cut how much you rely on either the grid or fuel. This spreads the investment out and lets you feel the benefit immediately without overcommitting upfront.

## Getting a system sized for your actual usage

If you're considering the switch, the right next step is a load assessment, not a guess based on your current generator's kVA rating. See our [inverter installation](/services/inverter-installation) service or [request a quote](/get-a-quote) to get a system sized around what you actually run, with pricing explained in writing.`,
  },
  {
    slug: "solar-battery-types-lithium-vs-tubular",
    title: "Lithium vs Tubular Battery in Lagos: Which Should You Choose?",
    excerpt:
      "Lithium or tubular battery for your solar or inverter system? Here's a straightforward comparison for Lagos conditions.",
    category: "Guides",
    tags: ["batteries", "lithium", "tubular"],
    focusKeyword: "lithium vs tubular battery in lagos",
    metaTitle: "Lithium vs Tubular Battery in Lagos: Which Is Right for You?",
    metaDescription:
      "A clear comparison of lithium vs tubular battery in Lagos for solar and inverter systems: cost, lifespan, maintenance, and which suits your budget.",
    featuredImageAlt: "Lithium vs tubular battery comparison for Lagos solar systems",
    authorName: "PowerNexa Solutions Team",
    publishedDaysAgo: 40,
    content: `Choosing between a lithium vs tubular battery in Lagos is the biggest decision left once you've settled on solar panels and an inverter. Both work. They just serve different budgets and priorities.

## Lithium vs tubular battery: how each type works, briefly

Tubular batteries are a type of lead-acid battery built with tube-shaped plates that improve durability compared to older flat-plate designs. They're a familiar technology in Nigeria and widely available.

Lithium (LiFePO4) batteries use lithium iron phosphate chemistry. It's one of the safer, more stable lithium chemistries available, with a strong track record for solar and backup power use.

## Upfront cost

Tubular batteries cost less to purchase initially, which is why they remain a popular starting point for households on a tighter budget. Lithium batteries cost more upfront, sometimes significantly more, for the same usable capacity.

## Lifespan

This is where lithium usually pulls ahead. Tubular batteries typically need replacement more frequently than lithium batteries under similar usage patterns, especially if they aren't maintained properly. Lithium batteries are generally rated for a much higher number of charge cycles, which translates to a longer usable life under normal, day-to-day backup use.

## Maintenance

Tubular batteries need regular attention: topping up with distilled water, keeping terminals clean, and monitoring for signs of sulfation if they're left discharged for long periods. Skipping this maintenance shortens their life considerably. Lithium batteries need essentially no manual maintenance, since they don't use liquid electrolyte that needs topping up.

## Weight and space

Lithium batteries are considerably lighter and more compact than tubular batteries of similar capacity. That matters if you're tight on space or installing somewhere harder to access.

## Charging speed and efficiency

Lithium batteries generally charge faster and use the energy put into them more efficiently than tubular batteries, which lose more energy as heat during charging and discharging.

## Depth of discharge

Here's a technical point worth understanding. Tubular batteries are usually only discharged to around 50% of their capacity to protect their lifespan. In practice, that means you only get to use about half of the rated capacity regularly. Lithium batteries can typically be discharged much deeper, often to 80-90%, without meaningfully shortening their life. This means a lithium battery's usable capacity is often much closer to its rated capacity than a tubular battery's.

## Lithium vs tubular battery in Lagos: which one should you choose?

Tubular makes sense if your upfront budget is tight, you don't mind regular maintenance, and you want a familiar, widely serviceable technology. Lithium makes sense if you want the lowest cost per year of use, minimal maintenance, and a longer lifespan, and you don't mind paying more today to get that.

Many Lagos homeowners who started with tubular batteries switch to lithium when it's time to replace, once they've felt the cost and hassle of maintenance and shorter lifespan firsthand.

## A note on safety

Not all lithium chemistries are equal. LiFePO4 is widely regarded as one of the safest lithium battery chemistries for home energy storage, more thermally stable than some other lithium types you may have heard about in other contexts (like consumer electronics). When we recommend lithium for a home installation, LiFePO4 is what we mean and what we install.

## Getting the right battery for your situation

The right choice depends on your budget, how much backup capacity you need, and how much ongoing maintenance you're willing to do. See our [battery replacement and storage service](/services/battery-replacement-storage) for details on both options, or [request a quote](/get-a-quote) and we'll recommend based on your specific situation, not just push whichever is more profitable for us.`,
  },
  {
    slug: "how-long-does-solar-installation-take-in-lagos",
    title: "How Long Does Solar Panel Installation Take in Lagos?",
    excerpt:
      "A realistic timeline for solar and inverter installation in Lagos, from first site visit to a fully commissioned system.",
    category: "Guides",
    tags: ["installation", "timeline", "process"],
    focusKeyword: "how long does solar panel installation take in lagos",
    metaTitle: "How Long Does Solar Panel Installation Take in Lagos?",
    metaDescription:
      "How long does solar panel installation take in Lagos? A realistic timeline from the first site visit to a fully tested, commissioned system.",
    featuredImageAlt: "Timeline showing how long solar panel installation takes in Lagos",
    authorName: "PowerNexa Solutions Team",
    publishedDaysAgo: 35,
    content: `How long does solar panel installation take in Lagos? That's one of the most common questions we get, right after "how much does this cost." Here's a realistic breakdown, not a marketing promise.

## The solar panel installation timeline in Lagos, stage by stage

## Stage 1: First contact to site visit (same day to a few days)

Once you reach out by phone, WhatsApp, or our [quote form](/get-a-quote), we confirm details fast. A site assessment is usually booked within the same business day, depending on our current schedule. During the visit, we review your appliances, your electricity bill, and inspect your roof and wiring.

## Stage 2: Written quote (usually within a day or two of the visit)

After the site visit, we put together a written quote covering panel count and wattage, inverter size, battery type and capacity, labour, and timeline. This isn't instant because it involves actually calculating your load properly rather than reading off a price list.

## Stage 3: Decision and scheduling (your pace)

There's no pressure to decide on the spot. Once you're ready to proceed, we schedule the installation date, which depends on equipment availability and our current job queue.

## Stage 4: Equipment sourcing (varies)

If the specific panels, inverter, or batteries you've chosen need to be sourced, this can add time before installation begins. Standard, commonly stocked equipment moves faster than custom or less common specifications.

## Stage 5: Installation (1 to 3 days for most homes)

This is the part people usually mean when they ask "how long will it take." For most residential installations, the on-site work, mounting panels, running wiring, installing the inverter and battery, takes one to three days. The exact time depends on system size and roof complexity. A simple inverter and battery installation without panels can sometimes be completed in a single day. A larger system with many panels and a complex roof can take longer.

Commercial and estate projects, covered under our [commercial solar for business](/services/commercial-solar-for-business) service, vary more widely based on scope and are scheduled individually.

## Stage 6: Testing and commissioning (part of the final day)

Before we consider a job finished, we test the system with your own appliances running, not a simulated test, to confirm everything performs as expected. This is also when you get a full walkthrough of your system and your warranty documents.

## What can extend the timeline

Heavy rain can delay roof work for safety reasons. Difficult roof access or a building management approval process, common in some estates and high-rises, can add time before work even starts. A request for a specific brand or spec that isn't in regular stock takes longer to source. And every so often, an installer finds an existing wiring issue on-site that needs attention before a new system can be safely connected. We flag this during the site visit wherever we can, so it isn't a surprise later.

## What doesn't need to slow things down

A well-organized installer with your load calculation already done, equipment confirmed, and a clear installation day plan should not need to "figure things out" once the team is on-site. If an installation is dragging on for reasons that were foreseeable at the quote stage, that's usually a sign of poor planning rather than a genuinely difficult job.

## Planning around your schedule

If you run a business, see our note on [scheduling installation around business hours](/services/commercial-solar-for-business) to minimize disruption. For homes, we work with you to pick installation days that fit your schedule, including weekends where needed.

Ready to get a specific timeline for your property? [Request a quote](/get-a-quote) and we'll give you a realistic date range based on your system size and our current schedule, not an optimistic guess.`,
  },
  {
    slug: "what-can-a-3-5kva-inverter-carry",
    title: "What Can a 3.5kVA Inverter Carry? AC, Freezer and Pumping Machine",
    excerpt:
      "Which ACs, freezers, pumping machines and irons a 3.5kVA inverter can run in a Lagos home, how long the batteries last, and how many solar panels it needs.",
    category: "Guides",
    tags: ["inverter", "sizing", "3.5kva"],
    focusKeyword: "what can a 3.5kva inverter carry",
    metaTitle: "What Can a 3.5kVA Inverter Carry? A Lagos Home Guide",
    metaDescription:
      "What can a 3.5kVA inverter carry? See what AC, freezer, pumping machine and iron it runs in a Lagos home, how long batteries last, and how many panels it needs.",
    featuredImageAlt: "What can a 3.5kVA inverter carry: an inverter and battery bank in a Lagos home",
    authorName: "PowerNexa Solutions Team",
    publishedDaysAgo: 0,
    content: `"Can my 3.5kVA carry AC?" Lagos homeowners ask this a lot before they buy an inverter. This guide answers what can a 3.5kVA inverter carry, appliance by appliance: the AC, the freezer, the pumping machine, the pressing iron. It also covers how long the batteries will last when NEPA takes light, and how many solar panels you need to charge them.

The short answer: a 3.5kVA inverter runs a normal family home well. It can carry fans, lights, TVs, a fridge, a freezer and one small inverter AC. It struggles when heavy appliances start at the same time.

## First, what 3.5kVA means in watts

Inverters are sold in kVA, but your appliances are labelled in watts. They are not the same number.

Many older 3.5kVA inverters give about 2,800 watts (3.5 × 0.8). Many newer ones give 3,000 watts or a bit more. Check the "rated output power" line on the inverter's label or manual. That watts figure is your true limit.

Don't plan to use all of it. Keep your normal load under about 80% of the rated watts, so around 2,300 to 2,500 watts at a time. That leaves room for motors to start and keeps the inverter from running hot.

Most 3.5kVA inverters run on a 24V battery bank. That usually means two 12V batteries, or one 24V lithium battery.

## So, what can a 3.5kVA inverter carry?

Here are typical figures for common Lagos appliances. Your own appliance labels are the final word, since models differ.

| Appliance | Typical running watts | Can a 3.5kVA carry it? |
|---|---|---|
| LED bulbs (10 of them) | 70 to 100W | Yes |
| Standing or ceiling fans (3) | 150 to 250W | Yes |
| TV and decoder | 80 to 150W | Yes |
| Wi-Fi router and phone chargers | 20 to 50W | Yes |
| Laptop | 50 to 90W | Yes |
| Fridge | 100 to 200W | Yes |
| Chest freezer | 100 to 200W | Yes |
| Washing machine (no hot wash) | 400 to 800W | Yes, when the AC is off |
| Microwave | 1,000 to 1,500W | Yes, for short use |
| Pressing iron | 1,000 to 1,200W | Yes, but it drains the battery fast |
| 1HP inverter AC | 600 to 900W | Yes |
| 1HP non-inverter AC | 900 to 1,200W, with a big start-up surge | Risky |
| 1.5HP inverter AC | 900 to 1,300W | Yes, alone, for a short time |
| 2HP AC | 1,500W and up | No |
| 0.5HP pumping machine | about 400 to 500W, with a start-up surge | Yes |
| 1HP pumping machine | about 750 to 1,000W, with a big start-up surge | Only with other heavy loads off |
| Electric kettle, hot plate, water heater | 1,500 to 3,000W | No |

### Can a 3.5kVA inverter carry AC?

Yes, if it's the right AC.

An inverter AC starts slowly. It ramps its compressor up instead of jumping to full power, so its start-up draw stays low. A 1HP inverter AC runs comfortably on a 3.5kVA inverter alongside your fans, lights and fridge.

A non-inverter AC (the older, cheaper type) is different. When its compressor kicks in, it can pull three to five times its running power for a moment. On a 3.5kVA inverter, that surge can trip the overload alarm or shut the inverter down, especially if other things are already on.

A 1.5HP inverter AC will run on a 3.5kVA inverter, but it takes a big share of the capacity. It will also empty a small battery bank in a couple of hours. A 2HP AC is too much for a 3.5kVA inverter. If you want AC most nights, look at a [5kVA inverter](/blog/what-can-a-5kva-inverter-carry) instead.

### Can a 3.5kVA inverter carry a freezer?

Yes. A fridge and a chest freezer together are well within a 3.5kVA inverter's limit. Both have a short start-up surge when the compressor kicks in, but it's small enough for a 3.5kVA to handle.

Watch the battery instead. A freezer runs all night, so it slowly uses stored power while you sleep.

### Can a 3.5kVA inverter carry a pumping machine?

A 0.5HP pumping machine, yes. A 1HP pumping machine can start on many 3.5kVA inverters, but only when the AC, iron and microwave are off. Water pumps pull a large surge at start-up, and that surge plus an AC can go over the limit.

The easy fix is to pump water in the afternoon when the sun is strong or when NEPA is on, with the AC off.

### Pressing iron and microwave

A 3.5kVA inverter can carry both, one at a time. The problem is the battery. A pressing iron uses about 1,000 to 1,200 watts, so 30 minutes of ironing can use a big chunk of a small battery bank. Iron when there's light or strong sun, not at 10pm on battery.

## What a 3.5kVA inverter should not carry

Anything that heats with electricity. Electric kettles, hot plates, electric cookers and water heaters use 1,500 to 3,000 watts each. They either overload a 3.5kVA inverter or empty the batteries in minutes. Keep these on gas or on NEPA.

## How long will the batteries last?

This depends on the battery bank, not the inverter. Here is a rough guide for a typical night load of about 500 watts (fans, lights, TV, fridge and router):

- Two 12V 200Ah tubular batteries store about 4.8kWh. You should only use about half of that to protect them, so roughly 2.4kWh. That's about 4 hours at 500 watts.
- One 24V 200Ah lithium battery also stores about 4.8kWh, but you can safely use most of it, around 4kWh. That's about 7 hours at 500 watts.

Add a 1HP inverter AC and the load climbs to around 1,200 watts. The same batteries then last less than half as long.

Our guide on [lithium vs tubular batteries](/blog/solar-battery-types-lithium-vs-tubular) explains the trade-offs in more detail.

## How many solar panels for a 3.5kVA inverter?

For most Lagos homes, 4 to 6 panels of 450 to 550 watts each is a good range. That gives about 2,000 to 3,000 watts of panels.

Lagos gets about 4 peak sun hours a day across the year. In July and August it can drop to about 3. After losses from heat, dust and wiring, a 450-watt panel gives around 1 to 1.4kWh a day. Six of them can refill a 4.8kWh battery bank and run your daytime load on most days.

Two things can change your number:

1. Your inverter's solar input limit. Check this first. Some 3.5kVA inverters only accept about 1,000 to 1,600 watts of panels. Others take 4,000 watts or more. Check the "max PV input power" on the label before buying panels. Extra panels past this limit do nothing.
2. When you use power. If your family is home in the daytime running fans and a freezer, you need more panels than a home that's empty until evening.

## Signs your load is too big for a 3.5kVA

- The inverter beeps or shows "overload" when the AC or pump starts
- The inverter shuts down, then restarts, when a big appliance switches on
- The batteries are flat long before morning
- The inverter or battery area feels very hot

If you see these, the fix may be moving one or two heavy appliances to NEPA-only times. Or it may be time for a bigger inverter or more battery storage.

## Get your load checked before you buy

Adding up your appliances on paper is a good start. But an installer should also check your wiring, your changeover, where the inverter will sit, and what you really run at night. That's what our [inverter installation](/services/inverter-installation) visit is for.

You can send us your list of appliances on WhatsApp and ask questions at no cost. When you're ready, [get a quote](/get-a-quote) and we'll book a site assessment and give you a written plan for your home.`,
  },
  {
    slug: "what-can-a-5kva-inverter-carry",
    title: "What Can a 5kVA Inverter Carry? AC, Pumping Machine and More",
    excerpt:
      "Which ACs, pumping machines and home appliances a 5kVA inverter can run in Lagos, how long different battery banks last, and how many solar panels it needs.",
    category: "Guides",
    tags: ["inverter", "sizing", "5kva"],
    focusKeyword: "what can a 5kva inverter carry",
    metaTitle: "What Can a 5kVA Inverter Carry? A Lagos Home Guide",
    metaDescription:
      "What can a 5kVA inverter carry? See if it runs a 1.5HP or 2HP AC and a pumping machine in a Lagos home, how long batteries last, and how many panels it needs.",
    featuredImageAlt: "What can a 5kVA inverter carry: an inverter and lithium battery setup in a Lagos home",
    authorName: "PowerNexa Solutions Team",
    publishedDaysAgo: 0,
    content: `A 5kVA inverter is the size to look at when you want to run AC on backup, not only fans and lights. But "5kVA" on the box doesn't tell you what you can switch on when NEPA takes light. This guide covers what can a 5kVA inverter carry, appliance by appliance, how long the batteries last, and how many solar panels you need.

The short answer: a 5kVA inverter can carry a whole family home, including a 1.5HP inverter AC, a freezer and a pumping machine. What limits it most is battery size, not the inverter.

## What 5kVA means in watts

Inverters are rated in kVA, but appliances are labelled in watts.

Older 5kVA inverters give about 4,000 watts (5 × 0.8). Many newer hybrid inverters give the full 5,000 watts. Look for "rated output power" on the label or in the manual. That watts figure is your true limit.

For everyday use, keep your running load under about 80% of it. That's roughly 3,200 watts on an older unit and 4,000 watts on a newer one. The spare room lets motors start without tripping the inverter.

Most 5kVA inverters run on a 48V battery bank. That's usually four 12V batteries in series, or one 48V lithium battery.

## So, what can a 5kVA inverter carry?

These are typical figures. Check your own appliance labels, since models differ.

| Appliance | Typical running watts | Can a 5kVA carry it? |
|---|---|---|
| Lights, fans, TVs, router, chargers | 300 to 600W together | Yes |
| Fridge and chest freezer | 200 to 400W together | Yes |
| Washing machine (no hot wash) | 400 to 800W | Yes |
| Microwave | 1,000 to 1,500W | Yes |
| Pressing iron | 1,000 to 1,200W | Yes |
| 1HP inverter AC | 600 to 900W | Yes |
| 1.5HP inverter AC | 900 to 1,300W | Yes |
| 1.5HP non-inverter AC | 1,100 to 1,500W, with a big start-up surge | Usually, if little else is starting at the same time |
| 2HP inverter AC | 1,400 to 1,900W | Yes, but it drains the battery fast |
| Two 1HP inverter ACs | 1,200 to 1,800W together | Yes, with a large battery bank |
| 1HP to 1.5HP pumping machine | 750 to 1,100W, with a big start-up surge | Yes, with the ACs off while it starts |
| Water heater | 1,500 to 3,000W | Not on battery |
| Electric cooker or hot plate | 1,500 to 2,000W per ring | No |

### Can a 5kVA inverter carry a 1.5HP AC?

Yes. If you want a 1.5HP AC on backup, this is the size to look at. A 1.5HP inverter AC runs comfortably, with room left for fans, lights, the fridge and the freezer.

A non-inverter AC pulls a large surge each time its compressor starts, often three to five times its running power. A 5kVA inverter can usually handle one of these. Trouble starts when the AC kicks in at the same moment as a pump or a microwave. If you're buying a new AC, an inverter type is kinder to your backup system.

### Can a 5kVA inverter carry a 2HP AC?

It can start and run one. A 2HP inverter AC uses around 1,400 to 1,900 watts. Add the rest of the house and you are near the limit of an older 4,000-watt unit. The bigger issue is storage. At that load, a four-battery tubular bank will be flat in about two hours.

If you want a 2HP AC, or two ACs, running through the night, plan the battery bank around that first. A single 5kVA inverter can't make up for too little storage.

### Can a 5kVA inverter carry a pumping machine?

Yes. A 1HP or 1.5HP pumping machine is fine on a 5kVA inverter. Pumps have a heavy start-up surge, so it's still wise to pump when the ACs are off, or during the day when the sun is strong and the panels are doing the work.

### Pressing iron, microwave and washing machine

A 5kVA inverter carries all of these. You can run the washing machine and iron at the same time as your fans and fridge. Each of them takes a big bite out of the battery, so heavy chores are best done while there's light or sun.

## What a 5kVA inverter should not carry

Water heaters, electric cookers, hot plates and electric kettles use 1,500 to 3,000 watts each. A 5kVA inverter may carry one briefly, but the batteries will drain very fast. Keep these on gas or on NEPA.

## How long will the batteries last?

Here are rough figures for three common battery banks and two evening loads. The small load is about 500 watts (fans, lights, TV, fridge, router). The AC load adds a 1HP inverter AC, for about 1,200 watts total.

| Battery bank | Usable storage | 500W load | 1,200W load (with AC) |
|---|---|---|---|
| Four 12V 200Ah tubular | about 4.8kWh (half of 9.6kWh) | about 8 hours | about 3 to 4 hours |
| 48V 100Ah lithium | about 4.3kWh | about 7 to 8 hours | about 3 hours |
| 48V 200Ah lithium | about 8.5kWh | about 15 hours | about 6 to 7 hours |

Tubular batteries should only be run down to about half, or they wear out quickly. Lithium batteries can be run much lower. So a lithium battery gives more usable power for its size. For more detail, see our guide on [lithium vs tubular batteries](/blog/solar-battery-types-lithium-vs-tubular).

If you want AC all night, the 48V 200Ah lithium bank (or two 100Ah units) is the practical minimum.

## How many solar panels for a 5kVA inverter?

For most Lagos homes, 6 to 10 panels of 450 to 550 watts each is a good range. That's about 2,700 to 5,500 watts of panels.

Lagos gets around 4 peak sun hours a day over the year. In the rainy months of July and August that can fall to about 3. After heat, dust and wiring losses, each 550-watt panel gives around 1.2 to 1.6kWh a day. Six of them can refill a 5kWh battery and run your daytime load on most days. Go toward ten if you run an AC in the daytime or have a bigger battery bank.

Check two things before buying panels:

1. The inverter's solar input limit. Look for "max PV input power" on the label. Many 5kVA hybrids accept 5,000 to 6,500 watts of panels, but some accept less. Panels above the limit add nothing.
2. The voltage limit. Panels are wired in strings, and each string's voltage must stay under the inverter's maximum PV voltage. This is a job for your installer, not guesswork, because going over it can damage the inverter.

## 5kVA or 3.5kVA?

Choose a 3.5kVA if your home runs fans, lights, TVs, a fridge and a freezer, with maybe one small inverter AC now and then. Our [3.5kVA inverter guide](/blog/what-can-a-3-5kva-inverter-carry) covers that size in full.

Choose a 5kVA if you want a 1.5HP AC on backup, run a pumping machine often, or have a large family with lots going on at once. Also choose it if you plan to add more batteries or panels later. Moving up to 5kVA later usually means replacing the inverter, so buying the right size once saves money.

## Signs your 5kVA is overloaded

- An "overload" warning or beeping when the AC or pump starts
- The inverter switching off, then back on
- Batteries flat hours before NEPA comes back
- Heat or a burning smell near the inverter, batteries or cables

The last one needs attention straight away. Switch off the heavy loads and call a qualified technician.

## Size the system around your home

A 5kVA inverter is a good fit for many Lagos homes, but the right system depends on what you run and when. The battery bank and panels matter as much as the inverter.

You can send us your appliance list on WhatsApp and ask questions for free. When you're ready, [get a quote](/get-a-quote). We'll book a site assessment, look at your wiring and load, and give you a written plan for your [inverter installation](/services/inverter-installation).`,
  },
  {
    slug: "solar-energy-for-home-in-lagos",
    title: "Solar Energy for Home in Lagos: What Size You Need and What It Can Run",
    excerpt:
      "What a home solar system includes, which size fits a self-contain, flat or duplex in Lagos, what it can and can't run, and how it compares with plug-in solar kits.",
    category: "Guides",
    tags: ["solar", "home", "sizing"],
    focusKeyword: "solar energy for home",
    metaTitle: "Solar Energy for Home in Lagos: Sizes and What It Runs",
    metaDescription:
      "Solar energy for home in Lagos explained: what a system includes, the right size for a flat or duplex, what it can run, and how it compares with solar kits.",
    featuredImageAlt: "Solar energy for home: solar panels, inverter and batteries installed in a Lagos house",
    authorName: "PowerNexa Solutions Team",
    publishedDaysAgo: 0,
    content: `For a Lagos home, solar is mostly about the evenings: keeping the fan spinning and the freezer cold when NEPA takes light at 9pm. This guide explains solar energy for home use in Lagos in plain terms: what a home system is made of, what size fits your home, what it can and can't run, and how it compares with the plug-in solar kits sold in shops.

## What solar energy for home means in Lagos

A home solar system has four main parts:

1. Solar panels on the roof turn sunlight into power.
2. An inverter turns that power into the kind your sockets use, and decides where power comes from at each moment.
3. Batteries store power for the night and for cloudy days.
4. Wiring, breakers and a changeover connect it all to your house safely.

In Lagos, almost every home system is a hybrid. By day, the panels run the house and charge the batteries. At night, the batteries take over. When NEPA brings light, or you run the generator, the inverter can use that to top up the batteries too. That last part matters most in July and August, when rain cuts how much the panels make.

Our [complete homeowner's guide](/blog/solar-and-inverter-installation-lagos-complete-guide) goes through each part and the installation process step by step.

## What size system does your home need?

The size depends on what you run, not how many rooms you have. Still, most Lagos homes fall into one of these starting points:

| Your home | What it usually runs | Starting system |
|---|---|---|
| Self-contain or mini flat | Lights, fans, TV, laptop, phone charging | 1.5kVA inverter, 2 panels, a small lithium battery |
| 1 to 2 bedroom flat | The above plus a fridge or freezer | 3.5kVA inverter, 4 panels, about 3.5kWh of battery |
| 3 bedroom flat | A full flat, including one AC | 5kVA inverter, 6 panels, about 5kWh of battery or four tubular batteries (3.5kVA can do if the AC isn't used at night) |
| Duplex or large house | Several rooms, 2 or more ACs, pumping machine | 10kVA inverter, 12 panels, about 10kWh of battery |

The panels in this table are 550-watt panels. Treat these as starting points only. Two families in the same flat can need very different systems if one runs an AC all night and the other doesn't.

For more detail on each size, see:

- [What a 3.5kVA inverter can carry](/blog/what-can-a-3-5kva-inverter-carry)
- [What a 5kVA inverter can carry](/blog/what-can-a-5kva-inverter-carry)
- [What size inverter you need](/blog/what-size-inverter-do-i-need), with a simple way to add up your own load

## What solar can run well

Solar is good at things you run for many hours a day:

- Lights, fans, TVs, decoders and Wi-Fi
- Fridges and freezers, day and night
- Laptops and phone charging for people working from home
- An inverter AC, especially in the afternoon when the sun is strong
- A pumping machine, if you pump in the daytime

## What solar struggles with

Anything that heats with electricity uses a lot of power. Electric cookers, hot plates, kettles and water heaters use 1,500 to 3,000 watts each. They empty batteries fast, so most homes keep these on gas or on NEPA.

Running ACs all night is possible, but it needs a large battery bank. The battery, not the panels, is usually the most expensive part of that plan. If night-time AC matters to you, say so at the start so the system is sized for it.

## Solar kits, "solar generators" and installed systems

You'll see three kinds of solar products for sale in Lagos. They do different jobs.

Small solar home kits come with a panel, a control box and a few bulbs, sometimes a fan or TV. They are made for lighting and charging in a room or small flat. They are cheap and easy to set up, but they can't run a fridge, freezer or AC.

Portable "solar generators" are boxes with a battery and inverter inside, charged by a panel or by NEPA. You plug appliances straight into them. They are handy for a room or a shop, but most can't run a whole house for long, and they aren't wired into your sockets.

An installed solar system is wired into your house through the distribution board and changeover. It powers your normal sockets and switches, and it can grow later with more panels or batteries. It costs more at the start, but it's the only one of the three that can carry a whole home.

## Does solar energy for home save money in Lagos?

It depends on what you're paying for power now.

If you run a petrol or diesel generator most evenings, fuel is a cost you pay every week. A solar system is paid for once, then the sun does most of the work. The saving grows the more hours you used to run the generator.

If you're on a Band A feeder, your tariff has been over ₦200 per kWh since the 2024 increase. Solar can cut how much you buy from the grid. The saving is smaller than replacing a generator, though, because Band A feeders are meant to get at least 20 hours of supply a day.

Our [inverter vs generator guide](/blog/inverter-vs-generator-lagos) compares running costs in more detail. For what drives the price of a system, see our [solar installation cost guide](/blog/solar-panel-installation-cost-in-lagos).

## Lagos weather and your panels

Lagos gets around 4 hours of strong sun a day on average. It can drop to about 3 in July and August, when rain and cloud are heavy. A good installer sizes the panels with the rainy season in mind, not only the sunny months.

Harmattan dust also settles on panels and lowers what they make. Rinsing them with clean water from time to time helps.

## How long each part lasts

Each part of a home system wears out at a different pace:

- Solar panels last the longest. Good panels usually come with a 25-year output warranty, and they keep working after that at a lower output.
- Inverters usually last 5 to 10 years. Heat, poor airflow and power surges from NEPA shorten that, so where it's mounted matters.
- Tubular batteries often need replacing after 3 to 5 years in daily use.
- Lithium batteries last longer, often 8 years or more, if they're not run completely flat or kept in a hot room.

So you'll replace batteries and the inverter long before the panels. Plan for that from the start.

## What to check before you buy

Ask any installer, including us, these questions before you pay:

1. Did you work out my load from my appliances, or guess from my house size?
2. What is the inverter's solar input limit, and do the panels fit under it?
3. Which battery type is it, how many years is the warranty, and is that in writing?
4. How will the system connect to my NEPA and generator supply?
5. Who do I call if something goes wrong, and how fast do you come?

Clear answers to all five are a good sign. Our guide on [what to check before you hire a solar installer](/blog/best-solar-installers-in-lagos-what-to-check) goes further.

## Getting started

Before anyone quotes you, list the appliances you want on backup and when you use them. That list decides the size of everything else.

You can send it to us on WhatsApp and ask questions at no cost. When you're ready, [get a quote](/get-a-quote). We'll book a site assessment, check your roof, wiring and load, and give you a written plan for your [solar panel installation](/services/solar-panel-installation).`,
  },
  {
    slug: "what-size-inverter-do-i-need",
    title: "What Size Inverter Do I Need? A Simple Load Calculation for Lagos Homes",
    excerpt:
      "Work out the right inverter size in five steps: list your appliances, add up the watts, allow for start-up surge, add headroom, then size the battery for your night.",
    category: "Guides",
    tags: ["inverter", "sizing", "load calculation"],
    focusKeyword: "what size inverter do i need",
    metaTitle: "What Size Inverter Do I Need? Lagos Load Calculation",
    metaDescription:
      "What size inverter do I need? Add up your appliances in five simple steps, allow for AC and pump surge, and pick the right kVA and battery for your Lagos home.",
    featuredImageAlt: "What size inverter do I need: working out the load for an inverter in a Lagos home",
    authorName: "PowerNexa Solutions Team",
    publishedDaysAgo: 0,
    content: `Buy an inverter that's too small and it beeps, trips and shuts down every time the freezer and AC start together. Buy one that's too big and you've paid for power you never use. If you're asking "what size inverter do I need?", the answer comes from your appliances, not your house size or your old generator. This guide shows you how to work it out in five steps, with a worked example for a Lagos flat.

## Why your generator's size is the wrong guide

Many people pick an inverter to match their generator: "I use a 3.5kVA gen, so I'll buy a 3.5kVA inverter." That rarely works out.

A generator has fuel, so it can run for as long as you keep filling it. An inverter runs on stored power, so its size has to match both what you switch on and how long the batteries must last. So a generator that works for three hours of evening use tells you little about the inverter and batteries you need for a whole night.

## Step 1: List what you want on backup

Walk through your house and write down every appliance you want working when NEPA takes light. Be honest. If you'll switch on the AC at 11pm, it goes on the list.

Then find each one's watts. It's printed on the label, usually at the back or bottom, or in the manual. If you can't find it, the figures in the table below are typical for Lagos homes.

| Appliance | Typical running watts |
|---|---|
| LED bulb | 7 to 12W each |
| Standing or ceiling fan | 50 to 80W each |
| TV (32 to 55 inch) and decoder | 80 to 150W |
| Wi-Fi router | 10 to 20W |
| Laptop | 50 to 90W |
| Fridge | 100 to 200W |
| Chest freezer | 100 to 200W |
| Washing machine (no hot wash) | 400 to 800W |
| Microwave | 1,000 to 1,500W |
| Pressing iron | 1,000 to 1,200W |
| 1HP inverter AC | 600 to 900W |
| 1.5HP inverter AC | 900 to 1,300W |
| 1HP pumping machine | 750 to 1,000W |

## Step 2: Add up the running watts

Add the watts of everything that could be on at the same time. Leave out things you'll only use one at a time. For example, if nobody irons while the microwave is running, count only the bigger of the two.

This total is your running load.

## Step 3: Allow for start-up surge

Anything with a motor or compressor pulls extra power for a second or two when it starts. That includes fridges, freezers, pumping machines and older non-inverter ACs. A fridge that runs at 150 watts can pull three or more times that as it starts.

Most inverters can handle a short surge, often about twice their rated power for a few seconds. Check the "surge" or "peak" rating in the manual. Your aim is simple: the running load plus the start-up surge of your biggest motor should stay under that surge rating.

Inverter ACs start slowly, so their surge is small. That's one reason they work so much better on backup than older ACs.

## Step 4: Add headroom and turn watts into kVA

Don't plan to run an inverter at its limit. Keep your running load under about 80% of its rated watts. To get the watts you need, divide your running load by 0.8.

Next, turn watts into kVA. Inverters are sold in kVA, and many give about 0.8 watts for every VA. So a 3.5kVA inverter gives about 2,800 watts, and a 5kVA gives about 4,000 watts. Some newer inverters give the full figure (5kVA gives 5,000 watts). The "rated output power" on the label tells you which kind you have.

Then pick the next common size up. In Nigeria that's usually 1kVA, 1.5kVA, 2.5kVA, 3.5kVA, 5kVA, 7.5kVA or 10kVA.

## Step 5: Size the battery for your night

The inverter size tells you what you can switch on. The battery decides how long it lasts.

Estimate your average load at night (usually much lower than your peak, since the microwave and iron are off). Multiply it by the hours you need backup. Then add about 10% for the inverter's own losses.

Tubular batteries should only be run down to about half, so you need twice that figure in stored capacity. Lithium batteries can be run down much further, so you need less extra. Our guide on [lithium vs tubular batteries](/blog/solar-battery-types-lithium-vs-tubular) explains why.

## Worked example: a 3-bedroom flat in Lagos

Here's what a typical evening list might look like:

| Appliance | Watts |
|---|---|
| 10 LED bulbs | 100W |
| 3 fans | 210W |
| TV and decoder | 120W |
| Fridge | 150W |
| Chest freezer | 150W |
| Router and phone chargers | 40W |
| Laptop | 60W |
| 1HP inverter AC | 800W |
| Running load | 1,630W |

Surge check: the freezer and fridge are the biggest start-ups. Starting together, they might add about 600 watts for a moment, making about 2,230 watts at peak. That's well inside the surge rating of any 3.5kVA inverter.

Headroom: 1,630 ÷ 0.8 = about 2,040 watts needed.

Size: a 2.5kVA inverter gives about 2,000 watts, which is too tight. A 3.5kVA inverter gives about 2,800 watts. That's the right size here. See [what a 3.5kVA inverter can carry](/blog/what-can-a-3-5kva-inverter-carry) for more on this size.

Battery: suppose the AC runs for 3 hours at night and everything else averages 500 watts over 8 hours. That's about 2.4kWh for the AC plus 4kWh for the rest, so 6.4kWh. Add 10% and you need about 7kWh of usable storage. That's a big battery bank for a 3.5kVA system. If AC at night matters to you, plan for a bigger battery bank, or a 5kVA system with room to add batteries later.

## The same flat with a pumping machine

Now change two things. The family swaps the 1HP AC for a 1.5HP inverter AC, and wants to run a 1HP pumping machine while everything else is on.

- Running load: 1,630W − 800W + 1,200W + 1,000W = 3,030W
- With headroom: 3,030 ÷ 0.8 = about 3,790 watts

A 3.5kVA inverter (about 2,800 watts) is now too small. A 5kVA inverter fits, and one that gives the full 5,000 watts leaves more room. The other option is to keep the 3.5kVA and only pump in the afternoon with the AC off. See [what a 5kVA inverter can carry](/blog/what-can-a-5kva-inverter-carry) for more.

## What size inverter do I need for my home? A quick guide

If you want a rough starting point before doing the sums:

- Self-contain or mini flat, with no fridge: 1.5kVA
- 1 to 2 bedroom flat, with a fridge or freezer: 2.5kVA to 3.5kVA
- 3 bedroom flat, with one AC: 3.5kVA to 5kVA
- Duplex, with 2 or more ACs or a pumping machine: 7.5kVA to 10kVA

Our guide to [solar energy for home](/blog/solar-energy-for-home-in-lagos) explains what each size usually runs and how many panels it needs.

## Check your sums with an installer

Adding up watts gets you close. An installer should also look at your wiring, your changeover, where the inverter and batteries will sit, and whether your AC is an inverter type.

You can send your list to us on WhatsApp and ask questions at no cost. When you're ready, [get a quote](/get-a-quote). We'll book a site assessment and give you a written plan for your [inverter installation](/services/inverter-installation).`,
  },
  {
    slug: "inverter-not-charging",
    title: "Inverter Not Charging? What to Check Before You Call a Technician in Lagos",
    excerpt:
      "NEPA is on but your battery isn't filling up. Here are the checks you can do safely yourself, what each one tells you, and when to stop and call a technician.",
    category: "Guides",
    tags: ["inverter", "repairs", "batteries"],
    focusKeyword: "inverter not charging",
    metaTitle: "Inverter Not Charging? What to Check First in Lagos",
    metaDescription:
      "Inverter not charging even when NEPA is on? Check the input voltage, charge settings, battery cables and fuses yourself, then know when to call a technician.",
    featuredImage: "https://www.powernexasolutions.site/images/blog/inverter-not-charging-generator-inverters.jpg",
    featuredImageAlt: "Inverter not charging: checking the inverter display and battery cables in a Lagos home",
    authorName: "PowerNexa Solutions Team",
    publishedDaysAgo: 0,
    content: `NEPA brings light in the afternoon, so you expect a full battery at night. Then by 10pm the inverter starts beeping for low battery. An inverter not charging when there's light is one of the most common backup problems in Lagos, and the cause is often simple. It can be a setting, a tripped breaker, a loose cable or low NEPA voltage. This guide shows you what to check yourself, in order, and when to stop and call a technician.

## Stay safe before you touch anything

Some of these checks are just reading the screen. Others mean touching cables, so take a few minutes to do them safely.

- Don't open the inverter's case. Some parts inside can hold a charge even after you switch it off.
- Battery cables carry heavy current. A spanner that touches two terminals at once can spark and burn you. Take off rings and watches first.
- Switch off the inverter and the battery breaker before you tighten any cable.
- If you smell burning, hear hissing, or see a battery that has swollen or is leaking, stop. Call a technician.

## First, make sure it's not just charging slowly

Look at the inverter's screen while NEPA is on. Most inverters show a charging icon, and many show the charging current in amps.

When the battery is nearly full, the charging current drops very low. That's normal, and it can look like nothing is happening.

Also think about how long the light stayed. Say your battery bank needs about 5kWh to fill up again and the charger puts in about 1kW. That takes at least five hours. If NEPA only came for two hours, the battery was charging. It just didn't have enough time.

If the screen shows no charging at all while NEPA is on, work through the checks below.

## Check 1: Is NEPA reaching the inverter?

Your house can have light while the inverter gets nothing. The screen will show no grid icon, or an input voltage of zero.

Look at your distribution board for a tripped breaker on the line that feeds the inverter. Check your changeover switch too, and make sure it's on the NEPA side.

If your house has three-phase supply, the inverter is usually fed from one phase. That one phase can be off while the others are on. Your fridge may be working on another phase while the inverter sees nothing.

## Check 2: Is NEPA voltage too low?

This is a common reason for an inverter not charging in Lagos. Every inverter only accepts grid power within a set voltage range. When NEPA's voltage drops below that range, the inverter ignores it and keeps running on battery. So the battery drains even though the light is on.

Check the input voltage on the inverter's screen. If your house has a stabiliser with a display, you can read it there too.

Many inverters have an input setting with two choices. "UPS" accepts a narrow voltage range and is meant for computers. "APL" (appliance) accepts a wider range, so the inverter can take lower voltage. The same setting often helps when the inverter won't charge from a generator whose power keeps going up and down.

Your manual shows where this setting is. If you're not sure, ask your installer before you change it.

## Check 3: Look at the charging settings

Hybrid inverters let you choose where the battery charges from. The name changes from brand to brand. You'll often see "charger source priority" with choices like solar first, solar and utility, or solar only.

If it's set to solar only, the inverter will never charge from NEPA. Settings like this sometimes change after a reset, or when someone presses the wrong button.

Two other settings matter here:

- The maximum charging current. If it's set very low, the battery charges, but too slowly to fill up.
- The battery type. Lithium and tubular batteries need different charging voltages. The wrong type can stop charging too early, or make a lithium battery switch itself off.

If you don't know the right values, don't guess. Take a photo of the settings screen and send it to your installer.

## Check 4: Battery cables, fuses and breakers

With everything switched off, look at each battery terminal. Watch for white or green powder, a cable end you can move by hand, or melted plastic around a cable. A loose cable gets hot and can stop the battery charging properly.

Next, check the DC breaker or fuse between the batteries and the inverter. If it has tripped, switch it back on once. If it trips again, or the fuse has blown, something caused it.

Never replace a fuse with a bigger one, and never join the gap with wire. The fuse is there to stop a fire.

![Battery terminal with a red charging clamp attached](/images/blog/inverter-not-charging-battery-clamps.jpg)

*Photo: Unsplash*

## Check 5: Is one battery weak?

Tubular battery banks are made of 12V batteries joined together, usually two for a 24V system or four for a 48V system. One weak battery drags the whole bank down.

If you have a multimeter, switch everything off and let the batteries rest for an hour. Then measure each battery. They should read close to each other. If three read about 12.6V and one reads 11.5V, that battery is the likely problem.

For tubular batteries, also check the water level. Top up only with distilled water, never tap water.

Old batteries can take a charge and still not last the night. That's a worn-out battery, not a charging fault. Our guide to [lithium vs tubular batteries](/blog/solar-battery-types-lithium-vs-tubular) explains how each type wears.

## Check 6: Lithium battery protection

Every lithium battery has a built-in controller called a BMS. It switches the battery off if it gets too flat, too hot, or finds a fault.

If the battery was run down too far, the BMS may shut it off completely. Some inverters then can't see the battery, so they won't charge it.

Check that the battery's own power switch is on. Look at its lights or screen for an alarm. Many lithium batteries also talk to the inverter through a data cable. If that cable is loose, or set up for the wrong battery brand, the inverter may refuse to charge. Fixing that is a job for your installer.

## Check 7: If it's not charging from solar

If NEPA charging works but solar doesn't, look at the solar side.

- Panels give much less power early in the morning, late in the afternoon and on heavy rainy-season days.
- Dust, bird droppings and shade from a new building or water tank all cut output.
- Check the solar breaker or isolator. It's usually a switch near the inverter.
- In bright daylight, the screen should show a solar (PV) input voltage. If it shows zero, power from the panels isn't reaching the inverter. A loose connector on the roof is a common cause.

![Close-up of solar panels on a tiled roof](/images/blog/inverter-not-charging-solar-panels.jpg)

*Photo: Unsplash*

Don't climb onto a roof that isn't safe to stand on. Call someone with the right ladder and harness.

## Inverter not charging after all these checks? Call a technician

Stop checking and call a technician if:

- You smell burning, or a battery is hot, swollen or leaking
- The inverter shows a fault code that won't clear
- A fuse or breaker keeps tripping after you reset it
- NEPA voltage is fine, the settings are right, the cables are tight, and it still won't charge

That last case often means a fault inside the inverter, in the part that does the charging. It needs testing with proper tools.

## What to tell the technician

Have these ready for whoever checks it. They save time:

- A photo of the inverter's screen, and of any fault code
- The make and model of your inverter and batteries
- How old the batteries are
- When it stopped charging, and what you've already checked

## How to stop it happening again

Most of these problems build up slowly. Terminals loosen, settings get changed and batteries wear. A check-up every six months catches them early. Every system we install gets two free check-ups, at 6 and 12 months.

If your inverter still won't charge after these checks, a qualified technician needs to test it. And if the system was never sized for your home, fixing one part won't last. If you want a new inverter or solar system, PowerNexa supplies and installs it and handles everything from start to finish. [Get a quote](/get-a-quote) to start with a site assessment.

If the batteries are the problem, see our [battery replacement service](/services/battery-replacement-storage). If your system is too small for what you run, our guide on [what size inverter you need](/blog/what-size-inverter-do-i-need) shows you how to work out the right size.`,
  },
  {
    slug: "inverter-beeping",
    title: "Inverter Beeping? What the Beeps Mean in Lekki, Ikeja and Across Lagos",
    excerpt:
      "Your inverter keeps beeping and you're not sure if it's normal or a warning. Here's what each kind of beep usually means, what you can check safely, and when to call a technician.",
    category: "Guides",
    tags: ["inverter", "repairs", "troubleshooting"],
    focusKeyword: "inverter beeping",
    metaTitle: "Inverter Beeping? What the Beeps Mean in Lagos Homes",
    metaDescription:
      "Inverter beeping after NEPA takes light, while charging, or with a red light? Learn what each beep usually means, what to check safely, and when to get help.",
    featuredImage: "https://www.powernexasolutions.site/images/blog/inverter-beeping-wall-system.jpg",
    featuredImageAlt: "Inverter beeping: a wall-mounted inverter and battery system with its display and breakers",
    authorName: "PowerNexa Solutions Team",
    publishedDaysAgo: 0,
    content: `An inverter beeps to tell you something has changed. It might be telling you NEPA has taken light, the battery is running low, or something in the system needs attention.

But when it's 11pm in your flat in Yaba or your duplex in Lekki and the inverter beeping won't stop, you may be wondering: is this normal, or is something about to go wrong?

The answer depends on how it beeps and what the screen shows at the same time.

A few beeps when the power source changes is normal. Beeping that won't stop, beeping with a red light, or beeping followed by the inverter shutting off is a warning. Most warnings have a simple cause you can check yourself. A few need a technician.

## Why Is My Inverter Beeping? The Usual Reasons in Lagos Homes

In most homes, inverter beeping comes from one of five things:

1. NEPA has gone off (or come back) and the inverter is switching over.
2. The battery is running low.
3. You're running more load than the inverter can carry.
4. The power from NEPA or the generator is unsteady, so the inverter keeps switching.
5. The inverter has found a fault, such as overheating or a wiring problem.

The screen or the lights usually tell you which one it is. That's why the first step is always the same: look at the display before you touch anything.

## Is It Dangerous When My Inverter Keeps Beeping?

Not always.

Many inverters beep on purpose, as a reminder, the whole time they're running on battery. That can be annoying, but it isn't a fault.

It becomes a concern when the beeping comes with any of these:

- A red fault light or an error code on the screen
- A burning smell
- A battery that is hot, swollen or leaking
- The inverter switching itself off

If you smell burning or see a swollen or leaking battery, switch off the inverter and the battery breaker if it's safe to reach, and call a technician. Don't keep using it to see what happens.

## Why Does My Inverter Beep When NEPA Takes Light?

This one is usually normal.

When NEPA goes, the inverter switches to the battery and beeps to let you know. When NEPA comes back, it switches again and may beep again.

Some models keep beeping every few seconds or minutes for as long as they're on battery. Whether you live in Surulere or Ikorodu, if your appliances are working and the screen shows no fault, this beep is only information.

Many inverters let you turn the buzzer off in the settings menu. The name of the setting changes from brand to brand, so check your manual. Keep in mind that muting the buzzer only stops the sound. You'll no longer hear the low battery warning either.

## Inverter Beeping for Low Battery: Why It Starts Before Morning

This is one of the most common beeps.

When the battery drops close to its lowest safe level, the inverter beeps faster or longer to warn you. If nothing changes, it shuts off to protect the battery.

![Close-up of battery terminals on a row of batteries](/images/blog/inverter-beeping-battery-terminals.jpg)

*Photo: Unsplash*

If the low battery beep now starts much earlier than it used to, the usual causes are:

- The batteries are wearing out. Tubular batteries lose capacity with age. A set that once carried your home through the night may now last only a few hours.
- The batteries aren't getting a full charge. Short NEPA supply, a weak generator or poor sun on rainy days can leave them half full before the night starts. Our guide on an [inverter not charging](/blog/inverter-not-charging) walks through this.
- You're running more at night than before. A new freezer or an extra fan adds up over eight hours.
- The system was too small to begin with. If it has never lasted the night, it may never have been sized for your home.

For a family in a 3-bedroom flat in Ikeja, switching off the freezer overnight or cutting a few fans can buy hours. It won't fix a worn-out battery, though.

## Inverter Beeping and Showing Overload

This beep means you're asking the inverter for more power than it can give.

It often starts the moment something big comes on: a pressing iron, a microwave, an electric kettle, a pumping machine or an AC. The inverter beeps fast and may show "overload" or "OL." If the load stays too high, it shuts off.

What to do:

1. Switch off the last big appliance you turned on.
2. Wait for the beeping to stop.
3. If the inverter has shut off, switch it back on after the load is reduced.

If it shows overload with only lights and fans on, don't keep resetting it. That points to a wiring fault or a fault inside the inverter, and it needs a technician.

A common mix-up is thinking a 3.5kVA inverter can carry 3,500 watts. It usually carries less, because kVA and watts are not the same thing. Our guide on [what size inverter you need](/blog/what-size-inverter-do-i-need) explains the difference in plain words.

## Inverter Beeping While Charging From a Generator in Ikorodu or Ajah

When the generator is on, the inverter may beep on and off every few seconds. If you charge from a generator, in Ikorodu, Ajah or anywhere else, you may have seen this.

The usual reason is that the generator's voltage or frequency keeps moving up and down. The inverter sees it, decides the power isn't steady enough, and switches back to battery. Then it tries the generator again. Each switch comes with a beep.

What can help:

- Check the generator first. A small, old or badly serviced generator often gives unsteady power.
- Look at the input setting. Many inverters have a setting for how strict they are about incoming power, often labelled "UPS" (strict) and "APL" or "appliance" (more relaxed). The relaxed setting often works better with a generator. Check your manual for the exact name.
- Reduce what the generator is carrying. A generator running the whole house and charging batteries at the same time can struggle.

If you're not sure which setting is safe for your system, ask your installer before changing it.

## Why Is My Inverter Beeping With a Red Light?

A red light usually means the inverter has found a fault and has stopped, or is about to.

Common causes include:

- The inverter is too hot, often because it's in a closed cabinet or under the staircase with no air flow
- Battery voltage is too high or too low
- A short circuit or wiring fault on the output
- A fault inside the inverter itself

Most inverters also show an error code, such as "09" or "04." These codes are not the same across brands. Error 09 on one brand can mean something completely different on another. So find your inverter's model, then look the code up in its manual or on the maker's website.

Guessing from a code you saw online for a different brand can send you in the wrong direction.

## Why Does My Inverter Beep and Shut Off?

Not necessarily because it's broken.

An inverter that beeps and then shuts off is usually protecting itself or the battery. The three most common reasons are:

- The battery reached its lowest safe level
- The load was too high for too long
- The inverter got too hot

Once you've reduced the load, let it cool or let the battery charge, it should come back on. If it keeps shutting off with little load and a charged battery, that's a job for a technician.

If the beeping comes from a system that's too small for your home, PowerNexa can supply and install a bigger one for you.

## Can You Fix Inverter Beeping Yourself?

Some of it, yes.

Fine to check yourself:

- Read the screen and write down any code
- Switch off heavy appliances and see if the beeping stops
- Make sure the inverter has space around it and isn't boxed in
- Mute the buzzer in the settings, if the beeping is only the "on battery" reminder
- Check that the generator is running steadily

Leave to a technician:

- Opening the inverter's case
- Anything with a burning smell, sparks, or hot or swollen batteries
- Fault codes that come back after a reset
- Overload with almost nothing switched on
- Tightening or changing battery cables, unless you know how to do it safely

Please don't open the inverter's case. Some parts inside can hold a dangerous charge even after it's switched off.

## What to Tell a Technician in Surulere, Ajah or Anywhere in Lagos

If you need help, a few details save time and money:

- A photo or short video of the screen while it's beeping
- The make and model of your inverter and batteries
- How old the batteries are
- When the beeping started and what was running at the time

If the batteries are worn out, our [battery replacement service](/services/battery-replacement-storage) supplies and installs new ones for you. If the whole system is too small for your home, a repair won't stop the beeping for long. PowerNexa can supply and install a system that fits your load, from start to finish. [Get a quote](/get-a-quote) to get started.

## The Bottom Line: Why Is My Inverter Beeping?

Most of the time, inverter beeping is the system doing its job. It's telling you the power source changed, the battery is low, or you've switched on too much at once.

The simplest way to tell the difference:

A beep with no warning light is usually information. A beep with a red light, a smell or a shutdown is a warning.

Start with the screen, reduce the load, and give the inverter space to breathe. If the beeping still won't stop, you don't have to live with it or guess. A quick check from a technician usually finds the cause.`,
  },
  {
    slug: "inverter-overload",
    title: "Inverter Overload? What It Means in Gbagada, Festac and Across Lagos",
    excerpt:
      "Your inverter is showing overload and switching off. Here's what overload means, why it can happen even with little switched on, how to reset it safely, and when to call a technician.",
    category: "Guides",
    tags: ["inverter", "repairs", "troubleshooting"],
    focusKeyword: "inverter overload",
    metaTitle: "Inverter Overload: What It Means and How to Reset It",
    metaDescription:
      "Inverter overload showing, even without load or after NEPA takes light? Learn what it means, how to reset it safely, and which appliances usually cause it.",
    featuredImage: "https://www.powernexasolutions.site/images/blog/inverter-overload-power-strip.jpg",
    featuredImageAlt: "Inverter overload: a power strip with a reset switch and a coiled cable",
    authorName: "PowerNexa Solutions Team",
    publishedDaysAgo: 0,
    content: `Inverter overload means you're asking the inverter for more power than it was built to give. To protect itself, it beeps, shows "overload" or "OL" on the screen, and if the load doesn't drop, it switches off.

But if your inverter in Gbagada or Festac shows overload with only a few bulbs and a fan on, you may be wondering: is the inverter too small, or is something wrong with it?

The answer depends largely on what was running when the overload started.

If it happened the moment something big came on, the inverter is usually doing its job. If it shows overload with almost nothing on, that points to a fault, and it needs a closer look.

## What Does Inverter Overload Mean?

It means the load is more than the inverter's limit.

Every inverter has a rating, such as 1.5kVA, 3.5kVA or 5kVA. That rating is the most it can supply at one time. Go above it, even for a moment, and the inverter protects itself by cutting off.

A common mix-up is thinking a 3.5kVA inverter carries 3,500 watts. It usually carries less, because kVA and watts are not the same thing. The watt figure is printed on the inverter's label or in its manual. Our guide on [what size inverter you need](/blog/what-size-inverter-do-i-need) explains the difference in plain words.

## What Causes Inverter Overload in a Lagos Home?

Usually, one big appliance, or a few at once.

The appliances that most often cause it are the ones that heat or have a motor:

- Pressing iron
- Microwave
- Electric kettle
- Blender
- Pumping machine
- Air conditioner
- Fridge and freezer, at the moment they start

Heating appliances draw a lot of power the whole time they're on. A pressing iron alone can use 1,000 watts or more.

Motors are different. A pumping machine, an AC or a freezer can draw several times its normal power for a second or two when it starts. That short jump is enough to trip a small inverter, even if the appliance runs fine once it's going.

![A white steam pressing iron standing on an ironing board](/images/blog/inverter-overload-pressing-iron.jpg)

*Photo: Unsplash*

## Can an Inverter Carry a Pressing Iron, Microwave or Blender?

It can, but only if the inverter is big enough and little else is on at the same time.

It depends on three things: the inverter's size, the appliance's wattage (on its label) and what else is running.

Better choice:

- Iron or use the microwave when NEPA has light, or when the generator is on
- Use one heavy appliance at a time
- Switch off the AC or pumping machine before you iron

Less suitable choice:

- Ironing on battery at night while the freezer, fans and TV are on
- Running the microwave and kettle together
- Starting the pumping machine while the AC is running

Heavy appliances also drain the battery fast. Even when the inverter can carry them, your backup will be shorter. Our guides on [what a 3.5kVA inverter can carry](/blog/what-can-a-3-5kva-inverter-carry) and [what a 5kVA inverter can carry](/blog/what-can-a-5kva-inverter-carry) go through common appliances one by one.

## Why Is My Inverter Showing Overload Without Load?

Not necessarily because the inverter is bad, but it's worth taking seriously.

When the screen shows overload with almost nothing switched on, the usual causes are:

- Something is on that you didn't count. A freezer or fridge compressor can start by itself, and a pumping machine on an automatic switch can come on when the tank runs low.
- A faulty appliance. A damaged fan, an old freezer or a burnt extension box can draw far more than it should.
- A wiring fault in the house. Water in a socket, a damaged cable or a short circuit on one circuit can look like a heavy load to the inverter.
- A fault inside the inverter itself.

To find out which, switch off every breaker on the inverter's output side, then switch the inverter back on. If the overload is gone, turn the breakers back on one at a time. The one that brings the overload back is where the problem is.

If the inverter still shows overload with every output breaker off, the fault is likely inside the inverter. Don't keep resetting it. That's a job for a technician.

## Why Does My Inverter Show Overload After NEPA Takes Light?

Because everything that was on switches to the inverter at the same moment.

While NEPA has light, many inverters let the supply pass through to your home. The AC, the pumping machine and the freezer are all running from NEPA. When NEPA takes light, that whole load lands on the inverter at once, and motors may try to restart together.

This often happens in homes in Magodo, Sangotedo and across Lagos where the AC or pumping machine is on the same circuit as the inverter.

What helps:

- Switch off the AC, pumping machine and other heavy loads before you go to bed or leave the house
- Ask your installer to keep heavy appliances off the inverter's circuit, so they only run on NEPA or the generator

## How to Reset Inverter Overload

Most of the time, you reset it by reducing the load and restarting the inverter.

1. Switch off the last big appliance you turned on, or anything heavy that's running.
2. Switch the inverter off with its power button or switch.
3. Wait about a minute.
4. Switch it back on.
5. Turn your appliances on one at a time, starting with the lights.

Some inverters come back on by themselves once the load drops. Others need a restart. A few have a small reset button or breaker on the body. The steps change from brand to brand, so check your manual if the usual restart doesn't work.

If you reset it and the overload comes back straight away with only light load, stop there. Resetting again and again won't fix a fault, and it can make it worse.

If your inverter is simply too small for your home, PowerNexa can supply and install one that's the right size.

## Why Is My Inverter Showing Overload and Low Battery Together?

Usually, the battery is weak and can't keep up with the load.

When a heavy appliance comes on, a weak or half-charged battery drops in voltage. On some inverters, that shows as overload, low battery, or both at once.

If this keeps happening, the batteries may be wearing out or not getting a full charge. Our guide on an [inverter not charging](/blog/inverter-not-charging) walks through the charging side.

## Is Inverter Overload Dangerous?

Not usually. The overload cut-off is there to protect the inverter.

It becomes a concern when it comes with any of these:

- A burning smell
- A hot, swollen or leaking battery
- Sparks or a hot socket
- A short circuit warning or a red fault light

If you see any of these, switch off the inverter and the battery breaker if it's safe to reach, and call a technician. Please don't open the inverter's case. Some parts inside can hold a dangerous charge even after it's switched off.

## When to Call a Technician in VI, Ikoyi or Anywhere in Lagos

Call for help if:

- The overload shows with almost nothing switched on
- It still shows with every output breaker off
- It comes back right after every reset
- It comes with a smell, sparks or heat

Before you call, a photo of the screen, the make and model of your inverter, and a list of what was running when it started will save time.

If the overload keeps coming back because your home has outgrown the inverter, the lasting fix is a bigger one. PowerNexa supplies and installs the inverter, batteries and panels, and handles everything from start to finish. See our [inverter installation](/services/inverter-installation) service, or [get a quote](/get-a-quote) to start with a site assessment.

## The Bottom Line: What Does Inverter Overload Mean?

Inverter overload means the inverter is being asked for more than it can give, so it switches off to protect itself.

The simplest way to tell the difference:

Overload when something big comes on is a load problem. Overload with almost nothing on is a fault.

Most of the time, the fix is to switch off the heavy appliance, restart the inverter, and use one big load at a time. If it keeps showing overload with light load, you don't have to keep guessing. A technician can find where the problem is.`,
  },
  {
    slug: "inverter-battery-not-giving-backup",
    title: "Inverter Battery Not Giving Backup? Why It Drains Fast in Surulere, Yaba and Across Lagos",
    excerpt:
      "Your inverter battery used to last the night and now it dies in a few hours. Here's why an inverter battery stops giving backup, what you can check, and when it's time to replace it.",
    category: "Guides",
    tags: ["battery", "inverter", "troubleshooting"],
    focusKeyword: "inverter battery not giving backup",
    metaTitle: "Inverter Battery Not Giving Backup? Why It Drains Fast",
    metaDescription:
      "Inverter battery not giving backup or draining fast? Learn the common causes, how long an inverter battery should last, and what to check before you replace it.",
    featuredImage: "https://www.powernexasolutions.site/images/blog/inverter-battery-not-giving-backup-battery-terminals.jpg",
    featuredImageAlt: "Inverter battery not giving backup: a row of battery terminals with red and blue caps",
    authorName: "PowerNexa Solutions Team",
    publishedDaysAgo: 0,
    content: `An inverter battery stores power while NEPA has light or the sun is out, then gives it back to your home when the light goes. How long it lasts is called your backup time.

But if your inverter battery in Surulere or Yaba used to carry you through the night and now dies before midnight, you may be wondering: is the battery finished, or is something else wrong?

The answer depends largely on how old the battery is and whether it's getting a full charge.

An inverter battery not giving backup is often a worn-out battery. But just as often, the battery is fine and simply isn't being charged fully, or it's carrying more load than it used to.

## Why Is My Inverter Battery Draining Fast?

Usually, it's one of a few things:

- The battery is getting old. Every battery loses capacity with time, and the loss speeds up near the end.
- It isn't getting a full charge. Short NEPA hours, too few solar panels or a wrong charge setting can leave it half full every night.
- Your load has grown. A new freezer, a second TV or an AC on the inverter will drain the same battery faster.
- It's drained too deep, too often. Running it until the inverter cuts off every night wears it out sooner.
- The terminals are loose or rusty. A poor connection wastes power as heat and can make the inverter think the battery is flat.
- The water is low in a tubular battery. When the plates inside aren't covered, the battery can't hold its full charge.

More than one of these can be going on at once. The sections below will help you find which.

## Why Is My New Inverter Battery Not Giving Backup?

A new battery that drains fast is rarely a bad battery. It's usually one of these:

- It was never charged fully at the start. A new battery needs a full first charge before it gives its full backup.
- The battery bank is too small for the load. If the system was sized by guesswork, it may never have been big enough.
- The inverter is set for the wrong battery type. A lithium battery on a tubular setting, or the other way round, may never fill up properly.
- Old and new batteries were mixed. One new battery joined to an old one gets dragged down to the old one's level.

If the battery is still under warranty, keep the receipt and call whoever sold or installed it before you do anything else.

## How Long Should an Inverter Battery Last on a Charge?

It depends on the size of the battery bank and how much you're running.

Here's a rough guide for a typical night load of about 500 watts (fans, lights, TV, fridge and router):

- Two 12V 200Ah tubular batteries store about 4.8kWh. You should only use about half of that, roughly 2.4kWh. That's about 4 hours at 500 watts.
- One 24V 200Ah lithium battery also stores about 4.8kWh, but you can safely use most of it, around 4kWh. That's about 7 hours at 500 watts.

Double the load and you roughly halve the time. The same tubular bank running 1,000 watts gives about 2 hours.

A common mix-up is thinking a bigger inverter gives more backup. It doesn't. The inverter's kVA decides how much you can run at once. The battery decides how long it runs. Our guide on [what size inverter you need](/blog/what-size-inverter-do-i-need) explains the difference.

![A single candle burning low in a dark room](/images/blog/inverter-battery-not-giving-backup-candle.jpg)

*Photo: Unsplash*

## How Long Does an Inverter Battery Last Before It Needs Replacing?

It depends on the battery type, how deep you drain it and how well it's looked after.

Lithium (LiFePO4) batteries are built for many more charge cycles than tubular batteries, so they usually last years longer. Some lithium batteries now come with a 5 to 10 year maker's warranty. Tubular batteries cost less to buy, but they wear out sooner, and sooner still if they're drained flat every night or left without water.

The warranty on the label is a fair guide to the least you should expect. If your battery is well past its warranty and the backup keeps shrinking, it's most likely near the end of its life. Our [lithium vs tubular battery](/blog/solar-battery-types-lithium-vs-tubular) guide goes through the trade-offs.

## Is My Inverter Battery Not Holding Charge Because It's Not Charging Fully?

Often, yes. A battery can only give back what it was given.

Signs it isn't getting a full charge:

- The inverter screen never shows the battery as full, even after a long day of NEPA light or sun
- Backup is short after a rainy day but fine after a sunny one
- NEPA only comes for an hour or two at a time on your street

In homes that depend on NEPA alone, the battery may not get enough charging hours. Solar panels help here, but only if there are enough of them for the battery size. Our guide on an [inverter not charging](/blog/inverter-not-charging) walks through the charging side step by step.

If your battery and panels were never the right size for your home, PowerNexa can supply and install one that is.

## Why Is My Tubular Battery Not Holding Charge in Ikorodu or Ajah?

Usually, the water is low, the battery is old, or it was left flat too long.

Tubular batteries need distilled water topped up from time to time. Each one has small float indicators on top that show the water level. When they drop to the low mark, the battery loses capacity.

Leaving a tubular battery flat for days, for example while you travel, also harms it. That's why so many people search for "inverter battery not used for long time." A battery left empty can lose a lot of its capacity for good.

Better choice:

- Check the water level indicators every month or two
- Use only distilled or battery water, never tap water or borehole water
- Keep the batteries charged, even when you travel
- Recharge as soon as you can after a long outage

Less suitable choice:

- Adding tap water or "any clean water"
- Leaving the batteries flat for days
- Running them until the inverter cuts off every single night

If you're not comfortable checking the water yourself, a technician can do it during a routine visit.

## Can One Bad Battery Affect the Others?

Yes. In a battery bank, the weakest battery sets the pace for all of them.

If one battery in a bank of two or four is weak, the whole bank drains early. This is why replacing only one battery in an old bank often disappoints. The new one ends up working with the tired ones.

Better choice: replace the whole bank at the same time, with the same brand, size and type.

Less suitable choice: adding one new battery to old ones to "boost" backup.

## How Can I Make My Inverter Battery Last Longer in Isolo or Ojodu?

Start with how you use it at night.

1. Keep heavy loads off the battery. Iron, use the microwave and run the pumping machine when NEPA has light or the generator is on.
2. Switch off what you're not using at night, like extra bulbs and TVs.
3. Don't let the battery run flat every night. Stopping at about half helps tubular batteries last longer.
4. Keep the battery room cool and airy. Heat shortens battery life.
5. Keep the terminals clean and tight. White or green powder on them means they need attention.

## Is It Safe to Check the Battery Myself?

You can look, but be careful about touching.

Reading the inverter screen, checking the water indicators and noting how long your backup lasts are all safe. Tightening terminals or cleaning off rust is a job for a technician, because a battery can spark badly when a metal tool touches both terminals.

Call a technician straight away if a battery is swollen, leaking, very hot or smells like rotten eggs. Switch off the inverter and the battery breaker if it's safe to reach, and keep children away. Please don't open the inverter's case.

## When to Call a Technician in Ikeja, Lekki or Anywhere in Lagos

Call for help if:

- The backup keeps getting shorter week after week
- The battery never shows full, even after a long charge
- A new battery is giving less backup than it should
- A battery is hot, swollen, leaking or smells

Before you call, note how old the batteries are, the type (tubular or lithium), what usually runs at night, and how many hours the backup now lasts. A photo of the inverter screen helps too.

If the batteries are worn out, our [battery replacement service](/services/battery-replacement-storage) supplies and installs new ones for you. If the whole system is too small for your nights, [get a quote](/get-a-quote) for one sized to what you run.

## The Bottom Line: Why Is My Inverter Battery Not Giving Backup?

An inverter battery stops giving backup when it's worn out, isn't getting a full charge, or is carrying more load than it was sized for.

The simplest way to tell the difference:

If backup is short even after a full charge, the battery is likely tired. If it never charges fully, the problem is the charging.

Start with what you can see: the screen, the water level and what runs at night. Once you know which it is, you'll know whether you need a small fix or new batteries, and you won't pay for the wrong one.`,
  },
  {
    slug: "inverter-showing-fault",
    title: "Inverter Showing Fault or Red Light? What It Means in Ogba, Ajah and Across Lagos",
    excerpt:
      "Your inverter has a red light on, or the screen shows a fault code like 04, 07 or 09. Here's what the common codes mean, how to reset a fault safely, and when to stop and call a technician.",
    category: "Guides",
    tags: ["inverter", "repairs", "troubleshooting"],
    focusKeyword: "inverter showing fault",
    metaTitle: "Inverter Showing Fault? What the Red Light and Codes Mean",
    metaDescription:
      "Inverter showing fault, a red light or error 04, 07 or 09? Learn what common inverter fault codes mean, how to reset a fault safely, and when to call for help.",
    featuredImage: "https://www.powernexasolutions.site/images/blog/inverter-showing-fault-red-display.jpg",
    featuredImageAlt: "Inverter showing fault: red digital readings on a row of electrical meters",
    authorName: "PowerNexa Solutions Team",
    publishedDaysAgo: 0,
    content: `An inverter showing fault is telling you it found a problem and stopped, or is about to stop, to protect itself. Most inverters do this with a red light, a word like "FAULT" on the screen, a number code, or all three.

But if your inverter in Ogba or Ajah suddenly goes quiet with a red light on and a code you've never seen, you may be wondering: is the inverter damaged, or is this something you can clear yourself?

The answer depends largely on what the code is and whether it comes back.

Some faults are the inverter reacting to something outside it, like too much load, a flat battery or a hot room. Those often clear once the cause is gone. Others point to a problem inside the inverter, and those need a technician.

## What Does a Red Light on an Inverter Mean?

It usually means a fault or a warning.

On many hybrid inverters, a red light that stays on means the inverter has found a fault and may have cut power to your home. A red light that blinks, often with beeping, is usually a warning. The inverter is still working, but something needs your attention, such as low battery or too much load.

The exact meaning changes from brand to brand. The section of your manual on lights and fault codes has the final word for your model. If you don't have the manual, most makers put it online. Search for the model number printed on the label at the side of the inverter.

A common mix-up is treating every red light as a dead inverter. It often isn't. Our guide on [inverter beeping](/blog/inverter-beeping) explains the warning beeps that often come with a blinking light.

## Why Is My Inverter Showing Fault?

Usually, it's one of a few things:

- Too much load, or a heavy appliance starting up
- Battery voltage too low, or too high
- The inverter is too hot, or its fan has stopped
- A short circuit in the wiring or in an appliance
- The battery isn't connected properly
- A problem with a part inside the inverter

The code on the screen tells you which one the inverter thinks it is. That's why it helps to write the code down, or take a photo, before you do anything else.

## What Do Inverter Fault Codes 01 to 09 Mean?

Many hybrid inverters sold in Lagos share the same set of fault codes. If yours shows a two-digit number with a fault icon, this list is a good place to start:

- 01 means the fan is stuck or not spinning.
- 02 means the inverter is too hot.
- 03 means the battery voltage is too high.
- 04 means the battery voltage is too low.
- 05 means a short circuit on the output, or parts inside are too hot.
- 06 means the output voltage is not normal.
- 07 means overload: too much load ran for too long.
- 08 means the voltage inside the inverter is too high.
- 09 means the inverter couldn't start its internal power stage.

On bigger models of the same family, you may also see higher numbers: 51 (too much current or a surge), 52 (voltage inside too low), 53 (the inverter couldn't start up), 56 (the battery isn't connected), 57 (a sensor inside has failed) and 58 (output voltage too low).

Please treat this list as a guide, not a final answer. Codes like error 15 aren't on it, and some brands use the same number for something else. Check your manual for your exact model.

## Which Inverter Faults Can I Clear Myself?

The ones caused by something outside the inverter. You can often clear these by removing the cause and restarting.

Faults you can usually deal with:

- Overload (07). Switch off the heavy appliance, then restart. Our guide on [inverter overload](/blog/inverter-overload) goes through it step by step.
- Low battery (04). Let the battery charge from NEPA, the generator or the sun. If it keeps happening, the battery may not be charging fully or may be wearing out. Our guide on an [inverter battery not giving backup](/blog/inverter-battery-not-giving-backup) can help.
- Too hot (02) or a stuck fan (01). Switch off, let it cool, and clear anything blocking the vents.

Faults that need a technician:

- 05 or a short circuit warning that comes back after a reset
- 08, 09, 52, 53 or 57, which usually point to a part inside the inverter
- 03 (battery voltage too high), which can be a charging problem or a wrong battery setting
- Any fault that comes with a burning smell, smoke or a hot, swollen battery

## How Do I Reset an Inverter Fault in Ikotun or Egbeda?

Most of the time, you reset it by switching everything off, waiting, and switching back on.

1. Switch off your appliances, especially heavy ones like the pressing iron, AC and pumping machine.
2. Switch the inverter off with its power button or switch.
3. If your installer fitted breakers for the solar panels, NEPA and the battery, switch them off too, if you can reach them safely.
4. Wait about five minutes.
5. Switch the breakers back on. Many inverters want the battery on first, but check your manual for the right order.
6. Switch the inverter on, then turn your appliances on one at a time.

![A row of circuit breakers inside an open electrical box](/images/blog/inverter-showing-fault-breakers.jpg)

*Photo: Unsplash*

If the fault clears and stays gone, it was likely a one-off, such as a surge when NEPA brought light back. If it comes back straight away with only a few lights on, stop there. Resetting again and again won't fix a problem inside the inverter, and it can make it worse.

## Why Is My Inverter Showing Short Circuit?

Usually, something on the output side is faulty, such as an appliance, a socket or a cable.

Water in a socket after rain, a burnt extension box or a damaged cable can all cause it. So can a faulty appliance, like an old fan or freezer.

To find out where it is, switch off every breaker on the inverter's output side, then restart the inverter. If the short circuit warning is gone, turn the breakers back on one at a time. The one that brings it back is where the problem is. Leave that circuit off and call a technician.

If it still shows short circuit with every output breaker off, the fault is likely inside the inverter. Don't keep restarting it.

## What Does "BP" Mean on My Inverter?

On many inverters, "BP" means the inverter can't find the battery.

It can show up when:

- A battery cable is loose, or a terminal is rusty
- The battery breaker or fuse is off or blown
- The battery is so flat that the inverter can't see it
- A lithium battery has switched itself off to protect itself

Check that the battery breaker is on and the battery isn't completely flat. Leave the terminals and cables to a technician, because a battery can spark badly if a metal tool touches both terminals.

If your inverter shows overload or low battery faults again and again, it may be too small for your home. PowerNexa can supply and install one that fits, from start to finish.

## Why Does My Inverter Show Fault Only When NEPA Brings Light?

Often, because of the jump in voltage when NEPA comes back.

When light returns, the voltage can rise or fall sharply for a few seconds. Some inverters see that as a fault and stop for a moment. Homes in Maryland, Ilupeju and across Lagos where the voltage swings a lot may see this more often.

If the fault clears by itself and comes back only now and then, it may not be serious. If it happens every time and the inverter won't switch back to NEPA, a technician should check the input settings and wiring. Our guide on an [inverter not charging](/blog/inverter-not-charging) covers what to check when the inverter won't take NEPA or solar.

## Is It Safe to Keep Using an Inverter That Shows Fault?

Not if the fault keeps coming back.

A one-off fault that clears after a restart and doesn't return is usually fine. A fault that keeps returning means something is wrong, and using it like that can damage the inverter, the battery or your appliances.

Switch off the inverter and the battery breaker if it's safe to reach, and call a technician straight away if you notice:

- A burning smell or smoke
- A hot, swollen or leaking battery
- Sparks, or a hot socket or plug
- The inverter case is very hot to touch

Please don't open the inverter's case. Some parts inside can hold a dangerous charge even after it's switched off.

![A technician testing an electrical panel with a multimeter](/images/blog/inverter-showing-fault-technician.jpg)

*Photo: Unsplash*

## What to Tell a Technician in Lekki, Chevron or Anywhere in Lagos

Call for help if:

- The same fault comes back after every reset
- It shows a short circuit with every output breaker off
- The code points to a part inside the inverter
- The fault comes with a smell, smoke, sparks or heat

Before you call, take a photo of the screen showing the code, and note the make and model of the inverter, how old it is, and what was running when the fault started. This saves time and helps the technician bring the right parts.

If a fault keeps coming back because the system is too small or was poorly installed, a quick repair may not last. If you want a new inverter or solar system, PowerNexa supplies and installs it and handles everything from start to finish. [Get a quote](/get-a-quote) to start with a site assessment.

## The Bottom Line: What Does It Mean When Your Inverter Is Showing Fault?

An inverter showing fault has found a problem and stopped to protect itself, your battery and your appliances.

The simplest way to tell the difference:

A fault that clears after you remove the cause and restart was the inverter doing its job. A fault that keeps coming back means something needs fixing.

Start with the code. Write it down, check what it means, and deal with the simple causes first: too much load, a flat battery or a hot room. If it still won't clear, you don't have to keep guessing. A technician can find the cause and tell you whether it's a small fix or a bigger repair.`,
  },
  {
    slug: "inverter-keeps-tripping",
    title: "Inverter Keeps Tripping or Switching Off? Why It Happens in Ketu, Sangotedo and Across Lagos",
    excerpt:
      "Your inverter keeps tripping the breaker or the earth leakage, or it switches off and on by itself. Here's what usually causes it, how to find the problem safely, and when to call a technician.",
    category: "Guides",
    tags: ["inverter", "repairs", "troubleshooting"],
    focusKeyword: "inverter keeps tripping",
    metaTitle: "Inverter Keeps Tripping? Why It Happens and What to Check",
    metaDescription:
      "Inverter keeps tripping the breaker or earth leakage, or switching on and off? Learn the common causes, how to find the fault safely, and when to call for help.",
    featuredImage: "https://www.powernexasolutions.site/images/blog/inverter-keeps-tripping-breakers.jpg",
    featuredImageAlt: "Inverter keeps tripping: a row of circuit breakers in an open electrical panel",
    authorName: "PowerNexa Solutions Team",
    publishedDaysAgo: 0,
    content: `When your inverter keeps tripping, something is cutting the power to your home over and over. Sometimes it's the inverter switching itself off. Sometimes it's a breaker or the earth leakage switch in your distribution box.

But if the lights in your home in Ketu or Sangotedo keep going off every few minutes, even with the inverter on, you may be wondering: is the inverter faulty, or is something else causing it?

The answer depends largely on what trips and when it trips.

Most of the time, the inverter and the breakers are doing their job. They cut power because they found too much load, a short circuit or current leaking where it shouldn't. The cause is often an appliance, a socket or the wiring, not the inverter itself.

## What Does It Mean When Your Inverter Keeps Tripping?

It means a protection device keeps cutting power. The first step is to find out which one.

There are three common ones:

- The inverter itself. It switches off, often with a beep, a red light or a code on the screen.
- A breaker in your distribution box or near the inverter. Its switch drops down to "off".
- The earth leakage switch, often called the ELCB or RCD. It's usually the wider switch in the box, with a small "test" button on it.

People often call all three "the inverter tripping". But each one points to a different cause, so it helps to look before you reset anything. Walk to the box and note which switch is down.

## Why Does My Inverter Keep Tripping?

Usually, it's one of these:

- Too much load, or a heavy appliance starting up
- A short circuit in an appliance, a socket or a cable
- Current leaking to earth, often from water or a faulty appliance
- A breaker or cable that's too small for the load on it
- A loose or burnt connection
- A low battery, which makes the inverter cut off
- The inverter getting too hot

If the inverter itself shows "overload" or a code, start with our guide on [inverter overload](/blog/inverter-overload). If it shows another code, our guide on an [inverter showing fault](/blog/inverter-showing-fault) explains the common ones.

## Why Does My Inverter Breaker Keep Tripping?

Usually, because the breaker is carrying more current than it's rated for.

A breaker has a number on it, such as 16A, 32A or 63A. That's how much current it can carry before it trips. If the appliances on that circuit draw more, it trips. That's what it's meant to do.

This often happens when:

- A pressing iron, kettle, microwave or AC runs on the same circuit as other heavy things
- An extension box has too many things plugged into it
- An appliance with a motor, such as a pumping machine or freezer, pulls a big surge when it starts

![Two plugs in one wall socket](/images/blog/inverter-keeps-tripping-plugs.jpg)

*Photo: Unsplash*

Sometimes the breaker itself is the problem. An old or cheap breaker can trip too early. A loose cable at the breaker can heat up and make it trip. You may notice the breaker feels warm or looks brown around the screws.

A breaker that trips again straight away with nothing switched on usually means a short circuit somewhere on that line. Leave it off and call a technician.

## Why Does My Inverter Trip the Earth Leakage?

Because the earth leakage switch found current escaping from the wiring, usually through water or a faulty appliance.

This switch watches the current going out to your home and the current coming back. If some of it leaks out along the way, through a damp wall, a wet socket or a person, it cuts the power fast. It's there to stop shocks and fires.

Common causes in homes across Lagos:

- Rain getting into an outside socket, a light fitting or a wall
- An old freezer, fridge, water heater or pumping machine with a leak inside
- A pressing iron or kettle that has started to fail
- Damaged cable inside a wall or ceiling
- A mistake in how the inverter's neutral and earth were wired into the house

On that last point: many inverters treat the neutral and earth wires in a certain way when they run on battery. If your house wiring doesn't match how the inverter works, the earth leakage switch can trip every time the inverter takes over. This is a wiring job for a technician, not something to change yourself.

Please don't remove or bypass the earth leakage switch to stop it tripping. It protects your family from shocks.

## Why Does My Inverter Trip When NEPA Brings Light?

Often, because of what happens in the few seconds when light comes back.

When NEPA restores power, the inverter switches from battery back to NEPA. At that moment:

- The voltage can jump or dip sharply for a few seconds
- Fridges, freezers and ACs may all try to start at once
- The inverter starts charging the battery, which adds more load on the input

Any of these can trip a breaker. If the earth leakage trips only at this moment, the cause is often the neutral and earth wiring we talked about above, or the way the changeover was connected.

It helps to change one habit. When NEPA takes light, switch off the AC and other heavy appliances. Turn them back on one at a time a few minutes after light returns.

If it still trips every time, a technician should check the input wiring and the changeover.

## Why Is My Inverter Tripping Off While Charging?

Usually, because the input side is carrying too much at once.

When NEPA or your generator is on, it does two jobs. It powers your home, and it charges the battery through the inverter. The charging can add a lot of current on top of your normal load.

So the input breaker, or a small generator, can trip or struggle. This is common when a small generator in Abule Egba or anywhere else is asked to carry a full house and charge a big battery bank at the same time.

What can help:

- Run fewer appliances while the battery charges
- Ask a technician to lower the inverter's charging current setting, if your model allows it
- Check that the input breaker and generator are big enough for the inverter

If the inverter won't take a charge at all, our guide on an [inverter not charging](/blog/inverter-not-charging) walks through what to check.

## Why Does My Inverter Keep Switching On and Off?

Often, it's the battery.

When a battery is weak or nearly flat, its voltage drops as soon as the inverter puts load on it. The inverter sees the low voltage and switches off. Without load, the voltage climbs back up a little, so the inverter switches on again. Then it drops again. This cycle can repeat many times.

Other causes include:

- A loose or rusty battery cable, which makes the voltage jump up and down
- The inverter getting too hot, switching off to cool, then starting again
- An overload that the inverter keeps trying to restart
- NEPA voltage swinging so much that the inverter keeps moving between NEPA and battery

If it happens mostly at night, or when the battery has been running for a while, the battery is the first thing to check. Our guide on an [inverter battery not giving backup](/blog/inverter-battery-not-giving-backup) covers how to tell if a battery is wearing out.

If it trips because your home has outgrown the inverter, PowerNexa can supply and install one that fits your load.

## Why Does My Inverter Keep Blowing Fuses?

Usually, because of a short circuit, a surge or a fuse that's too small.

A fuse is a one-time safety device. If it blows once after a storm or a big surge, replacing it with the same size may be enough. If it keeps blowing, something is drawing too much current.

Please never replace a fuse with a bigger one, or with a piece of wire, to stop it blowing. That removes the protection and can start a fire. A technician should find what's blowing it.

## How Do I Find What Is Tripping My Inverter in Ogudu or Oshodi?

Start simple, and work one step at a time.

1. Note what trips: the inverter, a breaker or the earth leakage switch.
2. Note what was running when it tripped, and whether it had just rained.
3. Unplug the appliance you suspect, such as the pressing iron, pumping machine or freezer.
4. Switch off all the breakers for your home's circuits.
5. Reset the one that tripped, or restart the inverter.
6. Turn the circuit breakers back on one at a time, waiting a minute between each.

If it trips when one breaker goes back on, the problem is on that circuit. Leave it off. Then plug appliances back in one at a time on the other circuits to see if one of them sets it off.

![An opened wall socket with wires showing](/images/blog/inverter-keeps-tripping-socket-wiring.jpg)

*Photo: Unsplash*

If it trips even with every circuit off, the problem is likely in the inverter, the battery connection or the main wiring. Stop resetting it at that point.

## When Is a Tripping Inverter Dangerous?

When it comes with heat, smoke or a burning smell.

Switch off the inverter and the battery breaker if it's safe to reach, and call a technician straight away if you notice:

- A burning smell, smoke or sparks
- A socket, plug or breaker that's hot or brown
- A tingle or shock from an appliance or a wall
- A hot, swollen or leaking battery

Please don't open the inverter's case or the distribution box. Parts inside can still hold a dangerous charge even when the power is off.

## What to Tell a Technician in Agege, Ikota or Anywhere in Lagos

Call for help if:

- The same breaker or earth leakage switch trips again right after you reset it
- It trips even with every circuit switched off
- It trips every time NEPA brings light or the inverter takes over
- The inverter keeps switching on and off with a fully charged battery
- You smell burning or see heat damage

Before you call, note which switch trips, when it happens, what was running, and the make and model of your inverter and battery. A photo of the distribution box and the inverter screen helps too.

If the tripping comes from a system that's too small or was wired badly from the start, the lasting fix is a system done properly. PowerNexa supplies and installs the full system, wiring included, from start to finish. [Get a quote](/get-a-quote) to start with a site assessment.

## The Bottom Line: Why Does Your Inverter Keep Tripping?

When your inverter keeps tripping, a safety device is cutting power because it found too much load, a short circuit, a leak to earth or a battery problem.

The simplest way to tell them apart:

If it trips when you switch something on, it's usually the load. If it trips after rain or when NEPA brings light, it's usually leakage or wiring. If it switches on and off by itself, check the battery first.

Start by finding which switch trips and when. Deal with the simple causes first: too many appliances, one faulty appliance, a flat battery. If it still won't stay on, you don't have to keep resetting it. A technician can trace the fault and tell you whether it's a quick fix or a bigger job.`,
  },
  {
    slug: "solar-panel-not-charging-battery",
    title: "Solar Panel Not Charging Battery? Causes and What to Check in Ikorodu, Lekki and Across Lagos",
    excerpt:
      "The sun is out but your battery isn't filling up. Here's how to tell if your panels are charging at all, the common reasons they stop, what you can check safely, and when to call a technician.",
    category: "Guides",
    tags: ["solar panels", "batteries", "troubleshooting"],
    focusKeyword: "solar panel not charging battery",
    metaTitle: "Solar Panel Not Charging Battery? Causes and What to Check",
    metaDescription:
      "Solar panel not charging battery? Learn the common causes, from dirt and shade to settings and loose connectors, what to check safely, and when to get help.",
    featuredImage: "https://www.powernexasolutions.site/images/blog/solar-panel-not-charging-battery-rooftop.jpg",
    featuredImageAlt: "Solar panel not charging battery: rows of solar panels on a flat roof under a grey sky",
    authorName: "PowerNexa Solutions Team",
    publishedDaysAgo: 0,
    content: `Your solar panels turn sunlight into power, and the inverter or charge controller sends that power into your battery. So a solar panel not charging battery banks fully, or at all, means something along that path has stopped the power or slowed it down.

But if the sun was out all afternoon in Ikorodu or Lekki and your battery still dies before midnight, you may be wondering: are the panels faulty, or is something else wrong?

The answer depends largely on whether the panels are making power at all.

Most of the time, the panels are fine. The cause is often dirt, shade, a setting, a loose connector or simply too few panels for what the house uses. A panel that has truly died is less common than people think.

## How Do I Know If My Solar Panel Is Charging the Battery?

Look at the inverter's screen in bright daylight. It will tell you.

Most hybrid inverters show a solar or "PV" reading. You may see:

- PV voltage, the voltage coming from the panels
- PV power, in watts, how much the panels are giving right now
- A charging icon, or the charging current in amps

If PV voltage shows zero in bright sun, power from the panels isn't reaching the inverter. That points to the wiring, a breaker or a connector.

If PV voltage is there but PV power is very low, the panels are connected but something is holding them back. That could be dirt, shade, a setting or a full battery.

One thing to know: when the battery is nearly full, charging slows right down. A low reading in the late afternoon, after a sunny day, can be normal.

## Solar Panel Not Charging Battery: Why Does It Happen?

Usually, it's one of these:

- The solar breaker or isolator is off
- A loose, burnt or wet connector on the roof
- Dirt, bird droppings or shade on the panels
- A setting on the inverter that blocks or limits solar charging
- The panels are wired in a way the inverter can't accept
- The battery's own protection has switched it off
- Too few panels for what the home uses

## Is the Solar Breaker Off?

Check this first. It's the simplest cause.

Most systems have a solar breaker or isolator, a switch between the panels and the inverter. It's usually on the wall near the inverter, sometimes in a small box marked "PV" or "DC".

If it's off, switch it on once. If it trips again, leave it off and call a technician. Something on the solar side is wrong, and a DC fault can get hot fast.

## Why Is My Solar Inverter Charging From NEPA But Not From Solar?

Often, it's a setting or a connection on the solar side.

Hybrid inverters have a setting for where the battery charges from. Brands name it differently, but you'll often see "charger source priority" with choices like solar first, solar and utility, or utility only. If it's set to utility only, the panels won't charge the battery, even in full sun. A reset or a wrong button press can change it.

Other common causes:

- A connector on the roof has come loose, burnt or let in water. The round plug-in connectors between panels, often called MC4, are a common weak point.
- Rats have chewed the solar cable in the ceiling. It happens in homes in Gbagada, Festac and across Lagos, and the panels stop charging even though they look fine.
- The panels give a voltage outside what the inverter accepts. If too many or too few panels are joined together, the inverter may ignore them. Your manual lists the accepted "PV input" range.

If NEPA charging is also not working, start with our guide on an [inverter not charging](/blog/inverter-not-charging), which covers both sides.

## Why Is My Solar Panel Not Producing Full Power?

Because panels almost never give their full rated power on a roof.

A 550W panel is tested in lab conditions. On a Lagos roof, heat, dust and the angle of the sun all cut what it gives. On a good sunny day, you may see something like 300W to 450W from a 550W panel around midday, and less in the morning and evening. That's normal.

It drops further when:

- Dust, sand or bird droppings sit on the glass
- A tree, water tank, wall or new building shades part of the panels
- Leaves collect at the bottom edge
- The panels face the wrong way or lie too flat
- One panel or connector in a string is faulty

Shade can do a lot of harm. When panels are joined in a string, shade on one panel can pull down the output of the whole string, not just that one panel.

![Solar panels being cleaned with a long-handled brush](/images/blog/solar-panel-not-charging-battery-cleaning.jpg)

*Photo: Unsplash*

Cleaning helps if the panels are dirty. Use clean water and a soft brush or sponge, early in the morning or late in the evening when the glass is cool. Don't use soap powder, a hard brush or a pressure washer. And please don't climb a roof that isn't safe to stand on.

## Why Is My Solar Not Charging the Battery Fully?

Usually, because the panels make less power than the home uses during the day.

The panels are working, but the house uses most of their power before any reaches the battery.

In the daytime, the panels do two jobs. They run your fridge, TV, fans and anything else that's on, and they charge the battery with whatever is left. If you run a pressing iron, a pumping machine or an AC in the afternoon, there may be nothing left for the battery.

As a rough guide, one 550W panel gives about 1.6kWh on a good day in Lagos, based on about 4 hours of strong sun. In the rainy season, especially July and August, it's closer to 1.2kWh. A home in Yaba or Surulere running a fridge, fans, TV and lights can use that much in a few hours.

Other reasons a battery may not fill up:

- The battery is old and can no longer hold its full charge
- The battery type set on the inverter is wrong, so charging stops too early
- The maximum charging current is set too low
- Too few panels were installed for the battery size

If your battery charges but still doesn't last the night, our guide on an [inverter battery not giving backup](/blog/inverter-battery-not-giving-backup) explains how to tell if the battery is wearing out.

If your system simply doesn't have enough panels, PowerNexa can supply and install the right number of panels for your home.

## Can Rain, Clouds or Harmattan Stop Solar From Charging?

They can slow it down a lot, but they rarely stop it completely.

![Wet solar panels after rain](/images/blog/solar-panel-not-charging-battery-rain.jpg)

*Photo: Unsplash*

On a heavy, cloudy day in the rainy season, panels can give a small part of what they give on a sunny day. A battery that fills by 2pm in December may not fill at all on a grey day in July.

Harmattan haze also cuts sunlight, and the fine dust it leaves on panels cuts it more. A gentle clean after harmattan can help.

So a slow week of charging in the rains doesn't always mean a fault. If charging stays poor on clear, sunny days, that's when to look further.

## Why Is My Charge Controller Not Charging the Battery?

If your system uses a separate charge controller, the cause is often the wiring order, the settings or the panel voltage.

Some older or smaller systems have the panels going into a separate box, the charge controller, instead of a hybrid inverter. Common reasons it won't charge:

- The battery wasn't connected to the controller before the panels. Many controllers need to see the battery first to know its voltage.
- The battery voltage setting is wrong, for example set to 12V on a 24V bank
- The panels give too much voltage for the controller, or too little to charge
- A small PWM controller is paired with panels it wasn't made for
- A blown fuse or loose cable between the controller and the battery

Check the controller's lights or screen and its manual. If you see an error, or anything looks burnt, call a technician rather than swapping cables yourself.

## Why Is My Solar Not Charging My Lithium Battery?

Often, it's the battery's own protection, called the BMS, or a communication problem between the battery and the inverter.

A lithium battery can switch itself off if it got too flat, too hot or found a fault. Some inverters then can't see the battery, so they won't charge it from any source.

Many lithium batteries also talk to the inverter through a data cable. If that cable is loose, or set up for the wrong battery brand, the inverter may stop charging early or refuse to charge. Check that the battery's power switch is on and look at its lights for an alarm. Fixing the communication settings is a job for your installer.

## Is It Safe to Check Solar Panels Myself?

Some checks are safe. Others are not.

Safe for you to do:

- Read the inverter or controller screen
- Check if the solar breaker is on
- Look at the panels from the ground for dirt, leaves or shade
- Note what's running in the house during the day

Leave to a technician:

- Unplugging or replacing roof connectors
- Opening the inverter, the controller or any DC box
- Working on the roof itself
- Testing panels with a meter

Solar panels make power whenever light hits them. You can't switch them off at the panel. Pulling apart a connector while current flows can cause a spark that burns you or starts a fire. Please don't open the inverter, and don't touch bare solar cables.

## What to Tell a Technician in Isolo, Ojodu or Anywhere in Lagos

Call for help if:

- PV voltage shows zero in bright sun and the solar breaker is on
- The solar breaker trips again after you reset it
- You see a burnt or melted connector, or smell burning near the inverter
- Charging stays poor on clear days after the panels are cleaned
- A lithium battery shows an alarm or won't switch on

Before you call, take a photo of the inverter screen around midday, showing PV voltage and PV power. Note the make and model of your inverter and battery, how many panels you have and their size, and when the problem started.

If you simply need more panels, or a system sized properly from the start, PowerNexa supplies and installs it, from start to finish. See our [solar panel installation](/services/solar-panel-installation) service, or [get a quote](/get-a-quote).

## The Bottom Line: Why Is Your Solar Panel Not Charging Your Battery?

When a solar panel is not charging the battery, the cause is usually a switch, a setting, a connector, dirt or shade, or a home that uses more power in the day than the panels make.

The simplest way to tell them apart:

If the screen shows zero PV voltage in full sun, it's the wiring or a breaker. If it shows power but the battery still won't fill, it's the load, the panels' size or the settings.

Start with the screen and the solar breaker. Clean the panels if they're dirty, and watch what runs in the afternoon. If it still won't charge on a clear day, you don't have to keep guessing. A technician can test the panels and wiring and tell you whether it's a quick fix or your system needs more panels.`,
  },
  {
    slug: "how-to-calculate-inverter-battery-backup-time",
    title: "How to Calculate Inverter Battery Backup Time for Homes in Ikeja, Ikoyi and Across Lagos",
    excerpt:
      "Want to know if your batteries will carry you till morning? Here's a simple way to work out inverter battery backup time with four numbers and a phone calculator, with worked examples for common Lagos battery banks.",
    category: "Guides",
    tags: ["battery", "inverter", "how-to"],
    focusKeyword: "how to calculate inverter battery backup time",
    metaTitle: "How to Calculate Inverter Battery Backup Time (Easy Way)",
    metaDescription:
      "Learn how to calculate inverter battery backup time in four steps, with worked examples for tubular and lithium batteries and why your backup may run shorter.",
    featuredImage: "https://www.powernexasolutions.site/images/blog/how-to-calculate-inverter-battery-backup-time-calculator.jpg",
    featuredImageAlt: "How to calculate inverter battery backup time: a calculator, notebook and pencil on a desk",
    authorName: "PowerNexa Solutions Team",
    publishedDaysAgo: 0,
    content: `Inverter battery backup time is how long your batteries can keep things running after NEPA takes light. Learning how to calculate inverter battery backup time takes four numbers and the calculator on your phone.

But if you live in Ikeja or Ikoyi and you want to know whether your batteries will carry you till morning, before you buy them or before you blame them, you may be wondering: is there a simple way to work it out?

Yes, there is. The answer depends largely on three things: how much power your batteries hold, how much of it you can safely use, and what you switch on at night.

The result is an estimate, not a promise. But it gets you close enough to plan, and close enough to notice when something is wrong.

## What Is the Formula for Inverter Battery Backup Time?

Here it is in one line:

**Backup time (hours) = battery volts × amp-hours × usable share × 0.9 ÷ load in watts**

What each part means:

- Battery volts and amp-hours (Ah) are printed on the battery label. Multiply them and you get the power stored, in watt-hours (Wh).
- Usable share is how much of that you can safely use. Use 0.5 (half) for tubular and other lead-acid batteries, and about 0.85 for lithium.
- 0.9 allows for the inverter's own losses. Turning battery power into the 220V your home uses wastes about 10%.
- Load in watts is what is switched on while the battery is running.

Many online calculators leave out the usable share. That's why their answers often look better than what happens in your home.

## How to Calculate Inverter Battery Backup Time, Step by Step

Take a common setup: two 12V 200Ah tubular batteries.

### Step 1: Find how much power your batteries store

Multiply the volts by the amp-hours for one battery, then add up all the batteries.

One 12V 200Ah battery stores 12 × 200 = 2,400Wh. Two of them store 4,800Wh, or 4.8kWh.

For lithium, use the voltage printed on the label. Many batteries sold as "24V" say 25.6V on the label, and many "48V" ones say 51.2V.

### Step 2: Work out how much you can safely use

Multiply by 0.5 for tubular, or 0.85 for lithium.

For our example: 4,800 × 0.5 = 2,400Wh.

Draining a tubular battery flat night after night is one of the quickest ways to shorten its life. That's why only about half of it counts.

### Step 3: Allow for the inverter's losses

Multiply by 0.9.

2,400 × 0.9 = 2,160Wh. This is what's left for your appliances.

### Step 4: Add up your night load

List what stays on after NEPA takes light, and find each one's watts on its label. If you can't find it, these figures are typical:

| Appliance | Typical running watts |
|---|---|
| LED bulb | 7 to 12W each |
| Standing or ceiling fan | 50 to 80W each |
| TV and decoder | 80 to 150W |
| Wi-Fi router | 10 to 20W |
| Fridge | 100 to 200W |
| Chest freezer | 100 to 200W |
| 1HP inverter AC | 600 to 900W |

A fridge or freezer doesn't run its motor all the time. It switches on and off through the night, so as a rough guide, count about half its watts.

For our example, say six bulbs (60W), three fans (210W), the TV and decoder (120W), the router (15W) and a fridge counted at 100W. That's about 500 watts.

There's an easier way, too. Many inverters show the load in watts on their screen. Check it at night with your usual things switched on, and you have your number.

### Step 5: Divide

2,160 ÷ 500 = 4.3 hours.

So two 12V 200Ah tubular batteries carrying about 500 watts should give you about 4 hours of backup.

## Do Two 12V 200Ah Batteries Give 400Ah?

Not always. It depends on how they're joined.

This is a common mix-up. Two 12V 200Ah batteries joined in series make a 24V 200Ah bank. Joined in parallel, they make a 12V 400Ah bank. Your inverter decides which one is used.

But the power stored is the same either way: 4,800Wh. That's why it's easier to work in watt-hours. Volts times amp-hours gives the same answer however the batteries are joined.

## Does a Bigger Inverter Give More Backup?

No. The inverter's size decides how much you can run at once. The battery decides how long it runs.

A 5kVA inverter on two batteries will not last longer than a 3.5kVA inverter on the same two batteries. A bigger inverter can even use a little more power just to stay switched on. Our guide on [what size inverter you need](/blog/what-size-inverter-do-i-need) explains how to choose both.

## How Long Will My Inverter Battery Last in Okota or Ogudu?

Here are worked answers for common battery banks in Lagos homes. The small load is about 500 watts (fans, lights, TV, fridge and router). The AC load adds a 1HP inverter AC, for about 1,200 watts.

| Battery bank | Usable power after losses | About 500W | About 1,200W (with AC) |
|---|---|---|---|
| Two 12V 200Ah tubular | about 2.2kWh | about 4 hours | under 2 hours |
| Four 12V 200Ah tubular | about 4.3kWh | about 8 hours | about 3 to 4 hours |
| 25.6V 200Ah lithium ("24V") | about 3.9kWh | about 7 to 8 hours | about 3 hours |
| 51.2V 200Ah lithium ("48V") | about 7.8kWh | about 15 hours | about 6 to 7 hours |

These figures are for healthy batteries that started the night full. The AC makes the biggest difference. The same batteries last less than half as long once it's on.

## Why Is My Backup Time Shorter Than the Calculation?

Usually, because the battery wasn't full, it's getting old, or the load is bigger than you counted.

![A light bulb hanging from the ceiling, switched off](/images/blog/how-to-calculate-inverter-battery-backup-time-bulb.jpg)

*Photo: Unsplash*

Common reasons:

- The battery didn't charge fully. If NEPA only came for two hours, the night starts with a half-full battery.
- The battery is getting old. Every battery holds less as it ages.
- There are loads you forgot. Phone chargers, a security light outside, a TV left on standby, or someone switching on the pumping machine.
- Heavy loads drain lead-acid batteries faster than the sum suggests. A tubular battery gives back less of its stored power when it's drained quickly.
- The inverter cuts off early. It switches off when battery voltage drops to a set level, which can come before the battery is at the half mark.

If your backup has been shrinking week after week, our guide on an [inverter battery not giving backup](/blog/inverter-battery-not-giving-backup) helps you find out why.

## How Do I Work Out How Many Batteries I Need?

Run the same formula backwards.

1. Multiply your night load by the hours you want. 500 watts × 8 hours = 4,000Wh.
2. Divide by 0.9 for the inverter's losses. 4,000 ÷ 0.9 = about 4,450Wh.
3. Divide by the usable share. For tubular, 4,450 ÷ 0.5 = about 8,900Wh. For lithium, 4,450 ÷ 0.85 = about 5,200Wh.

So for 8 hours at 500 watts, you'd need about four 12V 200Ah tubular batteries (9.6kWh), or a lithium battery of around 5kWh. A 51.2V 100Ah lithium battery stores about 5.1kWh, so it comes close, at a little under 8 hours.

If you're not sure what size battery bank your home needs, PowerNexa can size it, supply it and install it for you.

Better choice:

- Size the batteries for the load you really run at night, including the AC if you use one
- Leave some room for things you'll add later, like a second fridge
- Use the battery's usable share, not the full label size

Less suitable choice:

- Counting the full label size of a tubular battery
- Sizing for the hours you'd like, then running an AC on it too
- Adding one new battery to old ones to stretch the backup

## Can Solar Panels Increase My Backup Time?

Not at night, but they help in another way.

Once the sun goes down, panels give nothing, so they can't add hours after dark. What they do is make sure the battery starts the night full. They also carry your daytime load, so the battery isn't being used up in the afternoon.

That matters a lot in homes that get only a few hours of NEPA light. In the rainy season, especially July and August, panels give less, so a battery may start some nights only partly charged. Our guide on a [solar panel not charging the battery](/blog/solar-panel-not-charging-battery) covers what to check.

## How Can I Make My Battery Last Longer at Night in Ikota or Victoria Island?

Cut the load, and the hours go up. Halving your load roughly doubles your backup time.

1. Iron, run the washing machine and pump water when there's NEPA light or strong sun.
2. Use LED bulbs, and switch off the ones nobody needs.
3. If you run an AC at night, set its timer to go off after a few hours.
4. Switch off TVs and decoders at the socket, not just with the remote.
5. Make sure the battery is fully charged before evening.

## Is It Safe to Check My Battery Myself?

Some checks are safe. Others are not.

Safe for you to do:

- Read the labels on your batteries and appliances
- Read the inverter screen for load and battery level
- Time how long your backup lasts on a normal night

Leave to a technician:

- Testing the battery terminals with a meter
- Changing how the batteries are joined
- Opening the inverter or the battery box

A battery can spark badly when a metal tool touches both terminals. If a battery is swollen, very hot, leaking or smells like rotten eggs, switch off the inverter if it's safe to reach and call a technician. Please don't open the inverter's case.

## When to Ask a Technician in Gbagada, Festac or Anywhere in Lagos

Ask for help if:

- Your backup is much shorter than your calculation, for example half or less
- The battery never shows full, even after a long charge
- You're planning new batteries and want the size right the first time
- You want to add an AC or a freezer and aren't sure the batteries can take it

Before you call, note the battery type, size and number, how old they are, what runs at night, and how long your backup now lasts. A photo of the inverter screen helps too.

If the batteries need replacing, our [battery replacement service](/services/battery-replacement-storage) supplies and installs new ones for you. If you're planning a new system, [get a quote](/get-a-quote) and we'll size the batteries to your nights.

## The Bottom Line: How Do You Calculate Inverter Battery Backup Time?

Multiply your battery's volts by its amp-hours. Multiply by 0.5 for tubular or 0.85 for lithium, then by 0.9 for the inverter. Divide by your load in watts. The answer is your backup time in hours.

The simplest way to see it:

The battery decides how much power you have. Your load decides how fast you use it.

Work out your own numbers once, and you'll know what to expect each night. If your nights fall far short of the sum, you'll know it's time to look at the battery, the charging or the load, instead of guessing.`,
  },
  {
    slug: "inverter-not-turning-on",
    title: "Inverter Not Turning On? What to Check in Magodo, Victoria Island and Across Lagos",
    excerpt:
      "You press the switch and nothing happens, or the screen comes on but the house stays dark. Here's what usually stops an inverter from turning on, what you can check safely, and when to call a technician.",
    category: "Guides",
    tags: ["inverter", "repairs", "troubleshooting"],
    focusKeyword: "inverter not turning on",
    metaTitle: "Inverter Not Turning On? Common Causes and What to Check",
    metaDescription:
      "Inverter not turning on, or not working after a power cut? Learn the common causes, the simple checks you can do safely, and when to call a technician.",
    featuredImage: "https://www.powernexasolutions.site/images/blog/inverter-not-turning-on-power-button.jpg",
    featuredImageAlt: "Inverter not turning on: a glowing power symbol on a dark button",
    authorName: "PowerNexa Solutions Team",
    publishedDaysAgo: 0,
    content: `An inverter not turning on is either not getting the power it needs to start, or something has told it to stay off. Sometimes the whole unit is dead. Sometimes the screen lights up, but nothing in the house comes on.

But if NEPA has just taken light in Magodo or Victoria Island, and you press the switch and nothing happens, you may be wondering: is the inverter spoilt?

Not necessarily. The answer depends largely on what you see when you try to start it.

Many times, the cause is outside the inverter. A battery breaker is off, a cable is loose, or the battery is too flat to start it. These are things you can check without opening anything.

## What Does It Mean When Your Inverter Is Not Turning On?

It can mean two different things, and it helps to know which one you have.

- The inverter is completely dead. No screen, no light, no fan, no beep.
- The inverter comes on, but there's no light in the house. The screen works, but no power reaches your sockets.

People call both of these "the inverter not coming on". But a dead inverter usually points to the battery side. An inverter that's on but not giving output usually points to a setting, a breaker or a fault. We'll go through both.

## Why Is My Inverter Not Turning On?

Usually, it's one of these:

- The battery breaker or isolator is switched off or has tripped
- A battery cable is loose, rusty or burnt at the terminal
- The battery is too flat to start the inverter
- A lithium battery has switched itself off to protect itself
- A fuse between the battery and the inverter has blown
- The inverter shut down after an overload, a short circuit or a surge
- A fault inside the inverter itself

Most of these are on the battery side, so that's the best place to start.

## Is the Battery the Reason My Inverter Won't Turn On?

Often, yes.

An inverter that runs on battery needs enough voltage from the battery to wake up. If that voltage doesn't reach it, the inverter stays dead. Here's what to look at, without touching any bare metal:

-  Many systems have a breaker or isolator switch between the battery and the inverter. If it's off or has dropped down, the inverter gets nothing. Someone may have switched it off by mistake.
-  Look at the terminals. White or green powder, a cable that moves when you touch its cover, or a melted look around the bolt can all stop power getting through.
-  If the battery ran down to nothing the night before, the inverter may refuse to start until NEPA, your generator or the sun charges it a little.

If your inverter died in the night and won't come back on in the morning, a flat battery is the most likely reason. Our guide on an [inverter battery not giving backup](/blog/inverter-battery-not-giving-backup) explains why a battery starts running down faster than it used to.

## Why Won't My Inverter Turn On With a Lithium Battery?

Sometimes, because the battery has gone to sleep.

A lithium battery has a small control board inside it, called the BMS. If the battery gets too low, too hot or overloaded, the BMS can switch the battery off to protect it. From the inverter's side, it looks like there's no battery at all.

Many lithium batteries have their own power button or switch on the front. If it's off, the inverter won't start. Some need that button pressed after a deep drain to wake them up. Check your battery's manual, or ask your installer how yours is meant to be started.

If the lithium battery is on but the inverter still won't talk to it or charge it, that's a different problem, often a settings or cable issue. A technician should look at it.

## Why Is My Inverter Not Working After a Power Cut?

Often, because it was never running on battery at all.

This is common in homes across Lagos. The inverter seems fine while NEPA is on, because NEPA is passing straight through it. Then NEPA takes light, the inverter has to switch to battery, and everything goes off.

When that happens, the usual reasons are:

- The battery breaker was off the whole time, so the inverter had nothing to switch to
- The battery wasn't charging, so it was already flat when NEPA went
- The changeover switch is on the wrong side
- The inverter is set to run only on NEPA

The last one surprises people. Many hybrid inverters have a setting for which power they use first. If someone changed it, the inverter may not switch to battery when light goes. Don't change settings you're not sure about. Ask a technician to check them.

If the battery isn't charging when NEPA or the generator is on, our guide on an [inverter not charging](/blog/inverter-not-charging) walks through what to check.

## Why Is My Inverter On But Not Giving Output in Ojota or Igando?

Usually, because something between the inverter and your sockets is off, or the inverter has stopped the output on purpose.

Check these first:

-  There's usually a breaker that carries power from the inverter into your house. If it has tripped, the inverter is on but nothing reaches your sockets.
-  If it's in the middle or on the NEPA side while NEPA is off, your house gets nothing.
-  Look for "overload", "fault", a code or a red light. The inverter may have turned off its output to protect itself.

If you see "overload", our guide on [inverter overload](/blog/inverter-overload) explains what to do. If you see a code or a red light, our guide on an [inverter showing fault](/blog/inverter-showing-fault) covers the common ones.

If your inverter keeps shutting down because it's too small for what you run, PowerNexa can supply and install one that fits.

## Why Is My Inverter Not Turning On Automatically?

It depends on why it went off in the first place.

Many inverters switch off when the battery gets too low. That's normal. It stops the battery from being damaged. When NEPA comes back, or your generator starts, or the sun comes up on a solar system, the inverter should start charging and come back on by itself.

If it doesn't:

- The input breaker may be off, so NEPA or the generator isn't reaching it
- The battery may be so low that the inverter won't restart without help
- On a solar system, the panels may not be giving enough power yet, early in the morning, on a very cloudy day or in harmattan haze
- Some inverters simply need you to press the power button again after a low battery shutdown

If yours needs to be switched on by hand every time light returns, it's worth asking a technician whether that's how your model works or a sign of a problem.

## Inverter Not Working After Overload or a Short Circuit?

First, take away the cause, then restart it once.

An inverter that shut down after an overload or a short circuit is often fine. It switched off to protect itself. To bring it back:

1. Switch off or unplug the heavy appliances, like the AC, pressing iron or pumping machine.
2. Switch the inverter off.
3. Wait a minute or two.
4. Switch it back on with nothing heavy running.
5. Turn your appliances back on one at a time.

If it turns on, the inverter is likely fine, and the problem was the load. If it shuts down again with nothing plugged in, or it won't turn on at all, stop there. A blown fuse or damage inside needs a technician. If your breakers keep dropping, our guide on why an [inverter keeps tripping](/blog/inverter-keeps-tripping) can help you find the cause.

## Inverter Not Working After Lightning in Ipaja or Ebute Metta?

Please be careful here.

![Lightning strikes over a city at night](/images/blog/inverter-not-turning-on-lightning.jpg)

*Photo: Unsplash*

Lightning can send a big surge through the NEPA lines, the panels on your roof or the cables in the walls. That surge can damage boards inside the inverter, even if the house looks fine.

If your inverter stopped working right after a storm:

- Don't keep switching it on and off to "see if it will come back"
- Check for a burning smell or dark marks around the inverter, breakers and sockets
- Call a technician to test it before you use it again

Many systems have a surge protection device, called an SPD, in the box near the inverter. It's there to take the hit instead of the inverter. If you don't know whether yours has one, ask when the system is checked.

## How Do I Check Why My Inverter Won't Turn On?

Start with the simple things, and work one step at a time. Don't open the inverter.

1. Note what you see. Is it completely dead, or is the screen on?
2. Check that the battery breaker or isolator is on.
3. If you have a lithium battery, check that its own power switch is on.
4. Look at the battery terminals for powder, loose cables or burn marks. Look only, don't touch.
5. Check the inverter's output breaker and your changeover switch.
6. Read the screen for any code, "overload" or "low battery" message.
7. If the battery might be flat, wait until NEPA, the generator or the sun can charge it, then try again.

In a small flat in Ilasamaja or a big house in Opebi, these checks are the same. Most of the time, one of them shows you the answer.

## When Is an Inverter Not Turning On a Sign of Danger?

When it comes with heat, smoke or a smell.

Switch off the battery breaker if it's safe to reach, keep everyone away, and call a technician straight away if you notice:

- A burning smell, smoke or sparks
- A hot, swollen or leaking battery
- A melted or black cable or terminal
- A loud bang from the inverter before it went dead

Please don't open the inverter's case. Parts inside can hold a dangerous charge even when everything is switched off. And don't join battery cables or replace a fuse with a piece of wire. That removes the protection.

## What to Tell a Technician in Opebi, Ojota or Anywhere in Lagos

Call for help if:

- The inverter is still dead after the checks above
- It turns on but shuts down again with nothing plugged in
- It stopped working after lightning, a burning smell or a bang
- It won't switch to battery when NEPA goes, even with the battery breaker on
- A lithium battery won't wake up

Before you call, note what you saw, when it stopped working, and anything that happened just before, like rain, a storm or NEPA coming back. A photo of the inverter screen, the battery and the breakers helps a lot.

If the inverter is beyond repair, or the system was never right for your home, PowerNexa supplies and installs a new inverter, batteries and panels, and handles everything from start to finish. [Get a quote](/get-a-quote) to start with a site assessment.

## The Bottom Line: Why Is Your Inverter Not Turning On?

When your inverter is not turning on, the cause is often on the battery side: a breaker that's off, a loose cable, or a battery that's too flat or has switched itself off.

The simplest way to tell them apart:

If the inverter is completely dead, check the battery side first. If the screen is on but the house is dark, check the breakers, the changeover and the screen.

Start with the simple checks, one at a time, and look before you touch. If it still won't come on, you don't have to keep guessing. A technician can test the battery and the inverter and tell you whether it's a quick fix or a bigger repair.`,
  },
  {
    slug: "can-an-inverter-carry-a-pumping-machine",
    title: "Can an Inverter Carry a Pumping Machine? Answers for Homes in Ikeja, Badore and Across Lagos",
    excerpt:
      "Which inverter size can start a 0.5HP, 1HP, 1.5HP or 2HP pumping machine, why pumps make inverters trip, how much battery a pump uses, and how to pump on solar.",
    category: "Guides",
    tags: ["inverter", "sizing", "pumping machine"],
    focusKeyword: "inverter carry a pumping machine",
    metaTitle: "Can an Inverter Carry a Pumping Machine? Size by Size",
    metaDescription:
      "Can an inverter carry a pumping machine? See which kVA can start a 0.5HP, 1HP, 1.5HP or 2HP pump, why pumps trip inverters, and how to pump on solar.",
    featuredImage: "https://www.powernexasolutions.site/images/blog/can-an-inverter-carry-a-pumping-machine-water.jpg",
    featuredImageAlt: "Can an inverter carry a pumping machine: water pouring out of a pipe from a pump",
    authorName: "PowerNexa Solutions Team",
    publishedDaysAgo: 0,
    content: `A pumping machine is one of the hardest things you can ask an inverter to run. It doesn't use the most power once it's running. The trouble is the big jolt of power it needs in the first second or two, just to get started.

But if NEPA has taken light in Ikeja or Badore and the tank is empty, you may be wondering: can an inverter carry a pumping machine at all?

Yes, it can. The answer depends largely on two things: the size of your pump, and the size of your inverter. A small pump on a big inverter is easy. A big pump on a small inverter will keep tripping it.

This guide goes size by size, so you can see where yours fits.

## Why Is a Pumping Machine Hard for an Inverter to Carry?

Because of the start-up surge.

A pumping machine has an electric motor inside. When the motor starts, it pulls far more power than it uses once it's spinning. That surge is often three to five times its running power, for a second or two.

So a 1HP pump that runs at about 1,000 watts can ask for 3,000 watts or more at the moment it starts.

Most inverters can handle a short surge, often about twice their rated power for a few seconds. If the pump's surge, plus everything else already on, goes past that, the inverter shows "overload", beeps, or shuts down.

That's why a pump can trip an inverter even when the numbers on paper look fine.

## How Much Power Does a Pumping Machine Use?

It depends on its horsepower (HP). These are typical running figures for the pumps most Lagos homes use:

| Pumping machine | Typical running watts |
|---|---|
| 0.5HP | about 400 to 500W |
| 1HP | about 750 to 1,000W |
| 1.5HP | about 1,100 to 1,300W |
| 2HP | about 1,500 to 1,900W |

Add the start-up surge on top of each one. Check the label on your own pump, since models differ.

People often mix up HP and watts. One HP is about 750 watts of work from the motor, but the pump pulls a bit more than that from the wall. That's why a 1HP pump can use close to 1,000 watts.

## How Do You Know What Your Inverter Can Carry?

Look at its watts, not just its kVA.

Inverters are sold in kVA. Many give about 0.8 watts for every VA, so a 3.5kVA inverter gives about 2,800 watts. Some newer ones give the full figure. Look for "rated output power" on the label or in the manual. That watts figure is your true limit.

Here's what the common sizes usually give:

- 1.5kVA: about 1,200 watts
- 2.5kVA: about 2,000 watts
- 3kVA: about 2,400 watts
- 3.5kVA: about 2,800 watts, some newer ones 3,000 or more
- 5kVA: about 4,000 watts, many newer ones the full 5,000

Our guide on [what size inverter you need](/blog/what-size-inverter-do-i-need) shows how to add up your whole home, surge included.

## Can a 1.5kVA Inverter Carry a Pumping Machine?

Only a small one, and not always.

A 1.5kVA inverter gives about 1,200 watts. A 0.5HP pump may start on it if nothing else heavy is on, but many 1.5kVA inverters trip at that surge.

A 1HP pumping machine is too much for a 1.5kVA. Its surge goes well past what this size can handle.

## Can a 2kVA or 2.5kVA Inverter Carry a 1HP Pumping Machine?

Sometimes, but it's tight.

A 2.5kVA inverter gives about 2,000 watts. It can carry a 0.5HP pump without much trouble.

A 1HP pump may start on some 2.5kVA inverters, but only with everything else heavy switched off. On others, it trips every time. If a 1HP pump is part of your plan, this isn't the size to build around.

A 1.5HP pump is too much for a 2kVA or 2.5kVA inverter.

## Can a 3kVA or 3.5kVA Inverter Carry a 1HP Pumping Machine in Ikorodu or Ojodu?

Yes, in most cases, with the heavy loads off while it starts.

A 3.5kVA inverter gives about 2,800 watts. A 0.5HP pump is easy for it. A 1HP pump can start on many 3.5kVA inverters, but only when the AC, pressing iron and microwave are off. The pump's surge plus an AC can go over the limit.

A 3kVA inverter gives a little less, so the same rule applies, just with less room to spare.

## Can a 3.5kVA Inverter Carry a 1.5HP Pumping Machine?

It's risky.

Some 3.5kVA inverters will start a 1.5HP pump when nothing else heavy is on. Many will trip, especially on a borehole pump. And even when it starts, the pump uses a big share of the inverter, so the rest of the house has little room.

If you have a 1.5HP pump, a 5kVA inverter is the safer choice. Our guide on [what a 3.5kVA inverter can carry](/blog/what-can-a-3-5kva-inverter-carry) covers the rest of the home at this size.

## Can a 4.2kVA or 5kVA Inverter Carry a 1.5HP or 2HP Pumping Machine?

A 1.5HP pump, yes. A 2HP pump, possibly, with care.

A 5kVA inverter gives about 4,000 to 5,000 watts. A 1HP or 1.5HP pump is fine on it. It's still wise to start the pump when the ACs are off.

A 2HP pump runs at about 1,500 to 1,900 watts and has a big surge. A 5kVA that gives the full 5,000 watts can often start one, with the ACs and other heavy loads off. On an older 5kVA that gives about 4,000 watts, or a 4.2kVA, it's tight.

If you run a 2HP pump often, ask a technician to check your inverter's surge rating before you rely on it. Our guide on [what a 5kVA inverter can carry](/blog/what-can-a-5kva-inverter-carry) covers the rest of the home at this size.

If you're not sure what your home needs, PowerNexa can size it for you, pump included.

## Is a Borehole Pump Harder to Carry Than a Surface Pump?

Often, yes.

There are two common types in Lagos homes:

- A surface pump sits on the ground and pulls water up from a well or tank
- A submersible pump sits deep inside the borehole and pushes the water up

A submersible pump often pulls a bigger surge than a surface pump of the same HP. It also sits at the end of a long cable, which adds to the strain. So a borehole pump that is "only 1HP" can trip an inverter that handles a 1HP surface pump well.

If your water comes from a borehole, tell your installer before they size the inverter.

## What Is an "Inverter Pumping Machine"?

It's a pump, not a home inverter.

This mix-up is common. An "inverter pumping machine" is a pump with its own speed control built in. Instead of jumping to full speed in one go, it speeds up slowly.

That gentle start means a much smaller surge. So an inverter pumping machine is much kinder to a home inverter and battery than an ordinary pump of the same size.

You still need a home inverter big enough to carry it, but the start-up is far easier.

## How Much Battery Does a Pumping Machine Use?

Less than people fear, if you don't run it for long.

A 1HP pump running at about 1,000 watts for 30 minutes uses about 500 watt-hours. Add about 10% for the inverter's own loss, and it's about 550 watt-hours.

On a 5kWh lithium battery, that's roughly an eighth of what you can use in a night. On a small tubular bank, it's a bigger share.

The surge doesn't drain much battery, because it only lasts a second or two. What drains it is running time. A pump left running for two hours while the tank overflows will cost you much more of your night.

Our guide on [how to calculate inverter battery backup time](/blog/how-to-calculate-inverter-battery-backup-time) shows how to work this out for your own battery.

## Can Solar Power a Pumping Machine in Lekki or Isheri?

Yes, and the afternoon is the best time to do it.

![A water tank on the roof of a house in a busy neighbourhood](/images/blog/can-an-inverter-carry-a-pumping-machine-tank.jpg)

*Photo: Unsplash*

On a sunny afternoon, four 550W panels can give roughly 1,600 watts. That's enough to run a 1HP pump while the panels also keep the battery charging. With six panels, there's more room for the rest of the house too.

Pumping in the afternoon has two benefits:

- The panels carry most of the pump's power, so the battery is saved for the night
- The battery is fuller, so the inverter has more to give if the panels dip

On rainy days, especially in July and August, and in harmattan haze, the panels give less. The pump then takes more from the battery.

You may also see "solar pumping machines" for sale. These are pumps that run straight from their own panels, without a home inverter. They're mostly used for farms and boreholes away from the house. They're a different setup from a home solar and inverter system.

## Why Does My Inverter Trip When the Pumping Machine Starts in Agege or Alimosho?

Usually, because too much is starting at once.

The most common reasons:

- The AC, iron or microwave was on when the pump started
- The fridge or freezer compressor kicked in at the same moment
- The pump is bigger than the inverter can start
- The pump is old, and its motor now pulls more than it used to
- The cable from the inverter to the pump is too thin or very long

Try this: switch off the AC and other heavy loads, start the pump, wait a minute, then switch the others back on one at a time. If the pump starts fine that way, the inverter is the right size, and only the timing was wrong.

If it still trips with nothing else on, the pump is likely too big for the inverter. Our guides on [inverter overload](/blog/inverter-overload) and why an [inverter keeps tripping](/blog/inverter-keeps-tripping) explain what to check.

## Should a Float Switch Run My Pump on Inverter?

It can, but be careful.

Many homes, from Surulere to Ogba, have a float switch in the tank. When the water drops, it starts the pump by itself.

On an inverter, that can cause trouble. The pump may start at night while the AC is on, trip the inverter and leave the house dark. Or it may run on battery at 2am and drain power you needed for the night.

Better choice:

- Pump by hand when NEPA is on, or in the afternoon when the sun is strong
- Fill the tank fully, so you pump less often

Less suitable choice:

- Leaving a float switch to start the pump at any time on battery

If you want to keep the float switch, ask a technician whether the pump can be set to run only when NEPA or the generator is on.

## Does a Pumping Machine Need a Pure Sine Wave Inverter?

It runs best on one.

A pure sine wave inverter gives power shaped like NEPA's. A cheaper modified sine wave inverter gives a rougher shape. Motors, like the one in your pump, can run hotter and noisier on it and wear out faster.

Most hybrid solar inverters sold today are pure sine wave. If yours is an older or very cheap unit, check before you run a pump on it. Our [inverter installation](/services/inverter-installation) page explains the difference.

## Is It Safe to Run a Pumping Machine on an Inverter?

Yes, when the inverter is the right size and the wiring is done well.

Please stop and call a technician if:

- The inverter trips again and again when the pump starts
- You smell burning near the inverter, the pump or the cables
- The pump hums but the water doesn't flow
- The cables to the pump feel hot

Don't keep restarting an inverter that trips every time the pump starts. Each heavy overload puts strain on it. And never run a pump dry, with no water reaching it. It heats up fast and can damage the motor.

## What to Tell a Technician in Gbagada, Ikeja or Anywhere in Lagos

Before you call, note:

- Your pump's HP, and whether it's a surface or borehole pump
- Your inverter's kVA and "rated output power" from the label
- What else is usually on when you pump
- Whether a float switch starts the pump
- What happens when it trips: a beep, "overload" on the screen, or a full shutdown

A photo of the pump's label and the inverter's label helps a lot.

If you're planning a new system, from a flat in Akoka to a duplex in Ikota, tell your installer about the pump at the start. It's much cheaper to size the inverter for it once than to replace the inverter later. PowerNexa supplies and installs inverter and solar systems sized for your pump and the rest of your home, from start to finish. [Get a quote](/get-a-quote) to get started.

## The Bottom Line: Can an Inverter Carry a Pumping Machine?

Yes. An inverter can carry a pumping machine when it's big enough to handle the pump's start-up surge, and when you don't start the pump with other heavy loads on.

The simplest way to see it:

A 0.5HP pump fits a 2.5kVA. A 1HP pump fits a 3.5kVA. A 1.5HP pump fits a 5kVA.

Pump in the afternoon or when NEPA is on, switch off the AC while the pump starts, and don't leave it running longer than the tank needs. Do that, and your pump and your inverter can work together without trouble.`,
  },
  {
    slug: "how-many-solar-panels-do-i-need",
    title: "How Many Solar Panels Do I Need? A Simple Guide for Homes in Ikoyi, Isolo and Across Lagos",
    excerpt:
      "How many 550W panels go with a 1.5kVA, 2.5kVA, 3.5kVA, 5kVA or 10kVA inverter, how many it takes to charge a 24V 200Ah or 5kWh battery, and how to work it out for your home.",
    category: "Guides",
    tags: ["solar panels", "sizing", "batteries"],
    focusKeyword: "how many solar panels do i need",
    metaTitle: "How Many Solar Panels Do I Need? Inverter by Inverter",
    metaDescription:
      "How many solar panels do I need? See the panel count for a 1.5kVA to 10kVA inverter, for a 24V 200Ah or 5kWh battery, and how to work out your own home.",
    featuredImage: "https://www.powernexasolutions.site/images/blog/how-many-solar-panels-do-i-need-roof.jpg",
    featuredImageAlt: "How many solar panels do I need: six solar panels on the roof of a house under a blue sky",
    authorName: "PowerNexa Solutions Team",
    publishedDaysAgo: 0,
    content: `Solar panels do two jobs. They run your home in the day, and they charge your battery for the night. So how many you need comes down to how much power you use, how big your battery is, and how many panels your inverter can take.

But if you're planning solar for a flat in Ikoyi or a house in Isolo, you may be asking: how many solar panels do I need for my inverter?

The answer depends largely on your battery and what you run in the day, not just on the inverter's kVA.

As a starting point, most Lagos homes use 2 panels on a 1.5kVA inverter, 4 on a 3.5kVA, 6 on a 5kVA and 12 on a 10kVA. All of these are 550W panels.

This guide shows where those numbers come from, so you can see where your home fits.

## How Much Power Does One Solar Panel Give in Lagos?

About 1.6kWh a day from a 550W panel, on a good day.

Lagos gets about 4 hours of strong sun a day across the year. A panel rarely gives its full rating, because heat, dust and wiring all take a share. After those losses, it gives about three quarters of its rating.

So: 550 watts x 4 hours x 0.75 is about 1,650 watt-hours, or 1.6kWh.

In the rainy season, especially July and August, the strong sun drops to about 3 hours. Then the same panel gives closer to 1.2kWh a day. Harmattan haze cuts it too.

A common mix-up: "550W" doesn't mean the panel gives 550 watts from morning to evening. It's the most it gives at one moment, in perfect test conditions. Early morning and late afternoon, it gives far less.

## How Many Solar Panels Do I Need for a 1.5kVA Inverter?

Usually 2 panels of 550W.

Two panels give about 3.2kWh on a good day. That's enough to refill a small lithium battery of about 1.2kWh and run lights, fans, a TV and laptops in the day.

The same answer works if your inverter is sold as 1.5kW instead of 1.5kVA.

Small inverters often accept fewer panels than big ones. Check the "max PV input" on the label before you buy a third panel. Panels past that limit add nothing.

## How Many Solar Panels Do I Need for a 2kVA or 2.5kVA Inverter?

Usually 3, sometimes 4.

Three 550W panels give about 4.8kWh on a good day. That covers a battery of about 2.5kWh, plus a fridge, fans and a TV in the day.

Go to 4 if your battery is bigger, or if you want the rainy months covered too. Again, check the inverter's solar input limit first.

## How Many Solar Panels Do I Need for a 3.5kVA Inverter in Surulere or Yaba?

Usually 4 panels of 550W.

Four panels give about 6.4kWh on a good day, and about 4.8kWh in July and August. That can refill a lithium battery of about 3.6kWh and still run a fridge, fans, a TV and lights in the day.

Go toward 6 panels if you run more in the day or add a bigger battery. Only do this if your inverter's solar input allows it. Some 3.5kVA inverters accept a lot less solar than others.

Our guide on [what a 3.5kVA inverter can carry](/blog/what-can-a-3-5kva-inverter-carry) covers the rest of the home at this size.

## How Many Solar Panels Do I Need for a 5kVA Inverter?

Usually 6 panels of 550W, and up to 10.

![Rows of dark solar panels on a sloped roof under a light blue sky](/images/blog/how-many-solar-panels-do-i-need-panels.jpg)

*Photo: Unsplash*

Six panels give about 9.6kWh on a good day, and about 7.2kWh in the rainy months. That refills a 5kWh lithium battery and runs a fridge, freezer, fans and TV in the day.

Go toward 10 panels if you run an AC in the day or have a bigger battery.

If you're using 600W panels, 5 to 6 is the usual count. Each 600W panel gives about 1.8kWh on a good day.

Many 5kVA inverters use a 48V battery. The battery's voltage changes how the panels are wired together, not so much how many you need. That wiring is your installer's job.

Our guide on [what a 5kVA inverter can carry](/blog/what-can-a-5kva-inverter-carry) covers the rest of the home at this size.

## How Many Solar Panels Do I Need for a 10kVA Inverter in Lekki or Magodo?

Usually 12 panels of 550W.

Twelve panels give about 19kWh on a good day. That refills a 10kWh battery and helps carry ACs and other heavy loads in the afternoon.

At this size, the panels are often split across two solar inputs on the inverter. Roof space starts to matter too, which we cover below.

## How Many Solar Panels Do I Need to Charge a 24V 200Ah Battery?

About 3 panels on a sunny day, and 4 to be safe all year.

First, turn the battery into kWh. Multiply the voltage by the Ah: 24V x 200Ah is 4,800 watt-hours, or 4.8kWh.

You don't use all of that:

- A lithium battery is used to about 85%, so you refill about 4.1kWh
- A tubular battery is used to about half, so you refill about 2.4kWh

Add about 10% for losses while charging. Then divide by what one panel gives:

- Lithium: about 4.5kWh ÷ 1.6 is about 3 panels on a sunny day, 4 in July and August
- Tubular: about 2.6kWh ÷ 1.6 is about 2 panels on a sunny day, 3 in the rainy months

That's only to refill the battery. Anything you run in the day comes on top, so most homes add one or two more.

Many people mix up Ah and kWh. Ah alone doesn't tell you how much a battery holds. A 12V 200Ah battery holds half of what a 24V 200Ah battery holds.

## How Many Solar Panels Do I Need to Charge a 5kWh Lithium Battery?

About 3 to refill it, and about 6 to refill it and run your home in the day.

A 5kWh lithium battery used to 85% gives about 4.25kWh. Add 10% for charging losses and you need about 4.7kWh back. That's 3 panels on a sunny day, and 4 in the rainy months.

Most homes also run a fridge, fans and a TV while the sun is up. That's why a 5kVA inverter with a 5kWh battery usually gets 6 panels.

The same goes for four 12V 200Ah tubular batteries. Together they hold 9.6kWh on the label, but you only use about half. So they need about the same panels as a 5kWh lithium battery.

Our guide on [how to calculate inverter battery backup time](/blog/how-to-calculate-inverter-battery-backup-time) shows how long each battery lasts at night.

## How Many Solar Panels Do I Need for a 3 or 4 Bedroom House in Ikorodu or Gbagada?

It depends on what you run, not how many rooms you have.

These are common starting points:

| Home | What usually runs | Starting point |
|---|---|---|
| Small flat | Lights, fans, TV, laptops | 1.5kVA inverter, 2 panels |
| 1 to 2 bedroom flat | The above plus a fridge or freezer | 3.5kVA inverter, 4 panels |
| 3 bedroom flat | A full flat, including one AC | 5kVA inverter, 6 panels |
| 4 bedroom house or duplex | 2 or more ACs, pumping machine | 10kVA inverter, 12 panels |

A 4-bedroom house with no AC can need fewer panels than a 2-bedroom flat that runs an AC all afternoon. The AC is what moves the number most.

If you're not sure what your home needs, PowerNexa can size it for you.

## How Do I Work Out How Many Solar Panels I Need?

In three steps.

1. Add up what you use in a day. For each appliance, multiply its watts by the hours it runs, then divide by 1,000 to get kWh.
2. Divide that total by 1.6. That's how many 550W panels you need on a good day.
3. Divide the same total by 1.2. That's how many you need to stay covered in July and August.

Here's an example for a flat in Ojodu:

| Appliance | Use | kWh a day |
|---|---|---|
| Fridge (150W) | Motor runs about 12 hours | about 1.8 |
| 4 fans (70W each) | 8 hours | about 2.2 |
| TV (100W) | 5 hours | 0.5 |
| 10 LED bulbs (10W each) | 6 hours | 0.6 |
| 2 laptops (60W each) | 5 hours | 0.6 |
| **Total** | | **about 5.7** |

5.7 ÷ 1.6 is about 3.6, so 4 panels on a good day. 5.7 ÷ 1.2 is about 4.75, so 5 panels to stay covered in the rainy months.

Then check two things: that your battery is big enough to hold the night's share, and that your inverter can take that many panels. Our guide on [what size inverter you need](/blog/what-size-inverter-do-i-need) helps with the inverter side.

## Can I Add More Solar Panels Later?

Sometimes, but it's better to plan for it from the start.

Every inverter has a limit on how many panels it can take. Once you reach it, more panels do nothing. And mixing a new panel size with your old ones can pull the whole row down to the weakest panel.

Better choice:

- Size the panels for your home from day one
- Pick an inverter whose solar input has room for a few more panels later

Less suitable choice:

- Buying a small inverter and trying to add panels to it later
- Adding panels of a different size to an old row

## Do I Have Enough Roof Space in Ajah or Festac?

Usually, for a home system.

A 550W panel is about 2.3 metres long and 1.1 metres wide. Six panels need about 15 square metres of roof. Twelve need about 30.

Shade matters as much as space. A water tank, a taller building next door or a tree can shade part of a panel and cut what the whole row gives. Your installer should check the roof at different times of day before deciding where the panels go.

## Is It Safe to Install Solar Panels Yourself?

It's not a good idea.

Solar panels make power whenever light falls on them, and you can't switch them off. Wired together, they can carry a high DC voltage that can give a serious shock or start a fire if a connection is wrong.

Panels also need a firm mount on the roof, so wind and rain don't loosen them. Leave the fitting and wiring to a qualified installer.

## What to Tell an Installer in Sangotedo, Victoria Island or Anywhere in Lagos

Before you ask for a quote, note:

- The appliances you want to run, and roughly how many hours each one runs
- What you run in the day, and what you run at night
- Whether you have an AC, freezer or pumping machine
- Your inverter and battery, if you already have them, with a photo of their labels
- Where on the roof the panels could go, and anything that shades it

That list makes it much easier to get the panel count right the first time.

PowerNexa supplies and installs solar panels, inverters and batteries sized for your home, from start to finish. You can read how we do it on our [solar panel installation](/services/solar-panel-installation) page, or [get a quote](/get-a-quote) to get started.

## The Bottom Line: How Many Solar Panels Do I Need?

Enough to refill your battery and run your home in the day. For most Lagos homes, that's 2 panels on a 1.5kVA, 4 on a 3.5kVA, 6 on a 5kVA and 12 on a 10kVA, all 550W.

The simplest way to see it:

Each 550W panel gives about 1.6kWh on a good day, and about 1.2kWh in the rainy season.

Add up what you use, divide by those numbers, and check that your inverter can take that many panels. If the count also covers July and August, your panels should keep up with your home on most days of the year.`,
  },
  {
    slug: "band-a-tariff-in-lagos",
    title: "Band A Tariff in Lagos: Why Your Light Bill Went Up in Lekki, Ikeja and Beyond",
    excerpt:
      "What Band A means, what it costs per kWh, how to check your band, what to do if you don't get 20 hours of light, and how to bring the bill down.",
    category: "Guides",
    tags: ["electricity bill", "band a", "solar"],
    focusKeyword: "band a tariff in lagos",
    metaTitle: "Band A Tariff in Lagos: Why Your Light Bill Went Up",
    metaDescription:
      "Band A tariff in Lagos explained: the rate per kWh, why bills went up, how to check your band, your right to 20 hours of light, and how to cut the bill.",
    featuredImage: "https://www.powernexasolutions.site/images/blog/band-a-tariff-in-lagos-meter.jpg",
    featuredImageAlt: "Band A tariff in Lagos: rows of electricity meters on a wall",
    authorName: "PowerNexa Solutions Team",
    publishedDaysAgo: 0,
    content: `The Band A tariff in Lagos is the price you pay for each unit of electricity if your area is in Band A. Band A areas are meant to get at least 20 hours of light a day, and they pay the highest price for it.

But if your units in Lekki or Ikeja now finish twice as fast as they used to, you may be wondering: why did my light bill go up, and what can I do about it?

The answer depends largely on two things: the band your street's feeder is in, and what you run while NEPA is on.

## What Is Band A?

Band A is the top service band. It's for areas whose feeder is meant to get at least 20 hours of light a day, on average.

Every home is linked to a feeder, a line from the DisCo that serves a group of streets. The regulator puts each feeder in a band, from A to E, by how many hours of light it is meant to get:

| Band | Light it is meant to get each day |
|---|---|
| A | At least 20 hours |
| B | At least 16 hours |
| C | At least 12 hours |
| D | At least 8 hours |
| E | At least 4 hours |

A common mix-up: the band isn't about your house or how rich the area looks. Two houses on the same street share a feeder, so they share a band. A street in Surulere can be Band A while a street in Ikoyi is not.

## How Much Is the Band A Tariff in Lagos Per kWh?

About ₦209.50 for each kWh, before 7.5% VAT. That was the published rate in late 2026.

One kWh is one "unit" on your prepaid meter. So with ₦10,000 of Band A credit, you get roughly 44 units after VAT.

Rates do change. Lagos now has its own electricity regulator, the Lagos State Electricity Regulatory Commission (LASERC), and the DisCos post their current rates on their websites. Check your DisCo's tariff page before you plan around any figure, including this one.

Bands B to E pay much less per unit, because they get fewer hours of light.

## Why Did My Light Bill Go Up in Ikeja or Yaba?

Because the Band A price per unit more than tripled in 2024.

In April 2024, the regulator raised the Band A rate from about ₦68 to ₦225 per kWh. A month later it was cut to ₦206.80, and it later settled at ₦209.50.

So if your home runs the same fridge, fans and AC as before, the same units now cost about three times more.

There are a few other reasons a bill can jump:

- Your feeder moved into Band A. Your light may have improved, but each unit costs more.
- You run more while NEPA is on. With 20 hours of light, the AC, freezer and water heater run longer, and you pay for every hour.
- You don't have a meter. Without one, you get an estimated bill, which can be far from what you used.

## How Do I Check If My Area Is Band A?

Look at your vending receipt or bill first.

The receipt you get when you buy units, or your monthly bill if you're postpaid, shows your tariff class. Band A is usually written there.

If it isn't clear:

- Check your DisCo's website. DisCos are required to let you look up your feeder and band with your meter or account number.
- Call your DisCo's customer care line with your meter number.
- Ask neighbours on the same street. They're on the same feeder, so they're in the same band.

## Can I Change From Band A to Band B in Surulere or Gbagada?

Not by asking for it.

You don't pick your band. It follows your feeder and the hours of light that feeder gets.

What you can do is report it when your feeder doesn't get Band A hours. The rules say that if a DisCo fails to give a Band A feeder its promised supply for seven days in a row, the feeder should be moved down to the band that matches the hours it got.

Keep a simple log for a week: the time NEPA brought light and the time they took it. That makes your complaint much stronger.

## What Can I Do If I'm Paying Band A but Not Getting 20 Hours of Light?

Complain to your DisCo first, in writing.

Give them your meter number, your address and your log of light hours. Ask for a complaint reference number.

If they don't resolve it, you can take the complaint to the regulator's customer forum. In Lagos, that is now handled under LASERC.

In some months, the regulator has also ordered DisCos to compensate Band A customers on feeders that fell short of their hours. Ask your DisCo whether any such order covers your feeder.

## What Uses the Most Units in a Lagos Home?

Usually the AC, then anything that heats.

![An air conditioner's outdoor unit mounted on a wall under a metal roof](/images/blog/band-a-tariff-in-lagos-ac.jpg)

*Photo: Unsplash*

Here is roughly what common appliances cost at ₦209.50 per kWh, before VAT:

| Appliance | Use | kWh a day | Cost a day | Cost a month |
|---|---|---|---|---|
| 1.5HP AC (about 1,200W) | 8 hours at night | about 9.6 | about ₦2,000 | about ₦60,000 |
| Fridge (150W) | Motor runs about 12 hours | about 1.8 | about ₦380 | about ₦11,300 |
| Pressing iron (1,200W) | 30 minutes | about 0.6 | about ₦125 | about ₦3,800 |
| 4 fans (70W each) | 8 hours | about 2.2 | about ₦470 | about ₦14,100 |
| 10 LED bulbs (10W each) | 6 hours | 0.6 | about ₦125 | about ₦3,800 |

Your figures will differ. An older AC, a warm room or a low thermostat setting all use more. But the pattern holds in most homes: one AC running at night can cost more than everything else in the house put together.

## How Can I Reduce My Electricity Bill at Home in Ajah or Festac?

Start with the AC, then the things that heat.

These steps help without spending much:

- Set the AC to 24 or 25°C instead of 16 or 18°C, and close the doors and windows of the room.
- Switch off the water heater once the water is hot. Don't leave it on all day.
- Iron clothes in one go, once or twice a week, not a few pieces every morning.
- Keep the freezer full and its door seal clean, so the motor runs less.
- Switch from old bulbs to LED.
- Switch off TVs and decoders at the wall, not just with the remote.

Better choice:

- An inverter-type AC, which slows down once the room is cool instead of starting and stopping
- A prepaid meter, so you only pay for the units you use

Less suitable choice:

- An old AC running all night at its lowest setting
- An estimated bill, where you can't see what you used

If you don't have a meter yet, ask your DisCo about getting one under the Meter Asset Provider (MAP) scheme.

## Can Solar Reduce My Band A Bill in Lekki or Magodo?

Yes, by the units it gives you in the day. It won't bring your bill to zero on its own.

Every unit your solar panels make is a unit you don't buy from the DisCo. In Lagos, a 550W panel gives about 1.6kWh on a good day, and about 1.2kWh in July and August. At Band A rates, that's about ₦335 of units a day from one panel on a good day.

So 6 panels can give about 9.6kWh on a good day, which is about the same as one AC running for 8 hours.

There are limits:

- Solar only saves money on power you use. What runs in the day, like the fridge, fans and an AC in the afternoon, comes straight from the panels.
- To use solar at night, you need a battery big enough to store it. Without one, your night use still comes from NEPA.
- Cloudy and rainy days give less, so the savings change from month to month.

How much you save depends on your home. A family in Magodo that runs ACs all afternoon can save far more than a couple in Ikorodu who are out until evening.

If you're not sure what your home needs, PowerNexa can size it for you.

Our guide on [how many solar panels you need](/blog/how-many-solar-panels-do-i-need) shows how to match panels to what you run, and [solar energy for home in Lagos](/blog/solar-energy-for-home-in-lagos) covers the whole system.

## Is It Safe to Bypass the Meter to Cut the Bill?

No, and it's illegal.

Bypassing or tampering with a meter can give a serious shock or start a fire, and DisCos can disconnect you and charge you heavily for it. If you think your meter is faulty or reading too high, ask your DisCo to test it. Leave anything inside the meter or the DB to a qualified electrician.

## What to Tell an Installer in Sangotedo, Victoria Island or Anywhere in Lagos

If you're thinking about solar to cut your Band A bill, note these first:

- How much you spend on units in a month
- Your band, from your vending receipt
- The appliances you run, and roughly how many hours each one runs
- What you run in the day, and what you run at night
- Whether you have an AC, freezer or pumping machine

That list makes it much easier to size a system that cuts the bill where it matters most.

PowerNexa supplies and installs solar panels, inverters and batteries, and handles everything from start to finish. You can read how we do it on our [solar panel installation](/services/solar-panel-installation) page, or [get a quote](/get-a-quote) to get started.

## The Bottom Line: Why Did the Band A Tariff in Lagos Push My Bill Up?

Because each unit now costs about ₦209.50 before VAT, roughly three times what it cost before April 2024, and Band A homes use more units because they get more hours of light.

The simplest way to see it:

Every unit you don't use, or make yourself, is about ₦209.50 you don't pay.

Check your band, and hold your DisCo to the 20 hours you pay for. Cut back on the AC and the things that heat. Then look at solar for the power you use in the day, so fewer of those ₦209.50 units come from the meter.`,
  },
  {
    slug: "how-to-run-ac-on-solar",
    title: "How to Run AC on Solar: A Simple Guide for Homes in Ajah, Surulere and Across Lagos",
    excerpt:
      "Can solar carry your AC in the day, at night and without a battery? The inverter size, battery and panels a 1HP, 1.5HP or 2HP AC needs, and how to make it last longer.",
    category: "Guides",
    tags: ["air conditioner", "solar", "sizing"],
    focusKeyword: "how to run ac on solar",
    metaTitle: "How to Run AC on Solar: Day, Night and Without Battery",
    metaDescription:
      "How to run AC on solar in Lagos: the inverter, battery and panels a 1HP, 1.5HP or 2HP AC needs, running it at night, and why no battery is a bad idea.",
    featuredImage: "https://www.powernexasolutions.site/images/blog/how-to-run-ac-on-solar-split-ac.jpg",
    featuredImageAlt: "How to run AC on solar: a white split air conditioner on a living room wall",
    authorName: "PowerNexa Solutions Team",
    publishedDaysAgo: 0,
    content: `Running an AC on solar means the panels, the battery and the inverter carry the AC instead of NEPA or the generator. It works, but only when all three are sized for the AC from the start.

But if the heat in your flat in Ajah or Surulere keeps you awake every time NEPA takes light, you may be wondering: how to run AC on solar, and can it carry it all night?

The answer depends largely on two things: the type of AC you have, and how big your battery is.

In the day, a well-sized system can carry a 1HP or 1.5HP AC on sunshine alone. At night, the battery does all the work, and that's where most of the cost sits.

## Can Solar Run an AC?

Yes, if the system is built for it.

A small solar setup made for lights, fans and a TV won't carry an AC. The AC is usually the heaviest thing in a Lagos home. One AC can use more power than everything else in the house put together.

So check three things: whether your inverter can start the AC, whether your battery can hold it for the hours you want, and whether you have enough panels to refill that battery.

## Inverter AC or Non-Inverter AC: Which One Works Better on Solar?

An inverter AC, by a wide margin.

A common mix-up: "inverter AC" has nothing to do with your solar inverter. It's the name for the type of motor inside the AC.

- An inverter AC starts slowly and slows down once the room is cool. It draws less at start-up and uses less power through the night.
- A non-inverter AC (the older, cheaper type) runs at full power, stops, then starts again. Each time it starts, it can pull three to five times its normal power for a moment.

That start-up pull is what trips the overload alarm on many inverters. It also drains the battery faster, because the AC never slows down.

Better choice:

- An inverter AC, especially if you're buying a new one anyway

Less suitable choice:

- An old non-inverter AC on a small inverter
- Two non-inverter ACs that can start at the same moment

## How Many Watts Does an AC Use?

Check the label, because the HP doesn't tell you exactly.

The HP on an AC tells you how much it cools, not how many watts it uses. Two 1.5HP ACs from different makers can use very different power. Look for "rated power" or "input power" in watts on the sticker on the side of the indoor unit.

As a rough guide:

| AC | Power it uses | Start-up |
|---|---|---|
| 1HP inverter AC | 600 to 900W | Gentle |
| 1.5HP inverter AC | 900 to 1,300W | Gentle |
| 2HP inverter AC | 1,400 to 1,900W | Gentle |
| 1HP or 1.5HP non-inverter AC | 900 to 1,500W | A big surge, three to five times its running power |

Once the room is cool, a 1HP inverter AC often settles at about 700W on average. We use that figure below.

## What Size Inverter Do I Need to Run an AC in Lekki or Ikeja?

It depends on the AC, and on what else runs with it.

| AC | Inverter to look at |
|---|---|
| One 1HP inverter AC | 3.5kVA |
| One 1.5HP inverter AC | 5kVA |
| One 1.5HP non-inverter AC | 5kVA, with little else starting at the same time |
| One 2HP AC, or two 1HP ACs | 5kVA with a large battery, or 10kVA |
| Two or more 1.5HP ACs | 10kVA |

These are starting points, not rules. A 3.5kVA can carry a 1HP inverter AC alongside your fans, lights and fridge. A 2HP AC is too much for it.

Our guides on [what a 3.5kVA inverter can carry](/blog/what-can-a-3-5kva-inverter-carry) and [what a 5kVA inverter can carry](/blog/what-can-a-5kva-inverter-carry) go appliance by appliance at those sizes.

## How to Run AC on Solar in the Day in Gbagada or Yaba

Run it while the sun is strong, from about 10am to 4pm.

![A house with rows of solar panels covering its roof](/images/blog/how-to-run-ac-on-solar-roof-panels.jpg)

*Photo: Unsplash*

In those hours, the panels can carry the AC directly, and the battery barely gets touched. On a good day, a 550W panel gives about 400W around midday, after heat, dust and wiring losses. So 6 panels give roughly 2,400W at their best, enough for a 1HP or 1.5HP inverter AC plus the fridge and fans, with some left to charge the battery.

Early morning, late afternoon and cloudy days give much less. When the panels can't keep up, the inverter takes the rest from the battery.

Every AC you run in the day needs extra panels on top of what the rest of your home uses. A 1HP inverter AC running 6 hours uses about 4.2kWh. Each 550W panel gives about 1.6kWh on a good day, so that's about 3 extra panels. That's why a 5kVA system usually goes from 6 panels toward 10 when there's an AC in the day.

## How to Run AC on Solar at Night in Magodo or Festac

At night, the battery carries the AC on its own, so the battery decides how long it lasts.

Here are rough figures for common battery banks. Lithium is used to about 85% and tubular to about half, with about 10% lost in the inverter:

| Battery bank | Usable storage | 1HP inverter AC alone (about 700W) | AC plus fans, fridge, lights (about 1,200W) |
|---|---|---|---|
| Four 12V 200Ah tubular | about 4.8kWh | about 6 hours | about 3 to 4 hours |
| 48V 100Ah lithium | about 4.3kWh | about 5 to 6 hours | about 3 hours |
| 48V 200Ah lithium | about 8.5kWh | about 11 hours | about 6 to 7 hours |

To run a 1HP inverter AC and the rest of the house for 8 hours at night, you need about 10.7kWh you can use. That's roughly 12 to 13kWh of lithium on the label.

That's a big battery, and it's the most expensive part of the plan. It also needs about 8 panels just to refill it on a good day, and about 10 in July and August, before anything you run in the day.

Our guide on [how to calculate inverter battery backup time](/blog/how-to-calculate-inverter-battery-backup-time) shows how to work this out for your own appliances.

## Can I Run AC on Solar Without a Battery in Ikorodu?

Some inverters can, but it's not a good idea.

A few hybrid inverters can run straight from the panels with no battery. The trouble is that a cloud can cut the panels' output in seconds. The AC then stops, or the inverter trips, and the compressor tries to start again a moment later. That's hard on both.

And without a battery, the AC stops at sunset, which is when most people want it.

Even a small battery smooths this out. It covers the gaps when a cloud passes and keeps the AC steady.

## Can I Run AC Directly on Solar Panels?

Only with an AC made for it.

A normal AC runs on the same power as your sockets, so it needs an inverter between it and the panels. Some ACs are sold as "solar ACs". Some of these run on DC straight from panels in the day, and some switch between solar and NEPA. They still need a battery or NEPA to run at night.

If you're looking at one, check what it runs on, how many panels it needs, and what happens at night before you buy.

## How Can I Make My AC Last Longer on Solar in Sangotedo or VI?

Use less power per hour, and cool the room while the sun is out.

These steps help:

- Set the AC to 24 or 25°C, not 16 or 18°C. Each degree lower makes it work harder.
- Cool the room in the afternoon on solar, then close the doors and curtains before evening.
- Use the sleep mode or the timer, so it switches off in the early hours when the room is cooler.
- Clean the filter every few weeks. A dusty filter makes the AC run longer.
- Cool one room at night, not the whole house.
- Keep the freezer, pressing iron and pumping machine off while the AC runs on battery.

A family in Ikota that cools one bedroom at 25°C can get far more hours from the same battery than one cooling two rooms at 18°C.

If you're not sure what size of system your AC needs, PowerNexa can size it for you.

## Is It Safe to Connect an AC to Your Inverter Yourself?

It's not a good idea.

An AC pulls a lot of current, so it needs the right cable size, its own breaker and correct wiring at the inverter and the DB. A cable that's too thin can heat up and start a fire. An AC on an inverter that's too small can trip it again and again and shorten its life.

Leave the wiring to a qualified installer.

## What to Tell an Installer in Ogba, Ojodu or Anywhere in Lagos

Before you ask for a quote, note:

- How many ACs you want on solar, and their HP
- Whether each one is an inverter or non-inverter AC, with a photo of the label
- When you want them to run: in the day, at night, or both
- How many hours a night you want the AC on
- Your other appliances, like the fridge, freezer and pumping machine

That list makes it much easier to get the inverter, battery and panels right the first time.

PowerNexa supplies and installs inverters, batteries and solar panels sized to carry your AC, and handles everything from start to finish. You can read how we do it on our [inverter installation](/services/inverter-installation) and [solar panel installation](/services/solar-panel-installation) pages, or [get a quote](/get-a-quote) to get started.

## The Bottom Line: How to Run AC on Solar?

Use an inverter AC, put it on an inverter big enough to start it, and give it enough battery and panels for the hours you want it on.

The simplest way to see it:

In the day, the panels carry the AC. At night, the battery does.

Running AC in the day on solar is easy to plan for with a few extra panels. Running it all night needs a large battery, so decide how many hours you need before you buy. With the right sizes from the start, your AC can keep running long after NEPA takes light.`,
  },
];
