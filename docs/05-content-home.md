> **Verouderd sinds 5 december 2026.** De homepage draait om het boekje; zie `src/pages/index.astro` en `CLAUDE.md`.

# 05 — Content: Home (`/`)

Neem teksten letterlijk over. Prijzen uit `pricing.ts`.

## Meta

- **Title:** Helder Nalaten – Regel je nalatenschap goed, voor iedereen
- **Description:** Als jij het niet regelt, doet de wet het. Regel het nu, voor de mensen van wie je houdt: financieel advies vanaf € 500, testament vanaf € 500, vaste prijzen en vrije keuze van notaris.

---

> **Wijziging eigenaar (2026-09-28):** de propositie moest duidelijker ("Wat regelen we voor je?"). De hero en een nieuwe sectie 1b zijn hieronder aangepast; sectie 4 heeft een nieuwe kop en sectie 6 bevat geen animatie meer (die staat in 1b).

## 1. Hero (versie 3, 2026-09-29): carrousel met drie blokken

Bovenaan een carrousel die elke 5 seconden doordraait (altijd vooruit, eindeloos, met een zachte overgang), met bolletjes en een pauzeer/afspeel-knop. Alle blokken zijn even hoog en compact (koppen op H2-formaat), zodat de twee keuzes direct eronder in beeld blijven. *(Gewijzigd 2026-09-29 op verzoek eigenaar; eerst handmatig zonder autoplay.)*

1. **Zo werkt het** (zelfde opzet als blok 4; gewijzigd 2026-09-29)
   - **Eyebrow:** Zo werkt het · **H1:** Je nalatenschap helder geregeld
   - Vier genummerde vakjes met de vier stappen uit `07` (dezelfde teksten als de stappenanimatie): Doe de check · Je wensen op een rij · Twee documenten · Naar de notaris. Op mobiel een korte regel per stap: "Gratis, in twee minuten." · "Met onze assistent of een adviseur." · "Voor de notaris en je nabestaanden." · "Uit ons netwerk of je eigen notaris."
   - Regel eronder: Jij kiest hoeveel hulp je wilt. *Doe eerst de gratis check (2 minuten)* → `/check`
   - De eerdere lead-tekst ("Wij zetten samen met jou op een rij…") vervalt.
2. **Jouw nalatenschap is waarschijnlijk groter dan je denkt** (zelfde opzet als blok 1 en 4; gewijzigd 2026-09-29) – eyebrow "Goed regelen is voor iedereen", vier vakjes uit de vroegere sectie 3 (Je woning · Spaargeld en beleggingen · Pensioen · Verzekeringen, met hun korte vraag; op mobiel twee aan twee), en de regel eronder: "Kinderen van ouders met een koopwoning erven gemiddeld € 368.000; bij een huurwoning is dat € 18.000. Bron: berichtgeving op basis van CBS/ESB (2026)". De lead-tekst ("Je hoeft geen vermogend te zijn…") vervalt.
3. **De feiten** – kop "Een erfenis regelt zich niet vanzelf" met de cijferrij uit sectie 4 (€ 33,5 mld nagelaten in 2023 · 1 op 4 kreeg ruzie · 355.000 testamenten in 2025 bij de notaris vastgelegd · ± 6 maanden vertraging) en de bronregel "CBS (2023); RTL Nieuwspanel (2025); KNB, factsheet akten (2025); KNB via NOS (2024)". Het cijfer "8× zo vaak geprocedeerd in 2015 als in 2003" is vervangen (ouder dan 10 jaar; eigenaar 2026-09-29). De cijferrij staat niet meer in sectie 4.
4. **Prijs** (nieuw, 2026-09-29) – eyebrow "Helder geprijsd", kop "Vooraf weet je waar je aan toe bent", drie regels met toelichting:
   - *Zelf regelen met de assistent – € 35*: je zet je wensen op een rij met onze digitale assistent en krijgt twee documenten: een instructie voor de notaris en een uitleg voor je nabestaanden.
   - *Advies van een adviseur – € 500 – 1.000*: een persoonlijk gesprek met dezelfde twee documenten. De prijs hangt af van je situatie; je hoort hem altijd vóór het gesprek.
   - *Testament bij de notaris – € 500*: € 800 voor twee testamenten voor partners. Liever je eigen notaris? Dan betaal je diens tarief en neem je dezelfde instructie mee.
   - Voorbeeld: zelf regelen met de assistent (€ 35) en je testament bij een notaris uit ons netwerk (€ 500) kost samen € 535. Link: Alle tarieven en rekenvoorbeelden → `/tarieven`.

