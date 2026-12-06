# Plan: Het Grote Proefwerk (eerst: Terug naar groep 8)

Stand 3 december 2026, Claude Code. **Goedgekeurd door Ruben** (3 december 2026: "alles akkoord"): de naam *Terug naar groep 8*, Hans Herzschlag als presentator, de klas, de vakken en de rondes. Daarna vroeg hij om een 3D-klaslokaal in de stijl van een PlayStation 2 (zie hoofdstuk 9). **Gebouwd: de proefversie** (`groep8.html`, nog niet op de homepage): de studio, Hans, Toos, het publiek, de klas en de schoolshow met de 32 voorbeeldvragen. Daarna ook de feestshow, op 4 december de trap van twaalf vragen zonder vakken, met 225 vragen, en op 6 december de vragenbank, de show van de dag, de scoreserver (2026-11-16) en alles op de rest van de site (zie hieronder).

Een quizshow met vragen over wat je op de basisschool leerde, van groep 3 tot en met groep 8. De vragen zien er makkelijk uit, maar veel volwassenen hebben ze toch fout. In de sfeer van een kleurrijke tv-studio van rond 2003: een presentator met flauwe grappen, een publiek, buzzers en rondes met eigen regels.

Van "Are You Smarter Than a 5th Grader" en Buzz! nemen we alleen het idee over. Alles is eigen werk: de naam, de presentator, de kinderen, de vragen, de studio, de muziek, de geluiden en de teksten. Het woord "Buzz" komt nergens in.

---

### Gebouwd: de show van de dag (6 december 2026)

Ruben: "Begin met de vragenbank." Zijn keuzes: ongeveer 70 dagen (het werden er 78), de quiz als vijfde kaart bij Puzzels van vandaag, "je haalde meer punten dan x% van de spelers", en een weekbord.

- **De vragenbank**: veertien schrijvers maakten samen zo'n 1.100 nieuwe vragen, in zeven onderwerpen. Per vraag een oordeel van een aparte nakijker (feiten, spelling, dubbelzinnig), een blinde oplosser, en per onderwerp een redacteur die dubbele en te gelijke vragen weghaalde. Er bleven **1.072** vragen over. Daarna schatten drie inschatters los van elkaar per vraag in welk deel van de volwassenen het antwoord weet. Per inschatter en per stuk is die schaal gelijkgetrokken met 24 ijkvragen uit de trap die al live stond, en de middelste van de drie telt. Zo is de nieuwe trap even moeilijk als de oude: trede 1 weet ongeveer 76%, trede 6 30%, trede 12 8%, en De Meestervraag 3 tot 12%.
- **Het schema**: **78 dagen** van twaalf treden en een Meestervraag (936 + 78 vragen), en 58 vragen meteen voor vrij spelen. In een show komt nooit twee keer hetzelfde onderwerp achter elkaar, en hooguit drie keer hetzelfde onderwerp. Vragen die op elkaar lijken (zelfde antwoord, of veel dezelfde woorden) staan minstens 10 dagen uit elkaar.
- **Geen spieken**: `proefwerk-dagen.json`, per dag versleuteld (AES-GCM, sleutel via PBKDF2 uit `proefwerk:<nr>:<datum>`, zoals bij Rommelgroepjes, maar met 20.000 rondes, zodat een telefoon het snel uitpakt). De eerste dag is **maandag 7 december 2026**, en de voorraad loopt tot en met 22 februari 2027. Daarna begint hij weer bij dag 1, tenzij er nieuwe dagen bij komen.
- **Op de pagina**: bovenaan het beginscherm de kaart van de show van vandaag (de datum, je uitslag of Speel, je reeks, hoe lang het nog duurt tot de volgende show, en hoeveel procent van de spelers je voorbleef), het **archief** (eerdere dagen naspelen: telt niet mee), **delen** als rijtje (drie blokjes van vier, en De Meestervraag), en **vrij spelen** met de vragen van de trap, de 58 extra en elke voorbije dag 13 erbij. Een show die je halverwege verlaat, gaat later verder waar je was. Een dag die je al speelde nog eens spelen, wordt niet bewaard.
- **De scoreserver 2026-11-16** (gebouwd op 2026-11-15): `quiz` (alle punten van de shows op de dag zelf samen, extra je langste reeks), het weekbord `pw` + weeknummer, `POST /quiz/score` en `GET /quiz/dag` (alleen de dag en de punten, zonder naam of apparaatnummer, 28 dagen), de REGELS voor `rommelquiz-v1`, de tijdmachine, en `BLOK_NU = 18`.
- **Op de rest van de site**: het gedeelde blok (`BV = 18`, met `rommelquiz-v1` in `SLEUTELS`) in alle pagina's, Puzzels van vandaag, het icoon, de voortgang op de tegel, het scorebord met twee borden, de werkplaats, een eigen advertentie en `privacy.html`.
- **Getest**: de scoreserver met een nagemaakte database (48 controles), het spel met die scoreserver in Chromium op 1280 (licht) en 390 (donker): de procenten, het scorebord en het weekbord, herladen, en met de vorige scoreserver (dan gebeurt er niets met de server); de show van de dag op 1280, 390 en 360 breed, licht en donker en met minder beweging (spelen, herladen halverwege, het archief, opnieuw spelen, middernacht); het echte dagbestand (6 december nog geen show, 7 december dag 1, de laatste dag, en de dag erna weer dag 1); alle eerdere tests van de trap en de feestshow; alle pagina's met het nieuwe blok zonder fouten. Niet getest: Safari op een echte iPhone.

### Koerswijziging: de trap (4 december 2026, derde speelronde)

Ruben: "Stap toch maar af van deze categorieën. Het moet echt wat moeilijker, met een logische trap van moeilijkheidsgraad."

- **Geen vakken meer.** Het bord (4 vakken per niveau, kies er 2) is weg. Een show is een **trap van twaalf vragen**: elke vraag is moeilijker dan de vorige. Na een goed antwoord stop je, of je gaat door naar de volgende trede. Steeds twee treden horen bij een niveau (Opwarmen, Huiswerk, Overhoring, Proefwerk, Tentamen, Eindexamen), elk met een eigen kleur. Daarna De Meestervraag, zoals altijd.
- **Voor elke vraag** een kaartje "Vraag 5 van 12 · Overhoring · voor 1.000 punten" met een trapje, en op het schoolbord een trap van krijt met een poppetje op de trede van nu. Na 4 seconden (of met de knop) komt de vraag; pas dan loopt de klok.
- **De klok** hangt af van de trede: 20 seconden bij vraag 1 tot en met 4, 25 bij 5 tot en met 8, 30 bij 9 tot en met 12 (de moeilijkste vragen vragen meer denkwerk), 45 bij De Meestervraag.
- **De klasgenoten** hebben nu een rapport per onderwerp (getallen, topo, geschiedenis, natuur, taal, kunst, sport). De speler kiest geen onderwerp; het bepaalt alleen hoe goed je klasgenoot een vraag kent, en het advies op je strafwerk. Een 9 heeft bij trede 1 86% goed, bij trede 12 45%; een 5 bij trede 12 bijna gokken (28%). Yusuf is geen verkeersbrigadier meer maar de sportfan, en de poster met verkeersborden is een poster van de planeten.
- **De vragen** (225, in de pagina): drie schrijvers maakten 192 nieuwe vragen, verdeeld over de trap, met lastige valkuilen. Twee nakijkers keken ze na (met internet): geen enkele fout antwoord, wel 16 verbeteringen in de vraag of de uitleg. Daarna schatten drie inschatters los van elkaar per vraag in **welk deel van de Nederlandse volwassenen het goede antwoord zeker weet** (met vaste ijkpunten). De vragen staan op volgorde van die inschatting (de middelste van de drie), en zijn verdeeld over twaalf even grote treden: trede 1 weet ongeveer 70%, trede 6 ongeveer 30%, trede 12 ongeveer 8%. Elf vragen die bijna iedereen weet, en een dubbelzinnige, zijn weggelaten. De elf moeilijkste vragen met een ‘aha’ zijn De Meestervragen (4 tot 10%). Per trede zijn er 17 of 18 vragen, dus elke show is anders.
- **De feestshow** volgt de trap: de eerste ronde vragen van trede 1 tot en met 4, de finale van trede 9 tot en met 12. Bij Alles of niets zie je eerst alleen de trede.
- **Opslag**: een show van vóór de trap (met een bord) wordt bij het laden weggegooid; de rest blijft. Het rijtje om te delen is nu drie blokjes van vier: `🟩🟩🟩🟩  🟩🟨🟩🟩  🟩🟥⬜⬜`.
- **Getest**: de motor (8.238 controles: elke show twaalf verschillende vragen op volgorde, niet te vaak hetzelfde onderwerp, alles goed, fout, stoppen, de tijd op, de hulp, de opslag, de feestshow), een hele show in Chromium op 1280, 390 en 360 breed (licht, donker, minder beweging, ook herladen halverwege), het toetsenbord, de klok, de feestshow met toetsen en aan tafel, en elke vraag op 360 × 640, 568 × 320, 667 × 375, 844 × 390 en 1280 × 800 (alles past; een antwoord met een heel lang woord zet de antwoorden onder elkaar). Niet getest: Safari op een echte iPhone.

