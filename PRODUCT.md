# Product

<!-- impeccable:product-schema 1 -->

## Platform

web

## Users

Business owners who need a digital presence or a website. Often small businesses, but not only: the common thread is an owner who needs a proper site and wants to deal with the people building it. Some are launching their first site; others are rebranding or replacing a dated one.

## Product Purpose

Pixelhop is the business website for the Pixelhop studio. It exists to win client projects: a visitor should understand what Pixelhop does, trust that the work is good, and start a project through `/contact`.

Services offered: website design, website development, branding and rebrands, and care and updates after launch.

## Positioning

An AI-native web studio. The work uses current AI tools and technology, so turnaround is fast, and clients work directly with the people doing the work, with no account managers or layers in between.

Pixelhop is currently run by one person but is positioned as a studio/agency. Copy uses the studio voice ("we"). Do not state or imply a headcount, named staff, team bios, offices, or a location that is not confirmed. "Direct to the team" must stay literally true: the client talks to whoever builds the site.

## Operating Context

The visitor is a business owner evaluating a studio, usually comparing a few options before getting in touch. The site's flow ends in a project enquiry at `/contact`.

Planned routes: `/` (built), `/work`, `/services`, `/about`, `/contact`. Page content is serialisable data under `src/features/page/definitions/`, so a CMS can replace it later.

## Capabilities and Constraints

- Next.js 16, TypeScript, Tailwind 4, atomic design components, class recipes. Conventions are in `AGENTS.md` and `docs/agents/`.
- Each page has exactly one `h1`, from the hero.
- No email address or social links in the footer or in new sections.
- Undecided: typical turnaround in weeks (copy holds a `[X] weeks` placeholder); studio location; pricing.

## Brand Commitments

- Name: Pixelhop. Descriptor in use: "AI-native web studio".
- Voice: plain, direct, first person plural, short sentences, no jargon.
- Current headline: "Your first proper website. Built right."

## Evidence on Hand

- Speech Hoppy: a real client project, shown as featured work (`public/images/work/speech-hoppy.webp`), marked "Launching soon". Its one-line description is still a placeholder.
- Testimonial: a real client quote is being collected. Until it arrives, the testimonial stays a labelled placeholder. Never invent quotes, client names, or businesses.
- No other case studies, client logos, metrics, awards, or press exist. Do not fabricate any of them.

## Product Principles

1. Every claim must be true for a solo-run studio: present it as an agency, but never invent scale.
2. Directness is the product: fewer steps and fewer intermediaries between the visitor and a conversation.
3. Show real work over adjectives. One genuine project outweighs a grid of placeholders.
4. Speak to the business owner's outcome (a proper online presence) before the technology behind it.
