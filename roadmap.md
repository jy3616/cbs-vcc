# Roadmap

## Current request
- Completed (Dec 3, 2026): checked all 36 tracked sources plus public VC feeds and existing links. Upgraded Summit Partners, Warburg Pincus, JMI Equity, and Volition Capital to their direct career boards so daily checks succeed automatically (leaving 3 remaining manual-review HTML sources: NAVER Ventures, Spectrum Equity, TA Associates). Added 5 verified open roles (Summit Partners, Bessemer Venture Partners, Equal Ventures, Warburg Pincus, Strada Education Foundation), removed 2 confirmed-closed roles (Galaxy Ventures, Galvanize), and cleared link flags on Prologis Ventures and HOF Capital. Verified 43 open postings on the live board with zero console errors.
- Completed: checked all 36 active sources now; 28 succeeded and eight failed safely without expiring postings. Added General Atlantic's verified 2027 Summer Analyst, Class of 2028, Wavebreak opening in New York, published after this morning's six additions. The public board now shows 49 open postings, and the new card and official posting detail link were verified in the browser.
- Implemented strict resume-match response schemas and designated-owner-only Admin navigation; 22 tests passed and preview compilation passed. Signed-in fit generation and Admin visibility remain unverified because school-account sign-in permission was declined.
- Completed: investment internships now appear alongside Associate roles and qualify for existing daily source imports; added verified Friedkin and G2 MBA internships and refreshed Robinhood's existing internship with its official application link. LinkedIn itself remains excluded from automated scraping. 68 focused tests passed; all three listings verified on the public board.

## Done
- Enhanced existing resume matching with confirmed upload/paste previews, private personal job-description checks, six evidence-based category scores, four fit levels, actionable gaps, and verified missing keywords; 15 focused tests pass and public mobile board has no overflow.
- Removed the hide-expired option; public lists exclude expired jobs automatically and hourly SQL cleanup deletes confirmed expired postings.
- Restricted public postings and future daily imports to Associate and Senior Associate levels; removed NYC/MBA blue card borders while keeping badges.
- Added John Gannon's public rolling job feed to daily checks around 6am ET; today's refresh added four verified listings (Norrsken VC, Village Capital, General Atlantic, PagsGroup). Rolling-feed absence never expires jobs or replaces company-source ownership. Publishing is required for the new reader.
- Added six screenshot firms to daily 6am ET checks and ran them now: eight current jobs added across Sidekick, Motion, In-Q-Tel, Yamaha and NAVER. Applied Ventures' feed succeeded but has no eligible seniority title; old screenshot role not recreated. Sidekick uses a flagged third-party firm board. Yamaha succeeded after a timeout retry. Source rules and public routing: 39 tests passed; public board shows all eight new cards without sign-in links.
- Fixed the published daily scraper crash by using the Worker-compatible HTML reader; refreshed 29 sources on November 6 (23 successful, 6 incomplete HTML lists; 2 added, 18 updated, 1 expired). Public board now shows 48 open postings and November 6 verification; removed public sign-in links and fixed verification-date timezone mismatch.
- Public job board and posting details open without sign-in; account, resume, bookmarks, applications, and admin pages remain protected. Verified 47 postings, pagination, mobile layout, and signed-out private-page redirects.
- Build CBS VC job board (7 postings, filters, search, sort, NYC/MBA highlights)
- Columbia Business School logo at top + browser tab icon
- Venture Capital Club logo in the header
- Add job postings from LinkedIn (public guest listings, no login)
- Login page + "My applications" tracking
- Sign-in page first: `/` is the sign-in page, the board moved to `/board` behind the gate
- Renamed to "CBS Venture Capital Club Job Board" (titles, headings, tab icon metadata); heading keeps "CBS Venture Capital Club" on one line
- Removed the falling CBS logo animation at the user's request; header logos stay static and do not fall
- Posting card buttons ("Mark as applied", "Check My Fit", "Apply") stay aligned to the right edge of the card at every window width
- Header logo lockup is now a link back to the job board; it also appears on "My applications"

- Resume Match: My resume page, job detail pages with Check My Fit + Interview Prep, saved results, Regenerate, fit badges on cards

- Deadline tracking: status labels, deadline sort, hide-expired toggle, admin page, daily link check
- Removed the "Admin" button from the board header (admin page still reachable at /admin)
- Removed sign-in entirely: the board is public at `/`; login, Mark as applied, My applications, and the admin page are all deleted
- Restored Resume Match without accounts: My resume page (browser-only storage), job detail pages with Check My Fit + Interview Prep, fit badges on cards
- Bookmark button on every job card (browser-only localStorage, keyed by job URL)
- Bookmarks page at /bookmarks from the header ("My resume" + "Bookmarks (n)"): saved postings newest first, each with remove, Check My Fit and Apply; saved links that left the board are listed separately
- Scraped Indeed/Glassdoor/other job sites for VC postings: added 6 verified roles (HOF Capital Analyst, Associate, Fall 2026 Intern; J2 Ventures Associate; Intermountain Ventures Analyst; Impression Ventures Analyst) — board now 20 postings

## Open
- Signed-in resume upload and AI matching end-to-end verification: blocked because account-access permission was declined; public access, private-page redirect, and scoring tests verified.
- Publish the corrected daily source reader and sign-in removal; existing active schedules check every source around 6am ET, but the live website still uses the crashing reader until published.
- Weekly digest sending: blocked on the user choosing a dedicated email service
- Signed-in student/admin end-to-end and board mobile verification: blocked on first verified CBS student sign-in (existing accounts are outside the allowed domain)

## Student features implemented
- Fixed conflicting signup profile triggers; verified the published magic-link request returns success and creates exactly one profile.
- Verified school-email magic-link access, profile name/private avatar, protected content, owner-scoped bookmarks and application states
- Account resume opt-in, default browser storage, zero-retention AI fit checks, three strengths and tailored resume bullets, cached best-fit sorting
- Admin posting/source/run/report/role tools, fund-stage and MBA filters, posting age, saved filters and digest preference
- All 62 tests pass; signed-out routes and existing non-CBS account rejected; sign-in layout checked at desktop and mobile widths
- Designated owner admin role is assigned on their first verified CBS sign-in

## Source scraper completed
- Diagnosed misleading zero/dash loading fallback; public server reads and explicit loading/error states now protect homepage totals
- Added 30 confirmed careers sources, uncertainty flags, and aggregate scrape_runs with per-source outcomes
- Added Greenhouse, Lever, Ashby and conservative HTML adapters; investment-only filtering, firm/title deduplication, source-absence expiration, and LinkedIn exclusion
- Configured independent managed source callbacks around 6am ET with daylight-saving guard (29 active sources; Pear inactive pending mixed-board review)
- Ran today: 29 sources checked, 23 succeeded, 6 HTML lists failed safely; 18 added, 1 updated, 0 expired; board has 47 open postings
- Verified homepage, unauthorized callback rejection, replay prevention, all 57 tests, and clean build