### Koerswijziging: Het Grote Proefwerk (3 december 2026, tweede speelronde)

Ruben: "De vragen zijn nog te makkelijk. Misschien moeten we toch van het 'Are you smarter than a 5th grader' af." Zijn keuzes:

- **Een moeilijke kennisquiz** in plaats van vragen van de basisschool. De studio, Hans, Toos, de klas, het bord (kies 2 van de 4), de ladder en de hulpmiddelen blijven.
- **De naam**: *Het Grote Proefwerk*. De pagina heet nu `proefwerk.html` (de proef stond eerst op `groep8.html`).
- **Zes niveaus** in plaats van groepen: Opwarmen, Huiswerk, Overhoring, Proefwerk, Tentamen en Eindexamen. Daarna **De Meestervraag** (was: de eindtoets): goed is een diploma cum laude.
- **Moeilijker** door: een **klok bij elke vraag** (25 seconden bij Opwarmen en Huiswerk, 22 bij Overhoring en Proefwerk, 20 bij Tentamen en Eindexamen, 45 bij De Meestervraag; tijd op is fout; met "Geen klok" kun je rustig spelen), **lastigere valkuilen** (alle vier de antwoorden klinken goed) en **minder hulp**: Gered worden is weg, en de klasgenoten zijn basisschoolkinderen die bij vragen voor volwassenen vaak fout zitten (een 9 bij Opwarmen 80% goed, bij het Eindexamen 55%).
- **Wie fout heeft, moet nablijven**: een strafwerk met een stempel NABLIJVEN. Twaalf goed is een diploma, met De Meestervraag erbij cum laude.
- **De vragen**: 48 nieuwe (8 vakken per niveau) en 3 meestervragen, plus de Sinterklaasvraag. Een losse nakijker heeft alle 52 gecontroleerd op feiten, dubbelzinnigheid en spelling; bij 9 vond hij iets, en die zijn verbeterd (bijvoorbeeld bij het woonerf en het water op aarde, waar ook een ander antwoord te verdedigen was).
- **Wat dit betekent voor de rest van het plan**: alles wat hieronder over groepen, de vakken per groep en de vragen van de basisschool staat, gaat straks over niveaus en kennisvragen. De voorbeeldvragen in hoofdstuk 12 zijn vervangen (de nieuwe staan in de pagina). De feestshow, de show van elke dag en de vragenbank volgen deze nieuwe koers.

### Gebouwd: de feestshow (3 december 2026)

Na "Ga maar verder" van Ruben. Op het beginscherm staat de knop **Feestshow: 2 tot 4 spelers**. Zoals in hoofdstuk 6, aangepast aan de nieuwe koers:

- **Instellen**: 2, 3 of 4 spelers, elk met een naam, een poppetje (acht schoolspullen met een gezichtje, eigen tekeningen), een buzzergeluid (toeter, fietsbel, kip, koekoek, fluitje, bekken of kazoo, om te beluisteren) en een kleur (rood, blauw, groen, geel). De bediening (**Toetsenbord** of **Aanraken**; op een tablet of telefoon staat Aanraken al aan) en de lengte: **kort** (3 rondes en de finale), **normaal** (4 rondes en de finale) of **lang** (alle 6 rondes en de finale). Het apparaat onthoudt de spelers en de keuzes.
- **Toetsenbord**: elke speler eigen toetsen (zie hieronder), die steeds in beeld staan. Met je buzzer ga je ook naar de volgende vraag. Toetsen zelf veranderen en spelcontrollers zitten er nog niet in.
- **Aanraken (de tafelstand)**: elke speler een eigen stuk scherm met vier antwoordknoppen en een buzzer; de spelers aan de overkant zijn 180 graden gedraaid. De vraag staat in het midden, twee keer (ook gedraaid). Iedereen kan tegelijk tikken. Op een telefoon met z'n tweeën (boven en onder).
- **De rondes** zijn zoals in hoofdstuk 6. De vragen worden per ronde moeilijker: de eerste ronde rond Huiswerk en Overhoring, de finale rond Tentamen en Eindexamen. Iedereen antwoordt tegelijk, met een klok (10 tot 18 seconden); als iedereen gekozen heeft, komt de onthulling meteen. Bij **Nablijven!**: heeft iedereen het fout, dan blijft iedereen binnen. Bij **Puntenroof** kiest de dief met zijn antwoordtoetsen of knoppen; kiest hij niet binnen 15 seconden, dan pakt hij van de leider. Bij **De tikkende wekker** staat steeds bij wie de wekker ligt; hij tikt alleen terwijl er een vraag openstaat. In **Het laatste uur** tikken de punten van wie voor staat weg (25 per seconde, 60 seconden vraagtijd), tot de bel gaat.
- **Na afloop**: een podium met de punten, een grappige prijs per plek, confetti, fanfare en applaus, en Nog een feestshow, Andere spelers of Terug naar het begin.
- **Wat Hans zegt**: per ronde een intro, en wie het goed had, wie er punten pakt, de wekker, de bel, de tussenstand en de winnaar.
- **Bewaren**: alleen de instellingen en het aantal gespeelde feestshows, in dezelfde opslag op dit apparaat. Herlaad je de pagina midden in een feestshow, dan begin je opnieuw (een feestshow wordt niet halverwege bewaard).

### Na Rubens eerste speelronde (3 december 2026)

Ruben: "heel leuk, maar misschien nog iets te makkelijk", het bord gaf geen echte keuze, de interface leek een website, de ballon stond voor het gezicht van Hans, en het geluid was vlak. Wat er veranderd is:

- **Moeilijker**: negen makkelijke voorbeeldvragen eruit, 26 lastigere erbij (49 in totaal, ook drie voor de eindtoets), met meer valkuilen (de stoomlocomotief was er vóór de fiets, Venus is heter dan Mercurius, een pissebed heeft 14 poten). Klasgenoten zijn minder betrouwbaar: een 9 in groep 3 heeft het nu in 87% goed (was 92%), in groep 8 bij een moeilijke vraag 68%.
- **Het bord**: per groep vier vakken, je kiest er twee (keuze van Ruben). Bij elk vak staat het cijfer van je klasgenoot.
- **Tv-graphics** in plaats van een website: glanzend glas met neon (licht: koningsblauw, donker: paars), antwoorden als ovale knoppen met een rond letterschildje, ronde knoppen voor de hulpmiddelen, de vraag met een tabje in de kleur van het vak, en een ladder zoals in een tv-quiz. Op een telefoon staan de graphics op een donkere studiovloer onder de studio.
- **De ballon**: komt nooit meer over een hoofd. Op een computer en tablet zoekt hij een plek boven of naast het hoofd van wie er praat (met de hoed en het haar erbij); lukt dat niet, dan bovenin of onderin. Op een telefoon is het een ondertitel bovenin de studio, en de camera houdt die strook vrij.
- **Geluid met diepgang**: alles gaat door een mengtafel met de galm van een studio, stereo, warmte in de lage tonen, een compressor en een begrenzer. Nieuwe instrumenten: koper, klokkenspel, bas, drums en pauken. Het applaus is 80 mensen links en rechts in de zaal, de "oooh" zestien stemmen, en Hans heeft een lagere, warmere stem.

## 1. De naam

| Naam | Bestand | Wat ik ervan vind |
|---|---|---|
| **Terug naar groep 8** | `groep8.html` | **Mijn voorkeur.** Het past bij de grap als je een vraag fout hebt ("Terug naar groep 4!") en bij de eindtoets aan het eind. |
| **Vinger omhoog!** | `vingeromhoog.html` | Vrolijk, en het past bij de buzzers: je steekt je vinger op. |
| **Weet jij het nog?** | `weetjijhetnog.html` | Zegt meteen waar het om gaat. |
| **De Rommelschool** | `rommelschool.html` | Past bij de andere Rommel-namen op de site. |
| **Slimmer dan de klas?** | `slimmerdandeklas.html` | Leuk, maar lijkt veel op de titel van de tv-show die het idee gaf. Daarom niet mijn eerste keus. |

De opslag heet hoe dan ook `rommelquiz-v1`, en op het scorebord heet het spel `quiz`. Zo maakt de naam voor de techniek niet uit.