Sectie 3 ("Groter dan je denkt") vervalt als losse sectie.

## 1. Hero (versie 2, 2026-09-28 avond, vervangen door versie 3)

- De pay-off "Regel het nu, voor de mensen van wie je houdt" staat voortaan in de header, direct onder het merk (geen eyebrow meer in de hero).
- **H1** en **lead** zoals hieronder; direct daaronder **de twee keuzes** als kaarten: *Met onze digitale assistent – € 35* (knop "Start met de assistent") en *Met een adviseur – vanaf € 500* (knop "Plan een gesprek").
- Regel eronder: "Twijfel je wat bij je past? Doe eerst de gratis check (2 minuten) · Vaste prijzen · Vrije keuze van notaris".
- Het paneel "Wat we voor je regelen" vervalt (de stappenanimatie in 1b laat dat zien).

## 1a. Waarom nu regelen, en waarom met hulp? (`#waarom-nu`, nieuw)

1. **De wet kent jouw familie niet** – Zonder testament bepaalt de wet wie erft. Een partner met wie je samenwoont en stiefkinderen krijgen dan niets.
2. **Later kan het niet meer** – Een testament maak je alleen als je zelf nog goed kunt beslissen. De notaris controleert dat. Nu regelen geeft rust.
3. **Hulp voorkomt vergeten keuzes** – Een standaardformulier regelt wat je invult, niet wat je vergeet. Met hulp komen de vragen aan bod waar je zelf niet aan dacht.

`TODO(review-partner)`

## 1. Hero (versie 1, 2026-09-28, vervangen)

- **Eyebrow:** Regel het nu, voor de mensen van wie je houdt
- **H1:** Wij helpen je je testament goed te regelen
- **Lead:** Je beantwoordt eenvoudige vragen, wij zetten je wensen helder op een rij. Je krijgt een instructie voor de notaris en een uitleg voor je nabestaanden. De notaris legt je testament vast.
- **Knoppen:** Doe de gratis check (2 minuten) → `/check` · Zo werkt het → `#wat-we-regelen`
- **Vertrouwensregel:** Vaste prijzen · Vanaf € 35 · Vrije keuze van notaris
- **Paneel rechts — "Wat we voor je regelen"** (vinkjes): Inzicht (gratis check) · Je wensen op een rij (assistent € 35 of adviseur vanaf € 500) · Twee heldere documenten · Vastgelegd bij de notaris (netwerk € 500 / € 800 partners, of eigen notaris).

## 1b. Wat regelen we voor je? (`#wat-we-regelen`, nieuw)

- **H2:** Wat regelen we voor je?
- **Lead:** Van de eerste vraag tot je testament bij de notaris. Jij kiest hoeveel hulp je wilt.
- Stappenanimatie (4 stappen uit `07`).
- *(Routekaarten verplaatst naar de hero, versie 2.)* Twee routekaarten: **Met onze digitale assistent – € 35** (in je eigen tempo; de assistent legt keuzes uit en zet je wensen op een rij; je ontvangt direct beide documenten; knop "Start met de assistent" → `/regel-het-zelf`) en **Met een adviseur – vanaf € 500** (voor een ingewikkelde situatie of als je het niet zelf wilt; persoonlijk gesprek; advies over financiële keuzes, prijs vooraf; knop "Plan een gesprek" → `/check#adviseur`).
- Regel: Daarna leg je het testament vast bij een notaris uit ons netwerk voor € 500 (€ 800 voor twee testamenten), of bij je eigen notaris met dezelfde instructie.

## 1-oud. Hero (tot 2026-09-27, vervangen)

- **Eyebrow:** Regel het nu, voor de mensen van wie je houdt
- **H1:** Als jij het niet regelt, doet de wet het. En die kent jouw familie niet.
- **Lead:** Helder Nalaten helpt je je nalatenschap goed te regelen. Een adviseur zet op een rij wat er voor jou geregeld moet worden. Je testament is het resultaat. Laagdrempelig, met vaste prijzen.
- **Primaire knop:** Doe de gratis check (2 minuten) → `/check`
- **Secundaire knop:** Bekijk de tarieven → `/tarieven`
- **Vertrouwensregel:** Voor iedereen · Vaste prijzen · Vrije keuze van notaris

