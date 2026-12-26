<picture>
  <source media="(prefers-reduced-motion: reduce)" srcset="./trail.webp">
  <img src="./trail-motion.webp" width="100%" alt="Aritra Bhattacherjee — The Red Dust Trail">
</picture>

<p align="center"><b>THE RED DUST TRAIL　 ✦　 FULL STACK &amp; APPLIED AI</b></p>

<p align="center">
  <a href="#the-railway"><b>Railway map</b></a>　 ✦　 <a href="#saddlebags"><b>Saddlebags</b></a>　 ✦　 <a href="#field-ledger"><b>Field ledger</b></a>　 ✦　 <a href="#campfire"><b>Campfire puzzle</b></a>
</p>

I'm **Aritra**, a BCA student at NSHM Knowledge Campus in Durgapur. I build full-stack apps and work on the small decisions that make them useful. If a shopkeeper says *“Do packet aur add kar do”* after ordering both tea and biscuits, a good order form should know when to ask **“Which one?”**

## The railway

<img src="./railway.svg" width="100%" alt="Three stops on the Red Dust Trail — the trading post, the workshop and town hall" />

### 01　Trading post　·　[Vyapar Mitra](https://github.com/ARIdevHOBE/Vyapar-Mitra)

<picture>
  <source media="(prefers-reduced-motion: reduce)" srcset="./store.webp">
  <img src="./store-motion.webp" width="100%" alt="An Indian merchant taking orders through a brass speaking tube at the trading post">
</picture>

Turn a spoken wholesale order into a draft in English, Hindi or Hinglish. The operator checks the products and quantities before confirming the order against stock.

<details>
<summary><b>Open the order book</b>　 ·　 Try a mixed-language order</summary>

> “Sharma Stores ke liye do packet atta aur aadha kilo sugar.”

The tricky part is deciding which pack of flour the customer means. If the catalogue has two sizes, the operator should be able to choose one without having to dictate the order again.

I built the order parser with a rule-based fallback for when Gemini is unavailable. I also designed the database so order confirmation and stock updates happen together. Prices stay in integer paise to avoid rounding errors.

**Tools** · TypeScript, Next.js, PostgreSQL, Wispr Flow and Gemini

</details>

### 02　Workshop　·　[Raycon PC](https://github.com/ARIdevHOBE/raycon-pc-ecom)

<picture>
  <source media="(prefers-reduced-motion: reduce)" srcset="./workshop.webp">
  <img src="./workshop-motion.webp" width="100%" alt="A brass mechanical computer, hand-drawn plans and a workshop lantern">
</picture>

Build a custom PC one part at a time. The configurator checks whether the parts fit together as you choose them. [Try the live build ↗](https://rayconpcbuild.netlify.app/)

### 03　Town hall　·　[GAPSS](https://github.com/ARIdevHOBE/sih-procurement)

A frontend prototype for public procurement. Follow a problem from a government department's desk to a startup's proposal, then switch roles to see how both sides track it.

## Saddlebags

| Kit | What I use it for |
| :-- | :-- |
| **TypeScript · React · Next.js** | Order forms, shared state and dashboards for different users |
| **Node.js · PostgreSQL** | Product matching, stock checks and order history |
| **Gemini · Wispr Flow** | Turning spoken instructions into data a person can review |
| **Vitest · Playwright · Docker** | Reproducing bugs and testing the whole flow |

## Field ledger

**BHack Docs** · [Documentation contribution](https://github.com/Subhadip-Paul2006/BHack-Docs/pull/5)

I wrote the visual intelligence specification and product brief for a CCTV project, then separated the research notes from the product requirements.

**Othor AI** · Bug discussions and proposed tests

| Trail | Question I'm following |
| :-- | :-- |
| [#331 · Local dates](https://github.com/othorai/othor-ai/issues/331) | Can a date without a year slip back twelve months just after midnight in India? |
| [#335 · Missing revenue](https://github.com/othorai/othor-ai/issues/335#issuecomment-8080814835) | If November balances, what happens to October's unresolved ₹8 lakh gap? |
| [#345 · Restored history](https://github.com/othorai/othor-ai/issues/345#issuecomment-8080815294) | Can restoring a metric twice duplicate one Sunday while hiding another? |
| [#344 · Forecasts](https://github.com/othorai/othor-ai/issues/344#issuecomment-8080815337) | When a company reopens, which customer's pause should still apply? |

[Public repositories](https://github.com/ARIdevHOBE?tab=repositories)　 /　 [Pull requests](https://github.com/pulls?q=is%3Apr+author%3AARIdevHOBE+is%3Apublic)　 /　 [Merged work](https://github.com/pulls?q=is%3Apr+author%3AARIdevHOBE+is%3Amerged+is%3Apublic)

## Campfire

<picture>
  <source media="(prefers-reduced-motion: reduce)" srcset="./camp.webp">
  <img src="./camp-motion.webp" width="100%" alt="An evening campfire under a crescent moon">
</picture>

**The last train leaves in 17 minutes.** Four travellers need to cross a narrow bridge at night. They take **1, 2, 5 and 10 minutes** to cross. Only two can cross at once, and a pair moves at the slower person's pace. Every crossing needs the one lantern, including the trips back.

*Can all four catch the train? Pick a plan before opening the journal.*

<details>
<summary><b>A　 /　 Send the fastest traveller back every time</b></summary>

**19 minutes.** The fastest traveller escorts each of the others in turn. The three outward trips cost 2 + 5 + 10 minutes. Two returns add another 2. You hear the whistle from the bridge.

</details>

<details>
<summary><b>B　 /　 Send the two fastest across first, then pair the two slowest</b></summary>

**17 minutes. You made it.**

| Crossing | Minutes elapsed |
| :-- | --: |
| 1 and 2 cross | 2 |
| 1 returns | 3 |
| 5 and 10 cross | 13 |
| 2 returns | 15 |
| 1 and 2 cross again | 17 |

Pairing the two slowest travellers saves a separate five-minute trip.

</details>

<details>
<summary><b>C　 /　 Send the two slowest across first</b></summary>

**Too late.** Even if the faster of those two brings the lantern back, 15 minutes have passed. Three travellers are still on the starting bank.

</details>

<details>
<summary>Behind the artwork</summary>

Four original AI-generated illustrations form the backdrops. [Three.js](https://github.com/ARIdevHOBE/ARIdevHOBE/blob/main/animate.mjs) drives the flight paths, wing motion and drifting sparks. Each loop is rendered into 60 WebP frames so it plays in GitHub’s README. [Still cover](https://github.com/ARIdevHOBE/ARIdevHOBE/blob/main/trail.webp) · [Railway map](https://github.com/ARIdevHOBE/ARIdevHOBE/blob/main/railway.svg)

</details>

---

<p align="center"><i>End of chapter one　✦　Always happy to talk about multilingual apps, developer tools and tricky bugs.</i></p>
