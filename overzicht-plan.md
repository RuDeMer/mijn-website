# Plan: een rustigere homepage, eigen namen, een herinnering voor de voorraad en een proefhoekje

Gemaakt door Claude Code op 9 december 2026. **Nog niets van dit plan is gebouwd**: eerst kiest Ruben (de vragen staan onderaan).

## Al gedaan (op verzoek van Ruben, 9 december 2026)

Het Grote Proefwerk en Rommelglas staan op de homepage (versie 0.66, pull request 97):

- twee labels bovenaan de kaartjes, en hun advertenties staan aan;
- Puzzels van vandaag heeft nu vijf kaarten naast elkaar (op een telefoon staan de Woordspellen over de hele breedte);
- aan de Rommelgracht kregen ze vanzelf een eigen winkel; de andere winkels bleven waar ze waren.

---

## 1. Een rustigere homepage

### Wat er weggaat

- **De knikker, de dobbelsteen en het potlood** naast het briefje, en het plankje waar ze op staan.
- Op de homepage zelf liggen sinds 8 november **geen rommeltjes meer in de kantlijn**. Links staat niets, rechts de hoge advertentie.
- **Op 15 andere pagina's** (het scorebord, de ideeënbox, de Vlaaienbakker, Rommelpoker, de juridische pagina's, enzovoort) liggen wel vier rommeltjes in de kantlijn: de dobbelsteen, de knoop, het sterretje en het potlood. Volgens jouw opdracht gaan de dobbelsteen en het potlood daar ook weg. **Vraag 2** is wat er met de knoop en het sterretje moet gebeuren.

  Mijn aanrader is: **alle vier weg**. Het stuk code van die rommeltjes is 74 kB groot, en het staat in alle 15 pagina's. Zonder de rommeltjes laden die pagina's sneller, en ze zijn rustiger.

### Wat er blijft

- **De rommelkast** met de 15 knipoogjes.
- **Het uiltje**, dat 's nachts bovenop de rommelkast zit.
- **De knopjes voor geluid, Zet terug en Kantel.** Die stonden onder het plankje, en verhuizen naar onder de rommelkast. Ze horen nu bij de dingen in de kast.

### De grapjes en andere dingen die aan de drie rommeltjes hingen

| Wat | Nu | Voorstel |
|---|---|---|
| Het oude hamer-grapje: 6 keer snel tikken geeft "Au!" en de pagina schudt | op de dobbelsteen | **Op het bordje ROMMELKAST boven de kast**: 6 keer snel tikken laat de pagina schudden en "Au!" zeggen, en alles in de kast springt even op. De hamer in de kast kan het ook zijn, maar die heeft al een eigen kunstje: na 3 tikken slaat de bliksem in. (**vraag 3**) |
| Drie keer zes op rij laat de andere rommeltjes opspringen | de dobbelsteen | Dit grapje valt weg, omdat er geen dobbelsteen meer is. Het opspringen zit in het nieuwe Au!-grapje. (**vraag 4**) |
| "natuurkunde" typen laat zien wat de motor ziet | alle rommeltjes | Blijft: de kast heeft ook natuurkunde. |
| De geheime bouwplaats telt "Rommeltjes die een zetje kregen" | | Blijft: dat klopt nog steeds, door de kast. |
| Het briefje: "geef de rommeltjes gerust een zetje" | index.html | Voorstel: "geef de rommeltjes **in de kast** gerust een zetje" (**vraag 8**). |
| Pepernoten met Sinterklaas | twee op het plankje, twee op het feestbord | Alle vier op het feestbord. |
| Waar de rommeltjes lagen, in de opslag `rommeltjes-v1` | | De oude plekken van de drie worden gewoon overgeslagen. Er gaat niets stuk. |

`vind()` in het grapjesblok doet bewust niets (er is geen teller), dus daar verandert niets.

Het grapjesblok staat in 32 pagina's. Ik pas het in al die pagina's tegelijk aan, met het script uit CLAUDE.md.

### Het nieuwe overzicht van de spellen

De schetsen staan in de bestanden die ik meestuur, voor computer en telefoon. Ze zijn gemaakt door de echte homepage in de browser om te bouwen; het is dus nog niet echt gebouwd.

