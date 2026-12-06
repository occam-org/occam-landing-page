# Product

<!-- impeccable:product-schema 1 -->

## Platform

web

## Users

Owners and operators of small and mid-sized service businesses (home care agencies, accounting firms, real estate brokerages and the like) whose staff lose hours to repetitive work: watching portals, reading documents, sending follow-ups. They have no engineers of their own and are too busy running the business to work out where AI fits. Most arrive by referral or a shared link and are deciding whether a call is worth 15 minutes.

## Product Purpose

occam-ai.com is Occam AI's public site. Occam AI builds and runs custom software that takes repetitive work off a business's team: automations, integrations, and custom platforms, with AI used where it actually helps. Success is a booked 15-minute call with Joseph.

## Positioning

- Two founders work on every project, before launch and after: Joseph learns the business and keeps the system true to it; Mayer leads the build.
- Systems are built around how the business runs, keep the tools worth keeping, run in accounts the client owns, log every action, and can be switched off.
- Occam HQ, the platform Occam AI runs its own company on, is the proof: the same foundation most client-serving businesses need, built on ourselves first.
- The name is the method: Occam's razor, no more moving parts than the problem demands.

## Operating Context

- The one call to action is the Google Calendar booking page for a free 15-minute call with Joseph. Emailing either founder is the fallback.
- Pages: the home page (`index.html`) and one page per project under `work/` (Occam HQ tour, home care, accounting, real estate).
- Static HTML, CSS and JS, no build step. A push to `main` syncs the S3 bucket behind CloudFront and clears the cache (`.github/workflows/deploy.yml`; infrastructure in the occam-hq repo, `infra/site.tf`).

## Capabilities and Constraints

- Light and dark follow the visitor's system setting.
- Founder photos load from `https://hq.occam-ai.com/api/team/*.jpg` and fall back to initials.
- Occam HQ screenshots (`img/hq/`) are taken on demo data, in light and dark.

## Brand Commitments

- Name: Occam AI (legal name Occam AI LLC), New York.
- Line: "Building powerful systems that are beautifully simple."
- The mark: an arc cut by a blue razor line (`brand/`).
- Voice: plain, direct, specific about what a system does; no hype.

## Evidence on Hand

- Occam HQ, in daily use, with screenshots in `img/hq/`.
- Three client projects, named only by industry: home care agency (Live), accounting firm (Prototype), real estate brokerage (Launching).
- Founder bios for Joseph Faraday (Co-Founder & CEO) and Mayer Adelman (Co-Founder & CTO).
- No testimonials, client names, published metrics or pricing exist. Never invent them. Case studies stay anonymous by industry, and the status tags (Live, Prototype, Launching) must match each project's real state.

## Product Principles

1. Every page leads to the 15-minute call.
2. Show real work, not claims: Occam HQ and the projects carry the argument.
3. Say what a system does in the owner's terms, not the technology's.
4. Simple over clever, in the site as in the systems.