**Paneel rechts (donker) — "Zonder regeling beslist de wet":**
- Samenwonend, niet getrouwd? → **Je partner erft niets.**
- Kinderen van je partner? → **Stiefkinderen erven niets.**
- Jonge kinderen? → **Zonder regeling krijgen ze alles op hun 18e.**
- Kun je zelf niet meer beslissen? → **Rekeningen en je huis zitten vast tot de rechter iemand aanwijst.**

`TODO(review-partner)`

---

## 2. Situatiekeuze (`#voor-wie`)

- **H2:** In welke situatie zit jij?
- **Lead:** Wat je moet regelen, hangt af van je leven. Kies wat bij je past.

Zes klikbare tegels (5 doelgroepen + "Iets anders"):

| Titel | Subregel | Link |
|---|---|---|
| We wonen samen | Niet getrouwd? Dan erft je partner niets. | `/voor-wie/samenwonen` |
| We hebben jonge kinderen | Wie zorgt er voor hen, en voor hun geld? | `/voor-wie/jonge-kinderen` |
| We zijn een samengesteld gezin | Bescherm je partner én alle kinderen. | `/voor-wie/samengesteld-gezin` |
| Ik ben 55-plus en heb een huis | Je woning is je grootste nalatenschap. | `/voor-wie/55-plus` |
| Ik wil mijn ouders helpen | Help ze op tijd met regelen. | `/voor-wie/je-ouders` |
| Iets anders | Doe de check en zie wat voor jou belangrijk is. | `/check` |

---

## 3. Groter dan je denkt

- **Eyebrow:** Goed regelen is voor iedereen
- **H2:** Jouw nalatenschap is waarschijnlijk groter dan je denkt
- **Tekst:** Je hoeft geen vermogend te zijn om iets na te laten. Een koophuis, spaargeld, pensioen en een levensverzekering tellen samen al snel op. Hoe groter het bedrag, hoe belangrijker dat duidelijk is wie wat krijgt, en wie het regelt.
- **Groot cijfer:** € 368.000 — erven kinderen van ouders met een koopwoning gemiddeld. Bij ouders met een huurwoning is dat € 18.000.
- **Bron:** Berichtgeving op basis van CBS/ESB (2026). `TODO(owner)`: originele bron linken.

Vier tegels: **Je woning** (Vaak het grootste deel. Wie mag erin blijven wonen?) · **Spaargeld en beleggingen** (Wie krijgt wat, en wanneer?) · **Pensioen** (Krijgt je partner een nabestaandenpensioen?) · **Verzekeringen** (Wie is begunstigde, en weet je familie ervan?)

---

## 4. Wat staat er op het spel? (`#waarom`)

- **H2:** Als jij het niet regelt, doet de wet het *(was: Wat gebeurt er als je niets regelt?; het paneel "Zonder regeling beslist de wet" staat nu boven de risicokaarten)*
- **Lead:** De wet heeft een standaardregeling. Die past lang niet altijd bij hoe jij leeft. De gevolgen komen terecht bij de mensen die je juist wilt beschermen.

| # | Titel | Tekst |
|---|---|---|
| 01 | De woning | Zonder goede regeling kan je partner gedwongen worden het huis te verkopen, of kinderen uit te kopen. |
| 02 | Erfbelasting | Samenwonenden zonder notarieel samenlevingscontract betalen vaak het hoogste tarief. Goede keuzes voorkomen onnodige belasting. |
| 03 | Nabestaandenpensioen | Voor samenwoners geldt dit vaak alleen als je partner is aangemeld bij je pensioenfonds. |
| 04 | Geblokkeerde rekeningen | Word je wilsonbekwaam, dan kan niemand zomaar bij je geld. Bewindvoering via de rechter kost tijd en geld. |
| 05 | Trage afwikkeling | Zonder executeur moeten alle erfgenamen samen beslissen en tekenen. Dat vertraagt en kost vaak extra. |
| 06 | Ruzie in de familie | Waar onduidelijkheid is, ontstaat discussie. Die kost niet alleen geld, maar ook relaties. |