**Zes groepen**, elk met een kopje, een kort zinnetje en **een eigen kleur voor de tegels**. Zo zie je meteen wat bij elkaar hoort.

| Groep | Kleur | Spellen, in deze volgorde |
|---|---|---|
| **Elke dag nieuw**: elke nacht om 12 uur een nieuwe puzzel, voor iedereen dezelfde | geel | Rommelwoord, Cryptisch, Letterval, Klinkermijnen, Rommelgroepjes, Rommelkroon, Op Gevoel, Het Grote Proefwerk (dezelfde volgorde als Puzzels van vandaag) |
| **Grote werelden**: om in rond te lopen | blauw | Rommelhotel, Ruben de Duiker, Rommelarend, Rommelland, Rommelblok |
| **Puzzels en denkwerk**: levels om op je gemak op te lossen | groen | Rommelglas, Zoals in de reclame, Rommelbel, Rommelpoker |
| **Sparen en verzamelen**: bakken, sparen en je verzameling aanvullen | oranje | Vlaaienbakker, Rommelbeesten, Mengelmoes, Rommelschuiver, Casino Rommelroyaal |
| **Snel een potje**: even tussendoor | roze | Vouwvlieger, Rommelritme, Rommelwheels, JAJA PRODUCTIEFIETS!, Rob 👍, Huis op stelten, Helpdesk Hopeloos |
| **Even rustig**: zonder klok en zonder haast | paars | Coulissenkoor, Rommelsteek, Rommelrecht |

Verder:

- **Scorebord en Ideeënbox zijn geen spellen**, en staan daarom niet meer tussen de spellen. Ze komen in een strook **Rond het rommelhoekje**, onder de tegels. Daar staan ook het **Proefhoekje** en **Koppel je apparaten**.
- **Op een telefoon** staan drie kleine tegels naast elkaar, met alleen de naam. Nu zijn het er twee grote, met een zin eronder. Het overzicht wordt zo ongeveer half zo lang.
- **Het stickertje Nieuw** staat nu op 10 tegels. Sommige daarvan zijn al sinds oktober "nieuw". Mijn voorstel: Nieuw staat er alleen de eerste 14 dagen, uitgerekend uit `sinds` in banners.json, net als bij het kaartje Nieuw in het rommelhoekje. (**vraag 6**)
- **De volgorde binnen een groep**: nu bepaalt de volgorde van de labels in de werkplaats ook de volgorde van de tegels. Mijn voorstel is een vaste, logische volgorde, zoals in de tabel hierboven. Een nieuw spel komt dan achteraan in zijn groep. (**vraag 5**)
- **De iconen**:
  - *één maat*: de tekening vult straks ongeveer 52 van de 64 punten. Nu loopt dat van 40 tot 61. Kleiner of platter zijn nu het Scorebord, Rommelbel, Rommelwoord, Rommelpoker, Rommelritme en Rommelwheels;
  - *één stijl*: geen rond kader meer achter het icoon. Nu hebben alleen Ruben de Duiker, Rommelarend en Huis op stelten zo'n rondje;
  - *duidelijker*: Rommelbel krijgt bellen die je afschiet (het lijkt nu een bos ballonnen), en Cryptisch een krantenknipsel met een vraagteken.

  Dezelfde iconen staan ook in de kop van elk spel, als favicon, in de advertenties en in de werkplaats. Die pas ik overal tegelijk aan.
- **Rommelhotel Online**: dat staat nu wél op de homepage. De homepage maakt er vanzelf een tegel voor, vooraan bij de werelden, met hetzelfde icoon als het Rommelhotel. In de schets heb ik hem weggelaten. Er zijn drie mogelijkheden (**vraag 7**):
  - (a) hij gaat naar het proefhoekje, en is ook te bereiken via de link die al in het Rommelhotel staat;
  - (b) hij blijft bij de werelden, met een eigen icoon;
  - (c) hij is alleen nog te bereiken via het Rommelhotel.
- Wat hetzelfde blijft: het briefje, het kaartje Nieuw in het rommelhoekje, het feestbord, Puzzels van vandaag, de advertentie, de rommelkast (op een telefoon een plank om opzij te vegen), de filterknoppen (dan Alles plus de zes groepen), licht, donker en neon, de coulissen en de voet.

---

