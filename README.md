<div align="center">

<picture><source media="(prefers-reduced-motion: reduce)" srcset="assets/ashina/hero-still.webp"><img src="assets/ashina/hero.webp" width="1000" alt="Aritra Bhattacherjee in a defensive stance above a mountain pass"></picture>

<picture><source media="(prefers-reduced-motion: reduce)" srcset="assets/ashina/console-still.webp"><img src="assets/ashina/console.webp" width="1000" alt="Builder Console — development, parser evaluation, tests and Docker Compose"></picture>

<a href="https://www.linkedin.com/in/aritrabhattacherjee"><img src="assets/ashina/linkedin.png" width="116" height="34" alt="LINKEDIN"></a> <a href="https://x.com/Aritram1ft"><img src="assets/ashina/x.png" width="57" height="34" alt="X"></a> <img src="assets/ashina/gmail.png" width="94" height="34" alt="GMAIL">

[Profile](#player-profile) · [Vyapar Mitra](#vyapar-mitra) · [Projects](#boss-showcase) · [Languages](#resource-inventory) · [Trials](#boss-fights) · [PRs](#clan-war-record) · [Trophies](#trophy-hall) · [Armory](#armory) · [Stats](#ashina-scoreboard) · [Still edition](STILL.md)

</div>

# ASHINA FIELD ARCHIVE

## Player Profile

<picture><source media="(prefers-reduced-motion: reduce)" srcset="assets/ashina/profile-still.webp"><img src="assets/ashina/profile.webp" width="1050" alt="A second stance with the sword lowered"></picture>

I’m **Aritra Bhattacherjee**, a second-year student at NSHM Knowledge Campus, Durgapur. I build full-stack applications and multilingual voice interfaces. In open source, I like turning a reported bug into a small test that shows exactly when it happens. [GitHub activity](https://github.com/ARIdevHOBE?tab=overview)

## Boss Showcase

<a name="vyapar-mitra" id="vyapar-mitra"></a>

<picture><source media="(prefers-reduced-motion: reduce)" srcset="assets/ashina/project0-still.webp"><img src="assets/ashina/project0.webp" width="1050" alt="Vyapar Mitra / OrderFlow"></picture>

### Vyapar Mitra / OrderFlow

**Review a spoken order before stock changes.** I captained the team and worked on the parser and database. A spoken order becomes a draft. The operator checks the products and quantities before approval updates stock. Our evaluation uses synthetic orders. It measures the parser on those examples only.

TypeScript · Next.js · React · PostgreSQL · Zod · Gemini API · Wispr Flow

[Repository](https://github.com/ARIdevHOBE/Vyapar-Mitra) · [Evaluation notes](https://github.com/ARIdevHOBE/Vyapar-Mitra/blob/main/EVALS.md)

<picture><source media="(prefers-reduced-motion: reduce)" srcset="assets/ashina/project1-still.webp"><img src="assets/ashina/project1.webp" width="1050" alt="Raycon PC"></picture>

### Raycon PC

**Catch mismatched parts as you build.** I built the PC configurator so shoppers can spot a mismatch while choosing parts. For example, the builder checks whether the selected motherboard supports the chosen generation of RAM.

HTML · CSS · Vanilla JavaScript

[Repository](https://github.com/ARIdevHOBE/raycon-pc-ecom) · [Try the builder](https://rayconpcbuild.netlify.app)

<picture><source media="(prefers-reduced-motion: reduce)" srcset="assets/ashina/project2-still.webp"><img src="assets/ashina/project2.webp" width="1050" alt="GAPSS"></picture>

### GAPSS

**Follow a public brief to a startup proposal.** I built a **frontend prototype with demo data**. A department posts a problem statement and a startup submits a proposal against it. Both views read the same state. The store blocks deletion of a statement while any application points to it.

TypeScript · React · Vite · Tailwind CSS

[Repository](https://github.com/ARIdevHOBE/sih-procurement) · [Shared store](https://github.com/ARIdevHOBE/sih-procurement/blob/feature/frontend/src/store/AppStore.tsx)

<picture><source media="(prefers-reduced-motion: reduce)" srcset="assets/ashina/project3-still.webp"><img src="assets/ashina/project3.webp" width="1050" alt="Othor AI"></picture>

### Othor AI

**Use the local date when a year is missing.** At 12:30 am in India, UTC can still be on yesterday’s date. That one-day difference can push a yearless Google Sheets entry into the previous year. I proposed using the company’s local calendar date and added regression tests around midnight.

Python · **Open** on 28 December 2026

[PR #362](https://github.com/othorai/othor-ai/pull/362) · [Patch and unit tests](https://github.com/othorai/othor-ai/pull/362/files)

**Builder Console** · `npm run dev` · `npx tsx scripts/eval-local-engine.ts` · `npm run test` · `docker compose up --build`

## Resource Inventory

<picture><source media="(prefers-reduced-motion: reduce)" srcset="assets/ashina/inventory-still.webp"><img src="assets/ashina/inventory.webp" width="1050" alt="Code inventory at the gate"></picture>

<picture><img src="assets/ashina/bytes.webp" width="830" alt="Language bytes and shares, listed below"></picture>

On 28 December 2026, nine owned public non-fork repositories returned **1,062,667 bytes**. These are code volumes, not skill ratings.

| Language | Bytes | Share |
|---|---:|---:|
| TypeScript | 615,186 | 57.89% |
| JavaScript | 168,231 | 15.83% |
| CSS | 137,627 | 12.95% |
| HTML | 122,148 | 11.49% |
| PLpgSQL | 18,672 | 1.76% |
| Dockerfile | 803 | 0.08% |

## Boss Fights

<picture><source media="(prefers-reduced-motion: reduce)" srcset="assets/ashina/trials-still.webp"><img src="assets/ashina/trials.webp" width="1050" alt="Four unrated practice tracks"></picture>

- **Structured AI output** — Reject an order draft if a quantity is missing.
- **Frontend validation** — Show a RAM mismatch before checkout.
- **Data integrity** — Keep a proposal attached to its original brief.
- **Regression testing** — Test the same instant in UTC and India.

## Specialist Camp

<picture><source media="(prefers-reduced-motion: reduce)" srcset="assets/ashina/camp-still.webp"><img src="assets/ashina/camp.webp" width="1050" alt="A healer, a craftsperson and a young archivist on unrated tracks"></picture>

All tracks are unrated. The healer reviews uncertain inputs, the craftsperson checks how components fit, and the archivist keeps a test for every bug we fix.

## Clan War Record

<picture><source media="(prefers-reduced-motion: reduce)" srcset="assets/ashina/clan-still.webp"><img src="assets/ashina/clan.webp" width="1050" alt="Upstream work at the bridge"></picture>

<picture><img src="assets/ashina/ledger.webp" width="830" alt="Two opened, zero merged and zero linked issues closed"></picture>

**2 opened · 0 merged · 0 linked issues closed** as of 28 December 2026.

- [Othor AI #362](https://github.com/othorai/othor-ai/pull/362) proposes local-date inference for Sheets. [Issue #331](https://github.com/othorai/othor-ai/issues/331) remains open.
- [BHack Docs #5](https://github.com/Subhadip-Paul2006/BHack-Docs/pull/5) updates the CCTV visual intelligence specification. The PR remains open.

## Trophy Hall

<picture><source media="(prefers-reduced-motion: reduce)" srcset="assets/ashina/award0-still.webp"><img src="assets/ashina/award0.webp" width="1050" alt="DOOMSNIGHT"></picture>

**DOOMSNIGHT** — Top 30  /  Team result.

<picture><source media="(prefers-reduced-motion: reduce)" srcset="assets/ashina/award1-still.webp"><img src="assets/ashina/award1.webp" width="1050" alt="Scaler × Wispr Flow"></picture>

**Scaler × Wispr Flow** — India Runs on Voice  /  Round 2 entry.

<picture><source media="(prefers-reduced-motion: reduce)" srcset="assets/ashina/award2-still.webp"><img src="assets/ashina/award2.webp" width="1050" alt="PromptWars × Hoollow 1.0"></picture>

**PromptWars × Hoollow 1.0** — Community event  /  Participation.

<picture><source media="(prefers-reduced-motion: reduce)" srcset="assets/ashina/award3-still.webp"><img src="assets/ashina/award3.webp" width="1050" alt="IBM SkillsBuild"></picture>

**IBM SkillsBuild** — Coursework  /  Granite and Watson Studio.

## Armory

<picture><source media="(prefers-reduced-motion: reduce)" srcset="assets/ashina/arm0-still.webp"><img src="assets/ashina/arm0.webp" width="1050" alt="Core Languages"></picture>

<p align="center"><img src="assets/ashina/typescript.png" width="124" height="34" alt="TypeScript"> &nbsp; <img src="assets/ashina/javascript.png" width="121" height="34" alt="JavaScript"> &nbsp; <img src="assets/ashina/python.png" width="99" height="34" alt="Python"> &nbsp; <img src="assets/ashina/sql.png" width="76" height="34" alt="SQL"> &nbsp; <img src="assets/ashina/java.png" width="78" height="34" alt="Java"> &nbsp; <img src="assets/ashina/c.png" width="57" height="34" alt="C"> &nbsp; <img src="assets/ashina/html5.png" width="88" height="34" alt="HTML"> &nbsp; <img src="assets/ashina/css3.png" width="75" height="34" alt="CSS"></p>

**Core Languages** · TypeScript · JavaScript · Python · SQL · Java · C · HTML · CSS

<picture><source media="(prefers-reduced-motion: reduce)" srcset="assets/ashina/arm1-still.webp"><img src="assets/ashina/arm1.webp" width="1050" alt="Frontend"></picture>

<p align="center"><img src="assets/ashina/react.png" width="89" height="34" alt="React"> &nbsp; <img src="assets/ashina/nextjs.png" width="98" height="34" alt="Next.js"> &nbsp; <img src="assets/ashina/tailwindcss.png" width="139" height="34" alt="Tailwind CSS"> &nbsp; <img src="assets/ashina/vite.png" width="76" height="34" alt="Vite"></p>

**Frontend** · React · Next.js · Tailwind CSS · Vite

<picture><source media="(prefers-reduced-motion: reduce)" srcset="assets/ashina/arm2-still.webp"><img src="assets/ashina/arm2.webp" width="1050" alt="Backend & Data"></picture>

<p align="center"><img src="assets/ashina/nodejs.png" width="102" height="34" alt="Node.js"> &nbsp; <img src="assets/ashina/rest.png" width="121" height="34" alt="REST APIs"> &nbsp; <img src="assets/ashina/postgresql.png" width="133" height="34" alt="PostgreSQL"></p>

**Backend & Data** · Node.js · REST APIs · PostgreSQL

<picture><source media="(prefers-reduced-motion: reduce)" srcset="assets/ashina/arm3-still.webp"><img src="assets/ashina/arm3.webp" width="1050" alt="Voice & AI"></picture>

<p align="center"><img src="assets/ashina/flow.png" width="128" height="34" alt="Wispr Flow"> &nbsp; <img src="assets/ashina/googlegemini.png" width="98" height="34" alt="Gemini"> &nbsp; <img src="assets/ashina/zod.png" width="75" height="34" alt="Zod"></p>

**Voice & AI** · Wispr Flow · Gemini · Zod

<picture><source media="(prefers-reduced-motion: reduce)" srcset="assets/ashina/arm4-still.webp"><img src="assets/ashina/arm4.webp" width="1050" alt="Testing"></picture>

<p align="center"><img src="assets/ashina/vitest.png" width="90" height="34" alt="Vitest"> &nbsp; <img src="assets/ashina/playwright.png" width="125" height="34" alt="Playwright"> &nbsp; <img src="assets/ashina/regression.png" width="185" height="34" alt="Regression testing"></p>

**Testing** · Vitest · Playwright · Regression testing

<picture><source media="(prefers-reduced-motion: reduce)" srcset="assets/ashina/arm5-still.webp"><img src="assets/ashina/arm5.webp" width="1050" alt="Developer Tooling"></picture>

<p align="center"><img src="assets/ashina/git.png" width="68" height="34" alt="Git"> &nbsp; <img src="assets/ashina/github.png" width="98" height="34" alt="GitHub"> &nbsp; <img src="assets/ashina/docker.png" width="169" height="34" alt="Docker Compose"> &nbsp; <img src="assets/ashina/fallback.png" width="176" height="34" alt="Fallback handling"></p>

**Developer Tooling** · Git · GitHub · Docker Compose · Fallback handling

## Ashina Scoreboard

<picture><source media="(prefers-reduced-motion: reduce)" srcset="assets/ashina/score-still.webp"><img src="assets/ashina/score.webp" width="1050" alt="GitHub snapshot on 28 December 2026"></picture>

<picture><img src="assets/ashina/metrics.webp" width="830" alt="Six public metrics listed below"></picture>

**48 contributions** from 28 December 2025 through 28 December 2026. At the 28 December 2026 snapshot, GitHub indexed **31 public commits** across all dates. I had **11 public repositories**, **2 public PRs opened** and **0 merged** across all dates. **TypeScript** led by bytes. [Methodology](docs/STATS.md)

## Campfire

<picture><source media="(prefers-reduced-motion: reduce)" srcset="assets/ashina/fire-still.webp"><img src="assets/ashina/fire.webp" width="1050" alt="A small fire beneath two lanterns"></picture>

**Build small. Test the awkward cases. Share what held up.**

[LinkedIn](https://www.linkedin.com/in/aritrabhattacherjee) · [X](https://x.com/Aritram1ft)