**Cijferrij:** € 33,5 mld nagelaten in 2023 · 1 op 4 kreeg ruzie of onenigheid bij een erfenis · 8× zo vaak geprocedeerd in 2015 als in 2003 · ± 6 maanden vertraging als zonder levenstestament eerst bewind nodig is.
**Bronregel:** CBS (2023); RTL Nieuwspanel (2025); Rijksuniversiteit Groningen; KNB via NOS (2024).

`TODO(review-partner)`: kaarten 01–05.

---

## 5. Waar bijna niemand aan denkt (`#tips`)

- **Eyebrow:** Waar bijna niemand aan denkt
- **H2:** Zes dingen die je beter nu kunt regelen dan later
- **Lead:** Een goed testament gaat niet alleen over wie wat krijgt, maar ook over wanneer, door wie en hoe.

Zes tipkaarten, elk naar `/tips#<slug>`: jonge-kinderen · ex-partner · executeur · transparant · uitsluitingsclausule · digitaal. Teksten: gebruik de **Kaarttekst** uit `08-content-tips.md`.

- **Knop (`.btn-secondary`):** Lees alle tips → `/tips`

---

## 6. Wat je krijgt

- **Eyebrow:** Financieel advies over je nalatenschap
- **H2:** Eén gesprek. Twee heldere documenten. Je testament als resultaat.
- **Lead:** Een adviseur brengt je situatie in kaart en adviseert over de beste keuzes. Daarna regel je het testament bij een notaris naar keuze.

Twee documentkaarten (teksten: `07-content-aanbod.md`, sectie Hoe het werkt), compact met 2 bullets per kaart.
- **Link:** Zo werkt het precies → `/hoe-het-werkt`

---

## 7. Tarieven (samenvatting)

- **H2:** Helder geprijsd. Vooraf weet je waar je aan toe bent.
- Drie compacte prijskaarten: **Advies € 500 – 1.000** · **Testament € 500** · **Voor partners € 800 voor 2 testamenten**
- **Regel:** Liever je eigen notaris? Dat kan. Je krijgt dezelfde instructie mee.
- **Link:** Alle tarieven en rekenvoorbeelden → `/tarieven`

---

## 8. Check (`#check`)

Herbruikbaar check-blok. Zie `09-nalatenschapscheck.md`.

---

## 9. Voor iedereen

- **H2:** Goed regelen hoeft niet ingewikkeld of duur te zijn.
- **Tekst:** Helder Nalaten is er voor iedereen. We stellen de vragen die je zelf misschien liever overslaat, leggen de keuzes eerlijk naast elkaar en zeggen het ook als iets voor jou niet nodig is. We werken samen met notarissen door het hele land, maar je bent vrij om je eigen notaris te kiezen.

---

## 10. Veelgestelde vragen (6 op home, volledige lijst op `/veelgestelde-vragen`)

**Wat is Helder Nalaten?** — de vaste entiteitsbeschrijving uit `01`.

**Ben ik niet te jong om dit te regelen?**
Nee. Woon je samen, heb je kinderen of een koophuis, dan is het juist nu belangrijk. De wet regelt dan vaak niet wat jij zou willen.

**Is dit alleen voor mensen met veel vermogen?**
Nee. Ook met een gewoon huis, spaargeld en pensioen moet duidelijk zijn wie wat krijgt. Daarom houden we het betaalbaar.

**Wat krijg ik voor het advies?**
Een adviesgesprek met een professional, een instructie voor de notaris en een uitleg voor je nabestaanden.

**Moet ik jullie notaris gebruiken?**
Nee. Je kiest een notaris uit ons landelijke netwerk (€ 500 per testament, € 800 voor partners) of je eigen notaris. Die krijgt dezelfde instructie.

**Heb ik wel een testament nodig?**
Niet altijd. Soms past de wettelijke regeling prima. Daarom kijken we eerst naar jouw situatie. Hoef je niets te regelen, dan zeggen we dat.

---

## 11. Afsluiting

- **H2:** Regel het nu, voor de mensen van wie je houdt.
- **Tekst:** Doe de gratis check van twee minuten. *(Was: "…, of bel [TELEFOON]". Geen telefoon, eigenaar 2026-09-29.)*
- **Knop (`.btn-light`):** Doe de gratis check → `/check`