## 2. Eigen namen in plaats van "Rommel..."

**Alleen de naam die je ziet verandert.** Bestandsnamen (`rommelkroon.html`), opslagsleutels (`rommelkroon-v1`), id's op het scorebord (`kroon`), de REGELS en de andere namen in de code blijven precies hetzelfde. Zo raakt niemand zijn voortgang, bladwijzers of plek op het scorebord kwijt.

Elke naam is nagekeken met zoeken op internet: is het al een spel, app, merk of tv-programma? **Vrij** betekent: niets gevonden. Twee namen bleken al te bestaan, en die heb ik weggelaten: *Bellenknaller* (de Nederlandse naam van een bubble shooter van FRVR) en *Dagwoord* (dagwoord.nl, een Nederlandse Wordle).

Mijn aanrader per spel staat **vet**.

**Gekozen door Ruben (9 december 2026):** de aanraders, behalve vier spellen die hun naam houden: **Rommelbeesten**, **Rommelhotel** (en Rommelhotel Online), **Casino Rommelroyaal** en **Rommelschuiver**.

| Nu | Namen om uit te kiezen | Waarom |
|---|---|---|
| Rommelarend | **Stedenvlucht** · Arend op Reis · Wolkenpaspoort | Je vliegt over vier steden. Het paspoort en de reisgids zitten al in het spel. Alle drie vrij. |
| Rommelbeesten | **Zolderbeesten** · Pakjesbeesten · Knisperbeesten | De eerste set heet al de Zolderset. Pakjes openscheuren is het hart van het spel. Alle drie vrij. |
| Rommelbel | **Knalbel** · Bellenregen | Kort en knallend. Alle twee vrij. |
| Rommelblok | **Blokkenrijk** · Blokkendorp · Kubuskust | Een eindeloze wereld met dorpjes. Alle drie vrij. |
| Casino Rommelroyaal | **Casino Oehoe** · Het Fichepaleis · Casino Neonmaan | Coach Oehoe de rekenuil is het gezicht van het casino. Alle drie vrij. |
| Rommelglas | **Het Lichtraam** · Loodlijn · De Glazenier | Licht dat door het glas valt. *De Glazenier* is ook gewoon het woord voor het beroep. Loodlijn is ook een gewoon woord (een schietlood). |
| Rommelgracht | **De Speelgracht** · Spelletjesgracht | Een gracht vol spellen. Alle twee vrij. |
| Rommelgroepjes | **Woordkwartet** · Viertallen · Zestien | Vier groepjes van vier. *Viertallen* is ook een iPad-app voor toernooien. *Zestien* gebruiken andere spellen als omschrijving. |
| Rommelhotel | **Hotel Grachtzicht** · Hotel De Gouden Sleutel · Hotel Speurneus | Het hotel staat aan de gracht. Het verhaal heet al "Het geheim van de Gouden Sleutel" (*De Gouden Sleutel* is ook een prentenboek). *De Speurneusjes* is een bordspel. |
| Rommelhotel Online | **_naam van het hotel_ Online** (bijvoorbeeld Hotel Grachtzicht Online) | Hoort bij het hotel. De naam die in de hotelsoftware zelf staat, op de server, verander ik niet: die staat niet in deze repository. |
| Rommelkroon | **Kroonjacht** · Kroonvak · Kroontjes | Kronen zoeken. *Kroontjes* is vrij, maar andere sites gebruiken het woord ook. |
| Rommelland | **Pretpark Plezant** · Zwierland · Kermisbaas | Plezant is een gezellig woord voor leuk. Alle drie vrij. |
| Rommelpoker | **Snuisterpoker** · Kraampjespoker · Marktpoker | Met snuisterijen win je het spel, en je speelt van kraampje naar kraampje. |
| Rommelrecht | **Frunnik** · Netjes! · Op z'n Plek | Frunnik is het muisje uit het spel. Alle drie vrij. |
| Rommelritme | **Springmaat** · Maatvast · Op de Maat | Springen op de maat. *Op de Maat* is een veelgebruikte uitdrukking. |
| Rommelschuiver | **Kermisschuiver** · Okke's Muntenhal · Schuifkast | Een muntenschuiver zoals op de kermis, met Okke de omroeper. Alle drie vrij. |
| Rommelsteek | **Kruisjeswerk** · Steekje voor Steekje · Borduurring | Borduren met kruissteekjes. Alle drie vrij. |
| Rommelwheels | **Brokkenpiloot** · Wiebelwielen · Kneuzenkar | Een brokkenpiloot is iemand die steeds iets kapotrijdt. Alle drie vrij. |
| Rommelwoord | **Raadwoord** · Woordgok | Raad het woord. Alle twee vrij. |

