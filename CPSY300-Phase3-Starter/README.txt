CPSY 300 Team Project — Phase 3 starter files (given code)
==========================================================

The brief says exactly when and how to use each file. Four pull requests:

PULL REQUEST 1 — the AI step in the back end (brief, step 3; after Week 8 Day 1)
  Drag the CONTENTS of api/ (the folders src and test) into your repository's api folder (Replace).
    api/src/lib/language.ts        NEW: calls Azure AI Language (sentiment + key phrases) with the
                                   app's managed identity — no key; needs the setting LANGUAGE_ENDPOINT
    api/src/functions/storeReview.ts  the queue function: now analyses each comment before storing it
    api/src/lib/types.ts           a review now has reviewer, sentiment, scores and keyPhrases
    api/src/lib/store.ts           returns those new fields from /api/reviews
    api/test/backend.test.ts       npm test: 10 checks (2 new), no Azure needed

PULL REQUEST 2 — sign-in and the new dashboard (brief, step 7; after Week 9 Day 1)
  Drag the CONTENTS of app/ into your app folder (Replace), and the three lib files into lib.
    app/page.tsx                   the dashboard: reviewer names, sentiment colours, key phrases
    app/review/page.tsx            the review form: asks for a GitHub sign-in first
    app/actions.ts                 the server action: checks the sign-in again, sends the name
    app/privacy/page.tsx           the privacy page TEMPLATE (your team completes it in PR 3)
    lib/auth.ts                    NEW: reads who is signed in from the container app's sign-in headers
    lib/reviews.ts                 sends the reviewer's name with the review
    lib/types.ts                   a copy of api/src/lib/types.ts

PULL REQUEST 3 — your privacy page (brief, step 10; after Week 10 Day 1)
  Replace every [square-bracket] part of app/privacy/page.tsx.

PULL REQUEST 4 — docs/TEARDOWN.md (brief, step 12): written by your team from Block B (Phase 3 commands file).

No new packages: the AI call uses fetch and @azure/identity, which the back end already has.

Tested 13 November 2026: npm test in api (10 pass); npm run build of the web app with Next.js 16.4.3
on the Phase 2 code; the pages answered correctly with and without the sign-in headers against a
test API.