## 2. De presentator

### Mag Hans Herzschlag de presentator zijn?

Dat is jouw eigen rol uit *Voor feesten en partijen*, en ik vraag het je eerst. Hij ziet eruit zoals in het Coulissenkoor en Rommelwheels: een zwarte krullenpruik, een grijs Tiroler hoedje met een veertje, een dikke zwarte bril, een mintgroen hemd en een donkergroen gilet met zilveren knopen. In het Coulissenkoor staat al een tekening van hem van voren; die maak ik groter, met armen die gebaren, een mond die praat en ogen die knipperen.

Als schlagerzanger die een quiz presenteert, zingt hij af en toe een stukje van de tune, telt hij af met "Eins, zwei, drei", en zegt hij dingen als:

- "Goedenavond, klas! Pak je gum, slijp je potlood, en onthoud: spieken mag. Een beetje."
- "Goed! Daar zou je juf trots op zijn. Of heel erg verbaasd."
- "Ach. Dat stond gewoon in je schrift van groep 5. Bladzijde 12. Met een vlekje erop."
- "Even schuin kijken naar je buurman... Ik heb niks gezien. Hans ziet nooit iets."
- "Deze vraag is van groep 3. Maar dan van een héél slimme groep 3."
- "Terug naar groep 4! Neem je gymtas mee, en je broodtrommel."
- "Applaus! Nee, harder. Mijn moeder kijkt mee."

Zulke zinnen schrijf ik zelf, en het worden er veel: zo'n 300, per moment (begin, goed, fout, spieken, stoppen, eindtoets, getuigschrift, rondes van de feestshow), zodat je ze niet snel twee keer hoort.

### Als je nee zegt

Dan maak ik een eigen presentator: **Meester Krijt**, een lange meester in een tweedjasje met een strikje, een enorme snor en een aanwijsstok. Dezelfde soort grappen, maar dan meer schoolmeesterachtig.

### De stem, de assistent en het publiek

- **Een brabbelstem**: klanken zonder echte woorden, met de toonhoogte en het tempo van de presentator, gemaakt met de Web Audio API. Bij Hans af en toe een jodel. Er is een knop om de stem uit te zetten. Er wordt nooit tekst voorgelezen; de tekst staat altijd in de ballon.
- **De assistent**: **Toos, de conciërge**. Ze luidt de schoolbel als een ronde begint, brengt de envelop met de eindtoets binnen en houdt het bord APPLAUS omhoog.
- **Het publiek**: ouders, opa's en oma's op een tribune. Ze klappen bij een goed antwoord, zeggen "oooh" bij een fout, en juichen bij een moeilijke vraag die goed is.

## 3. De klas

Zes eigen kinderen, in de stijl van de site: vriendelijk en grappig. Elk kind heeft een **rapport** met een cijfer per vak. Hoe hoger het cijfer, hoe vaker hij het goed heeft. Vóór je begint zie je die rapporten, dus kiezen is een beetje tactiek.

| Kind | Bijnaam | Karakter | Sterk | Zwak |
|---|---|---|---|---|
| **Fatima** | de rekenbol | Rekent alles uit, ook hoeveel seconden het nog duurt tot de pauze. Telt de tegels op het schoolplein. | Rekenen (9) | Muziek en kunst (5): "Ik kan noten tellen, maar niet zingen." |
| **Daan** | de topografiekoning | Draagt altijd een kompas en kent elke hoofdstad. Verdwaalt toch elke week in de gymzaal. | Topografie (9) | Taal en spelling (5): schrijft "Austraalië". |
| **Noor** | de boekenwurm | Leest onder haar tafel, en verbetert de spelfouten op het bord van de meester. | Taal en spelling (9), Engels (8) | Natuur en techniek (5): vindt regenwormen eng. |
| **Sem** | de uitvinder | Zakken vol schroefjes. Bouwde een robot van melkpakken die de vloer veegt (een beetje). | Natuur en techniek (9) | Geschiedenis (5): denkt dat ridders al een telefoon hadden. |
| **Lotte** | de tijdreiziger | Komt soms verkleed als Romein naar school, en speelt blokfluit in het schoolorkest. | Geschiedenis (9), Muziek en kunst (8) | Rekenen (5): "Na de tien wordt het ingewikkeld." |
| **Yusuf** | de verkeersbrigadier | Draagt altijd zijn gele hesje, helpt de kleuters oversteken en kent elk bord. | Verkeer (9) | Topografie (5): denkt dat Texel naast Spanje ligt. |

De andere vakken krijgen een 6, 7 of 8. Hoe vaak een kind het goed heeft, hangt af van het cijfer, de groep en hoe moeilijk de vraag is. Een 9 in groep 3 is ongeveer 92% goed, in groep 8 nog zo'n 80%. Een 5 in groep 8 is ongeveer 35%.

## 4. De vakken

1. Rekenen
2. Taal en spelling
3. Topografie
4. Geschiedenis
5. Natuur en techniek
6. Engels
7. Verkeer
8. **Muziek en kunst** (het extra vak)

Elk vak heeft een eigen icoon en een eigen kleur op het bord. Engels krijg je officieel pas in groep 7 en 8, maar veel scholen beginnen al eerder. In groep 3 tot en met 6 blijven de Engelse vragen daarom eenvoudig: getallen, kleuren, dagen en dieren.

## 5. De schoolshow (alleen)

### Het bord

Het bord heeft zes rijen, voor groep 3 tot en met groep 8. Elke rij heeft **vier vakken** (elk een ander vak, bijvoorbeeld "Topografie, groep 5"), en je kiest er **twee** (keuze van Ruben, 3 december 2026: eerst waren het er twee van twee, en dan is de tweede keuze geen keuze). Bij elk vak staat het cijfer van je klasgenoot, dus je kunt kiezen voor je eigen beste vak, of voor een vak waar je klasgenoot je mee kan helpen. De andere twee vallen af. Je begint bij groep 3; een rij gaat pas open als de rij eronder klaar is. Zo wordt het vanzelf steeds moeilijker, en kies je toch zelf.

### De klasgenoot en de hulpmiddelen

Aan het begin kies je een kind uit de klas, dat naast je komt zitten. Je hebt drie hulpmiddelen, elk één keer per show:

- **Spieken**: je ziet welk antwoord je klasgenoot heeft gekozen. Daarna kies je zelf. Hij kan het mis hebben!
- **Overschrijven**: je neemt zijn antwoord over, zonder het eerst te zien.
- **Gered worden**: dit is je vangnet. De eerste keer dat je een fout antwoord geeft, kijken we wat je klasgenoot had. Had hij het goed, dan ben je gered en ga je door. Had hij het ook fout, dan is je vangnet op.

Bij de show van de dag is de klasgenoot eerlijk: hetzelfde kind kiest op dezelfde dag voor iedereen hetzelfde antwoord.

### De puntenladder

| Stap | Groep | Punten |
|---|---|---|
| 1 | 3 | 100 |
| 2 | 3 | 200 |
| 3 | 4 | 300 |
| 4 | 4 | **500 (veilig)** |
| 5 | 5 | 1.000 |
| 6 | 5 | 2.000 |
| 7 | 6 | 3.000 |
| 8 | 6 | **5.000 (veilig)** |
| 9 | 7 | 10.000 |
| 10 | 7 | 20.000 |
| 11 | 8 | 30.000 |
| 12 | 8 | **50.000** |
| Eindtoets | | **+50.000 en een diploma** |

Na elke goede vraag kies je: **stoppen** met je punten, of **doorgaan**. Heb je het fout, dan val je terug naar de laatste veilige stap: 0, 500 of 5.000 punten.

### De eindtoets

Na twaalf goede vragen brengt Toos een envelop: één laatste, heel moeilijke vraag. Je mag er geen hulp bij gebruiken, en de klok tikt (90 seconden). Er is ook een rustige stand zonder klok.

Goed betekent 50.000 punten extra en een **diploma** met je naam en de datum. Fout betekent dat je je 50.000 punten houdt, maar je diploma nog niet hebt. De eindtoets is dus een bonus, en je kunt niets verliezen.

### Fout of gestopt?

Dan krijg je een **getuigschrift**: een vel papier met een stempel. Daarop staat in welke groep je bent blijven steken, met een knipoog. Bijvoorbeeld:

> *"Ruben heeft groep 5 met vlag en wimpel gehaald. Bij topografie van groep 6 ging het mis. Advies van de meester: terug naar groep 6, en de Waddeneilanden nog eens oefenen."*

Het is altijd vriendelijk en nooit gemeen. Daarna zie je de vraag nog een keer met het goede antwoord en een korte uitleg: **"Wist je dat?"**

