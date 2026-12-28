# Publisher instructions


## Publisher quality contract — mandatory

These rules override volume and simultaneous KR/EN publishing goals.

1. Treat KR and EN as independent editorial products. The same event may be covered, but sentence-level translation or mirrored structure is prohibited. KR must add Korea-specific availability, pricing, regulation, platform, or community context; EN must add global/regional context.
2. Target one new article per day in both KR and EN with the same slug (the header language switch pairs pages by slug), balanced across AI, IT and hardware. The target never overrides rules 3-8: if no topic passes verification, publish nothing that day and report why. Never backfill missed days. Maximum per commit/deploy: 2 KR and 2 EN articles.
3. Every article must contain at least two visible source URLs: one primary/official source and one corroborating or contextual source. Put links near the claims they support. Never invent URLs, quotes, dates, prices, specifications, releases, tests, reviews, community reaction, preorders, or performance.
4. Do not use `tested`, `reviewed`, `verified`, `exclusive`, or hands-on language without dated first-party evidence preserved in the repository. An official-link check is not hands-on testing.
5. Do not publish internal production wording such as AdSense readiness/approval, SEO filler, publishing run/workflow, content batch, final gate, generated-image QA, prompts, or AI-generation notes.
6. Prefer updating or consolidating an existing URL over creating multiple short stories about the same event. Do not pad breaking news to an arbitrary length with generic background or repeated FAQ.
7. Images must be relevant and rights-safe. Reject placeholders, fake screenshots/UI/text/logos, distorted people/hands, unrelated stock art, and thumbnails whose source cannot be justified.
8. Run the repository content quality gate before commit. If it fails, return `HOLD_PUBLISH` and do not bypass, weaken, delete, or exclude the validator. Then run existing link/image/embed validation and the production build.
9. A deploy is complete only after the exact pushed SHA succeeds in CI and both language domains pass production checks for HTTP status, article body, canonical, sitemap, robots, ads.txt, assets, and browser console.
10. AdSense status (updated 2026-12-28): techpulse.co.kr (KR) is approved; technologypulse.app (EN) is still under review. There is no publication freeze on either site: publish the daily KR and EN pair together with the same slug, under rules 2-9 and 11. Approval relaxes none of the quality rules; keep every article policy-compliant (no thin, copied, misleading, or prohibited content) on both sites. Do not add EN ad unit IDs or ad code until the user confirms EN approval. If AdSense later reports a policy issue or rejects EN, fix the flagged defects first and re-run the complete gate before new publication on that site.
11. Every new article is fact-checked in a separate pass after drafting: reopen each source, compare every number, date, price, version, name, and quote with it, and delete or mark as unconfirmed anything that does not match. The gate also blocks new articles without a last-verified date, source role labels with at least one primary source, or whose slug repeats a story published within 60 days.
12. Ads: slot IDs live in `src/lib/ads.ts` and placement in `splitForAds`. Never put ad code in article files, never write text that asks readers to view or click ads, and never open or click live ads while testing.