Wat er bij het veranderen ook meegaat:

- **Op elke plek waar je de naam ziet.** Dat is het spel zelf (de titel, het beginscherm, de uitleg, de deelteksten zoals "Rommelkroon #123"), de homepage, banners.json, het scorebord, de werkplaats, de winkels aan de gracht, de feestcadeautjes (zoals "Een cadeautje voor Rommelbeesten") en het colofon, de privacyverklaring en de huisregels. Ook de andere spellen die een naam noemen, zoals Bep "van het Rommelhotel" in Ruben de Duiker en de gasten uit het Rommelhotel in Rommelland. En CLAUDE.md.
- **Getekende namen**: de lichtreclame ROMMELHOTEL op het hotel, en het neonbord van het casino.
- **Wat bewust hetzelfde blijft**: dingen die geen naam van een spel zijn, zoals de Rommelpoort, de Rommelvlaai, de Rommelster, de Rommelmeesters en de Rommelkoning. En de naam van de site: Ruben's rommelhoekje.
- **Rommelblok** wordt gebouwd in de eigen repository RuDeMer/rommelblok. Verander ik de naam alleen hier, dan zet de volgende bouw de oude naam terug. Daarom moet de naam daar ook veranderen. Mag ik die repository erbij halen? (**vraag 11**)
- **De scoreserver**: de namen in `SPELLEN` zijn alleen voor het beheer, maar de namen in `TIJD_SPEL` zien spelers wel, in de tijdmachine. Die wil ik ook veranderen. Daarvoor heb ik de scoreserver nodig die nu in Cloudflare draait (zie vraag 10).
- **`index.html`**: daar verander ik alleen de naam op de labels. Ik tel het aantal kaartjes vóór en na de wijziging.

---

## 3. Een herinnering voor de voorraad van de dagpuzzels

### Alle dagpuzzels op de site (stand 9 december 2026)

Uitgerekend uit de spellen zelf.

| Dagpuzzel | Waar komt hij vandaan | Laatste dag | Nog | Kleur |
|---|---|---|---|---|
| Het Grote Proefwerk, de show van de dag | voorraad: 78 shows (`proefwerk-dagen.json`, vanaf 7 december 2026) | **22 februari 2027** | 75 dagen | **oranje** |
| Cryptisch, de moeilijke reeks | voorraad: nr 7 tot en met 106 | **20 februari 2027** | 73 dagen | **oranje** |
| Cryptisch, alle omschrijvingen | voorraad: 413 | 24 december 2027 | 380 dagen | |
| Rommelgroepjes, puzzels nakijken | 122 tot en met 368 zijn nog niet allemaal nagekeken (zie CLAUDE.md) | **vóór 27 februari 2027** (dag 122) | 80 dagen | **oranje** |
| Rommelgroepjes | voorraad: 368 | 31 oktober 2027 | 326 dagen | |
| Klinkermijnen | voorraad: 354 | 26 oktober 2027 | 321 dagen | |
| Letterval | voorraad: 382 | 23 november 2027 | 349 dagen | |
| Rommelwoord, 4, 6, 7 en 8 letters | voorraad: 400 (`rommelwoord-extra.js`) | 11 december 2027 | 367 dagen | |
| Feestdagen (Sinterklaas, kerst, oud en nieuw) | de kalender en de cadeautjes per jaar (`feestdagen.json`, `feest.js`); alleen 2026 | klaar tot en met 31 oktober 2027; 2027 is nodig vóór 1 november 2027 | 326 dagen | |
| Rommelwoord, 5 letters | maakt zelf: 473 woorden, daarna weer, in een andere volgorde | | | maakt zelf |
| Rommelkroon: puzzel van de dag en kroon van de week | maakt zelf (`KM.dagPuzzel`, `KM2.weekMaker`) | | | maakt zelf |
| Op Gevoel: dagronde en uitdaging van de week | maakt zelf (vaste lijst en zaadjes) | | | maakt zelf |
| Casino: hand van de dag en weektoernooi | maakt zelf (`dagSchoen`) | | | maakt zelf |
| Zoals in de reclame: reclame van de dag | maakt zelf (vier makers; pin en friet uit vaste lijsten, die na 240 en 300 dagen terugkomen) | | | maakt zelf |
| Rommelschuiver: dagprijs | maakt zelf (elke derde dag een voorwerp) | | | maakt zelf |
| Huis op stelten: uitdaging van vandaag | maakt zelf | | | maakt zelf |
| Rommelrecht: puzzel van de dag | maakt zelf (zes makers) | | | maakt zelf |
| Rommelsteek: mandala van vandaag | maakt zelf | | | maakt zelf |
| Vlaaienbakker: bestellingen en Bakwedstrijd van de week | maakt zelf | | | maakt zelf |
| Rommelglas: puzzel van de dag | **nog niet gebouwd** (de opslag is er al klaar voor) | | | |