## 6. De feestshow (2 tot 4 spelers, op één scherm)

### Spelers

Elke speler kiest:

- **een poppetje**: acht schoolspullen met een gezichtje, namelijk een gum, een liniaal, een globe, een etui, een broodtrommel, een schoolbel, een krijtje en een geodriehoek;
- **een kleur**: rood, blauw, groen of geel, met een vorm erbij (zie de studio);
- **een buzzergeluid**: een toeter, een fietsbel, een kip, een koekoek, een fluitje, een bekken of een kazoo.

### De bediening

- **Op een computer**: elke speler heeft een eigen groepje toetsen, ver uit elkaar, en die staan de hele tijd in beeld. Je kunt ze zelf veranderen.
  - Speler 1: antwoorden **1 2 3 4**, buzzer **Q**
  - Speler 2: antwoorden **7 8 9 0**, buzzer **U**
  - Speler 3: antwoorden **Z X C V**, buzzer **linker Shift**
  - Speler 4: antwoorden **← ↑ → ↓**, buzzer **Enter**
- **Op een tablet**: elke speler heeft een hoek van het scherm, met een grote ronde buzzer en vier antwoordknoppen, gedraaid naar de speler toe. De vraag staat in het midden. Liggend en staand werkt het, en iedereen kan tegelijk tikken.
- **Op een telefoon**: met z'n tweeën, elk een helft van het scherm.
- **Gamepads (extra)**: zitten er spelcontrollers aan je computer, dan kunnen die ook als buzzer werken. Dat kan zonder scripts van buiten. Wil je dat?

### De rondes

Elke ronde heeft een eigen intro van de presentator, met een eigen tune. Bij het begin kies je **kort** (3 rondes en de finale), **normaal** (5) of **lang** (alle 7).

1. **De vingerronde.** Iedereen antwoordt zo snel als hij kan. Wie het eerst goed heeft, krijgt 500 punten, de tweede 300, de derde 200 en de vierde 100. Fout is 0.
2. **Alleen jij!** Iedereen antwoordt, zonder haast. Hoe minder spelers het goed hebben, hoe meer punten: alleen jij goed is 1.000, met z'n tweeën 500 elk, met z'n drieën 300, en met z'n vieren 150.
3. **Puntenroof.** Wie het eerst goed heeft, mag 300 punten afpakken van een andere speler, en kiest zelf van wie.
4. **De tikkende wekker.** Een wekker gaat rond. Hij ligt steeds bij één speler. Heeft die het goed, dan gaat de wekker naar de volgende speler. Wie hem heeft als hij afgaat (op een onbekend moment, na 40 tot 70 seconden), verliest 500 punten. Goede antwoorden van de anderen zijn 200 punten.
5. **Nablijven!** Goed is 300 punten. Fout betekent: de volgende vraag sta je op de gang en doe je niet mee.
6. **Alles of niets.** Je ziet eerst alleen het vak en de groep. Dan zet iedereen in het geheim in: 100, 250, 500 of alles. Goed betekent dat je je inzet wint, en fout dat je hem kwijt bent.
7. **De finale: het laatste uur.** De punten van de leider tikken langzaam weg, zoals de klok naar de schoolbel toe. Goede antwoorden geven punten. Wie de leider inhaalt, wordt de nieuwe leider, en dan lopen zíjn punten weg. Als de bel gaat, wint wie voor staat.

### Na afloop

Een **podium** met de winnaar in het midden, confetti, applaus, en een grappige prijs. Bijvoorbeeld:

- een gouden gum;
- een jaar lang gratis plakband;
- één strafregel minder;
- een ezelsoor van echt goud.

De nummers 2 tot en met 4 krijgen ook iets: een troostsnoepje, of een briefje voor hun ouders.

### Later: telefoons als buzzers (nog niet bouwen)

Iedere speler zou zijn eigen telefoon als buzzer kunnen gebruiken. Dat werkt met de live verbinding van het koppelen (`rommellive`). Zo zou het gaan:

- Het grote scherm vraagt de scoreserver om een **speelkamer**: een nieuwe route, bijvoorbeeld `/quiz/kamer`, zonder account. De kamer krijgt een code van 4 letters en een QR-code. Het gedeelde blok kan al QR-codes tekenen.
- Telefoons openen `groep8.html#buzzer=CODE` en zien alleen een grote buzzer en vier knoppen.
- Berichten: `buzz`, `antwoord` en `klaar` van de telefoon, en `vraag`, `stand` en `ronde` van het grote scherm. Ze zijn klein, en het gaat ruim binnen de grenzen van de deurbel: 12 pagina's per kamer, 120 berichten per minuut, en een seintje deed er in de test 43 ms over.
- De speelkamers zijn een nieuw soort kamer. De deurbel moet daarvoor misschien ook een klein beetje veranderen. Dat zoek ik pas uit als je dit wilt.

## 7. Elke dag een show

- **De show van de dag**: elke dag dezelfde twaalf vragen en dezelfde eindtoets voor iedereen. Om middernacht in Nederland (Nederlandse tijd, zoals bij Rommelgroepjes) komt er een nieuwe. Alleen je eerste poging telt. Stop je halverwege, dan ga je later verder waar je was.
- **Geen spieken**: de vragen staan versleuteld per dag in een apart bestand, net als bij Rommelgroepjes.
  - De versleuteling is AES-GCM, met een sleutel via PBKDF2 (100.000 rondes) uit `rommelquiz:<dag>:<datum>`.
  - Wat er nog moet komen, kun je niet lezen in de broncode, en ook niet doorzoeken.
  - Wie de klok van zijn telefoon verzet, kan wel spieken. Dat kan bij een pagina zonder server niet anders, en is bij Rommelgroepjes ook zo.
- **Je resultaat delen** als een rijtje plaatjes, zonder de vragen te verraden. Bijvoorbeeld:

  ```
  Terug naar groep 8 · 14 december
  3 🟩🟩  4 🟩🟨  5 🟩🟩  6 🟩🟥
  Teruggezet naar groep 6 · 500 punten
  ```

  🟩 betekent goed, 🟨 goed met hulp, 🟥 fout, ⬜ niet gespeeld (gestopt) en 🎓 de eindtoets gehaald.
- **Je rapport** (de statistieken): een echt schoolrapport met een cijfer per vak, uitgerekend uit al je antwoorden, en een opmerking van de presentator ("Topografie: een 4. Hans maakt zich zorgen."). Daarbij staat per groep hoe ver je komt, je beste show, en je reeks.
- **Je reeks**: hoeveel dagen op rij je de show van de dag speelde.
- **Het archief**: shows van eerdere dagen naspelen. Die tellen niet mee.
- **Vrij spelen**: kies een vak (of alle) en een groep (of oplopend), en speel twaalf vragen. Dit telt niet voor het scorebord.

**Voorstel**: zet de quiz ook bij **Puzzels van vandaag** bovenaan de homepage, als vijfde kaart (een regel in `DAGSPEL`). Wil je dat?

**Voorstel**: "Je haalde meer punten dan 64% van de spelers vandaag", zoals bij de woordspellen en Op Gevoel. Dat kan alleen met een kleine extra route in de scoreserver, zonder naam en zonder apparaatnummer. Wil je dat?

## 8. De vragen

### Hoeveel

| Soort | Hoeveel | Waarvoor |
|---|---|---|
| Dagvragen | 24 per vak per groep: 8 × 6 × 24 = **1.152** | De show van de dag: 12 per dag, dus 96 dagen. Na een dag mogen ze ook mee in vrij spelen. |
| Vrije vragen | 12 per vak per groep = **576** | Vrij spelen en de feestshow, vanaf de eerste dag. |
| Eindtoetsvragen | **100** | Eén per dag. |
| Feestvragen | **90**: 30 voor Sinterklaas, 30 voor de kerst, 30 voor oud en nieuw | Zie hieronder. |
| **Samen** | **ongeveer 1.900** | Er vallen er bij het nakijken altijd een paar af. Er blijven er zeker meer dan 1.500 over. |

Na 96 dagen moet ik dagvragen bijmaken. Lukt dat niet op tijd, dan begint de show van de dag weer bij dag 1, net als bij Rommelgroepjes.

### Hoe ik ze maak

