# Home page patterns of ski school and ski-trip websites

Research for issue #15 (child of map #14, "Home page redesign").
Vocabulary follows `GLOSSARY.md`: **Lesson**, **Trip**, **Hero**.

Surveyed on 2026-12-08 by reading each live home page (text content plus raw HTML
fetched with a mobile user agent). Section order and wording come from the pages
themselves. Visual details that only a real browser shows (exact layout, animation)
are inferred from markup and marked as such. Sites change often, so treat this as a
snapshot.

## Sites surveyed

| # | Site | Type | Why it is relevant |
|---|------|------|--------------------|
| 1 | [zone4.pl](https://www.zone4.pl/) | Warsaw school at Górka Szczęśliwicka, Lessons plus one-day Trips, camps | Direct local competitor, same slope |
| 2 | [sporteum.pl](https://sporteum.pl/) | Warsaw sports club: SITN-PZN ski school, family ski Trips, day camps, tennis | Local competitor with Lessons plus Trips |
| 3 | [bfc.pl](https://bfc.pl/) | Warsaw tour operator, Italian ski Trips, own ski school at Szczęśliwice | Trips-first Warsaw business |
| 4 | [snowshow.pl](https://snowshow.pl/) | Large Polish Alpine ski-trip operator | Best-in-class Polish Trip sales page |
| 5 | [skinewgen.com](https://www.skinewgen.com/) | New Generation Ski School (UK-run, schools in France/Austria/Switzerland) | Mid-size school, Lessons plus courses |
| 6 | [warrensmith-skiacademy.com](https://www.warrensmith-skiacademy.com/) | Warren Smith Ski Academy, Verbier | Small premium coaching brand, courses as "trips" |
| 7 | [esf.net](https://www.esf.net/) | École du Ski Français, national network | Large-scale reference for Hero plus booking |

## Per-site findings

### 1. Zone4 (Warsaw, Górka Szczęśliwicka)

- **Section order:** header (phone, email, sister brands, menu incl. "Wyjazdy i półkolonie", "Kadra") → Hero → "Nasza filozofia" → row of link cards (Górka, camps 2027, family Trips, one-day Trips, day camps, ski storage) → "Narty w środku Warszawy" (slope facts: season Oct–Apr, 10:00–20:00, 227 m, igielit plus snowmaking; buttons "Poznaj górkę", "Cennik") → summer roller promo → Instagram → footer.
- **Hero:** big typographic statement ("ENTERING THE ZONE", ticker "NAUCZYMY JEŹDZIĆ KAŻDEGO"), H1 "Zone4 – Szkolenia narciarskie i snowboardowe dla dzieci i dorosłych", "Przewiń" prompt. Markup shows a scroll-driven sticky canvas animation (a 220vh container with a `sticky top-0 h-[100lvh]` layer). **No CTA button in the Hero.**
- **Trips:** only a row of small link cards and a menu item. Lessons at the local slope get the single feature block.
- **Trust signals:** practically none on the home page: no reviews, numbers of students, instructor faces or SITN/PZN badges.
- **Main CTA:** none explicit. "Cennik" and phone in header/footer.
- **Mobile:** burger menu, `tel:` links. The scroll animation costs a full screen or more before any content.

### 2. Sporteum (Warsaw)

- **Section order:** top bar plus mega-menu (Wyjazdy, Narty, Półkolonie, Tenis&Padel, Urodziny) → Hero (seasonal promo, at survey time summer day camps; "SPRAWDŹ CENNIK I TERMINY") → several promo blocks: club intro, tennis, "RODZINNE WYJAZDY NARCIARSKIE 2026/2027" ("KALENDARZ WYJAZDÓW"), "Szkółka narciarska SITN-PZN" → repeated blocks → category tile grid → "Świat Sporteum" → facilities ("2,5 hektara") → "Okiem Rodzica" (Google reviews) → Facebook feed → FAQ accordion → closing CTA "ZADZWOŃ DO NAS" → footer with three phone lines (reception, Trips, camps).
- **Hero:** banner block with headline, short text and one button. The page also embeds an autoplay muted promo video further down.
- **Trips:** prominent: own promo block with "Kalendarz wyjazdów", plus tiles and FAQ entries.
- **Trust signals:** strongest of the Polish sites: Google rating ("DOSKONAŁA", 493 reviews) with quoted reviews under a parent-focused heading, numbers (since 2000, 1,500 families, 50+ staff, 12–15 kids per instructor), credentials (licensed travel agency, SITN-PZN licensed ski school), linked "Kadra" pages.
- **Main CTA:** "Sprawdź cennik i terminy" / "Poznaj szczegóły", and phone as the closing action.
- **Mobile:** off-canvas menu, plus a **mobile-only floating "call now" button** (`call-now-button … cnb-displaymode-mobile-only`). Weakness: blocks repeated and some tiles link to the wrong page, so the page feels long and unfocused.

### 3. BFC (Warsaw tour operator)

- **Section order:** top bar (phone, socials, login) → menu (Oferta, BFC Klub, O nas, FAQ, Kontakt) → **search bar** (month, adults, children) → Hero → charter flight promo → product tiles (Club/Smart/Lite/charter) → "Spełniaj marzenia" Trip cards (dates, resort, price from €999) → "Dlaczego warto…" six benefits (incl. "Szkoła narciarska BFC", insurance) → Google reviews → offer tiles → FAQ → "od 1992 roku" → contact → blog → partner logos → newsletter → footer.
- **Hero:** single static photo with headline "Zacznij świętować zimę z BFC" and "Chcę zobaczyć ofertę".
- **Trips:** the whole page is Trips. Local Lessons at Szczęśliwice are just a menu link.
- **Trust signals:** Google rating 4.4 / 28 reviews with quotes naming instructors, "since 1992", insurer (UNIQA) and tour-operator register (in FAQ), partner logos.
- **Main CTA:** "Chcę zobaczyć ofertę" plus the Trip search.
- **Mobile:** standard WordPress layout, `tel:` links.

### 4. SnowShow (Polish Alpine Trips)

- **Section order:** promo bar ("Sprawdź nasze wyjazdy sylwestrowe!", "Rezerwuj teraz") → header → Hero with discount badge and **Trip search** (Kierunek, Transport, Termin → "Szukaj wyjazdu") → press logos plus "+19 000 recenzji" → "Wybierz swój vibe" audience picker (style, country, age, group) → "Najlepsze wyjazdy w Alpy" Trip cards with tabs Najpopularniejsze / Zbliżające się → community, staff and instructors with testimonials → resorts/accommodation/transport tiles (short looping videos) → four value blocks → "Terminy w sezonie" month shortcuts → blog → about ("od ponad 19 lat", price tiers) → audience summary (mentions SITN/SITS) → FAQ teaser → contact with a named consultant and phone hours → newsletter → footer with partner logos.
- **Hero:** photo collage with a large headline "Najlepiej zorganizowane wyjazdy w Alpy" and the search widget directly under it. Markup contains a **separate mobile Hero title** (`desktop:hidden`, `hero-title-mobile`), i.e. the Hero is rebuilt for phones rather than just shrunk.
- **Trips:** surfaced three ways at once: search by destination/date, "browse by who you are" (family, students, solo…), and "upcoming / most popular" card tabs, plus a month-by-month calendar.
- **Trust signals:** review count right below the Hero, press logos, years in business, named testimonials with photos, instructors as a tab, association logos.
- **Main CTA:** "Szukaj wyjazdu" / "Rezerwuj teraz".
- **Mobile:** carousels (Swiper-style) for card rows; muted inline `playsinline` videos in tiles.

### 5. New Generation Ski School

- **Section order:** header ("Find Your Level", "Book Now", language switch, mega-menus) → Hero → "since 1998" intro → **three service cards** (Ski + Snowboard School, Off-Piste + Adventure Courses, Become an Instructor; each with level range and button) → "Featured in" press logos → "25 years" about banner → destinations (Austria/France/Switzerland with counts of schools) → most popular courses grid → reviews (four quotes naming instructors plus Google badge) → "Book your lesson" → contact (phone and hours) → knowledge hub → blog → newsletter plus "Book now" banner → footer.
- **Hero:** **background video** (autoplay, muted, loop, `playsinline`, with a poster image) behind the headline "CARVE YOUR OWN LINE with New Generation Ski School." and subline "Trusted lessons, mountain adventures, and instructor training."
- **Trips/courses:** one of three equal service cards directly under the Hero, then a "most popular" grid.
- **Trust signals:** founding year, press logos, Google reviews with named instructors, BASI/ISIA levels.
- **Main CTA:** "Book Now" repeated (header, mid-page, closing banner). A "Find your level" helper is the second CTA.

### 6. Warren Smith Ski Academy

- **Section order:** header (cart, account, menu by course type) → Hero → **course finder** (type, location, level 1–6, dates) → about courses ("Book a course") → private lessons → online coaching → "What makes us unique" (three pillars) → partner logos → about the team → Technique Lab topics → membership discount → sponsors → WhatsApp community → "We've been featured in" press → contact → footer with newsletter.
- **Hero:** **background video** (autoplay, muted, loop) with the brand name as H1 and a one-line claim. Button "About the WSSA" opens a video.
- **Trips/courses:** a finder right under the Hero, then a description block.
- **Trust signals:** the founder's name as the brand, hand-picked qualified coaches, press logos, partners. No reviews or numbers.
- **Main CTA:** "Book a course" / search. Contact is placed last and gently discouraged ("check course types first").

### 7. ESF (École du Ski Français)

- **Section order:** announcement bar (instructor academy) → header (schools, offers, tests, competitions, about) → Hero with "Réservez — un cours ou un séjour complet" → 80th-anniversary banner → feature tiles (find a school: 220 schools, 17,000 instructors; levels guide; become an instructor) → offers button → school finder with geolocation → app promo → competition results → stats block ("la plus grande école de ski au monde", 95% recommend) → footer.
- **Hero:** video background (the page has a "Pause vidéo" control and embeds a YouTube video) with a single booking CTA.
- **Trips:** "séjour complet" is named in the Hero line next to "cours". Lessons are grouped by age (kids' club, children, teens, adults).
- **Trust signals:** big numbers (since 1945, 220 schools, 17,000 certified instructors, 95% recommendation).
- **Main CTA:** "Réservez".

## Recurring patterns

1. **Hero = one sentence plus one primary action.** Every strong site puts a short, benefit-led headline and one dominant button (or a search widget) in the first screen. The weakest local site (Zone4) has a striking Hero but no action in it.
2. **Hero form.** Background video (New Generation, Warren Smith, ESF) or a single strong photo (BFC, SnowShow collage). Nobody among the better sites uses a classic auto-rotating carousel as the Hero. Videos are always muted, looped, `playsinline`, with a poster image. Seasonal promos go in a thin bar above the header (SnowShow, ESF), not in a rotating Hero.
3. **Immediately below the Hero: "choose your path".** Two to four big cards that split the offer (New Generation: school / courses / instructor; ESF: find school / levels / become instructor; SnowShow: "Wybierz swój vibe"). For a business with two products this is where Lessons and Trips separate.
4. **Trips are shown as dated cards with prices,** usually "upcoming" first (SnowShow tabs, BFC cards, Sporteum "Kalendarz wyjazdów"). Dates and "from" price on the card are standard. Trip-heavy sites add a search or month filter, which only makes sense with many Trips.
5. **Trust comes early and in layers:** (a) a number strip or review count right after the Hero or path cards (SnowShow, ESF, New Generation), (b) real reviews later, usually Google with the star summary, often naming instructors (Sporteum, BFC, New Generation), (c) credentials: years in business, SITN-PZN licence, travel-agency licence or insurance for Trips (Sporteum, BFC), (d) instructors/staff ("Kadra") as faces.
6. **CTA is repeated, not varied:** the same "Book now" / "Sprawdź terminy" appears in header, mid-page and as a closing banner. Polish local businesses end with phone ("Zadzwoń do nas") rather than online booking.
7. **Closing stack is consistent:** FAQ teaser → contact (phone with hours, sometimes a named person) → newsletter/social → footer.
8. **Mobile:** burger/off-canvas menus everywhere. Card rows become horizontal swipe carousels (SnowShow, BFC). SnowShow builds a separate mobile Hero title. Sporteum adds a mobile-only floating call button. The video Heroes rely on muted inline playback with a poster fallback.

## What would suit FigowSki

A small Warsaw school with two products (Lessons at Górka Szczęśliwicka, a modest
number of Trips) sits between Zone4 (Lessons only on the home page) and BFC/SnowShow
(Trips only). The patterns above suggest:

1. **Hero:** one strong photo (or a short, muted, looping clip with a poster image, if good footage exists) of real FigowSki students. Headline that states both offers in one line, e.g. "Nauka jazdy na Górce Szczęśliwickiej i wyjazdy w góry". **Two buttons**: primary "Zapisz się na lekcję" and secondary "Zobacz wyjazdy". Avoid a rotating carousel. Put seasonal news (e.g. "Zapisy na ferie otwarte") in a thin bar above the header instead.
2. **Directly below: two path cards, Lessons and Trips,** each with a photo, two or three facts (Lessons: individual or group, kids and adults, the slope is in Warsaw; Trips: Austria, Italy, Polish mountains, one-day) and a button. This is the New Generation / ESF pattern scaled down to two paths.
3. **Short trust strip** right after: years of operation, instructor credentials (e.g. SITN/PZN if they apply), number of students or Trips, Google rating. Only use true, checkable figures, confirmed with the owner.
4. **Upcoming Trips section:** three or four dated cards (destination, dates, "od … zł", status like "ostatnie miejsca"), "Zobacz wszystkie wyjazdy" link. No search widget: with only a handful of Trips it adds friction (SnowShow/BFC need it, FigowSki does not).
5. **Lessons section about the place:** why Górka Szczęśliwicka (in the city, evenings, season, artificial slope plus snowmaking), a "how a first lesson works" mini-flow, price teaser. Zone4's "Narty w środku Warszawy" block is a good local reference.
6. **Instructors (Kadra)** as faces with one-line credentials. A small school's strongest asset is the people, and reviews on competitor sites keep naming instructors.
7. **Reviews:** Google star summary plus three or four short quotes, ideally one from a parent (Sporteum's "Okiem Rodzica" framing) and one from a Trip participant.
8. **Closing stack:** FAQ teaser (kids' age, equipment rental, what a Trip includes, insurance) → contact with phone hours → footer. Repeat the primary CTA once before the footer.
9. **Mobile:** design the Hero for a phone first (headline and both buttons visible without scrolling; a separate shorter mobile headline is fine), swipeable Trip cards, and consider a sticky bottom bar or floating button with "Zadzwoń" / "Zapisz się", since the Polish competitors close on phone contact.

Things to avoid, seen on the surveyed sites: a Hero with no action (Zone4), repeated or
mislinked blocks that make the page long (Sporteum), and burying one of the two products
in a menu link (BFC's local school, Zone4's Trips).

## Sources

All home pages were read on 2026-12-08:

- https://www.zone4.pl/
- https://sporteum.pl/
- https://bfc.pl/
- https://snowshow.pl/
- https://www.skinewgen.com/
- https://www.warrensmith-skiacademy.com/
- https://www.esf.net/

Local competitors at Górka Szczęśliwicka were found via search results listing
bfc.pl/szczesliwice, sporteum.pl/gorka, hello-sport.pl, paninstruktor.com.pl, zone4.pl,
szkola.wkn.pl and forsail-skiclub.pl.
