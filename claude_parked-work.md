# St Joseph Church Site — Parked Work (updated 2026-11-29)

> READ THIS FIRST (Claude): the backend is ALREADY BUILT AND LIVE. Never invent mock data for an
> endpoint that exists. Before writing any frontend prompt, check section "Backend API reference"
> below and the live docs: https://stjoseph-api.onrender.com/api/v1/docs/
> If the reference below is empty or looks old, ask for the schema before writing the prompt.

## Live now
- Backend: https://stjoseph-api.onrender.com (Render free, Frankfurt)
- API docs (Swagger UI): https://stjoseph-api.onrender.com/api/v1/docs/
- Database: Neon free, Frankfurt, project "St Joseph", production branch
- Frontend: https://stjoseph-frontend.vercel.app (Vercel)
- Images: Cloudinary. Health check: /api/v1/health/ (does not touch the DB)
- Events API done: list, detail (modal), 22 passing tests
- About API built (an "about" app): clergy profile data and other information about the church's
  people. Details: see "Backend API reference".
- VITE_SHOW_REACTIONS=true locally only; reaction row hidden in production

## Backend API reference  (from the OpenAPI schema, 2026-11-29)
Base: https://stjoseph-api.onrender.com/api/v1/   All endpoints below are GET and public.
Refresh: `python manage.py spectacular --file schema.yml`, then give Claude schema.yml.
Claude cannot read Swagger UI itself (JavaScript page) and cannot open API URLs the developer has not shown it.

| Path | Query | Returns | Paginated? |
|------|-------|---------|------------|
| about/people/ | ?group=pastoral or official; ?page= | Person: id, name, category (clergy/official/society_leader), role_type (parish_priest/assistant_priest/catechist or ""), role, badge, society_code, bio, phone, photo (url or null), display_order | YES {count,next,previous,results} |
| events/ | ?when=upcoming/past/all (default upcoming); ?page= | EventList: id, title, slug, date, start_time, end_time, is_all_day, location, summary, image | YES |
| events/{slug}/ | | EventDetail: + badge, tagline, banner_image, description, highlights[{label,icon}], programme[{time,title}], team{name,image,members[{role,name}]}, guests[{name,subtitle,photo}], important_info | no |
| gallery/categories/ | | [{id,name,slug}] in admin order | no (plain array) |
| gallery/images/ | ?category=<slug>; ?page= | GalleryImage: id, title, image_url, date_taken, alt_text, category{id,name,slug} | YES |
| schedule/ | | [{id, category, category_display, title, day_of_week 0=Mon..6=Sun, day_display, week_of_month 1-4 or -1=last or null, week_display, start_time, end_time, note}] | no (plain array) |
| health/ | | {status} | no |

schedule.category values: mass, adoration, confession, sick_communion, baptism, class, office
(office = office hours and library: office hours should come from here).
Person.group (pastoral/official) is a FILTER only: it is not in the JSON.
Person model rules: role_type only for clergy; society_code only for society_leader (temporary field,
will become a ForeignKey to Society).

NO API YET (needs backend work later): societies (42 in the design), past/former priests (no
field for years of service or "former"), news, harvest, parish programme, payment details,
sacrament texts, homilies, outstation, contact info/address.

PLAN (developer, 2026-11-29): build EVERY frontend page first with static/mock data. Only after all
pages are built, attach the backend to each page: first those whose API exists, then build the
missing APIs. Do not wire any new page to the API while building it (Clergy on About is the one
exception: its prompt already reads the real API; keep it).
Wiring map (for later):
- About Clergy        <- about/people/?group=pastoral
- Liturgy Mass times  <- schedule/ (category mass, adoration, confession...)
- Home Sunday-Mass chip: currently mock data (massSchedule); switch to schedule/ after Liturgy (needs loading/error state)
- Contact office hours <- schedule/ category office
- Gallery             <- gallery/categories/ and gallery/images/
- Navbar Gallery sub-menu is hardcoded in navigation.js: decide whether it should read gallery/categories/ (slugs must match; "Harvest 2026" is year-specific)
- Events: API + page exist, NOT in the approved menu (decision pending)