1. **Een stijlgids per vak en per groep**, met wat je in die groep leert (de kerndoelen, de leerlijnen van SLO en de canon van Nederland) en een lijst met **valkuilen**: dingen die volwassenen vergeten zijn of verkeerd denken te weten. Bijvoorbeeld de hoofdstad van Flevoland, de tussen-n, "word jij", de volgorde van bewerkingen, en wie er voorrang heeft op een zebrapad.
2. **Makers**: per vak een eigen maker, en elke vraag krijgt de velden `vak`, `groep`, `moeilijkheid` (1 tot 3), `vraag`, `goed`, `fout` (drie), `wist` ("Wist je dat?"), `bron` (de link en wat daar staat) en eventueel een `plaatje` (bijvoorbeeld een verkeersbord of een kaartje, door mij getekend).
3. **Regels voor een goede vraag**:
   - verrassend moeilijk, maar eerlijk;
   - geen strikvragen die alleen op een woordgrap draaien;
   - de foute antwoorden zijn geloofwaardig, maar zeker fout;
   - geen "alle antwoorden zijn goed" en geen "geen van deze";
   - niets wat snel verandert: geen ministers, inwonertallen of records. Hangt iets van een jaar af, dan staat het jaar in de vraag;
   - niets kwetsends, geen politiek en geen nare onderwerpen.
4. **Controle met code**, bij elke vraag:
   - precies vier verschillende antwoorden, waarvan één goed;
   - een "Wist je dat?" en een bron;
   - niet te lang, zodat het op een telefoon van 360 punten breed past;
   - geen dubbele vragen, ook niet bijna-dubbel;
   - elk woord gecontroleerd met de woordenlijst van **OpenTaal**, dezelfde bron als Rommelwoord. Wat er niet in staat, kijk ik met de hand na in de Woordenlijst (het Groene Boekje);
   - woorden die op iets tijdgevoeligs wijzen worden gemarkeerd, zoals "nu", "tegenwoordig", "grootste", "inwoners" en "minister".
5. **Twee keer nakijken, in aparte rondes en door andere agents dan de makers**:
   - **de blinde oplosser** krijgt de vraag en de vier antwoorden, maar niet het goede antwoord. Kiest hij iets anders, of twijfelt hij tussen twee, dan valt de vraag op;
   - **de feitencontroleur** opent de bron en kijkt of het goede antwoord klopt, of de foute antwoorden echt fout zijn, of het "Wist je dat?" klopt, en of de spelling goed is.
6. Vragen met twijfel verbeter ik, of gooi ik weg. Daarna gaan ze nog één keer door de controle met code.
7. **Het schema**: welke vraag op welke dag komt, met de vakken goed verspreid. Nooit twee keer hetzelfde vak in één rij, en hooguit twee keer hetzelfde vak op een dag. Daarna wordt alles versleuteld.

**Wat het kost**: dit is het grootste stuk van het werk. Met makers, blinde oplossers en controleurs zijn het ongeveer 100 agent-rondes, die veel tegelijk lopen. Daarvoor vraag ik je toestemming (zie het einde).

### De feestdagen

De vragen voor Sinterklaas, de kerst en oud en nieuw doen mee in de periode van de feestkalender (`feestdagen.json`, via `Scorebord.feest`):

- in **vrij spelen en de feestshow** zolang het feest is;
- in **de show van de dag** staat in die periode elke dag één feestvraag. Die is vast ingepland op de data van de feestkalender, zodat iedereen dezelfde krijgt.

Komt de quiz pas na 5 december online, dan is Sinterklaas dit jaar al voorbij. Dan doen de kerst en oud en nieuw wel mee.

### Antwoorden in de werkplaats

**Voorstel**: in de werkplaats bij Spellen, 🔤 Antwoorden, de show van vandaag erbij, met het goede antwoord en de bron. Dat werkt zoals bij de woordspellen. Zo kun je meteen kijken als iemand via de ideeënbox zegt dat een antwoord niet klopt.

## 9. De studio

- **Een tv-studio van rond 2003**: een glimmende vloer met de lampen erin weerspiegeld, neonbuizen in de kleuren van de vakken, draaiende lampen die over het publiek gaan, een groot scherm met de vraag, een podium met de buzzers, en de tribune.
- **Licht en donker**: in licht is het een zaterdagmiddagshow (een lichte studio met pastelneon), in donker een zaterdagavondshow (een paarse studio met fel neon). De keuze volgt de homepage.
- **Veel beweging**:
  - de vraag vliegt in beeld en de antwoorden klappen één voor één open;
  - een buzzer licht op;
  - de punten rollen op op de ladder;
  - bij een goed antwoord een flits en confetti;
  - bij een fout zakt de ladder met een "woeiiing";
  - de presentator gebaart en het publiek staat op.
- **Eigen tunes en geluiden** (Web Audio, geen bestanden):
  - een tune voor de show en voor elke ronde;
  - een tikkende klok, de buzzers en de schoolbel;
  - een applaus dat klinkt als echte handen (zoals in het Coulissenkoor);
  - "oooh" van het publiek, een fanfare en een drumroffel voor de eindtoets.
- **Kleurenblind**: elk antwoord heeft een kleur, een letter én een vorm.
  - **A** ▲ rood
  - **B** ● blauw
  - **C** ■ geel
  - **D** ★ groen
- **3D in de stijl van een PlayStation 2** (keuze van Ruben, 3 december 2026: zoals de Rommelgracht, maar simpeler, ook qua licht): de studio is een klaslokaal op een tv-podium, met three.js r128 (cdnjs, met SRI, net als de Rommelgracht).
  - Het lokaal: een geblokte vloer, een groot krijtbord met de vraag en het bord van vakken en groepen, een lettertjesstrook, posters, een klok met de echte tijd, ramen (dag of nacht), een kapstok, een globe en een plant; daarboven neonbuizen, truss met lampen en tv-camera's.
  - De mensen: Hans, Toos en de zes kinderen zijn poppetjes van eenvoudige vormen (een rond hoofd, een lijf, armen en benen), met eigen haar en kleren. Ze gebaren, juichen en schudden hun hoofd. Het publiek op de tribune is één laag (instancing) die klapt en opstaat.
  - Simpel licht: een hemellicht en één zon, geen schaduwen, matte kleuren (Lambert) en kleine plaatjes. Zes lichtbundels die over het publiek gaan.
  - Cameraposities per moment (het hele lokaal, de vraag, het bord, Hans, de klas, het publiek, Toos, de eindtoets), die schuiven zodat alles naast het paneel met de knoppen past.
- **Soepel en zuinig**:
  - stukken met dezelfde kleur zijn samengevoegd: 90 tot 260 tekenopdrachten en zo'n 30.000 driehoeken per beeld;
  - er wordt alleen getekend als er iets beweegt, niets in een verborgen tabblad;
  - zonder WebGL staat er een gewone 2D-versie (alles werkt dan nog).
- **Minder beweging** (`prefers-reduced-motion`): geen draaiende lampen, geen vliegende vragen en geen confetti. Wel zie je meteen of het goed of fout is.
- **Overal te spelen**:
  - met muis, aanraken en toetsenbord (1 tot 4, of A tot D, en Enter);
  - liggend en staand, van 360 punten breed tot een groot scherm;
  - een schermlezer leest de vraag, de antwoorden en wat de presentator zegt (aria-live).

## 10. Techniek en de site

- **Bestanden**:
  - de pagina (de naam die je kiest);
  - `rommelquiz-dag.js`: de dagvragen, versleuteld per dag;
  - `rommelquiz-vragen.js`: de vrije vragen en de feestvragen, ingepakt zodat je ze niet per ongeluk leest.

  De pagina haalt ze pas op als ze nodig zijn. Er zijn geen scripts van buiten, en het veiligheidsbeleid is net als bij de andere spellen (met `wss://rommellive.rubendm.workers.dev`).
- **De pagina is de bron**: de motor (alle regels, de ladder, de hulpmiddelen, de klasgenoot, de rondes, de dag en de opslag) staat tussen `// ==== MOTOR begin` en `// ==== MOTOR eind`, zonder pagina, zodat ik hem in Node kan testen.
- **De gedeelde blokken**: het scorebord-script en de grapjes neem ik letterlijk over. `rommelquiz-v1` komt in `SLEUTELS` in alle pagina's tegelijk, en in `homepage-onderdelen.js`, met het script uit CLAUDE.md. Het blok krijgt `BV = 18`.
- **De opslag** `rommelquiz-v1` blijft klein, ongeveer 10 kB na een jaar elke dag spelen:

  ```
  { v: 1,
    d: { "<dag>": "<uitslag>" },        // per dag: punten, waar je stopte, per vraag goed/fout/hulp
    st: { "<vak>": [goed, gespeeld] },  // per vak, voor je rapport
    sg: { "<groep>": [goed, gespeeld] },// per groep
    bezig: { ... },                     // een show die nog loopt (al beantwoord, hulpmiddelen, stand)
    vrij: { n, best }, feest: { n },    // vrij spelen en de feestshow
    klas: "noor", inst: { ... },        // laatst gekozen klasgenoot, geluid, stem
    voortgangTotaal: 96 }               // het aantal dagen dat er nu is
  ```

  Per apparaat, bewust niet in `SLEUTELS`: `rommelquiz-apparaat` (de toetsen van de feestshow en de kwaliteit).