**Let op:** drie dingen zijn nu al oranje: Het Grote Proefwerk, de moeilijke reeks van Cryptisch en het nakijken van Rommelgroepjes. Die moeten allemaal eind februari klaar zijn.

(Je noemde 27 oktober en 24 november voor Klinkermijnen en Letterval. De laatste dag met een eigen puzzel is één dag eerder: 26 oktober en 23 november.)

### Hoe de herinnering eruitziet

- **In de werkplaats, bij Vandaag**: een kaart **Voorraad van de dagpuzzels**. Per regel staan de naam, de laatste dag, "nog 75 dagen" en een gekleurd bolletje:
  - **oranje** vanaf 90 dagen voor het einde;
  - **rood** vanaf 30 dagen;
  - grijs bij "maakt zelf puzzels", zonder waarschuwing.

  Bij oranje en rood staat er ook een regel bij **Te doen**, met een zinnetje wat er moet gebeuren. Bijvoorbeeld: "Laat Claude Code nieuwe shows maken voor Het Grote Proefwerk".
- **Vanzelf goed**: de werkplaats leest de spelpagina's van de site, zoals hij dat nu al doet voor het tabje Antwoorden. Hij telt de kistjes en kijkt naar de eerste dag. Komen er puzzels bij, dan klopt de herinnering vanzelf.
- **`voorraad.json`** is voor wat niet uit te rekenen is: het einde van de moeilijke reeks van Cryptisch en het nakijken van Rommelgroepjes. Je past het aan in de werkplaats, met de knop "Pas aan" op de kaart.
- **Een melding op je telefoon**, via de meldingen die de werkplaats al heeft. Er komt een nieuwe soort, **Voorraad**, die je bij Instellingen aan of uit zet. Je krijgt één melding als een voorraad oranje wordt, en één als hij rood wordt. Hoe dat werkt:
  - de werkplaats stuurt de lijst naar de scoreserver, telkens als je Vandaag opent;
  - de wachter van de scoreserver kijkt één keer per dag.

  Daarvoor moet de scoreserver veranderen (versie 2026-12-10, gebouwd op 2026-12-09). **Plak de scoreserver die nu in Cloudflare draait** (vraag 10). Tot die in Cloudflare staat, toont de werkplaats de kaart al wel, alleen zonder melding.

### De spellen die zelf puzzels maken

Ik test of ze tot ver in de toekomst werken: elke dag van 2027 tot en met 2030, zonder fouten. Bij Rommelkroon test ik ook dat elke puzzel precies één oplossing heeft en zonder gokken op te lossen is. Bij de reclame van de dag en Rommelrecht test ik dat elke puzzel op te lossen is (daar mogen meer oplossingen zijn). Gaat er iets mis, dan meld ik het, en repareer ik het niet zonder jou.

---

## 4. Het proefhoekje

### Welke spellen

Sinds vandaag staan Het Grote Proefwerk en Rommelglas op de homepage. De spelpagina's die er nu nog niet op staan:

- **De Rommelgracht**. Die gaat naar het proefhoekje.
- **Rommelhotel Online**: zie vraag 7. Die staat nu eigenlijk wél op de homepage, als tegel die er vanzelf bij komt.
- Nooit in het proefhoekje: de werkplaats, de 404-pagina, het colofon, de privacyverklaring en de huisregels.

### Hoe het eruitziet

- Een nieuwe pagina `proefhoekje.html`, in de stijl van de homepage (papier met stippen, licht en donker).
- Bovenaan staat: "Hier staan spellen die nog niet af zijn. Probeer ze gerust, maar ze kunnen nog veranderen."
- Per spel een tegel met het stempel **In de maak**, een korte uitleg, de knop **Probeer het** en de knop **Meld iets**. Die laatste gaat naar de ideeënbox, met de naam van het spel al ingevuld (`ideeenbox.html?over=…`, een kleine aanpassing in de ideeënbox).
- **Een link** in de strook Rond het rommelhoekje onder de tegels, en in de voet van de homepage.
- De spellen zelf veranderen niet: hun opslag, het koppelen en het scorebord werken zoals nu.
- Spellen in het proefhoekje komen niet in de advertenties, en krijgen geen winkel aan de gracht.

### Beheren in de werkplaats

- De lijst staat in **`proefhoekje.json`** (net als banners.json): `{ versie, spellen: [{ pagina, naam, uitleg, icoon, sinds }] }`.
- Bij Homepage, onder "Nog niet op de homepage", komt per pagina een knop **Zet in het proefhoekje** naast **Zet op de homepage**.
- Er komt een blok **In het proefhoekje**, met per spel de knoppen **Verhuis naar de homepage** en **Haal weg**.
- Gebruik je "Zet op de homepage" (of verhuizen), dan gaat het spel in dezelfde commit uit `proefhoekje.json`.
- De proefhoekjepagina zelf komt nooit op de homepage (`NOOIT_OP_HOME`).

---

## Volgorde van bouwen

Per stap een eigen commit:

1. **De herinnering in de werkplaats** (met `voorraad.json`). Het stuk voor de meldingen gaat pas online als de nieuwe scoreserver in Cloudflare staat.
2. **Het proefhoekje.**
3. **De homepage.**
4. **De nieuwe namen**, als je gekozen hebt.

Na elke stap test ik:

- **met code**:
  - de laatste dag van elke dagpuzzel, en oranje en rood op de goede dag (met een nagemaakte datum);
  - de makers van dagpuzzels tot en met 2030;
  - geen oude naam meer in beeld, maar alle bestandsnamen, opslagsleutels en id's ongewijzigd;
  - oude voortgang laadt goed;
  - alle links werken;
- **in een echte browser**: de werkplaats, de homepage en het proefhoekje, op telefoon- en computerformaat, licht en donker, ook 's nachts met het uiltje, zonder fouten of overtredingen van het veiligheidsbeleid, en het Au!-grapje op zijn nieuwe plekje.

Vlak voor elke commit haal ik de nieuwste versie op, en controleer ik dat de gedeelde blokken overal gelijk zijn.

## Vragen aan Ruben

1. **Het overzicht**: zijn de zes groepen en hun volgorde goed? Of wil je het anders?
2. **De rommeltjes op de andere pagina's**: gaan de knoop en het sterretje ook weg? Mijn aanrader is alle vier weg.
3. **Het Au!-grapje**: komt het op het bordje ROMMELKAST (mijn aanrader), of op de hamer in de kast?
4. **Drie keer zes op rij**: mag dat grapje vervallen?
5. **De volgorde binnen een groep**: vast (mijn aanrader), of jouw volgorde uit de werkplaats?
6. **Nieuw**: alleen de eerste 14 dagen?
7. **Rommelhotel Online**: (a) naar het proefhoekje, (b) bij de werelden met een eigen icoon, of (c) alleen via het Rommelhotel?
8. **Het briefje**: "geef de rommeltjes in de kast gerust een zetje"?
9. **De namen**: welke kies je per spel? "Neem de aanraders" mag ook.
10. **De scoreserver**: wil je de versie plakken die nu in Cloudflare draait (2026-12-09)? Die is nodig voor de meldingen op je telefoon, en voor de namen in de tijdmachine.
11. **Rommelblok**: mag ik RuDeMer/rommelblok erbij halen, om daar de naam te veranderen?
