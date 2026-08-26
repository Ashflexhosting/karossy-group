# Karossy Group Website — Design Direction

## Three Potential Approaches

### 1. The Global Exchange
**Very Brief Intro:** An editorial corporate identity that treats Karossy Group as a meeting point between London property and global food trade. Layered panes, fine rules and warm metallic accents make the two divisions feel distinct but connected.

**Probability:** 0.07

### 2. The British House
**Very Brief Intro:** A restrained, residentially led identity drawing from heritage estate agencies and contemporary London interiors. It would foreground material warmth, composed photography and confidential advisory service.

**Probability:** 0.04

### 3. The Supply Ledger
**Very Brief Intro:** A high-clarity B2B system inspired by export documentation, cargo marking and premium product packaging. Structured labels, routing lines and grids would bring logistics credibility to the food division.

**Probability:** 0.09

---

## Chosen Approach: The Global Exchange

### Design Movement

The chosen direction is **contemporary editorial corporate design**, informed by international property journals, premium import-export documentation and modern London hospitality. The experience should feel composed, capable and connected—not like a conventional estate-agent template or a generic wholesaler catalogue.

### Core Principles

1. **One group, two worlds.** Karossy Real Estate and Karossy Foods retain dedicated colours, imagery and calls to action, while a shared typographic system, navigation and graphic linework makes the parent group unmistakable.
2. **Editorial hierarchy over generic grids.** Full-width atmospheric imagery is interrupted by off-axis content blocks, sectional labels and decisive whitespace. Sections should create a sequence, not a wall of interchangeable cards.
3. **Quiet credibility.** Use evidence-led copy, concise labels and process transparency. Avoid unverified operational claims, financial projections, certifications or testimonials.
4. **Functional elegance.** High-contrast navigation, clear forms, generous targets and straightforward route changes make every prominent interaction feel intentional.

### Color Philosophy

The foundation is **deep ink navy**—a colour that signals established UK corporate confidence and makes property imagery feel cinematic. A **warm brass gold** creates an ownable thread of value and connection. **Porcelain** creates breathing room in editorial content, while **terracotta** gives Karossy Foods a grounded, ingredient-led identity. Muted eucalyptus and soft stone support data, form fields and secondary surfaces.

### Layout Paradigm

The website is organised as a **journal of exchanges** rather than a centralised brochure. The home page begins in a broad cinematic frame, then shifts through split-field panels, offset narrative blocks, service rails and inventory-style showcases. Page headers use a shared “eyebrow / statement / data line” composition. At desktop sizes, content intentionally aligns to alternate left and right anchor points; on mobile, it resolves into a clear, single-column reading rhythm.

### Signature Elements

1. **The Exchange Line:** A fine brass rule with an offset dot or directional arrow appears in headings, dividers, cards and navigation states to represent connection and movement.
2. **Division Tabs:** A muted jade band marks Real Estate contexts, while a terracotta band marks Foods contexts. The parent brand stays ink-navy and brass.
3. **Ledger Labels:** Small all-caps informational labels with letter spacing, route-like codes and measured metadata frame pages without overwhelming them.

### Interaction Philosophy

Interactions are concise and reassuring. Navigation and dropdowns respond instantly; cards lift only slightly and reveal their brass Exchange Line on hover. Form submissions remain client-side placeholders in this frontend build, with a clear acknowledgement rather than an implied live booking or quote workflow. All routes retain persistent escape paths via the header and footer.

### Animation

Motion is reserved for orientation and emphasis. Header transitions, menu panels and route reveals use 180–260ms custom ease-out timing. Section elements fade up with a minimal 12px transform and restrained stagger only when reduced-motion preferences permit. Buttons compress subtly on press; hover effects favour underline movement, colour shifts and 1–2px translation. There will be no looping motion, parallax or decorative animation competing with imagery.

### Typography System

**Manrope** is the precise, contemporary sans-serif for navigation, labels, body copy and data. **DM Serif Display** provides the authoritative editorial voice for high-value headings and quotation-style statements. The headline system uses tight, high-contrast serif display at 48–82px on desktop, paired with uppercase Manrope labels at 11–12px. Body text remains 15–17px with generous line-height. Inter is deliberately excluded.

### Brand Essence

**Karossy Group connects property ambition and authentic Nigerian food supply across the UK and international markets, through well-governed personal service.**

**Personality:** Assured, connected, considered.

### Brand Voice

Headlines are direct, confident and sector-aware; CTAs sound helpful and operational rather than hyped. Microcopy makes the next step explicit, always respecting what is confirmed and what remains subject to discussion.

> “Find the right address, with the right support around you.”

> “Build your food range with sourcing that travels well.”

### Wordmark & Logo

The logo is a **brass compass-knot mark** composed of two intersecting routes inside a squared circle—one route representing property, the other goods in motion. It accompanies a custom-spaced **KAROSSY GROUP** wordmark, with a smaller `LTD` ledger label. The same mark is used in the favicon and mobile navigation.

### Signature Brand Color

**Karossy Brass — `#C89A45`**. This warm, muted gold is the unmistakable Karossy Group signal across links, key details and the route mark.

## Site Architecture and Content Scope

The frontend will provide the following content-rich, navigable routes: Home; About; Real Estate landing; Property Search; Property Detail; focused real-estate services; Karossy Foods landing; Product Catalogue; Wholesale & Bulk Supply; Private Label; Export & Logistics; Request a Quote; Insights; Contact; and legal information pages. The property listing and product catalogue use clearly labelled **illustrative presentation data** because the static project does not include a database, CMS or verified live inventory. Contact information and operational claims that must be confirmed before launch are presented as placeholders or framed as enquiries rather than factual assurances.

## Style Decisions

- Dark hero imagery must always have a navy overlay and light text; pale paper sections must use ink text.
- Use generated feature photography uniquely per prominent content moment. Do not repeat a single image across unrelated sections.
- Real Estate uses the jade division tone; Foods uses terracotta. Brass always denotes cross-division navigation, group-level actions or important interactive focus.
- Corner radii stay subtle: 2px for editorial image frames, 6px for buttons, and 12px only for form controls and mobile action containers.
- Every component and page implementation file starts with a brief comment naming this **Global Exchange** system and the file’s role in applying it.

### Visual Review Amendments

- Prominent imagery is unique by major section and route; the home hero, property feature, food feature, Foods hero, logistics narrative and division cards each carry a distinct visual moment.
- Property listings and food catalogue cards behave as **editorial ledgers**, using dedicated jade or terracotta division bands, metadata labels and the Exchange Line rather than generic marketplace treatment.
- Quote and contact forms read as operational briefs through route-line headers, numbered stages, disciplined division colour and documentary-style field rules.

### Content-Rich Editorial Update

- Interior reading copy uses a deliberately larger scale and generous line-height so it feels more like a polished WordPress corporate publication than a sparse product interface.
- About and Insights each include a distinct photographic exchange composition, using authentic property and product imagery as editorial content rather than decorative filler.
- Property and catalogue grids retain their ledger hierarchy while increasing image presence, card rhythm and readable content scale.