- **Een antwoord wordt bewaard vóórdat je ziet of het goed is.** Herladen helpt dus niet om een vraag over te doen.
- **De REGELS voor het koppelen**, in het gedeelde blok én in de scoreserver:
  - `d`: per dag telt de eerste uitslag;
  - `st` en `sg`: de tellers worden opgeteld;
  - `bezig`: lopend;
  - `vrij.n` en `feest.n`: tellers;
  - `vrij.best`: de hoogste;
  - `klas` en `inst`: de laatste keuze;
  - MAAT: dagen gespeeld, punten samen, aantal goed.

  Er zitten geen munten of spullen in, dus samenvoegen kan veilig.
- **Het scorebord**: spel `quiz`. De score is **alle punten van de shows van de dag samen**, en het extra getal is je **langste reeks**. Zo telt elke dag mee.
  - Het hoogst haalbare is 100.000 punten per dag: 50.000 voor twaalf vragen en 50.000 voor de eindtoets.
  - Als grens stel ik 1.000.000.000 voor: dat is 27 jaar lang elke dag alles goed.
  - Daarnaast kan er een weekbord komen, zoals bij het casino en Rommelkroon (de punten van deze week, hooguit 700.000). Wil je dat?
- **De scoreserver**: ik bouw verder op de versie die nu in Cloudflare draait (volgens CLAUDE.md **2026-11-15**). Ik lever hem als volledig bestand aan, met:
  - `quiz` in `SPELLEN`;
  - de REGELS voor `rommelquiz-v1`;
  - `TIJD_SPEL` voor de tijdmachine;
  - `BLOK_NU = 18`;
  - `/status` met `"quiz":1`;
  - eventueel de route voor "beter dan x%".

  **De pagina gaat pas online als die scoreserver in Cloudflare staat.** Daarvoor heb ik het bestand nodig dat nu echt in Cloudflare staat.
- **De homepage**:
  - een icoon `quiz` (een rode buzzer met een afstudeerhoedje);
  - een onderschrift, bijvoorbeeld "Weet jij het nog van school?";
  - een voortgang, bijvoorbeeld "Rapport: een 7,4 · reeks van 5 dagen";

  allemaal in `homepage-onderdelen.js`. Je zet het spel zelf op de homepage met de werkplaats.
- **De reclame**: een eigen advertentie in `banners.js` (een studio met een buzzer die oplicht) en teksten in `banners.json`, zoals:
  - "Hoofdstad van Flevoland? Nee, niet Almere."
  - "Spiek gerust bij je klasgenoot. Hij weet het ook niet altijd."
  - "Elke dag twaalf vragen. Groep 3 lukt vast."
  - "Je kunt altijd terug naar groep 4."
- **Verder**:
  - de werkplaats: `SPELINFO`, `KAN`, het icoon, en eventueel de antwoorden;
  - `privacy.html`;
  - een notitie in CLAUDE.md.

## 11. In welke volgorde ik bouw

1. **Dit plan**: jij keurt het goed of past het aan.
2. **De proefversie**: de studio, de presentator, de klas en de schoolshow met de 32 voorbeeldvragen hieronder (een show pakt er steeds 2 per groep uit, plus de eindtoets).
   - Nog zonder scorebord, zonder show van de dag en zonder koppelen. De gedeelde blokken staan er ongewijzigd in, en de opslag is alleen op het apparaat (`rommelquiz-proef`).
   - Ik zet hem op het echte adres, maar nog niet op de homepage, net als eerst bij de Rommelgracht. Zo kun je hem spelen op je telefoon en je laptop.
3. **Daarna** de feestshow, de hele vragenbank (met jouw toestemming voor de agents), de show van de dag, het scorebord, de scoreserver en de rest van de site.
4. **Testen**:
   - met code: elke vraag, geen dubbele, de dag voor iedereen gelijk en wisselend om middernacht in Nederland, niets van de toekomst leesbaar, de hulpmiddelen en de ladder, bewaren en laden, en de REGELS met twee apparaten;
   - in een echte browser: op telefoon-, tablet- en computerformaat, in licht en donker, met 2 tot 4 spelers op één scherm, zonder fouten of overtredingen van het veiligheidsbeleid.
5. **Committen en pushen**: eerst laat ik je zien wat erin gaat.

---

## 12. Dertig voorbeeldvragen (plus twee extra)

Vijf per groep, en alle acht vakken komen erin voor. Het goede antwoord staat vetgedrukt met ✅. In het spel staan de antwoorden in een vaste, geschudde volgorde, en de bron is niet te zien.

Gecontroleerd op 3 december 2026. De links naar de bronnen staan onderaan.

### Groep 3

**1. Rekenen · groep 3**
Je telt alle stippen op een gewone dobbelsteen bij elkaar op. Hoeveel zijn het er samen?
A 18 · **B 21 ✅** · C 24 · D 36
*Wist je dat?* De stippen aan de overkant van elkaar tellen altijd samen 7: de 1 zit tegenover de 6, de 2 tegenover de 5 en de 3 tegenover de 4. Drie keer 7 is 21.
Bron: nagerekend (1 + 2 + 3 + 4 + 5 + 6 = 21); de overkant samen 7: [1].

**2. Taal en spelling · groep 3**
In hoeveel stukjes (lettergrepen) hak je het woord *appeltaart*?
A 2 · **B 3 ✅** · C 4 · D 5
*Wist je dat?* In groep 3 klap je de stukjes: ap-pel-taart. Zo zie je ook waar je een woord mag afbreken aan het eind van een regel.
Bron: Woordenlijst, afbreking ap·pel·taart [2].

**3. Natuur en techniek · groep 3**
Hoeveel poten heeft een spin?
A 6 · **B 8 ✅** · C 10 · D 12
*Wist je dat?* Een spin is geen insect. Insecten, zoals een mier of een vlieg, hebben zes poten. Een spin hoort bij de spinachtigen, net als een teek.
Bron: [3].

**4. Engels · groep 3**
Welk getal is *twelve*?
A 2 · B 11 · **C 12 ✅** · D 20
*Wist je dat?* Vanaf dertien krijgen de Engelse getallen er "-teen" achter: thirteen, fourteen, fifteen. Daarom heet een tiener in het Engels een *teenager*.
Bron: Cambridge Dictionary, *twelve* en *teenager* [4].

**5. Verkeer · groep 3**
Je wilt bij een zebrapad oversteken. Hoe kijk je, voordat je de weg op gaat?
A Rechts, links en nog een keer rechts · **B Links, rechts en nog een keer links ✅** · C Alleen naar links · D Recht vooruit, naar de overkant
*Wist je dat?* Je kijkt twee keer naar links, omdat het verkeer op de helft van de weg die het dichtst bij je is, van links komt. Ook op een zebrapad wacht je tot de auto's echt stoppen.
Bron: VVN, *Handleiding Veilig Oversteken* en de kinderfolder (stoeprand; links, rechts, links) [5].

### Groep 4

**6. Topografie · groep 4**
Je kijkt op een kaart met het noorden bovenaan. Waar ligt het oosten?
A Links · **B Rechts ✅** · C Onderaan · D Bovenaan
*Wist je dat?* Met de klok mee heb je noord, oost, zuid en west. Een ezelsbruggetje: **N**ooit **O**pstaan **Z**onder **W**ekker.
Bron: KNMI, windroos [6]; het ezelsbruggetje uit *Het hemelboek* [7].

**7. Taal en spelling · groep 4**
Welk woord komt het eerst in het woordenboek?
A aap · B aardbei · **C aal ✅** · D aas
*Wist je dat?* Zijn de eerste letters gelijk, dan kijk je naar de tweede letter, en daarna naar de derde: aal, aap, aardbei, aas.
Bron: nagekeken (alfabetische volgorde).

**8. Verkeer · groep 4**
Op de weg vóór een kruispunt staan witte driehoeken: haaientanden. Wat betekenen ze?
A Dat je altijd moet stoppen, ook als er niemand aankomt · **B Dat je voorrang moet geven aan het verkeer op de weg die je kruist ✅** · C Dat jij voorrang hebt · D Dat je daar niet mag parkeren
*Wist je dat?* Bij haaientanden hoef je alleen te stoppen als er verkeer aankomt. Bij een stopbord moet je wél altijd helemaal stilstaan.
Bron: RVV 1990, artikel 80 en bijlage 1 (borden B6 en B7) [8]; ANWB, *Voorrang* [9].