Frontend rules for these endpoints: follow `?page=N` until `next` is null (do not follow the `next`
URL itself: behind Render it may start with http://); handle photo/image = null; every API
component needs loading + error + empty states; Render free sleeps, so the first request can take
up to a minute.

## Redesign (started 2026-11-29): match the church leader's approved HTML prototype
The church leader agreed the design (prototype file: design-reference/index.html in the frontend
repo, git-ignored). We rebuild our own React app to match it and add all its pages.

Order of Codex prompts and status:
1. Design foundation (tokens, fonts, shared styles, assets)  - DONE (developer says)
2. Navbar + Footer + hamburger drawer, MobileTabBar removed   - DONE
3. Home (hero only)                                            - DONE
4. About (one page: Parish History, Mission & Vision, Clergy)  - Clergy uses the REAL about/people API (prompt rewritten 2026-11-29)
5. Liturgy (static data, NO API; prompt written 2026-11-29)  6. Sacraments  7. Get Involved  8. Payment  9. Gallery  10. Contact  - NOT STARTED

Decisions:
- Menu on tablet/mobile: hamburger drawer, accordion sub-menus. Desktop nav from 1300px up
  ($nav-breakpoint = 1300px is the ONE exception to our breakpoints: mobile <768, tablet
  768-1023, desktop >=1024).
- 8 pages, not 13. In the prototype these are anchors on ONE page, not separate pages:
    /about            -> #mission-vision, #clergy
    /liturgy          -> #mass, #adoration, #prayers, #homilies
    /sacraments       -> #baptism, #eucharist, #confirmation, #reconciliation, #anointing,
                         #holy-orders, #matrimony
    /get-involved     -> #societies, #harvest, #program   (the page opens with the Outstation content)
    /payment          -> #bank, #cash
    /gallery          -> ?category=parish-life|anniversaries|harvest-2026|first-communion|choir|christmas-carols
    /contact, /
  (Claude first wrote /about/mission-vision etc. as separate routes: that was wrong and was corrected.)
- src/data/navigation.js is the single source for the menu. A link shows only if its base path is in
  LIVE_PATHS (add a path when its page ships). VITE_SHOW_ALL_NAV=true (dev only) shows everything.
  Hero/CTA buttons use isPathVisible(path). No dead links.
- Home is hero-only (slideshow of 4 photos, rosette, eyebrow, H1, 2 buttons, Sunday Mass chip).
  Old Home sections (InfoBar, News, Events, Societies, JoinBanner, Gallery) are no longer rendered
  on Home; their components were left in place.
- Mass times: Sunday 6:30am, 9:00am, 6:00pm come from data (24-hour strings like "06:30");
  formatTime() makes "6:30am". Old data also has a Children's Mass 9:30-11:00am that is NOT in
  the approved chip: confirm with the parish.
- Contrast fix: small gold text uses $gold-text (#7A5F25), not $gold (#9C7A32 is only 3.4:1).
- Past priests button is hidden until real names exist (prototype has [Name] placeholders).

## Local data vs live data (explained 2026-11-29)
- Two SEPARATE databases: (1) the laptop database, used when the local backend runs; (2) Neon, used by the
  live backend on Render. `git push` moves CODE only, never data.
- Local frontend shows laptop data when VITE_API_BASE_URL points to localhost; the Vercel site shows Neon data.
- To get data live: re-enter it in the LIVE Django admin (photos then go to Cloudinary). Do not use
  dumpdata/loaddata (users, permissions, file paths) and never point the laptop at the Neon DATABASE_URL.
- Before pushing the redesign: confirm the live backend has the about app (check the live docs page);
  confirm Render's build command runs `python manage.py migrate` (note B); Vercel env VITE_API_BASE_URL
  exists for Production AND Preview; VITE_SHOW_ALL_NAV is not true on Vercel.
- Work on branches. Do NOT merge the redesign to main until the pages are done: the menu only shows
  LIVE_PATHS, so the live site would lose links. Vercel preview URLs may be blocked by backend CORS.

## Liturgy decisions (2026-11-29)
- Built from static data. Component receives display ROWS ({label, value}); a mapper from /schedule/ is
  written at wiring time (it must group Mon-Fri into one row).
- KNOWN DUPLICATION until wiring: Sunday Mass times exist in the old massSchedule (Home chip) and in the new
  Liturgy rows. Both will read /schedule/ later.
- API GAPS found: ScheduleEntry.start_time is required, so these approved lines cannot be stored:
  "Confessions: Before every Mass", "Exposition: After the 6:30 AM Mass", "Confessions available:
  Throughout the day". Fix later: nullable start_time + a free-text time_note, or keep those lines static.
  Mon-Fri needs 5 API rows but displays as one line.
- UNIVERSALIS RISK: the prototype embeds universalis.com in an iframe, crops its header and recolours it
  with CSS filters. I am NOT sure Universalis permits this. Check their terms / ask permission before
  launch. The build has READINGS_EMBED_ENABLED (true/false) so the embed can be switched off, leaving
  the "Open on Universalis" link. The attribution text (courtesy of Universalis; "same source the
  Nigeria Catholic Network uses"; Our Lady Queen of Nigeria 1 October) is UNVERIFIED: confirm or remove.

## Open questions for the church (ask before the page ships)
- ADDRESS: History text says "4th Avenue, 412 Road, Idimu, Lagos 102213"; Contact says
  "412 Road, F.H.A. Gowon Estate, Ipaja"; project decision was "412 Road, Gowon Estate, Ipaja-Lagos".
- OFFICE HOURS: three versions (Home design Mon-Sat 9-5; old Mass page Mon-Thu 9-1;
  new Contact "Weekdays 9:00am-3:00pm").
- Events and Parish News are NOT in the approved menu. Where do they go (or are they dropped)?
  The Events API and page already exist.
- Get Involved opens on the Outstation content, which has no dropdown entry of its own.
- Harvest 2026 date in the prototype ("Sunday 8 November 2026") is already past.
- Prototype placeholders: bank account details, WhatsApp number (2340000000000), 83 of 84
  society meeting cells "To be confirmed", past priests list.
- History text: no founding date/story; the "Reputation" paragraph quotes local reviews: ask the
  parish priest if they want it.
- Clergy names/titles must be confirmed by staff.

## Parked, rough priority order  (from 2026-11-22, unchanged unless marked)
1. **Keep-awake ping.** cron-job.org, every 10 min, https://stjoseph-api.onrender.com/api/v1/health/. Only works while this is the ONLY free Render web service (750 free hours per workspace per month; when they run out, all free services are suspended until next month; a 31-day month = 744 h). Terms check (2026-11-22): Render's Acceptable Use Policy does not mention pinging or free services; its closest rule bans bypassing usage restrictions. Grey area, not explicitly banned. Paid Starter = $7/month (render.com/pricing, Nov 2026) is the honest fix; plan to switch before public launch.
2. **Frontend fix prompt "2b"**: restyle View Details button (browser-default grey now); fix cramped modal (remove footer, one scroll area, bottom sheet on mobile). Prompt must be rewritten. KEEP the "GATHER, CELEBRATE, SERVE / Upcoming Events" heading (deliberate). [NEEDS DECISION: the new design has no Events page/menu entry; restyle must use the new tokens.]
3. **Reactions (like/love/pray) + "I'm Interested"**: build with Member Login. Members only, one row per (event, user, kind). Auth method not decided — see review note A.
4. **Past events view**: API supports ?when=past; design has no trigger. Do not invent UI.
5. **Render "Health Check Path"**: left empty. Fix SECURE_REDIRECT_EXEMPT first (see note C).
6. **Staff image rules**: card landscape ~1200px+; banner ~1600x600, NO text; guest photos square. (See note D.) [ADD: clergy photos are portrait 3:4 in the new design.]
7. **Staff admin times**: 24-hour (13:00), don't use "Now" (adds seconds). (See note D.)
8. **HSTS**: SECURE_HSTS_SECONDS = 3600. Raise / INCLUDE_SUBDOMAINS / PRELOAD only after a custom domain exists.
9. **Backend repo public** on GitHub. History checked, no leaked secrets. Consider private (then re-check Render/Vercel GitHub access).
10. **Migrations**: currently planned as "run migrate against Neon from laptop before pushing". Replaced by note B.

## Review notes (Claude, 2026-11-22)
- **A. Auth depends on a custom domain.** vercel.app and onrender.com are both on the Public Suffix List, so frontend and API are different *sites*. Cookie auth would need SameSite=None third-party cookies, which some browsers block. With a custom domain (e.g. www.X and api.X) they become same-site and HttpOnly cookies with SameSite=Lax work. Decide/buy the domain BEFORE building Member Login.
- **B. Migrations.** Render pre-deploy command is for paid services only. On free: add `python manage.py migrate` at the end of the Build Command (Render's own Django guide does this in build.sh). If the migration fails, the deploy fails and the old version keeps running. Keeps the production DATABASE_URL off the laptop. Caveat: the migration runs before the new code is live, so remove/rename columns in two deploys.
- **C. Health exemption.** Django strips the leading slash before matching: `SECURE_REDIRECT_EXEMPT = [r"^api/v1/health/$"]`. Unknown: what Host header Render's health checker sends (ALLOWED_HOSTS) — check logs after enabling.
- **D. Enforce staff rules in code, not memory.** Strip seconds in the Event model's save(); validate minimum image dimensions in clean() with a clear admin error; use Cloudinary crop transformations so off-size uploads still display correctly.

## Member Login plan (from earlier chats, developer's words)
- Guests can browse but not Events or Parish News; guests see Societies but not in-depth details
  (e.g. current leaders); full access for logged-in parishioners.
- Undecided: how to verify a real parishioner (admin, possibly each society's admin, approves;
  users enter their society). Wants input from the parish/CYON first.
- Authentication and the custom domain are deferred to the next phase (see note A).
