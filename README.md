<img src="./night-circuit.svg" width="100%" alt="Night Circuit — Aritra Bhattacherjee, full-stack development and applied AI" />

<p align="center">
  <a href="#project-garage"><b>Project garage</b></a>　 /　 <a href="#pit-stop"><b>Play a round</b></a>　 /　 <a href="https://github.com/ARIdevHOBE?tab=repositories"><b>All builds ↗</b></a>
</p>

Hi, I'm **Aritra**, a BCA student in India. I build web apps and experiment with AI. My favourite problems start with something a person says out loud, like *“Bhaiya, do packet aur add kar do.”* How should an app know which item they mean?

## Project garage

| Grid | Build | What you can try |
| :--: | :-- | :-- |
| **01** | **[Vyapar Mitra](https://github.com/ARIdevHOBE/Vyapar-Mitra)** · TypeScript | Dictate an order in English, Hindi or Hinglish. Review the items and check stock before confirming. |
| **02** | **[Raycon PC](https://github.com/ARIdevHOBE/raycon-pc-ecom)** · JavaScript | Pick parts for a custom PC and check whether they work together. [Open the configurator ↗](https://rayconpcbuild.netlify.app/) |
| **03** | **[GAPSS](https://github.com/ARIdevHOBE/sih-procurement)** · React | Switch between a government team and a startup to see both sides of a procurement proposal in this frontend prototype. |

## Pit stop

**Lap 01 · The last two packets**　 /　 Pick a move, then open it to check your time.

A shopkeeper orders tea and biscuits, then says *“Add two more.”* Both are sold in packets. You have one question left before checkout.

<details>
<summary><b>A　/　Add two packets of biscuits</b></summary>

**+5 seconds.** Biscuits came last, so it's a reasonable guess. If the shopkeeper meant tea, you've just created two stock errors.

</details>

<details>
<summary><b>B　/　Ask “Tea or biscuits?”</b></summary>

**Clean lap.** You've already got the quantity. One short question gets the missing item without making the customer repeat the order. Check stock before confirming.

</details>

<details>
<summary><b>C　/　Ask for the whole order again</b></summary>

**+3 seconds.** Safe, but the customer has to repeat information you already have. Keep the draft and ask about the one detail that's unclear.

</details>

---

**Under the hood**　 TypeScript · React · Next.js · Node.js · PostgreSQL  
**Next lap**　 Open-source fixes and better tests for the edge cases that change business numbers.