**9. Geschiedenis · groep 4**
Waar schreven kinderen rond 1900 in de klas vaak op?
**A Op een lei, met een griffel ✅** · B Op een whiteboard, met een stift · C In een schrift, met een balpen · D Op een rol papyrus, met een ganzenveer
*Wist je dat?* Een lei is een plankje van leisteen. Met een nat sponsje veegde je hem schoon, zodat je hem steeds opnieuw kon gebruiken. Papier was toen nog duur.
Bron: Onderwijsmuseum [10]; *Van wastafeltje tot tablet. De canon van het onderwijs* [11]. (De balpen bestaat pas sinds 1938.)

**10. Muziek en kunst · groep 4**
Hoeveel snaren heeft een gewone gitaar?
A 4 · B 5 · **C 6 ✅** · D 8
*Wist je dat?* Een basgitaar heeft er meestal vier. Die snaren zijn dikker, en klinken daardoor lager.
Bron: [12].

### Groep 5

**11. Taal en spelling · groep 5**
Welke zin is goed geschreven?
A We gaan op Maandag 3 Maart naar de dierentuin. · **B We gaan op maandag 3 maart naar de dierentuin. ✅** · C We gaan op maandag 3 Maart naar de dierentuin. · D We gaan op Maandag 3 maart naar de dierentuin.
*Wist je dat?* In het Nederlands krijgen de dagen en de maanden een kleine letter. In het Engels juist niet: daar schrijf je *Monday* en *March*.
Bron: Leidraad bij de Woordenlijst, hoofdletters [2].

**12. Topografie · groep 5**
Wat is de hoofdstad van de provincie Flevoland?
A Almere · **B Lelystad ✅** · C Emmeloord · D Dronten
*Wist je dat?* Almere is veel groter, maar Lelystad is de hoofdstad. De stad is genoemd naar Cornelis Lely, die het plan maakte voor de Afsluitdijk en het droogleggen van de Zuiderzee.
Bron: [13].

**13. Geschiedenis · groep 5**
Wie bouwden de hunebedden in Drenthe?
A De Romeinen · B De Vikingen · **C Boeren van de trechterbekercultuur ✅** · D De Bataven
*Wist je dat?* De hunebedden zijn ruim 5000 jaar oud, en daarmee ouder dan de piramides van Gizeh. Het zijn graven: onder de grote stenen werden doden begraven.
Bron: Canon van Nederland, venster *Hunebedden* [14]; Bakker, *Palaeohistoria* (trechterbekercultuur ca. 3400–2850 v.Chr.) [15].

**14. Natuur en techniek · groep 5**
Wat is een vleermuis?
A Een vogel · B Een knaagdier, net als een muis · **C Een zoogdier ✅** · D Een insect
*Wist je dat?* Vleermuizen zijn de enige zoogdieren die echt kunnen vliegen. Met muizen zijn ze geen familie, ondanks hun naam. De jongen drinken melk bij hun moeder, zoals bij alle zoogdieren.
Bron: Zoogdiervereniging [16]; [17].

**15. Verkeer · groep 5** (met een tekening van het bord)
Wat betekent een rond blauw bord met een witte fiets erop?
A Hier is een fietsenstalling · B Hier mogen geen fietsen komen · **C Een fietspad: fietsers moeten hier fietsen ✅** · D Een fietsroute, maar je mag ook ergens anders fietsen
*Wist je dat?* Ronde blauwe borden zeggen wat je móét doen. Ronde borden met een rode rand zeggen wat níét mag.
Bron: RVV 1990, bijlage 1, bord G11 *Verplicht fietspad* [8]; VVN, *Verkeersborden* [18].

### Groep 6

**16. Rekenen · groep 6**
Een rechthoek is 5 cm lang en 3 cm breed. Hoe groot is de omtrek?
A 8 cm · B 15 cm · **C 16 cm ✅** · D 30 cm
*Wist je dat?* De omtrek is de lengte van de hele rand: 5 + 3 + 5 + 3. De oppervlakte is iets anders: 5 × 3 = 15 vierkante centimeter.
Bron: nagerekend.

**17. Topografie · groep 6**
Welk Waddeneiland ligt tussen Vlieland en Ameland?
A Texel · **B Terschelling ✅** · C Schiermonnikoog · D Rottumeroog
*Wist je dat?* Van west naar oost: Texel, Vlieland, Terschelling, Ameland en Schiermonnikoog. Verder naar het oosten liggen nog kleine eilandjes waar niemand woont, zoals Rottumeroog.
Bron: [19].

**18. Geschiedenis · groep 6**
In welke stad werd Willem van Oranje in 1584 doodgeschoten?
A Den Haag · B Breda · **C Delft ✅** · D Leiden
*Wist je dat?* Het gebeurde in het Prinsenhof in Delft. In de muur bij de trap zie je de kogelgaten nog steeds.
Bron: Canon van Nederland, venster *Willem van Oranje* [14]; Museum Prinsenhof Delft [20].

**19. Natuur en techniek · groep 6**
Een plant maakt zijn eigen voedsel: suiker. Waar maakt hij dat van?
A Van aarde, die hij met zijn wortels opzuigt · **B Van water en koolstofdioxide, met de energie van zonlicht ✅** · C Van regenwater en mest · D Van zuurstof en stikstof uit de lucht
*Wist je dat?* Dat heet fotosynthese. Het meeste hout van een boom is dus gemaakt van koolstofdioxide uit de lucht, en niet van aarde. Met zijn wortels haalt een plant vooral water en een beetje mineralen.
Bron: [21].

**20. Engels · groep 6**
Hoe schrijf je *woensdag* in het Engels?
A Wensday · **B Wednesday ✅** · C Wendsday · D Wedensday
*Wist je dat?* *Wednesday* komt van "Woden's day": de dag van de god Wodan. Ons woord woensdag komt van dezelfde god.
Bron: Etymonline [22]; Etymologiebank, *woensdag* [23].

### Groep 7

**21. Rekenen · groep 7**
Hoeveel is 6 + 4 × 3?
A 13 · **B 18 ✅** · C 24 · D 30
*Wist je dat?* Keer gaat voor plus. Het ezelsbruggetje is "Meneer Van Dale Wacht Op Antwoord". Maar let op: keer en delen zijn even sterk, net als plus en min. Dan reken je gewoon van links naar rechts.
Bron: nagerekend; [24].

**22. Taal en spelling · groep 7**
Welke zin is goed gespeld?
A Wordt jij ook moe van al dat rekenen? · B Jij word ook moe van al dat rekenen. · C Word je broer ook moe van al dat rekenen? · **D Word jij ook moe van al dat rekenen? ✅**
*Wist je dat?* Staat *jij* of *je* achter het werkwoord, dan valt de t weg: "word jij". Maar in "Wordt je broer moe?" is *je broer* het onderwerp (hij), en dan blijft de t staan.
Bron: Taaladvies van de Vlaamse overheid, *worden (vervoegen)* [25]; Onze Taal, *Persoonsvorm* [26].

**23. Topografie · groep 7**
Aan welke rivier ligt Arnhem?
A De Waal · B De Maas · C De IJssel · **D De Nederrijn ✅**
*Wist je dat?* Nijmegen ligt aan de Waal, Arnhem aan de Nederrijn. Vlak bij Arnhem splitst de IJssel zich af van de Nederrijn.
Bron: [27].

**24. Engels · groep 7**
Wat betekent het Engelse woord *actually*?
A Actueel · **B Eigenlijk ✅** · C Op dit moment · D Actief
*Wist je dat?* *Actually* lijkt op actueel, maar betekent iets anders. Zo'n woord heet een *false friend*: een valse vriend. Een andere is *brave*: dat betekent dapper, niet braaf.
Bron: Cambridge Dictionary, *actually* en *brave* [4].

**25. Muziek en kunst · groep 7**
Welk instrument hoort NIET bij de koperblazers?
A Trompet · B Trombone · **C Saxofoon ✅** · D Hoorn
*Wist je dat?* Een saxofoon is van metaal, maar hij hoort bij de houtblazers, omdat je het geluid maakt met een rietje, net als bij een klarinet. Hij is rond 1840 uitgevonden door de Belg Adolphe Sax.
Bron: [28].

### Groep 8

**26. Rekenen · groep 8**
Een jas kost € 80. Hij wordt eerst 25% duurder, en daarna 25% goedkoper. Wat kost hij dan?
A € 70 · **B € 75 ✅** · C € 80 · D € 85
*Wist je dat?* Eerst kost hij € 100. Daarna gaat er 25% van € 100 af, en dat is € 25. Je rekent de tweede keer dus met een groter bedrag.
Bron: nagerekend.

**27. Taal en spelling · groep 8**
Welk woord is goed gespeld?
A pannekoek · B kippesoep · **C zonnebloem ✅** · D ruggegraat
*Wist je dat?* Je schrijft een tussen-n als het eerste deel een meervoud heeft op -en: pannenkoek, kippensoep, ruggengraat. Maar is er maar één van, zoals de zon, dan schrijf je geen n: zonnebloem, zonneschijn.
Bron: Woordenlijst (pannenkoek, kippensoep, ruggengraat, zonnebloem) [2]; *Tussen-n* (de uitzondering voor iets unieks) [29].

**28. Geschiedenis · groep 8**
In welk jaar kregen vrouwen in Nederland het recht om te stemmen?
A 1898 · **B 1919 ✅** · C 1945 · D 1956
*Wist je dat?* In 1917 mochten vrouwen al gekozen worden, maar pas in 1919 mochten ze ook stemmen. Suze Groeneweg werd in 1918 de eerste vrouw in de Tweede Kamer. Echt naar de stembus gingen vrouwen voor het eerst in 1922.
Bron: Canon van Nederland, venster *Aletta Jacobs* [14]; Parlement.com, *Vrouwenkiesrecht* [30].

**29. Verkeer · groep 8**
Je fietst over een zebrapad, zonder af te stappen. Moet een auto je dan voor laten gaan?
A Ja, op een zebrapad gaat iedereen voor · B Ja, als je je hand uitsteekt · **C Nee, alleen voetgangers moeten er voor gelaten worden ✅** · D Ja, als je op tijd belt
*Wist je dat?* Stap je af en loop je met je fiets aan de hand, dan geld je als voetganger. Dan moet de auto je wel voor laten gaan.
Bron: RVV 1990, artikel 49 lid 2 en artikel 2 lid 2 [8]; ANWB, *Voorrang en voetgangers* [31].

**30. Muziek en kunst · groep 8**
Speelt *De Nachtwacht* van Rembrandt zich 's nachts af?
A Ja, de schutters houden 's nachts de wacht · B Ja, het is een feest bij kaarslicht · **C Nee, het speelt overdag; het schilderij werd donker door oud vernis ✅** · D Nee, het is een schilderij van de zonsopgang
*Wist je dat?* De naam *De Nachtwacht* kreeg het schilderij pas veel later, toen het door vergeeld vernis zo donker was geworden dat mensen dachten dat het nacht was. Rembrandt maakte het in 1642.
Bron: Rijksmuseum [32]; NOS [33].

### Extra: een eindtoets en een feestvraag

**31. Eindtoets · rekenen**
Welke breuk is het grootst?
A 5/8 · B 3/5 · **C 2/3 ✅** · D 7/12
*Wist je dat?* Reken ze om naar kommagetallen: 5/8 = 0,625, 3/5 = 0,6, 2/3 ≈ 0,667 en 7/12 ≈ 0,583.
Bron: nagerekend.

**32. Feest (Sinterklaas) · groep 6**
In welke stad was de echte Sint-Nicolaas bisschop?
A Madrid · B Rome · C Bari · **D Myra ✅**
*Wist je dat?* Myra ligt in het huidige Turkije. Zijn botten liggen sinds 1087 in Bari, in Italië: zeelieden namen ze daarheen mee. Spanje komt alleen uit de liedjes en verhalen.
Bron: [34].

### De bronnen

1. Wikipedia, *Dobbelsteen*: https://nl.wikipedia.org/wiki/Dobbelsteen
2. Woordenlijst Nederlandse Taal (het Groene Boekje) en de Leidraad: https://woordenlijst.org
3. Wikipedia, *Spinachtigen*: https://nl.wikipedia.org/wiki/Spinachtigen
4. Cambridge Dictionary: https://dictionary.cambridge.org
5. VVN, *Handleiding Veilig Oversteken*: https://vvn.nl/files/media/files/Handleiding%20veilig%20oversteken.pdf en de VVN-folder: https://vvn.nl/files/media/files/PAW-VVN-folder%20Zomer.pdf
6. KNMI, windroos: https://cdn.knmi.nl/system/downloads/files/000/000/012/original/windroos.pdf
7. *Het hemelboek*, Gejaagd door de wind: https://rijketeksten.org/sites/default/files/fragments/Het%20hemelboek%20Gejaagd%20door%20de%20wind%2061-65.pdf
8. Reglement verkeersregels en verkeerstekens 1990 (RVV 1990): https://wetten.overheid.nl/BWBR0004825
9. ANWB, *Voorrang*: https://www.anwb.nl/verkeer/veiligheid/voorrang
10. Onderwijsmuseum, *School is van alle tijden*: https://www.onderwijsmuseum.nl/files/1506511028_school_is_van_alle_tijden_interactieve.pdf
11. *Van wastafeltje tot tablet. De canon van het onderwijs*: https://www.rijketeksten.org/sites/default/files/fragments/Van%20wastafeltje%20tot%20tablet_De%20canon%20van%20het%20onderwijs.pdf
12. Wikipedia, *Gitaar* en *Basgitaar*: https://nl.wikipedia.org/wiki/Gitaar
13. Wikipedia, *Lelystad*: https://nl.wikipedia.org/wiki/Lelystad
14. Canon van Nederland: https://www.canonvannederland.nl
15. Bakker, *A list of the extant and formerly present hunebedden in the Netherlands*, Palaeohistoria: https://rjh.ub.rug.nl/Palaeohistoria/article/view/24887
16. Zoogdiervereniging, vleermuizen: https://www.zoogdiervereniging.nl
17. Wikipedia, *Vleermuizen*: https://nl.wikipedia.org/wiki/Vleermuizen
18. VVN, *Verkeersborden*: https://examen.vvn.nl/sites/default/files/VVN_Verkeersborden.pdf
19. Wikipedia, *Waddeneilanden*: https://nl.wikipedia.org/wiki/Waddeneilanden
20. Museum Prinsenhof Delft: https://www.prinsenhof-delft.nl
21. Wikipedia, *Fotosynthese*: https://nl.wikipedia.org/wiki/Fotosynthese
22. Etymonline, *Wednesday*: https://www.etymonline.com/word/Wednesday
23. Etymologiebank, *woensdag*: https://etymologiebank.nl/trefwoord/woensdag
24. Wikipedia, *Volgorde van bewerkingen*: https://nl.wikipedia.org/wiki/Volgorde_van_bewerkingen
25. Taaladvies, *worden (vervoegen)*: https://www.vlaanderen.be/team-taaladvies/taaladviezen/worden-vervoegen
26. Onze Taal, *Persoonsvorm*: https://onzetaal.nl/taalloket/thematisch-taaladvies/persoonsvorm
27. Wikipedia, *Nederrijn*: https://nl.wikipedia.org/wiki/Nederrijn
28. Wikipedia, *Saxofoon*: https://nl.wikipedia.org/wiki/Saxofoon
29. Wikipedia, *Tussen-n*: https://nl.wikipedia.org/wiki/Tussen-n
30. Parlement.com, *Vrouwenkiesrecht*: https://www.parlement.com
31. ANWB, *Voorrang en voetgangers*: https://www.anwb.nl/verkeer/veiligheid/verkeersregels/voorrang-voetgangers
32. Rijksmuseum, *De Nachtwacht*: https://www.rijksmuseum.nl
33. NOS, *Vernis verwijderen mag, maar Nachtwacht wordt beslist niet overgeschilderd*: https://nos.nl/artikel/2255057-vernis-verwijderen-mag-maar-nachtwacht-wordt-beslist-niet-overgeschilderd
34. Wikipedia, *Nicolaas van Myra*: https://nl.wikipedia.org/wiki/Nicolaas_van_Myra

In de echte vragenbank krijgt elke vraag de exacte pagina als bron, met wat daar staat. Een paar bronnen hierboven zijn nog de algemene site (zoals de canon en het Rijksmuseum). Die maak ik in de proefversie precies.

---

## 13. Wat ik van je nodig heb

1. **De naam**: welke kies je? Mijn voorkeur is *Terug naar groep 8*.
2. **Hans Herzschlag**: mag hij de presentator zijn? Zo niet, dan wordt het Meester Krijt.
3. **De klas, de vakken en de rondes**: is dit goed, of wil je iets anders?
4. **De dertig vragen**: zijn ze te makkelijk, te moeilijk, of precies goed? Welke vind je het leukst, en welke niet?
5. **De proefversie** op het echte adres, maar nog niet op de homepage: is dat goed?
6. **Puzzels van vandaag**, "beter dan x%", een weekbord en gamepads: welke wil je?
7. **Later**: toestemming om voor de vragenbank veel agents tegelijk te laten werken (ongeveer 100 rondes), en het bestand van de scoreserver dat nu in Cloudflare draait.
