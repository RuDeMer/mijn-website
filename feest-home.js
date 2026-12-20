/* feest-home.js: het feestbord op de homepage (geladen door feest.js, alleen op de homepage).
   Het bord staat in section#feest (gemaakt door home_v6 in homepage-onderdelen.js, op de plek waar het casinobord stond), alleen in de
   feestperiodes uit feestdagen.json. Alles is eigen werk: de tekeningen, de gedichtjes en de geluidjes.
   Deel 1 (Sinterklaas): de intocht op zaterdag 14 november (de Stoomboot vaart binnen en legt aan; het intochtcadeautje),
   en van 14 november tot en met 4 december elke dag je schoen zetten (de volgende dag zit er een ingepakt cadeautje in, dat naar je
   stapel gaat). Pepernoten tussen de rommeltjes (RM.pepernoten in homepage-onderdelen.js).
   Deel 2 (pakjesavond, zaterdag 5 december vanaf 17:00): de cadeautjes een voor een uitpakken (uitpakVenster), met een gedichtje en een
   tekening per ding (SPUL, GEDICHT); voor wie alle schoendagen kwam als laatste de Gouden Mijter; daarna vaart de Stoomboot weer weg
   (afscheidVaart, per apparaat één keer vanzelf: rommelhoekje-feest-apparaat.weg). Na pakjesavond staat het bord er nog zolang er iets uit
   te pakken is (tot en met uitpakkenTot). Wat je uitpakte op de homepage (de chocoladeletter, het worteltje, de Gouden Mijter) komt als
   rommeltje in een eigen vakje van de rommelkast (spul, RM.feestRommels in homepage-onderdelen.js).
   Deel 3 (de kerst, vanaf 6 december): de kerstkalender met 19 deurtjes (elk alleen op zijn eigen dag; tekenKerst, deurKlik, deurVenster),
   een boom die met elk deurtje voller wordt (kerstScene, ORN), met alle deurtjes het bijzondere kerstcadeau (de gouden piek en het
   Sterrenrendier, kerstKado), en op de kerstdagen voor iedereen een cadeau onder de boom (de sneeuwbol). De kerstbal en de sneeuwbol
   worden rommeltjes in de rommelkast.
   Deel 4 (oud en nieuw, 31 december tot en met 6 januari; tekenOud): een plein met een oliebollenkraam en een schaal oliebollen om van te
   happen (hap), op oudjaar een zak oliebollen om mee te nemen (oudKado: het toetje voor Ruben de Duiker en de oliebollenkraam voor de
   Vlaaienbakker), van muntVan tot muntTot de nieuwjaarsmunt op tafel (met de vuurwerkfiches voor het casino; de munt rolt daarna als
   rommeltje over de homepage), vanaf 23:55 een klok die aftelt, om middernacht vuurwerk boven het plein (RommelFeest.vuurwerk) en
   "Gelukkig nieuwjaar!", en daarna de nieuwjaarsgroet.
   Versiering uit (per apparaat, rommelhoekje-feest-apparaat.uit): geen pepernoten, geen vallende sneeuw en niets dat beweegt; het bord blijft.
   Testhaak: window.RommelFeestHome. */
(function () {
  'use strict';
  if (window.RommelFeestHome) return;
  var F = null, sec = null, bord = null, minder = false, laatsteSig = '', laatsteFase = '';
  var esc = function (s) { return String(s).replace(/[&<>"]/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]; }); };
  var meer = function (n, een, veel) { return n + ' ' + (n === 1 ? een : veel); };
  var naam = function () { try { var s = JSON.parse(localStorage.getItem('rommelhoekje-speler') || 'null'); return s && s.naam ? String(s.naam) : ''; } catch (e) { return ''; } };

  // ================= wat je met de feestdagen kunt krijgen
  // Wat er in welk pakje zit, staat in feest.js (PAKJES, per schoendag). Hier: de naam, het spel (met de pagina, voor "Naar het spel"),
  // wat het is, het gedichtje en een eigen tekening (viewBox 0 0 120 120). Nieuwe dingen erbij; verander nooit een id.
  var SPUL = {
    intocht26: { naam: 'Stoombootvlaggetje 2026', wat: 'Verzamelstuk van de intocht', feest: 'Sinterklaas 2026', teken: function () { return plaat(vlaggetje(true)); } },
    'hp-chocoletter': { naam: 'Chocoladeletter', spel: 'je homepage', wat: 'Een rommeltje in je rommelkast', feest: 'Sinterklaas 2026', teken: function () { return plaat(icChocoletter()); } },
    'hp-worteltje': { naam: 'Marsepeinen worteltje', spel: 'je homepage', wat: 'Een rommeltje in je rommelkast', feest: 'Sinterklaas 2026', teken: function () { return plaat(icWortel()); } },
    'vb-letter': { naam: 'Chocoladeletter-vlaai', spel: 'de Vlaaienbakker', pagina: 'vlaaienbakker.html', wat: 'Een vlaaivorm in de Gildewinkel', feest: 'Sinterklaas 2026', teken: function () { return plaat(icLettervlaai()); } },
    'vb-speculaas': { naam: 'Speculaaskorst', spel: 'de Vlaaienbakker', pagina: 'vlaaienbakker.html', wat: 'Een korst in de Gildewinkel', feest: 'Sinterklaas 2026', teken: function () { return plaat(icSpeculaas()); } },
    'vb-schoorsteen': { naam: 'Schoorsteen op pakjesavond', spel: 'de Vlaaienbakker', pagina: 'vlaaienbakker.html', wat: 'Een decor in de Gildewinkel', feest: 'Sinterklaas 2026', teken: function () { return plaat(icSchouw()); } },
    'ck-stoomboot': { naam: 'Zie ginds komt de stoomboot', spel: 'het Coulissenkoor', pagina: 'coulissenkoor.html', wat: 'Een liedje voor het koor', feest: 'Sinterklaas 2026', teken: function () { return plaat(icLied('boot')); } },
    'ck-binnen': { naam: 'Sinterklaasje, kom maar binnen', spel: 'het Coulissenkoor', pagina: 'coulissenkoor.html', wat: 'Een liedje voor het koor', feest: 'Sinterklaas 2026', teken: function () { return plaat(icLied('deur')); } },
    'ck-wind': { naam: 'Hoor de wind waait door de bomen', spel: 'het Coulissenkoor', pagina: 'coulissenkoor.html', wat: 'Een liedje voor het koor', feest: 'Sinterklaas 2026', teken: function () { return plaat(icLied('boom')); } },
    'rk-pepernoot': { naam: 'Pepernootkruisje', spel: 'Kroonjacht', pagina: 'rommelkroon.html', wat: 'Een kruisje in de kast, voor altijd', feest: 'Sinterklaas 2026', teken: function () { return plaat(icKroonVak('pepernoot')); } },
    'rk-mijter': { naam: 'Mijterkroontje', spel: 'Kroonjacht', pagina: 'rommelkroon.html', wat: 'Een kroontje in de kast, voor altijd', feest: 'Sinterklaas 2026', teken: function () { return plaat(icKroonVak('mijter')); } },
    'rk-pepernotenregen': { naam: 'Pepernotenregen', spel: 'Kroonjacht', pagina: 'rommelkroon.html', wat: 'Een feestje in de kast, voor altijd', feest: 'Sinterklaas 2026', teken: function () { return plaat(icPepernotenregen()); } },
    'rb-pepernotenuil': { naam: 'Pepernotenuil', spel: 'Rommelbeesten', pagina: 'rommelbeesten.html', wat: 'Een feestkaart in je album', feest: 'Sinterklaas 2026', teken: function () { return plaat(icKaart('uil')); } },
    'rb-speculaasvos': { naam: 'Speculaasvos', spel: 'Rommelbeesten', pagina: 'rommelbeesten.html', wat: 'Een feestkaart in je album', feest: 'Sinterklaas 2026', teken: function () { return plaat(icKaart('vos')); } },
    'rb-marsepeinvarken': { naam: 'Marsepeinen Varkentje', spel: 'Rommelbeesten', pagina: 'rommelbeesten.html', wat: 'Een feestkaart in je album', feest: 'Sinterklaas 2026', teken: function () { return plaat(icKaart('varken')); } },
    'rc-pepernootfiches': { naam: 'Pepernootfiches', spel: 'Casino Rommelroyaal', pagina: 'rommelcasino.html', wat: 'Fiches in je kluisje', feest: 'Sinterklaas 2026', teken: function () { return plaat(icFiches()); } },
    'rc-pakjeskleed': { naam: 'Tafelkleed Pakjesavond', spel: 'Casino Rommelroyaal', pagina: 'rommelcasino.html', wat: 'Een tafelkleed in je kluisje', feest: 'Sinterklaas 2026', teken: function () { return plaat(icKleed()); } },
    'rp-pakjesrug': { naam: 'Kaartrug Pakjespapier', spel: 'Snuisterpoker', pagina: 'rommelpoker.html', wat: 'Een kaartrug bij de instellingen', feest: 'Sinterklaas 2026', teken: function () { return plaat(icKaartrug()); } },
    'rd-pepernotentaart': { naam: 'Pepernotentaartje', spel: 'Ruben de Duiker', pagina: 'rubendeduiker.html', wat: 'Een toetje voor het Rommelkombuis', feest: 'Sinterklaas 2026', teken: function () { return plaat(icTaartje()); } },
    'rd-letters': { naam: 'Chocoladeletters op de bar', spel: 'Ruben de Duiker', pagina: 'rubendeduiker.html', wat: 'Iets moois voor in het restaurant', feest: 'Sinterklaas 2026', teken: function () { return plaat(icLetters()); } },
    'rs-stoomboot': { naam: 'Borduurpatroon Stoomboot', spel: 'Kruisjeswerk', pagina: 'rommelsteek.html', wat: 'Een patroon in de groep Feest', feest: 'Sinterklaas 2026', teken: function () { return plaat(icRing('boot')); } },
    'rs-mijter': { naam: 'Borduurpatroon Mijter', spel: 'Kruisjeswerk', pagina: 'rommelsteek.html', wat: 'Een patroon in de groep Feest', feest: 'Sinterklaas 2026', teken: function () { return plaat(icRing('mijter')); } },
    mijter26: { naam: 'De Gouden Mijter', spel: 'je homepage en in Kroonjacht', knop: 'Kroonjacht', pagina: 'rommelkroon.html', wat: 'Voor wie elke dag zijn schoen zette', feest: 'Sinterklaas 2026', teken: function () { return plaat(icGoudmijter()); } },
    // ---------- kerst 2026: de deurtjes van de kerstkalender (feest.js, DEURTJES), het bijzondere kerstcadeau en het cadeau onder de boom
    'hp-kerstbal': { naam: 'Kerstbal', spel: 'je homepage', wat: 'Een rommeltje in je rommelkast', feest: 'Kerst 2026', van: 'Fijne kerst!', teken: function () { return plaat(icKerstbal()); } },
    'vb-kerstschort': { naam: 'Kerstschort', spel: 'de Vlaaienbakker', pagina: 'vlaaienbakker.html', wat: 'Een schort in de Gildewinkel', feest: 'Kerst 2026', van: 'Fijne kerst!', teken: function () { return plaat(icSchort()); } },
    'ck-tezamen': { naam: 'Komt allen tezamen', spel: 'het Coulissenkoor', pagina: 'coulissenkoor.html', wat: 'Een liedje voor het koor', feest: 'Kerst 2026', van: 'Fijne kerst!', teken: function () { return plaat(icLied('ster')); } },
    'rk-kerstbal': { naam: 'Kerstbalkroontje', spel: 'Kroonjacht', pagina: 'rommelkroon.html', wat: 'Een kroontje in de kast, voor altijd', feest: 'Kerst 2026', van: 'Fijne kerst!', teken: function () { return plaat(icKroonKerst('kerstbal')); } },
    'rb-kerstbalbeest': { naam: 'Kerstbalbeest', spel: 'Rommelbeesten', pagina: 'rommelbeesten.html', wat: 'Een feestkaart in je album', feest: 'Kerst 2026', van: 'Fijne kerst!', teken: function () { return plaat(icKaartKerst('bal')); } },
    'rc-kerstfiches': { naam: 'Kerstfiches', spel: 'Casino Rommelroyaal', pagina: 'rommelcasino.html', wat: 'Fiches in je kluisje', feest: 'Kerst 2026', van: 'Fijne kerst!', teken: function () { return plaat(icKerstfiches()); } },
    'rs-kerstster': { naam: 'Borduurpatroon Kerstster', spel: 'Kruisjeswerk', pagina: 'rommelsteek.html', wat: 'Een patroon in de groep Feest', feest: 'Kerst 2026', van: 'Fijne kerst!', teken: function () { return plaat(icRingKerst('ster')); } },
    'rd-kerstdiner': { naam: 'Kerstdiner', spel: 'Ruben de Duiker', pagina: 'rubendeduiker.html', wat: 'Een hoofdgerecht voor het Rommelkombuis', feest: 'Kerst 2026', van: 'Fijne kerst!', teken: function () { return plaat(icDiner()); } },
    'rp-sneeuwrug': { naam: 'Kaartrug Sneeuwvlokken', spel: 'Snuisterpoker', pagina: 'rommelpoker.html', wat: 'Een kaartrug bij de instellingen', feest: 'Kerst 2026', van: 'Fijne kerst!', teken: function () { return plaat(icSneeuwrug()); } },
    'hs-kerstboom': { naam: 'Kerstboom in de woonkamer', spel: 'Huis op stelten', pagina: 'huisopstelten.html', wat: 'Om te laten wiebelen, als je vrij speelt', feest: 'Kerst 2026', van: 'Fijne kerst!', teken: function () { return plaat(icHuisboom()); } },
    'vb-kerstmarkt': { naam: 'Kerstmarkt', spel: 'de Vlaaienbakker', pagina: 'vlaaienbakker.html', wat: 'Een decor in de Gildewinkel', feest: 'Kerst 2026', van: 'Fijne kerst!', teken: function () { return plaat(icKerstmarkt()); } },
    'ck-engelen': { naam: 'Hoor de engelen zingen', spel: 'het Coulissenkoor', pagina: 'coulissenkoor.html', wat: 'Een liedje voor het koor', feest: 'Kerst 2026', van: 'Fijne kerst!', teken: function () { return plaat(icLied('klok')); } },
    'rk-sneeuwvlok': { naam: 'Sneeuwvlokkruisje', spel: 'Kroonjacht', pagina: 'rommelkroon.html', wat: 'Een kruisje in de kast, voor altijd', feest: 'Kerst 2026', van: 'Fijne kerst!', teken: function () { return plaat(icKroonKerst('vlok')); } },
    'rb-sneeuwvlokkat': { naam: 'Sneeuwvlokkat', spel: 'Rommelbeesten', pagina: 'rommelbeesten.html', wat: 'Een feestkaart in je album', feest: 'Kerst 2026', van: 'Fijne kerst!', teken: function () { return plaat(icKaartKerst('kat')); } },
    'rc-kerstmutsen': { naam: 'Kerstmutsen voor Moeki en Floortje', spel: 'Casino Rommelroyaal', pagina: 'rommelcasino.html', wat: 'Petjes voor de portiers, in je kluisje', feest: 'Kerst 2026', van: 'Fijne kerst!', teken: function () { return plaat(icMutsen()); } },
    'rs-sneeuwpop': { naam: 'Borduurpatroon Sneeuwpop', spel: 'Kruisjeswerk', pagina: 'rommelsteek.html', wat: 'Een patroon in de groep Feest', feest: 'Kerst 2026', van: 'Fijne kerst!', teken: function () { return plaat(icRingKerst('pop')); } },
    'rd-kerstboompje': { naam: 'Kerstboompje', spel: 'Ruben de Duiker', pagina: 'rubendeduiker.html', wat: 'Iets moois voor in het restaurant', feest: 'Kerst 2026', van: 'Fijne kerst!', teken: function () { return plaat(icBoompje()); } },
    'vb-sneeuwkorst': { naam: 'Sneeuwkorst', spel: 'de Vlaaienbakker', pagina: 'vlaaienbakker.html', wat: 'Een korst in de Gildewinkel', feest: 'Kerst 2026', van: 'Fijne kerst!', teken: function () { return plaat(icSneeuwvlaai()); } },
    'ck-roos': { naam: 'Er is een roos ontloken', spel: 'het Coulissenkoor', pagina: 'coulissenkoor.html', wat: 'Een liedje voor het koor', feest: 'Kerst 2026', van: 'Fijne kerst!', teken: function () { return plaat(icLied('roos')); } },
    piek26: { naam: 'De gouden piek', spel: 'je kerstboom', wat: 'Voor wie alle 19 deurtjes opende', feest: 'Kerst 2026', van: 'Fijne feestdagen!', teken: function () { return plaat(icPiek()); } },
    'rb-sterrenrendier': { naam: 'Sterrenrendier', spel: 'Rommelbeesten', pagina: 'rommelbeesten.html', wat: 'Een holo-feestkaart in je album', feest: 'Kerst 2026', van: 'Fijne feestdagen!', teken: function () { return plaat(icKaartKerst('rendier')); } },
    'hp-sneeuwbol': { naam: 'Sneeuwbol', spel: 'je homepage', wat: 'Een rommeltje in je rommelkast', feest: 'Kerst 2026', van: 'Vrolijk kerstfeest!', teken: function () { return plaat(icSneeuwbol()); } },
    // ---------- oud en nieuw 2026: de zak oliebollen (op oudjaar) en de nieuwjaarsmunt (rond middernacht), feest.js OUDJAAR en MUNT
    'rd-oliebollen': { naam: 'Oliebollen', spel: 'Ruben de Duiker', pagina: 'rubendeduiker.html', wat: 'Een toetje voor het Rommelkombuis', feest: 'Oud en nieuw 2026', van: 'Groetjes van Ruben', teken: function () { return plaat(icOliebollen()); } },
    'vb-oliebollenkraam': { naam: 'Oliebollenkraam', spel: 'de Vlaaienbakker', pagina: 'vlaaienbakker.html', wat: 'Een decor in de Gildewinkel', feest: 'Oud en nieuw 2026', van: 'Groetjes van Ruben', teken: function () { return plaat(icKraam()); } },
    munt2027: { naam: 'De nieuwjaarsmunt 2027', spel: 'je homepage', wat: 'Een rommeltje dat rolt, in je rommelkast', feest: 'Oud en nieuw 2026', van: 'Gelukkig nieuwjaar!', teken: function () { return plaat(icMunt()); } },
    'rc-vuurwerkfiches': { naam: 'Vuurwerkfiches', spel: 'Casino Rommelroyaal', pagina: 'rommelcasino.html', wat: 'Fiches in je kluisje', feest: 'Oud en nieuw 2026', van: 'Gelukkig nieuwjaar!', teken: function () { return plaat(icVuurwerkfiches()); } }
  };
  var GEDICHT = {
    intocht26: ['De stoomboot is er, kijk eens aan,', 'de Sint en zijn Pieten zijn net aan land gegaan.', 'Dit vlaggetje is voor jou, als welkomstgroet:', 'zet elke dag je schoen, dan komt het goed!'],
    'hp-chocoletter': ['Een letter van chocola, wie wil dat nou niet?', 'Het werd een R, zoals je ziet.', 'Hij staat op je homepage, in je rommelkast:', 'tik er maar op, hij springt, en hij past.'],
    'hp-worteltje': ['Je zette een wortel klaar, steeds weer voor het paard,', 'en het paard vond dat een bedankje wel waard.', 'Dus hier is er een terug, van marsepein, oranje en fijn:', 'hij ligt op je homepage, waar de rommeltjes zijn.'],
    'vb-letter': ['Een vlaai als een letter, hoe kan dat nou?', 'De Sint vroeg de bakker, en die deed het voor jou.', 'Kies hem in de Vlaaienbakker, in de Gildewinkel, hier:', 'een vlaai in de vorm van een R, met extra veel plezier!'],
    'vb-speculaas': ['Speculaas met molentjes, met kaneel en met kruid,', 'daar ziet zelfs een gewone vlaai heel feestelijk uit.', 'In de Vlaaienbakker kies je hem als korst, ga je gang:', 'dan ruikt je bakkerij naar pakjesavond, de hele dag lang.'],
    'vb-schoorsteen': ['Een schouw met een vuurtje, een schoen ervoor gezet:', 'daar klimt Piet het liefst naar binnen, met zijn baret.', 'Zet hem in de Vlaaienbakker achter je vlaai, als decor:', 'dan bak je op pakjesavond, het hele jaar door.'],
    'ck-stoomboot': ['Zie ginds komt de stoomboot: dat zing je vast mee,', 'en nu met een echt koor erbij: dat is pas een idee!', 'Het staat bij de liedjes in het Coulissenkoor:', 'sleep een zanger omhoog, en de Sint is een en al oor.'],
    'ck-binnen': ['Sinterklaasje, kom maar binnen: dat lied is al heel oud,', 'en het koor in de coulissen zingt het nu, zo mooi als goud.', 'Je vindt het bij de liedjes, zing gerust een stukje mee:', 'de Sint zit op de eerste rij, en hij klapt voor twee.'],
    'ck-wind': ['Hoor, de wind waait door de bomen, dus kruip lekker bij het vuur,', 'en laat het koor dit liedje zingen, op elk gewenst uur.', 'Je vindt het bij de liedjes in het Coulissenkoor, kijk maar:', 'de bas bromt als de wind, en de rest staat al klaar.'],
    'rk-pepernoot': ['Een kruisje als pepernoot, wat lekker en wat klein,', 'dat moet toch in je Kroonjacht voor altijd zijn?', 'Kies het in de kast, ook als de Sint weer gaat:', 'dan strooi je pepernoten waar nooit een kroon staat.'],
    'rk-mijter': ['Een kroontje als een mijter, met een kruis op de punt:', 'dat is iets wat de Sint jou in Kroonjacht gunt.', 'Het blijft voor altijd van jou, ook in de zomer, ja:', 'kies het in de kast, en puzzel lekker verder, hoera!'],
    'rk-pepernotenregen': ['Los je in Kroonjacht een puzzel op, dan is het feest,', 'en nu regent het pepernoten, zoals nog nooit is geweest!', 'Dit feestje is van jou, voor altijd, wat een buit:', 'kies het in de kast, en strooi ze maar uit.'],
    'rb-pepernotenuil': ['In Rommelbeesten zat er nog geen uil van pepernoot,', 'dus maakte de Sint er een, met twee ogen, rond en groot.', 'Hij staat in je album, in de Feestset, kijk maar:', 'een kaart die je nergens koopt, alleen van de Sint, echt waar.'],
    'rb-speculaasvos': ['Een vos van speculaas, slim, bruin en wat kruidig,', 'met molentjes op zijn staart, en zijn snuitje heel guitig.', 'In Rommelbeesten staat hij nu in de Feestset: wat een beest,', 'de slimste vos die er ooit in een schoen is geweest!'],
    'rb-marsepeinvarken': ['Een varkentje van marsepein, roze en rond,', 'met een knorretje erbij en een lachje om zijn mond.', 'In Rommelbeesten staat het in de Feestset, heel fijn:', 'niet opeten, hoor, ook al lijkt het echt marsepein!'],
    'rc-pepernootfiches': ['In het casino speel je met fiches, en nooit met echt geld,', 'en deze zijn pepernoten: heb je ze al geteld?', 'Kies ze in je kluisje, in Casino Rommelroyaal:', 'zo speel je met snoepgoed, en dat is heel normaal.'],
    'rc-pakjeskleed': ['Een tafelkleed van pakjespapier, met strikjes en met lint,', 'voor elke tafel in het casino, zo vrolijk als een kind.', 'Je vindt het in je kluisje, in Casino Rommelroyaal:', 'dan wordt elk spelletje een pakjesavond, allemaal.'],
    'rp-pakjesrug': ['Een kaartrug van pakjespapier, rood met een strik:', 'in Snuisterpoker kies je hem nu, met één klik.', 'Elke kaart die je trekt, lijkt dan een cadeau:', 'wat zou erin zitten? Een paar, of een straat, zomaar zo?'],
    'rd-pepernotentaart': ['Een taartje met pepernoten, voor na het eten, heel fijn:', 'in het Rommelkombuis mag het nu op het menu zijn.', 'Ruben bakt het voor zijn gasten, als toetje van de dag,', 'en wie het proeft, die krijgt meteen een Sinterklaaslach.'],
    'rd-letters': ['Chocoladeletters op de bar, in goud en zilver gepakt:', 'daar heeft Ruben al een paar keer stiekem van gesnackt.', 'Zet ze neer in het Rommelkombuis, in Ruben de Duiker, daar:', 'dan weet elke gast die binnenkomt: de Sint was hier, echt waar!'],
    'rs-stoomboot': ['Een stoomboot van kruisjes, met rook en een vlag,', 'om rustig te borduren, op een stille dag.', 'Hij staat in Kruisjeswerk, bij de patronen van Feest:', 'steekje voor steekje, en dan is de Sint er geweest.'],
    'rs-mijter': ['Een mijter van kruisjes, met goud en met rood,', 'heel rustig geborduurd, steek voor steek, niet te groot.', 'Hij staat in Kruisjeswerk, bij Feest, en weet je wat het fijnste is?', 'Je hoeft je nergens te haasten, en je steekt nooit mis.'],
    mijter26: ['Eenentwintig keer stond je schoen bij het vuur,', 'geen dag vergeten, op geen enkel uur.', 'Daarom de Gouden Mijter, de mooiste die er is:', 'op je homepage, en als kroontje in Kroonjacht, gewis!'],
    // ---------- kerst 2026
    'hp-kerstbal': ['Een kerstbal van glas, rood met een randje van goud,', 'zo een die je voorzichtig bij het touwtje vasthoudt.', 'Hij staat op je homepage, in je rommelkast, kijk maar:', 'tik hem aan, dan rolt hij, en hij breekt nooit, echt waar.'],
    'vb-kerstschort': ['Een schort voor de bakker, rood met een randje van wit,', 'met hulst op de zak, waar een besje in zit.', 'In de Vlaaienbakker hang je hem aan het haakje, daar:', 'dan bak je de hele winter, en de kerstvlaai is klaar.'],
    'ck-tezamen': ['Komt allen tezamen: dat zingt men al heel lang,', 'en nu zingt het koor het voor je, met een warme klank.', 'Je vindt het bij de liedjes in het Coulissenkoor, kijk maar:', 'sleep een zanger omhoog, en de kerstnacht is daar.'],
    'rk-kerstbal': ['Een kroontje als een kerstbal, rood met een gouden strik,', 'in Kroonjacht voor altijd van jou, vanaf dit ogenblik.', 'Kies het in de kast, ook als de kerstboom weer gaat:', 'dan hangt er een kerstbal waar anders een kroontje staat.'],
    'rb-kerstbalbeest': ['Een beestje als een kerstbal, rond en glimmend rood:', 'het hing in de kerstboom, en het werd daar al te groot.', 'Nu staat het in Rommelbeesten, in de Feestset, kijk maar:', 'een kaart die je nergens koopt, alleen uit de kalender, echt waar.'],
    'rc-kerstfiches': ['Fiches met kerstballen, met hulst en met een ster:', 'speel ermee in het casino, dichtbij of van ver.', 'Je vindt ze in je kluisje, in Casino Rommelroyaal:', 'het zijn speelfiches, geen geld, en ze glimmen allemaal.'],
    'rs-kerstster': ['Een kerstster van kruisjes, rood met een hartje van geel,', 'om rustig te borduren: het is niet veel, en toch heel veel.', 'Hij staat in Kruisjeswerk, bij de patronen van Feest:', 'steek voor steek, met rust in je hoofd en in je geest.'],
    'rd-kerstdiner': ['Een kreeft vol lekkers, met spruitjes erbij:', 'het kerstdiner van Ruben, wat worden de gasten blij!', 'Zet het op het menu in het Rommelkombuis, daar:', 'met een kaarsje op tafel is het kerstdiner klaar.'],
    'rp-sneeuwrug': ['Een kaartrug vol sneeuwvlokjes, donkerblauw en wit:', 'in Snuisterpoker kies je hem nu, en kijk hoe mooi het zit.', 'Elke kaart die je trekt, dwarrelt neer als sneeuw:', 'zou het een aas zijn, of de hoogste hand van de eeuw?'],
    'hs-kerstboom': ['Een kerstboom in de woonkamer, met ballen en met licht:', 'Moeki en Floortje kijken ernaar, met een heel ondeugend gezicht.', 'In Huis op stelten staat hij klaar, als je vrij speelt, kijk maar:', 'een tikje, en hij wiebelt, en de ballen rinkelen, daar.'],
    'vb-kerstmarkt': ['Een kerstmarkt met kraampjes, met lichtjes in de nacht:', 'daar bak je toch het liefst je vlaaien, wat had je dan gedacht?', 'Zet hem in de Vlaaienbakker achter je vlaai, als decor:', 'dan is het in je bakkerij gezellig, het hele jaar door.'],
    'ck-engelen': ['Hoor de engelen zingen: hoog, helder en blij,', 'het koor zingt het voor je, en jij bent erbij.', 'Je vindt het bij de liedjes, in het Coulissenkoor:', 'de tenor zingt de hoge noten, en de bas bromt ervoor.'],
    'rk-sneeuwvlok': ['Een kruisje als een sneeuwvlok, zes puntjes, wit en fijn,', 'in Kroonjacht voor altijd van jou, ook in de zonneschijn.', 'Kies het in de kast, en zet je kruisjes neer:', 'dan sneeuwt het op je puzzel, keer op keer.'],
    'rb-sneeuwvlokkat': ['Een kat vol sneeuwvlokjes, zacht en wit en stil,', 'met een sjaal om haar nek, want buiten is het kil.', 'In Rommelbeesten staat ze nu in de Feestset, heel fijn:', 'de enige kat die het liefst in de sneeuw wil zijn.'],
    'rc-kerstmutsen': ['Moeki en Floortje staan bij de deur, de hele nacht,', 'en ze hebben het koud: daar is aan gedacht!', 'Twee kerstmutsen voor de portiers, rood met een bol van wit:', 'kies ze in je kluisje, en kijk hoe goed het zit.'],
    'rs-sneeuwpop': ['Een sneeuwpop met een hoed, een wortel en een sjaal,', 'die smelt nooit, want hij is van garen, helemaal.', 'Hij staat in Kruisjeswerk, bij Feest, klaar om te beginnen:', 'een sneeuwpop die je borduurt, gewoon lekker binnen.'],
    'rd-kerstboompje': ['Een kerstboompje voor het restaurant, met lichtjes en een bal,', 'zo gezellig dat de gasten blijven zitten, allemaal.', 'Zet het neer in het Rommelkombuis, bij de ramen aan zee:', 'dan viert het hele restaurant de kerst gezellig mee.'],
    'vb-sneeuwkorst': ['Een korst met een laagje sneeuw, van poedersuiker zacht,', 'met sterretjes erop, zo wit als een winternacht.', 'In de Vlaaienbakker kies je hem als korst, en weet je wat?', 'Deze sneeuw smelt nooit, en je vlaai wordt er niet eens nat.'],
    'ck-roos': ['Er is een roos ontloken, midden in de kou:', 'een lied van heel lang geleden, nu gezongen voor jou.', 'Het staat bij de liedjes in het Coulissenkoor, heel stil:', 'laat de zangers zacht beginnen, zo zacht als je wil.'],
    piek26: ['Negentien deurtjes, en elke dag was jij er weer:', 'je miste er niet een, geen enkele keer.', 'Daarom een gouden piek, bovenop je boom, zo fijn:', 'dat is de beloning voor wie zo trouw kan zijn.'],
    'rb-sterrenrendier': ['Een rendier met sterren in zijn gewei, en een neus die gloeit:', 'het vloog over de daken, en het was nooit vermoeid.', 'In Rommelbeesten staat het in de Feestset, en het is holo, kijk:', 'de mooiste kaart van de kerst, en jij kreeg hem: wat ben je rijk!'],
    'hp-sneeuwbol': ['Een sneeuwbol onder de boom, met een huisje en een dennenboom,', 'schud hem zachtjes, en de sneeuw dwarrelt, net als in een droom.', 'Hij staat op je homepage, in je rommelkast, kijk maar:', 'tik hem aan, of schud je telefoon: het sneeuwt, echt waar.'],
    // ---------- oud en nieuw 2026
    'rd-oliebollen': ['Een zak vol oliebollen, nog warm uit de pan,', 'met poedersuiker erop, zoveel als je maar kan.', 'Ruben de Duiker zet ze voortaan op de kaart als toetje:', 'de gasten in het Rommelkombuis smullen ervan, elk hapje.'],
    'vb-oliebollenkraam': ['Een kraam met een luifel, rood en wit gestreept,', 'waar het naar oliebollen ruikt, zo lekker dat je het weet.', 'Zet hem in de Vlaaienbakker achter je vlaai, als decor:', 'dan is het in je bakkerij oudjaar, het hele jaar door.'],
    munt2027: ['Een munt van glimmend goud, met het nieuwe jaar erop,', 'hij lag tussen de oliebollen, en jij pakte hem op.', 'Hij rolt nu over je homepage, in je rommelkast, kijk maar:', 'een gelukkig, rommelig en vrolijk nieuwjaar!']
  };
  // een tekening (viewBox 0 0 120 120) als los plaatje
  function plaat(binnen) { return '<svg viewBox="0 0 120 120" aria-hidden="true" focusable="false">' + binnen + '</svg>'; }

  // ================= de tekeningen (eigen werk, in de stijl van het rommelhoekje: inktranden, platte kleuren met wat licht en schaduw)
  var I = '#231A26', WIT = '#FBF6E9', GOUD = '#E9B949', ROOD = '#C8323C';
  var r1 = function (x) { return Math.round(x * 10) / 10; };
  var pd = function (d, f, rest) { return '<path d="' + d + '" fill="' + (f || 'none') + '"' + (rest == null ? ' stroke="' + I + '" stroke-width="2" stroke-linejoin="round"' : ' ' + rest) + '/>'; };
  // een vast toeval (dezelfde tekening bij elk bezoek)
  function zaad(n) { var s = n * 9301 + 49297; return function () { s = (s * 9301 + 49297) % 233280; return s / 233280; }; }
  function vlaggetje(binnen) {
    var s = '<path d="M30 14v96" stroke="#7A4E2D" stroke-width="5" stroke-linecap="round"/><circle cx="30" cy="12" r="5" fill="' + GOUD + '" stroke="' + I + '" stroke-width="2"/>' +
      '<path d="M33 18h70l-12 20 12 20H33z" fill="' + ROOD + '" stroke="' + I + '" stroke-width="3" stroke-linejoin="round"/><path d="M33 38h62" stroke="' + WIT + '" stroke-width="4" opacity=".9"/>' +
      '<path d="M41 33h28l-4 5H45z" fill="' + WIT + '" stroke="' + I + '" stroke-width="1.4" stroke-linejoin="round"/><rect x="53" y="25" width="6" height="8" fill="' + WIT + '" stroke="' + I + '" stroke-width="1.4"/><text x="68" y="54" font-family="Bricolage Grotesque, system-ui, sans-serif" font-weight="800" font-size="13" fill="' + GOUD + '" text-anchor="middle">2026</text>';
    return binnen ? s : plaat(s);
  }
  // ---------- de tekeningen van de cadeautjes (viewBox 0 0 120 120)
  var p3 = function (d, f, w) { return pd(d, f, 'stroke="' + I + '" stroke-width="' + (w || 3) + '" stroke-linejoin="round" stroke-linecap="round"'); };
  var lijn = function (d, kl, w, rest) { return pd(d, 'none', 'stroke="' + kl + '" stroke-width="' + (w || 2) + '" stroke-linecap="round" stroke-linejoin="round"' + (rest ? ' ' + rest : '')); };
  var R_PAD = 'M30 16H62Q88 16 88 40Q88 56 72 61L89 100H67L53 66H50V100H30ZM50 31V51H61Q70 51 70 41Q70 31 61 31Z';
  var pepernootje = function (x, y, r) { return '<ellipse cx="' + x + '" cy="' + y + '" rx="' + r + '" ry="' + r1(r * 0.88) + '" fill="#B5733A" stroke="' + I + '" stroke-width="2.2"/>' + lijn('M' + r1(x - r * 0.6) + ' ' + r1(y - r * 0.2) + 'q' + r1(r * 0.6) + ' -' + r1(r * 0.5) + ' ' + r1(r * 1.2) + ' 0', '#D99A5B', 2) + '<circle cx="' + r1(x - r * 0.25) + '" cy="' + r1(y + r * 0.25) + '" r="1.2" fill="#6E3F1A"/><circle cx="' + r1(x + r * 0.35) + '" cy="' + r1(y + r * 0.35) + '" r="1.1" fill="#6E3F1A"/>'; };
  function icChocoletter() {
    return pd('M22 103H96', 'none', 'stroke="#C9C2B8" stroke-width="6" stroke-linecap="round"') +
      '<path d="' + R_PAD + '" fill="#7A4526" fill-rule="evenodd" stroke="' + I + '" stroke-width="3.4" stroke-linejoin="round"/>' +
      lijn('M36 22V94M52 22H61Q81 22 82 38', '#A96B3F', 4, 'opacity=".85"') + lijn('M74 66L84 92', '#5A3018', 3) +
      pd('M96 20l3 7 7 3-7 3-3 7-3-7-7-3 7-3z', '#FFF3C4', 'stroke="' + I + '" stroke-width="1.6" stroke-linejoin="round"');
  }
  function icWortel() {
    return p3('M82 36Q86 14 98 12Q96 26 86 38ZM86 41Q104 31 112 39Q100 45 88 45ZM79 33Q70 15 78 6Q86 20 84 34Z', '#4DA35A', 2.6) +
      p3('M16 102Q44 64 74 35Q87 34 89 47Q64 78 16 102Z', '#F08A2E', 3.2) +
      lijn('M36 80l8 4M48 66l8 5M60 54l7 5M42 90l6-4M56 76l6-4', '#C1601A', 2.4) + lijn('M24 92Q48 64 74 41', '#FFC48A', 3, 'opacity=".75"');
  }
  function icLettervlaai() {
    return '<defs><clipPath id="fbc-rv"><path d="' + R_PAD + '" clip-rule="evenodd"/></clipPath></defs>' +
      '<g clip-path="url(#fbc-rv)"><rect x="20" y="10" width="80" height="100" fill="#B5222E"/>' +
      [-30, -10, 10, 30, 50].map(function (o) { return lijn('M' + (20 + o) + ' 10L' + (100 + o) + ' 110M' + (100 - o) + ' 10L' + (20 - o) + ' 110', '#E3A857', 6); }).join('') +
      [[42, 28], [60, 46], [42, 64], [42, 88], [78, 82], [60, 26]].map(function (c) { return '<circle cx="' + c[0] + '" cy="' + c[1] + '" r="4" fill="#E23A48" stroke="#7A1420" stroke-width="1.4"/>'; }).join('') + '</g>' +
      '<path d="' + R_PAD + '" fill="none" stroke="#E3A857" stroke-width="9" stroke-linejoin="round"/><path d="' + R_PAD + '" fill="none" stroke="' + I + '" stroke-width="3.2" stroke-linejoin="round"/>' +
      lijn('M35 20V96', '#F6CF8A', 2.4, 'opacity=".9"');
  }
  function icSpeculaas() {
    return '<rect x="16" y="20" width="88" height="80" rx="11" fill="#B86A2C" stroke="' + I + '" stroke-width="3.2"/>' +
      '<rect x="24" y="28" width="72" height="64" rx="7" fill="none" stroke="#86461A" stroke-width="2.4" stroke-dasharray="5 4"/>' +
      p3('M53 86L57 54H63L67 86Z', '#A65C24', 2.4) + lijn('M60 52L44 36M60 52L76 36M60 52L76 68M60 52L44 68', '#7E4218', 4.4) +
      lijn('M44 36l-5 5M76 36l5 5M76 68l5-5M44 68l-5-5', '#7E4218', 3) +
      [[30, 34], [90, 34], [30, 86], [90, 86]].map(function (a) { return '<ellipse cx="' + a[0] + '" cy="' + a[1] + '" rx="5" ry="3.4" fill="#F1D6A6" stroke="' + I + '" stroke-width="1.4"/>'; }).join('') +
      lijn('M22 30Q22 24 30 24H52', '#D99A5B', 3, 'opacity=".8"');
  }
  function icSchouw() {
    var s = p3('M18 106V34H102V106Z', '#A0473A', 3);
    for (var y = 42; y < 104; y += 11) s += lijn('M18 ' + y + 'H102', '#7A3329', 1.2, 'opacity=".7"');
    s += p3('M36 106V74Q36 56 60 56Q84 56 84 74V106Z', '#2A2430', 2.6) + '<ellipse cx="60" cy="96" rx="22" ry="10" fill="#FFB347" opacity=".45"/>';
    s += lijn('M44 102l32-6M46 96l32 6', '#6E4A30', 6) + pd('M48 98Q44 84 54 74Q54 84 58 86Q58 72 66 66Q66 80 72 84Q76 78 76 74Q82 86 74 98Z', '#E07A2E', 'stroke="none"') + pd('M54 98Q52 90 58 84Q60 90 62 90Q64 82 68 80Q68 88 70 98Z', '#F6CB2F', 'stroke="none"');
    s += p3('M10 24H110V36H10Z', '#7A4E2D', 2.8) + p3('M86 24V10h7V24z', '#FBF6E9', 2) + pd('M89.5 8q-3 -5 0 -8q3 4 0 8z', '#F6CB2F', 'stroke="#E07A2E" stroke-width="1"');
    s += '<g transform="translate(4 84) scale(.36)">' + pd('M4 47C-1 38 4 31 14 29L44 23C50 14 54 6 60 3L86 1C93 1 96 6 96 12L97 47Z', '#A8683A', 'stroke="' + I + '" stroke-width="5" stroke-linejoin="round"') + pd('M2 52Q2 58 9 58H94Q100 58 100 51V47H2Z', '#3A2416', 'stroke="' + I + '" stroke-width="5"') + '</g>';
    return s + pepernootje(94, 100, 5) + pepernootje(104, 104, 4.4);
  }
  function icLied(sym) {
    var s = '<g transform="rotate(-6 58 58)">' + p3('M20 12H90V100H20Z', '#FFFDF6', 3);
    [36, 64].forEach(function (y0) { for (var k = 0; k < 5; k++) s += lijn('M28 ' + (y0 + k * 4) + 'H82', '#8A8794', 1.2); });
    [[36, 48, 1], [48, 44, 1], [60, 40, 0], [72, 46, 1], [40, 76, 0], [54, 72, 1], [68, 68, 1]].map(function (n) { s += '<ellipse cx="' + n[0] + '" cy="' + n[1] + '" rx="4.4" ry="3.3" transform="rotate(-20 ' + n[0] + ' ' + n[1] + ')" fill="' + (n[2] ? I : WIT) + '" stroke="' + I + '" stroke-width="1.8"/>' + lijn('M' + (n[0] + 4) + ' ' + n[1] + 'V' + (n[1] - 18), I, 1.8); });
    s += '</g><circle cx="88" cy="90" r="22" fill="' + ({ boom: '#2E8B62', deur: '#6A4C9C', ster: '#1F3A6A', klok: '#A3232E', roos: '#2E8B62' }[sym] || '#2F4C8F') + '" stroke="' + I + '" stroke-width="3"/>';
    if (sym === 'boot') s += p3('M72 94H104L99 103H77Z', ROOD, 2.2) + p3('M80 94V86H96V94Z', WIT, 2) + p3('M88 86V77H94V86Z', '#1F2333', 2) + pd('M91 75q-4 -6 2 -9q5 2 2 7', 'none', 'stroke="#E9E4DA" stroke-width="2.4" stroke-linecap="round"');
    else if (sym === 'deur') s += p3('M78 108V78Q78 72 88 72Q98 72 98 78V108Z', '#A0733F', 2.2) + '<circle cx="94" cy="92" r="1.8" fill="' + GOUD + '"/>' + lijn('M82 80h12M82 86h12', '#7A4E2D', 1.4);
    else if (sym === 'ster') s += pd(sterPad(88, 90, 13), GOUD, 'stroke="' + I + '" stroke-width="2" stroke-linejoin="round"') + '<circle cx="76" cy="78" r="1.6" fill="#FFF3C4"/><circle cx="100" cy="100" r="1.4" fill="#FFF3C4"/>';
    else if (sym === 'klok') s += p3('M78 98Q78 78 88 78Q98 78 98 98Z', GOUD, 2.2) + p3('M75 98H101V102H75Z', '#B8862C', 1.8) + '<circle cx="88" cy="104" r="2.6" fill="#B8862C" stroke="' + I + '" stroke-width="1.2"/>' + lijn('M88 78v-4', I, 2) + lijn('M81 84q2 -3 5 -4', '#FFF3C4', 2);
    else if (sym === 'roos') s += lijn('M88 108V96', '#7ACB7F', 2.6) + p3('M88 97Q78 94 80 84Q86 80 88 86Q90 80 96 84Q98 94 88 97Z', '#E5484D', 2) + p3('M84 88Q88 84 92 88Q90 92 88 92Q86 92 84 88Z', '#B8232E', 1.4) + p3('M88 102Q80 100 78 104Q84 106 88 103Z', '#7ACB7F', 1.4);
    else s += p3('M88 104V94', '#6E4A30', 3) + p3('M88 72L100 92H76Z', '#7ACB7F', 2.2) + lijn('M70 78q6 -3 10 0M66 86q8 -3 12 0', '#FFFFFF', 2.2);
    return s;
  }
  function icKroonVak(soort) {
    var kl = ['#F6C3B5', '#BFE0C9', '#C9D6F2', '#F2DE9B'], s = '';
    for (var r = 0; r < 2; r++) for (var c = 0; c < 2; c++) s += '<rect x="' + (14 + c * 46) + '" y="' + (14 + r * 46) + '" width="46" height="46" fill="' + kl[r * 2 + c] + '"/>';
    s += '<rect x="14" y="14" width="92" height="92" rx="6" fill="none" stroke="' + I + '" stroke-width="3.4"/>' + lijn('M60 14V106M14 60H106', I, 2);
    if (soort === 'pepernoot') return s + pepernootje(37, 37, 12) + pepernootje(83, 83, 12) + pepernootje(37, 83, 12) + mijterKlein(83, 37, 1, ROOD);
    return s + mijterKlein(37, 38, 1.15, ROOD) + pepernootje(83, 37, 9) + pepernootje(37, 83, 9) + pepernootje(83, 83, 9);
  }
  // een kleine mijter (midden x, y), schaal k, kleur
  function mijterKlein(x, y, k, kl) {
    return '<g transform="translate(' + x + ' ' + y + ') scale(' + k + ')">' + p3('M-13 16L-14 -2Q-12 -12 0 -18Q12 -12 14 -2L13 16Z', kl, 2.4) + p3('M-13.6 10H13.6V16H-13Z', GOUD, 2) + lijn('M0 -10V6M-6 -2H6', GOUD, 3) + lijn('M-8 -4Q-7 -11 -2 -14', '#FFFFFF', 2, 'opacity=".55"') + '</g>';
  }
  function icPepernotenregen() {
    var s = '';
    [[30, 26, 8, 0], [60, 14, 9, 1], [88, 30, 7, 0], [44, 54, 10, 1], [78, 60, 8, 0], [26, 80, 7, 1], [96, 86, 9, 0], [56, 92, 10, 1]].forEach(function (p) {
      s += lijn('M' + (p[0] - 3) + ' ' + (p[1] - p[2] - 6) + 'v-10M' + (p[0] + 3) + ' ' + (p[1] - p[2] - 4) + 'v-7', '#B5733A', 2, 'opacity=".45"') + pepernootje(p[0], p[1], p[2]);
    });
    return s;
  }
  function icKaart(dier) {
    var rand = dier === 'uil' ? '#8A5A2E' : dier === 'vos' ? '#D9752B' : '#E06F93', s = '';
    s += '<rect x="24" y="8" width="72" height="104" rx="9" fill="' + rand + '" stroke="' + I + '" stroke-width="3.2"/><rect x="30" y="14" width="60" height="92" rx="5" fill="#FFF8E8" stroke="' + I + '" stroke-width="2"/>';
    s += '<rect x="34" y="20" width="52" height="50" rx="3" fill="' + (dier === 'varken' ? '#FCE3EC' : '#F6E3C0') + '" stroke="' + I + '" stroke-width="1.8"/>';
    if (dier === 'uil') s += p3('M44 66Q40 44 48 36L46 28L54 33Q60 31 66 33L74 28L72 36Q80 44 76 66Z', '#B5733A', 2.4) + '<circle cx="53" cy="44" r="7" fill="' + WIT + '" stroke="' + I + '" stroke-width="2"/><circle cx="67" cy="44" r="7" fill="' + WIT + '" stroke="' + I + '" stroke-width="2"/><circle cx="54" cy="45" r="3" fill="' + I + '"/><circle cx="66" cy="45" r="3" fill="' + I + '"/>' + p3('M57 52L60 57L63 52Z', GOUD, 1.6) + '<circle cx="52" cy="60" r="1.6" fill="#6E3F1A"/><circle cx="60" cy="63" r="1.6" fill="#6E3F1A"/><circle cx="68" cy="60" r="1.6" fill="#6E3F1A"/>';
    else if (dier === 'vos') s += p3('M42 30L50 42H70L78 30L76 50Q70 64 60 66Q50 64 44 50Z', '#D9752B', 2.4) + p3('M48 52Q54 58 60 66Q66 58 72 52Q66 50 60 54Q54 50 48 52Z', '#FFF1DC', 1.6) + '<circle cx="53" cy="48" r="2.4" fill="' + I + '"/><circle cx="67" cy="48" r="2.4" fill="' + I + '"/>' + p3('M57 60h6l-3 4z', I, 1.4) + lijn('M46 38l4 2M74 38l-4 2', '#8A4A1C', 2);
    else s += p3('M42 34L48 44M78 34L72 44', 'none', 2.6) + p3('M40 48Q40 32 60 32Q80 32 80 48Q80 66 60 66Q40 66 40 48Z', '#F4A7BD', 2.4) + p3('M52 52Q52 46 60 46Q68 46 68 52Q68 58 60 58Q52 58 52 52Z', '#E77E9E', 2) + '<ellipse cx="57" cy="52" rx="1.6" ry="2.4" fill="#8A3A55"/><ellipse cx="63" cy="52" rx="1.6" ry="2.4" fill="#8A3A55"/><circle cx="51" cy="42" r="2.2" fill="' + I + '"/><circle cx="69" cy="42" r="2.2" fill="' + I + '"/>' + lijn('M54 61q6 3 12 0', '#8A3A55', 1.8);
    s += '<rect x="34" y="76" width="52" height="10" rx="2" fill="' + rand + '" opacity=".35"/>' + lijn('M38 81h30', I, 2.2, 'opacity=".55"');
    return s + [48, 60, 72].map(function (x) { return pd('M' + x + ' 92l2.4 4.6 5 .7-3.6 3.5.9 5-4.7-2.4-4.7 2.4.9-5-3.6-3.5 5-.7z', GOUD, 'stroke="' + I + '" stroke-width="1.2" stroke-linejoin="round"'); }).join('');
  }
  function icFiches() {
    var fiche = function (y) { var g = '<ellipse cx="60" cy="' + (y + 6) + '" rx="34" ry="13" fill="#8A4E22" stroke="' + I + '" stroke-width="3"/><ellipse cx="60" cy="' + y + '" rx="34" ry="13" fill="#B5733A" stroke="' + I + '" stroke-width="3"/>'; for (var k = 0; k < 8; k++) { var a = k * Math.PI / 4; g += '<rect x="' + r1(60 + Math.cos(a) * 28 - 3) + '" y="' + r1(y + Math.sin(a) * 10.5 - 2) + '" width="6" height="4" rx="1" fill="' + WIT + '" transform="rotate(' + r1(a * 57.3) + ' ' + r1(60 + Math.cos(a) * 28) + ' ' + r1(y + Math.sin(a) * 10.5) + ')"/>'; } return g + '<ellipse cx="60" cy="' + y + '" rx="20" ry="7.5" fill="none" stroke="#D99A5B" stroke-width="2"/>'; };
    return fiche(88) + fiche(70) + fiche(52) + '<circle cx="54" cy="51" r="1.6" fill="#6E3F1A"/><circle cx="64" cy="54" r="1.4" fill="#6E3F1A"/><circle cx="66" cy="48" r="1.3" fill="#6E3F1A"/>' + pd('M96 22l3 7 7 3-7 3-3 7-3-7-7-3 7-3z', '#FFF3C4', 'stroke="' + I + '" stroke-width="1.6" stroke-linejoin="round"');
  }
  function icKleed() {
    var s = '<rect x="12" y="22" width="96" height="76" rx="14" fill="#7A4E2D" stroke="' + I + '" stroke-width="3"/><rect x="20" y="30" width="80" height="60" rx="8" fill="#A3232E" stroke="' + I + '" stroke-width="2"/>';
    [[32, 42], [62, 38], [86, 50], [44, 70], [74, 72]].forEach(function (p, i) { var kl = [GOUD, '#2E8B62', WIT, GOUD, '#2F4C8F'][i]; s += '<rect x="' + (p[0] - 6) + '" y="' + (p[1] - 5) + '" width="12" height="10" rx="1.5" fill="' + kl + '" stroke="' + I + '" stroke-width="1.4"/>' + lijn('M' + p[0] + ' ' + (p[1] - 5) + 'v10M' + (p[0] - 6) + ' ' + p[1] + 'h12', ROOD, 1.6); });
    [[50, 52], [86, 80], [28, 62], [66, 56]].forEach(function (p) { s += '<circle cx="' + p[0] + '" cy="' + p[1] + '" r="3.2" fill="#B5733A" stroke="' + I + '" stroke-width="1.2"/>'; });
    return s + '<rect x="20" y="30" width="80" height="60" rx="8" fill="none" stroke="' + GOUD + '" stroke-width="2" stroke-dasharray="3 3"/>';
  }
  function icKaartrug() {
    var s = '<rect x="28" y="10" width="64" height="100" rx="9" fill="' + ROOD + '" stroke="' + I + '" stroke-width="3.2"/>';
    for (var k = 0; k < 9; k++) s += lijn('M' + (24 + k * 10) + ' 10L' + (4 + k * 10) + ' 110', '#E0505A', 3, 'opacity=".55"');
    s += '<rect x="28" y="10" width="64" height="100" rx="9" fill="none" stroke="' + I + '" stroke-width="3.2"/>';
    s += pd('M56 10V110H64V10ZM28 56H92V64H28Z', GOUD, 'stroke="' + I + '" stroke-width="1.8"');
    return s + p3('M60 60Q44 44 40 52Q38 60 60 60Q82 60 80 52Q76 44 60 60Z', '#F6CB2F', 2.2) + p3('M60 60L50 74L56 74L60 66L64 74L70 74Z', '#F6CB2F', 2) + '<circle cx="60" cy="60" r="4.4" fill="' + GOUD + '" stroke="' + I + '" stroke-width="2"/>';
  }
  function icTaartje() {
    return p3('M10 96Q60 112 110 96L104 102Q60 116 16 102Z', '#E8EEF2', 2.4) +
      p3('M22 92L28 62H92L98 92Q60 102 22 92Z', '#C98A4E', 3) + lijn('M26 78Q60 86 94 78', '#A6672E', 2.4) +
      p3('M26 64Q26 52 60 50Q94 52 94 64Q60 72 26 64Z', '#F3E1C2', 2.6) + lijn('M34 60q4 4 8 0t8 0 8 0 8 0 8 0 8 0', '#E3C69A', 2) +
      pepernootje(44, 54, 6) + pepernootje(60, 50, 7) + pepernootje(76, 54, 6) + pepernootje(52, 61, 5) + pepernootje(68, 61, 5);
  }
  function icLetters() {
    var M = 'M60 44V98H71V68L79 84L87 68V98H98V44H86L79 60L72 44Z';
    return p3('M6 100H114V112H6Z', '#7A4E2D', 2.6) + lijn('M8 103H112', '#A0733F', 2, 'opacity=".8"') +
      '<g transform="translate(8 6) scale(.58)"><path d="' + R_PAD + '" fill="#E9B949" fill-rule="evenodd" stroke="' + I + '" stroke-width="5" stroke-linejoin="round"/>' + lijn('M36 24V94M56 26l8 10M40 60l12 6', '#FFF3C4', 4, 'opacity=".85"') + lijn('M44 40l8 6M70 76l6 12', '#B8862C', 3) + '</g>' +
      '<path d="' + M + '" fill="#C9CCD3" stroke="' + I + '" stroke-width="3" stroke-linejoin="round"/>' + lijn('M64 50V94M90 50l-6 8', '#FFFFFF', 2.6, 'opacity=".8"') + lijn('M74 74l4 6M92 64v20', '#8E929C', 2);
  }
  function icRing(soort) {
    var s = '<circle cx="60" cy="62" r="48" fill="#C08A4E" stroke="' + I + '" stroke-width="3"/><circle cx="60" cy="62" r="42" fill="#FBF6E9" stroke="' + I + '" stroke-width="2"/>' + p3('M52 10H68V18H52Z', '#8A8794', 2) + '<circle cx="60" cy="14" r="2" fill="' + I + '"/>';
    var raster = soort === 'boot' ?
      ['............', '.......gg...', '......gg....', '.......rr...', '.......rr...', '...wwwwwww..', '..bbbbbbbbb.', '...bbbbbbb..', 'll.l..l..l.l'] :
      ['.....rr.....', '....rrrr....', '...rrggrr...', '...rgggrr...', '..rrrggrrr..', '..rrrggrrr..', '..rrrrrrrr..', '..gggggggg..', '..rrrrrrrr..'];
    var kl = { g: soort === 'boot' ? '#B9B3A8' : '#E9B949', r: ROOD, w: WIT, b: '#2F4C8F', l: '#7FB3D8' }, y0 = 34;
    raster.forEach(function (rij, j) { for (var i = 0; i < rij.length; i++) { var c = rij[i]; if (c !== '.') s += '<rect x="' + (24 + i * 6) + '" y="' + (y0 + j * 6) + '" width="6" height="6" fill="' + kl[c] + '"/>' + lijn('M' + (24.8 + i * 6) + ' ' + (y0 + j * 6 + 0.8) + 'l4.4 4.4M' + (29.2 + i * 6) + ' ' + (y0 + j * 6 + 0.8) + 'l-4.4 4.4', I, 0.8, 'opacity=".35"'); } });
    return s;
  }
  function icGoudmijter() {
    var s = '';
    for (var k = 0; k < 12; k++) { var a = k * Math.PI / 6; s += lijn('M' + r1(60 + Math.cos(a) * 30) + ' ' + r1(58 + Math.sin(a) * 30) + 'L' + r1(60 + Math.cos(a) * 52) + ' ' + r1(58 + Math.sin(a) * 52), '#F6CB2F', 4, 'opacity=".55"'); }
    s += p3('M30 104L28 54Q30 32 60 18Q90 32 92 54L90 104Z', '#E9B949', 3.4) + lijn('M60 18Q46 36 45 58L44 104M60 18Q74 36 75 58L76 104', '#B8862C', 2.4);
    s += p3('M29 88H91V104H30Z', ROOD, 2.8) + lijn('M60 36V72M46 52H74', ROOD, 7) + lijn('M60 36V72M46 52H74', '#FFE7A0', 2.4);
    s += [42, 60, 78].map(function (x) { return '<circle cx="' + x + '" cy="96" r="3.6" fill="#FFE7A0" stroke="' + I + '" stroke-width="1.4"/>'; }).join('') + '<circle cx="60" cy="52" r="5" fill="#4FA3E0" stroke="' + I + '" stroke-width="1.6"/>';
    return s + lijn('M36 60Q38 40 54 28', '#FFF3C4', 4, 'opacity=".9"') + pd('M96 18l3 7 7 3-7 3-3 7-3-7-7-3 7-3z', '#FFF3C4', 'stroke="' + I + '" stroke-width="1.6" stroke-linejoin="round"');
  }
  // ---------- de tekeningen van de kerstdingen (viewBox 0 0 120 120)
  var GROEN = '#2E8B62', DGROEN = '#1F6B47', BLAUW = '#2F4C8F';
  var sterPad = function (x, y, r, k) { var d = ''; k = k || 0.45; for (var i = 0; i < 10; i++) { var a = -Math.PI / 2 + i * Math.PI / 5, q = i % 2 ? r * k : r; d += (i ? 'L' : 'M') + r1(x + Math.cos(a) * q) + ' ' + r1(y + Math.sin(a) * q); } return d + 'Z'; };
  var fonkel = function (x, y) { return pd('M' + x + ' ' + (y - 8) + 'l3 5 5 3-5 3-3 5-3-5-5-3 5-3z', '#FFF3C4', 'stroke="' + I + '" stroke-width="1.6" stroke-linejoin="round"'); };
  // een sneeuwvlokje (zes armen met takjes)
  function vlokje(x, y, r, kl, w) {
    var d = '';
    for (var i = 0; i < 6; i++) {
      var a = i * Math.PI / 3, cx = Math.cos(a), sy = Math.sin(a), mx = x + cx * r * 0.55, my = y + sy * r * 0.55;
      d += 'M' + r1(x) + ' ' + r1(y) + 'L' + r1(x + cx * r) + ' ' + r1(y + sy * r);
      d += 'M' + r1(mx) + ' ' + r1(my) + 'L' + r1(mx + Math.cos(a + 0.8) * r * 0.32) + ' ' + r1(my + Math.sin(a + 0.8) * r * 0.32);
      d += 'M' + r1(mx) + ' ' + r1(my) + 'L' + r1(mx + Math.cos(a - 0.8) * r * 0.32) + ' ' + r1(my + Math.sin(a - 0.8) * r * 0.32);
    }
    return lijn(d, kl || WIT, w || 2.4);
  }
  // een kerstbal (midden x, y, straal r, kleur)
  function bal(x, y, r, kl, band) {
    return p3('M' + r1(x - r * 0.3) + ' ' + r1(y - r * 1.02) + 'h' + r1(r * 0.6) + 'v' + r1(-r * 0.32) + 'h' + r1(-r * 0.6) + 'z', '#C9CED6', Math.max(1.4, r / 9)) +
      '<circle cx="' + x + '" cy="' + y + '" r="' + r + '" fill="' + kl + '" stroke="' + I + '" stroke-width="' + r1(Math.max(1.6, r / 7)) + '"/>' +
      (band ? lijn('M' + r1(x - r * 0.96) + ' ' + r1(y - r * 0.1) + 'Q' + x + ' ' + r1(y + r * 0.42) + ' ' + r1(x + r * 0.96) + ' ' + r1(y - r * 0.1), band, r1(r / 5.5)) : '') +
      lijn('M' + r1(x - r * 0.56) + ' ' + r1(y - r * 0.2) + 'Q' + r1(x - r * 0.5) + ' ' + r1(y - r * 0.62) + ' ' + r1(x - r * 0.12) + ' ' + r1(y - r * 0.7), '#FFFFFF', r1(Math.max(1.2, r / 6)), 'opacity=".6"');
  }
  function hulst(x, y, k) {
    return '<g transform="translate(' + x + ' ' + y + ') scale(' + (k || 1) + ')">' + p3('M0 0Q-8 -10 -20 -8Q-17 -3 -19 2Q-10 4 0 0Z', GROEN, 1.8) + p3('M0 0Q8 -10 20 -8Q17 -3 19 2Q10 4 0 0Z', GROEN, 1.8) +
      lijn('M-3 -3L-15 -5M3 -3L15 -5', '#7ACB7F', 1.2) + '<circle cx="-3" cy="2" r="3.4" fill="' + ROOD + '" stroke="' + I + '" stroke-width="1.4"/><circle cx="3.5" cy="3" r="3.4" fill="' + ROOD + '" stroke="' + I + '" stroke-width="1.4"/><circle cx="0" cy="-2.5" r="3.4" fill="' + ROOD + '" stroke="' + I + '" stroke-width="1.4"/></g>';
  }
  function icKerstbal() {
    return lijn('M54 10q6 -9 12 0', I, 2.4) + bal(60, 68, 40, ROOD, GOUD) + lijn('M24 82Q60 100 96 82', '#FFE7A0', 2.6, 'stroke-dasharray="1.5 6"') +
      vlokje(60, 50, 9, '#FFE7A0', 1.8) + fonkel(100, 30);
  }
  function icSchort() {
    return lijn('M46 24Q60 4 74 24', I, 3.4) + lijn('M46 24Q60 7 74 24', '#E0505A', 1.6) +
      p3('M42 22H78V46Q86 48 104 46L106 54Q90 56 86 54L94 104Q60 114 26 104L34 54Q30 56 14 54L16 46Q34 48 42 46Z', ROOD, 3) +
      p3('M27 98Q60 108 93 98L95 108Q60 119 25 108Z', WIT, 2.4) + lijn('M34 101q2 -2 4 0M50 104q2 -2 4 0M66 104q2 -2 4 0M82 101q2 -2 4 0', '#D8D2C6', 1.6) +
      p3('M44 62H76V80Q60 88 44 80Z', '#A3232E', 2.2) + lijn('M44 62H76', '#E0505A', 1.6) + hulst(60, 64, 0.8) + lijn('M46 28V44', '#E0505A', 2, 'opacity=".6"');
  }
  // een kleine kerstbal en een vlokje voor het kroontjesbord
  function icKroonKerst(soort) {
    var kl = ['#F6C3B5', '#BFE0C9', '#C9D6F2', '#F2DE9B'], s = '';
    for (var r = 0; r < 2; r++) for (var c = 0; c < 2; c++) s += '<rect x="' + (14 + c * 46) + '" y="' + (14 + r * 46) + '" width="46" height="46" fill="' + kl[r * 2 + c] + '"/>';
    s += '<rect x="14" y="14" width="92" height="92" rx="6" fill="none" stroke="' + I + '" stroke-width="3.4"/>' + lijn('M60 14V106M14 60H106', I, 2);
    if (soort === 'kerstbal') return s + bal(37, 41, 12, ROOD, GOUD) + vlokje(83, 37, 11, BLAUW, 2.2) + vlokje(37, 83, 11, BLAUW, 2.2) + vlokje(83, 83, 11, BLAUW, 2.2);
    return s + vlokje(37, 37, 13, BLAUW, 2.6) + vlokje(83, 83, 13, BLAUW, 2.6) + vlokje(37, 83, 13, BLAUW, 2.6) + bal(83, 41, 11, ROOD, GOUD);
  }
  function icKaartKerst(dier) {
    var rand = dier === 'bal' ? ROOD : dier === 'kat' ? '#5E9CCF' : '#E9B949', s = '';
    s += '<rect x="24" y="8" width="72" height="104" rx="9" fill="' + rand + '" stroke="' + I + '" stroke-width="3.2"/><rect x="30" y="14" width="60" height="92" rx="5" fill="#FFF8E8" stroke="' + I + '" stroke-width="2"/>';
    s += '<rect x="34" y="20" width="52" height="50" rx="3" fill="' + (dier === 'bal' ? '#E4F0E6' : dier === 'kat' ? '#DCEAF6' : '#283766') + '" stroke="' + I + '" stroke-width="1.8"/>';
    if (dier === 'bal') s += lijn('M58 22q2 -4 4 0', I, 1.6) + bal(60, 48, 17, ROOD, GOUD) + '<circle cx="54" cy="46" r="2.4" fill="' + I + '"/><circle cx="66" cy="46" r="2.4" fill="' + I + '"/>' + lijn('M55 53q5 4 10 0', I, 1.8) + p3('M50 63q-3 4 1 5M70 63q3 4 -1 5', 'none', 1.8);
    else if (dier === 'kat') s += p3('M44 36L46 26L54 32Q60 30 66 32L74 26L76 36Q80 48 74 58Q60 66 46 58Q40 48 44 36Z', '#FFFFFF', 2.4) + vlokje(60, 37, 4.2, '#7FB3D8', 1.4) + '<ellipse cx="53" cy="46" rx="2.4" ry="3" fill="#3A6FD8"/><ellipse cx="67" cy="46" rx="2.4" ry="3" fill="#3A6FD8"/>' + p3('M58 52h4l-2 2.4z', '#F49AB0', 1.2) + lijn('M48 52h-7M48 55l-6 2M72 52h7M72 55l6 2', '#B8C4D4', 1.2) + p3('M44 60Q60 68 76 60L78 66Q60 74 42 66Z', '#3A6FD8', 2) + lijn('M50 63v4M58 65v4M66 64v4', WIT, 2);
    else { s += [[40, 30], [52, 24], [70, 26], [80, 34], [62, 22]].map(function (p) { return pd(sterPad(p[0], p[1], 2.4), '#FFF3C4', ''); }).join('');
      s += lijn('M52 40Q46 30 50 22M50 30l-6 -3M68 40Q74 30 70 22M70 30l6 -3', '#B5733A', 2.4) + pd(sterPad(50, 21, 3.6), GOUD, 'stroke="' + I + '" stroke-width="1"') + pd(sterPad(70, 21, 3.6), GOUD, 'stroke="' + I + '" stroke-width="1"') +
        p3('M48 42Q48 34 60 34Q72 34 72 42L70 58Q66 66 60 66Q54 66 50 58Z', '#A66A3A', 2.4) + '<circle cx="55" cy="46" r="2.2" fill="' + I + '"/><circle cx="65" cy="46" r="2.2" fill="' + I + '"/>' +
        '<circle cx="60" cy="58" r="7" fill="#FF6B5E" opacity=".35"/><circle cx="60" cy="58" r="4.2" fill="#E5484D" stroke="' + I + '" stroke-width="1.6"/>'; }
    s += '<rect x="34" y="76" width="52" height="10" rx="2" fill="' + rand + '" opacity=".35"/>' + lijn('M38 81h30', I, 2.2, 'opacity=".55"');
    if (dier === 'rendier') s += lijn('M26 30L94 96M26 54L72 100M44 10L96 62', '#FFFFFF', 7, 'opacity=".28"') + lijn('M26 38L86 98', '#B8E0FF', 4, 'opacity=".35"');
    return s + [48, 60, 72].map(function (x) { return pd('M' + x + ' 92l2.4 4.6 5 .7-3.6 3.5.9 5-4.7-2.4-4.7 2.4.9-5-3.6-3.5 5-.7z', GOUD, 'stroke="' + I + '" stroke-width="1.2" stroke-linejoin="round"'); }).join('');
  }
  function icKerstfiches() {
    var KL = [[ROOD, '#8E1F28'], [GROEN, DGROEN], ['#F4F1EA', '#C9C2B8']];
    var fiche = function (y, k) { var c = KL[k], g = '<ellipse cx="60" cy="' + (y + 6) + '" rx="34" ry="13" fill="' + c[1] + '" stroke="' + I + '" stroke-width="3"/><ellipse cx="60" cy="' + y + '" rx="34" ry="13" fill="' + c[0] + '" stroke="' + I + '" stroke-width="3"/>'; for (var j = 0; j < 8; j++) { var a = j * Math.PI / 4; g += '<rect x="' + r1(60 + Math.cos(a) * 28 - 3) + '" y="' + r1(y + Math.sin(a) * 10.5 - 2) + '" width="6" height="4" rx="1" fill="' + (k === 2 ? ROOD : WIT) + '" transform="rotate(' + r1(a * 57.3) + ' ' + r1(60 + Math.cos(a) * 28) + ' ' + r1(y + Math.sin(a) * 10.5) + ')"/>'; } return g + '<ellipse cx="60" cy="' + y + '" rx="20" ry="7.5" fill="none" stroke="' + GOUD + '" stroke-width="2"/>'; };
    return fiche(88, 1) + fiche(70, 2) + fiche(52, 0) + '<g transform="translate(60 52) scale(1 .38)">' + pd(sterPad(0, 0, 13), GOUD, 'stroke="' + I + '" stroke-width="3"') + '</g>' + fonkel(98, 24);
  }
  // Moeki en Floortje, de portiers van het casino, met hun kerstmutsen: Moeki (grijs gestreept) links, Floortje (donker met
  // oranje vlekken) rechts. De bol van de muts hangt van de ander af (Moeki naar links, Floortje naar rechts), net als in het casino.
  function icMutsen() {
    var r = function (v) { return r1(v); };
    var kat = function (x, y, k, s, K) {
      var g = '<g transform="translate(' + x + ' ' + y + ') rotate(' + (-s * 3) + ') scale(' + k + ')">', X = function (v) { return r(s * v); };
      // het lijf (een borstbeeld) met een gouden strikje: het zijn portiers
      g += p3('M-15 9Q-25 26 -23 44H23Q25 26 15 9Z', K.lijf, 2.4);
      if (K.borst) g += pd('M-9 12Q-12 30 -10 44H10Q12 30 9 12Z', K.borst, '');
      if (K.vlek) g += pd('M' + X(4) + ' 22Q' + X(14) + ' 18 ' + X(20) + ' 26Q' + X(23) + ' 36 ' + X(22) + ' 44H' + X(8) + 'Q' + X(4) + ' 32 ' + X(4) + ' 22Z', K.vlek, '');
      if (K.streep) g += lijn('M-19 24q4 -1 7 1M-21 33q4 -1 7 1M19 24q-4 -1 -7 1M21 33q-4 -1 -7 1', K.streep, 2.2);
      // twee voorpootjes
      [-9, 9].forEach(function (px) { g += p3('M' + (px - 6.5) + ' 44Q' + (px - 6.5) + ' 37 ' + px + ' 37Q' + (px + 6.5) + ' 37 ' + (px + 6.5) + ' 44Z', K.poot || K.lijf, 2) + lijn('M' + (px - 2) + ' 44v-3M' + (px + 2) + ' 44v-3', I, 1.2, 'opacity=".6"'); });
      g += lijn('M-21 44H21', I, 2.4);
      // de oren (onder de muts uit)
      g += p3('M-21 -1L-28 -21L-10 -12Z', K.kop, 2.4) + p3('M21 -1L28 -21L10 -12Z', K.kop, 2.4) + pd('M-19.6 -4.6L-24.6 -18L-13.6 -11.6Z', K.oor, '') + pd('M19.6 -4.6L24.6 -18L13.6 -11.6Z', K.oor, '');
      // de kop
      var kop = 'M-21 3Q-23 -15 0 -16Q23 -15 21 3Q19 18 0 19Q-19 18 -21 3Z';
      g += pd(kop, K.kop, '');
      if (K.vlekKop) g += pd('M' + X(-21) + ' 3Q' + X(-23) + ' -15 ' + X(-3) + ' -16Q' + X(-8) + ' -6 ' + X(-4) + ' 1Q' + X(-9) + ' 11 ' + X(-16) + ' 14Q' + X(-21) + ' 9 ' + X(-21) + ' 3Z', K.vlekKop, '');
      if (K.streep) g += lijn('M-21 0l6 1.4M-20.4 5.4l5.4 .4M21 0l-6 1.4M20.4 5.4l-5.4 .4', K.streep, 2) + lijn('M-5 -14l1.6 5M5 -14l-1.6 5M0 -15v5', K.streep, 2);
      g += pd('M-14 9Q-10 18 0 18Q10 18 14 9Q8 13 0 12Q-8 13 -14 9Z', K.kin, '');
      g += pd(kop, 'none', 'stroke="' + I + '" stroke-width="2.4" stroke-linejoin="round"');
      // de snuit, de ogen, de neus en de snorharen
      g += '<ellipse cx="-4.4" cy="8" rx="5" ry="3.8" fill="' + K.snuit + '"/><ellipse cx="4.4" cy="8" rx="5" ry="3.8" fill="' + K.snuit + '"/>';
      [-8, 8].forEach(function (ox) { g += '<ellipse cx="' + ox + '" cy="-2" rx="4.2" ry="4.6" fill="' + K.oog + '" stroke="' + I + '" stroke-width="1.5"/><ellipse cx="' + ox + '" cy="-1.8" rx="1.4" ry="3.4" fill="' + I + '"/><circle cx="' + (ox - 1.4) + '" cy="-3.8" r="1.2" fill="#FFFFFF"/>'; });
      g += pd('M-2.8 4.6h5.6l-2.8 3.2z', K.neus, 'stroke="' + I + '" stroke-width="1" stroke-linejoin="round"') + lijn('M0 7.8v1.8M-3.6 10.2q1.8 1.6 3.6 -.6q1.8 2.2 3.6 .6', I, 1.3);
      g += lijn('M' + X(9) + ' 7.6L' + X(29) + ' 4.6M' + X(9) + ' 9.6L' + X(29) + ' 10.6M' + X(-9) + ' 7.6L' + X(-21) + ' 5.8M' + X(-9) + ' 9.6L' + X(-21) + ' 10.2', K.snor, 1.2, 'opacity=".85"');
      // het gouden strikje
      g += p3('M0 18L-8.5 13.5V22.5Z', GOUD, 1.6) + p3('M0 18L8.5 13.5V22.5Z', GOUD, 1.6) + '<circle cx="0" cy="18" r="2.6" fill="' + ROOD + '" stroke="' + I + '" stroke-width="1.3"/>';
      // de kerstmuts: een rode punt die opzij hangt, een witte bontrand en een witte bol
      var B = -11;
      g += p3('M' + X(-16) + ' ' + B + 'C' + X(-17) + ' ' + (B - 18) + ' ' + X(-4) + ' ' + (B - 31) + ' ' + X(8) + ' ' + (B - 31) + 'C' + X(18) + ' ' + (B - 31) + ' ' + X(25) + ' ' + (B - 27) + ' ' + X(27) + ' ' + (B - 19) +
        'C' + X(22) + ' ' + (B - 22) + ' ' + X(17) + ' ' + (B - 23) + ' ' + X(12) + ' ' + (B - 21) + 'C' + X(14) + ' ' + (B - 14) + ' ' + X(16) + ' ' + (B - 6) + ' ' + X(16) + ' ' + B + 'Z', ROOD, 2.4);
      g += lijn('M' + X(3) + ' ' + (B - 27.5) + 'C' + X(12) + ' ' + (B - 28) + ' ' + X(19) + ' ' + (B - 26) + ' ' + X(22.5) + ' ' + (B - 21.5), '#8E1F28', 2.6, 'opacity=".6"');
      g += lijn('M' + X(-10) + ' ' + (B - 4) + 'C' + X(-11) + ' ' + (B - 15) + ' ' + X(-4) + ' ' + (B - 24) + ' ' + X(4) + ' ' + (B - 26), '#F07F86', 2.4, 'opacity=".75"');
      g += '<circle cx="' + X(27.5) + '" cy="' + (B - 18) + '" r="5.6" fill="' + WIT + '" stroke="' + I + '" stroke-width="2"/><circle cx="' + X(28.9) + '" cy="' + (B - 16.4) + '" r="2" fill="#E6DED0"/>';
      g += '<rect x="-19" y="' + (B - 4.5) + '" width="38" height="9" rx="4.5" fill="' + WIT + '" stroke="' + I + '" stroke-width="2.2"/>';
      g += [-13, -6.5, 0, 6.5, 13].map(function (bx, i) { return '<circle cx="' + bx + '" cy="' + (B + (i % 2 ? 1.2 : -1.2)) + '" r="1.5" fill="#E2D9C8"/>'; }).join('');
      return g + '</g>';
    };
    var MOEKI = { lijf: '#8F8879', kop: '#9D9687', streep: '#4E473D', borst: '#F1EEE6', poot: '#F1EEE6', kin: '#F1EEE6', snuit: '#F1EEE6', oog: '#D8D070', neus: '#E39A8A', oor: '#D9A898', snor: '#5A534A' };
    var FLOORTJE = { lijf: '#5B4736', kop: '#644E3C', vlek: '#BE7A3E', poot: '#7A6450', vlekKop: '#B9773C', kin: '#8C7258', snuit: '#9C8468', oog: '#A8C25E', neus: '#A86A5E', oor: '#9A7466', snor: '#3A2E26' };
    return '<ellipse cx="60" cy="106" rx="52" ry="5" fill="' + I + '" opacity=".14"/>' + kat(35, 61, 0.98, -1, MOEKI) + kat(85, 62, 0.98, 1, FLOORTJE) +
      fonkel(60, 16);
  }
  function icSneeuwrug() {
    var s = '<rect x="28" y="10" width="64" height="100" rx="9" fill="#1F3A6A" stroke="' + I + '" stroke-width="3.2"/><rect x="34" y="16" width="52" height="88" rx="5" fill="none" stroke="#7FB3D8" stroke-width="1.6"/>';
    [[46, 32, 7], [74, 30, 5], [60, 52, 9], [44, 72, 5], [76, 74, 7], [56, 92, 6], [80, 96, 4]].forEach(function (v) { s += vlokje(v[0], v[1], v[2], '#FFFFFF', 1.8); });
    return s;
  }
  function icRingKerst(soort) {
    var s = '<circle cx="60" cy="62" r="48" fill="#C08A4E" stroke="' + I + '" stroke-width="3"/><circle cx="60" cy="62" r="42" fill="#FBF6E9" stroke="' + I + '" stroke-width="2"/>' + p3('M52 10H68V18H52Z', '#8A8794', 2) + '<circle cx="60" cy="14" r="2" fill="' + I + '"/>';
    var raster = soort === 'ster' ?
      ['.....rr.....', '.r...rr...r.', '.rr.rrrr.rr.', '..rrryyrrr..', 'rrrryyyyrrrr', '..rrryyrrr..', '.rr.rrrr.rr.', '.g...rr...g.', 'gg...gg...gg'] :
      ['....kkkk....', '...kkkkkk...', '....wkwk....', '....wwwwo...', '...bbbbbbb..', '....wwwwbb..', '...wwkwww...', '..wwwkwwww..', 'llllllllllll'];
    var kl = { r: ROOD, y: '#F2C744', g: GROEN, k: '#23252B', w: '#E4EEF8', o: '#E07A2E', b: '#3A6FD8', l: '#BFD6EC' }, y0 = 34;
    raster.forEach(function (rij, j) { for (var i = 0; i < rij.length; i++) { var c = rij[i]; if (c !== '.') s += '<rect x="' + (24 + i * 6) + '" y="' + (y0 + j * 6) + '" width="6" height="6" fill="' + kl[c] + '"/>' + lijn('M' + (24.8 + i * 6) + ' ' + (y0 + j * 6 + 0.8) + 'l4.4 4.4M' + (29.2 + i * 6) + ' ' + (y0 + j * 6 + 0.8) + 'l-4.4 4.4', I, 0.8, 'opacity=".35"'); } });
    return s;
  }
  function icDiner() {
    var s = '<ellipse cx="60" cy="72" rx="52" ry="30" fill="#E8EEF2" stroke="' + I + '" stroke-width="3"/><ellipse cx="60" cy="70" rx="40" ry="21" fill="#FFFFFF" stroke="#C9D2DA" stroke-width="2"/>';
    s += p3('M30 68Q34 56 52 56L74 58Q84 60 86 68Q84 76 74 78L52 80Q34 80 30 68Z', '#D8402E', 2.6) + lijn('M58 57V79M66 58V78M74 59V77', '#A82A22', 1.8);
    s += p3('M30 68L18 60L20 68L18 76Z', '#C8322A', 2) + p3('M84 62Q96 50 104 54Q100 60 92 60Q100 62 102 66Q94 70 86 66Z', '#D8402E', 2) + p3('M84 74Q96 86 104 82Q100 76 92 76Q100 74 102 70Q94 66 86 70Z', '#D8402E', 2);
    s += p3('M40 64Q46 60 54 62Q54 70 44 72Q38 70 40 64Z', '#F3E1C2', 1.6) + '<circle cx="47" cy="66" r="1.4" fill="' + GROEN + '"/><circle cx="51" cy="64" r="1.2" fill="#E07A2E"/>';
    [[36, 86], [48, 90], [62, 90], [76, 88], [88, 82]].forEach(function (p) { s += '<circle cx="' + p[0] + '" cy="' + p[1] + '" r="6.4" fill="#6FAE4E" stroke="' + I + '" stroke-width="2"/>' + lijn('M' + (p[0] - 4) + ' ' + p[1] + 'q4 -4 8 0M' + p[0] + ' ' + (p[1] - 5) + 'v9', '#3F7A2C', 1.4); });
    return s + hulst(96, 42, 0.7) + fonkel(20, 30);
  }
  // een boom in lagen (midden x, onder y, hoogte h); met lampjes en ballen
  function boompje(x, y, h, versier) {
    var b = h * 0.42, s = p3('M' + r1(x - h * 0.06) + ' ' + y + 'h' + r1(h * 0.12) + 'v' + r1(-h * 0.14) + 'h' + r1(-h * 0.12) + 'z', '#6E4A30', 2);
    [[0.86, 1], [0.6, 0.78], [0.34, 0.54]].forEach(function (t) { var yb = y - h * 0.14 - (1 - t[0]) * h * 0.55, bt = b * t[1], top = yb - h * 0.42; s += p3('M' + r1(x - bt) + ' ' + r1(yb) + 'Q' + x + ' ' + r1(yb + h * 0.05) + ' ' + r1(x + bt) + ' ' + r1(yb) + 'L' + x + ' ' + r1(top) + 'Z', GROEN, 2.6) + lijn('M' + r1(x - bt * 0.8) + ' ' + r1(yb - 2) + 'Q' + x + ' ' + r1(yb + 2) + ' ' + r1(x + bt * 0.8) + ' ' + r1(yb - 2), '#7ACB7F', 1.6, 'opacity=".6"'); });
    if (versier) versier.forEach(function (v) { s += v[3] === 'l' ? '<circle cx="' + r1(x + v[0] * b) + '" cy="' + r1(y - v[1] * h) + '" r="' + r1(h * 0.025) + '" fill="' + v[2] + '" stroke="' + I + '" stroke-width="1"/>' : bal(r1(x + v[0] * b), r1(y - v[1] * h), r1(h * 0.045), v[2]); });
    return s;
  }
  function icBoompje() {
    return p3('M40 112L44 92H76L80 112Z', ROOD, 2.6) + lijn('M42 100H78', GOUD, 3) + boompje(60, 94, 84, [[-0.55, 0.3, GOUD], [0.5, 0.36, BLAUW], [-0.2, 0.52, '#E07A2E'], [0.3, 0.62, GOUD], [0, 0.78, ROOD], [-0.4, 0.45, '#FFF1C9', 'l'], [0.15, 0.44, '#F2C744', 'l'], [0.42, 0.56, '#FFF1C9', 'l'], [-0.1, 0.68, '#F2C744', 'l']]) +
      pd(sterPad(60, 10, 8), GOUD, 'stroke="' + I + '" stroke-width="2" stroke-linejoin="round"');
  }
  function icHuisboom() {
    return boompje(54, 110, 100, [[-0.6, 0.28, ROOD], [0.55, 0.32, GOUD], [-0.25, 0.5, BLAUW], [0.3, 0.58, ROOD], [0, 0.74, GOUD], [-0.45, 0.42, '#FFF1C9', 'l'], [0.2, 0.44, '#F2C744', 'l'], [0.45, 0.52, '#FFF1C9', 'l']]) +
      pd(sterPad(54, 12, 7), GOUD, 'stroke="' + I + '" stroke-width="2" stroke-linejoin="round"') +
      p3('M120 60Q100 58 92 64Q88 70 94 74Q102 74 120 70Z', '#9A8F86', 2.4) + lijn('M95 66l-3 -2M96 70l-4 1', I, 1.6) + bal(84, 92, 6, GOUD) + lijn('M78 104l-4 2M90 104l4 2', '#B8C4D4', 1.6);
  }
  function icKerstmarkt() {
    var s = '<rect x="6" y="10" width="108" height="100" rx="10" fill="#1F2B52" stroke="' + I + '" stroke-width="3"/>';
    [[20, 22], [44, 18], [90, 24], [104, 40], [70, 16]].forEach(function (p) { s += '<circle cx="' + p[0] + '" cy="' + p[1] + '" r="1.6" fill="#FFF3C4"/>'; });
    s += p3('M8 92Q60 84 112 92V108H8Z', '#EEF4FA', 2.2) + p3('M20 92V56H72V92Z', '#A0733F', 2.4) + lijn('M24 64H68M24 74H68', '#7A4E2D', 1.6) + p3('M24 92V78H68V92Z', '#6E4A30', 2);
    s += p3('M14 58L28 38H64L78 58Z', ROOD, 2.6) + lijn('M24 46L34 58M38 40L46 58M52 40L56 58M66 46L64 58', WIT, 4, 'opacity=".9"') + p3('M26 38Q46 30 66 38Q46 34 26 38Z', WIT, 2);
    s += lijn('M16 60Q30 66 46 60Q60 66 76 60', '#3A3A40', 1.2) + [[22, 62], [32, 64], [42, 62], [52, 63], [62, 63], [72, 61]].map(function (p, i) { return '<circle cx="' + p[0] + '" cy="' + p[1] + '" r="2.4" fill="' + ['#F2C744', '#E5484D', '#3FB37F', '#FFF1C9'][i % 4] + '"/>'; }).join('');
    s += '<circle cx="34" cy="84" r="4" fill="#C98A4E" stroke="' + I + '" stroke-width="1.4"/><circle cx="46" cy="84" r="4" fill="#C98A4E" stroke="' + I + '" stroke-width="1.4"/><circle cx="58" cy="84" r="4" fill="#C98A4E" stroke="' + I + '" stroke-width="1.4"/>';
    return s + boompje(94, 96, 56, [[-0.4, 0.4, ROOD], [0.35, 0.55, GOUD], [0, 0.72, BLAUW]]) + pd(sterPad(94, 38, 5), GOUD, 'stroke="' + I + '" stroke-width="1.4"');
  }
  function icSneeuwvlaai() {
    var s = '<circle cx="60" cy="62" r="46" fill="#C98A4E" stroke="' + I + '" stroke-width="3.2"/><circle cx="60" cy="62" r="36" fill="#A3232E" stroke="' + I + '" stroke-width="2.2"/>';
    for (var k = -2; k <= 2; k++) s += lijn('M' + (40 + (k + 2) * 10) + ' 30V94M28 ' + (42 + (k + 2) * 10) + 'H92', '#E0B27A', 5, 'opacity=".95"');
    s += '<circle cx="60" cy="62" r="36" fill="none" stroke="' + I + '" stroke-width="2.2"/>';
    [[44, 46, 10], [70, 40, 8], [78, 66, 11], [52, 76, 12], [34, 64, 7], [62, 58, 7], [88, 52, 6]].forEach(function (p) { s += '<circle cx="' + p[0] + '" cy="' + p[1] + '" r="' + p[2] + '" fill="#FFFFFF" opacity=".82"/>'; });
    for (var a = 0; a < 16; a++) { var t = a * Math.PI / 8; s += '<circle cx="' + r1(60 + Math.cos(t) * 42) + '" cy="' + r1(62 + Math.sin(t) * 42) + '" r="3" fill="#FFFFFF" opacity=".75"/>'; }
    return s + pd(sterPad(98, 22, 7), '#FFF3C4', 'stroke="' + I + '" stroke-width="1.4"') + pd(sterPad(22, 100, 5), '#FFF3C4', 'stroke="' + I + '" stroke-width="1.2"');
  }
  function icPiek() {
    var s = '';
    for (var k = 0; k < 12; k++) { var a = k * Math.PI / 6; s += lijn('M' + r1(60 + Math.cos(a) * 28) + ' ' + r1(70 + Math.sin(a) * 28) + 'L' + r1(60 + Math.cos(a) * 46) + ' ' + r1(70 + Math.sin(a) * 46), '#F6CB2F', 3.4, 'opacity=".5"'); }
    s += p3('M60 6L66 40H54Z', '#E9B949', 2.6) + lijn('M60 10L57 38', '#FFF3C4', 2);
    s += '<circle cx="60" cy="54" r="15" fill="#E9B949" stroke="' + I + '" stroke-width="3"/>' + lijn('M50 48q4 -6 10 -7', '#FFF3C4', 3);
    s += p3('M52 68Q60 74 68 68L66 96Q60 102 54 96Z', '#E9B949', 2.6) + lijn('M57 74V94', '#FFF3C4', 2) + p3('M50 98H70V110H50Z', '#C9CED6', 2.4) + lijn('M55 98v12M60 98v12M65 98v12', '#8E929C', 1.2);
    return s + fonkel(94, 26) + fonkel(24, 40);
  }
  function icSneeuwbol() {
    var s = p3('M26 96Q60 108 94 96L100 112H20Z', '#7A4E2D', 2.8) + lijn('M24 104Q60 114 96 104', GOUD, 3);
    s += '<circle cx="60" cy="56" r="42" fill="#DCEEFA" stroke="' + I + '" stroke-width="3.2"/>';
    s += p3('M22 76Q60 64 98 76Q90 92 60 98Q30 92 22 76Z', '#FFFFFF', 2);
    s += p3('M42 78V62L56 50L70 62V78Z', '#C8323C', 2.2) + p3('M38 63L56 46L74 63L70 63L56 51L42 63Z', '#FFFFFF', 1.8) + '<rect x="52" y="66" width="8" height="12" fill="#6E4A30" stroke="' + I + '" stroke-width="1.4"/><rect x="62" y="62" width="6" height="6" fill="#F6CB2F" stroke="' + I + '" stroke-width="1.2"/>';
    s += boompje(84, 80, 28) + boompje(30, 82, 22);
    [[40, 30], [62, 22], [80, 36], [34, 50], [88, 54], [52, 40], [72, 46], [46, 60]].forEach(function (p) { s += '<circle cx="' + p[0] + '" cy="' + p[1] + '" r="2" fill="#FFFFFF" stroke="#A9C6DE" stroke-width=".8"/>'; });
    return s + lijn('M30 36Q34 22 48 16', '#FFFFFF', 4, 'opacity=".85"');
  }
  // ---------- de Sint (x, y: zijn voeten). Een eigen tekening: een rode mantel met een gouden rand, een witte albe, een mijter en een staf.
  function sint(x, y, s) {
    var g = '<g class="fb-sint" transform="translate(' + x + ' ' + y + ') scale(' + (s || 1) + ')">';
    // de staf, met een gouden krul
    g += '<path d="M25 0V-100" stroke="#8B6418" stroke-width="5" stroke-linecap="round"/><path d="M25 0V-100" stroke="' + GOUD + '" stroke-width="3" stroke-linecap="round"/>';
    g += '<path d="M25 -100C25 -114 42 -116 43 -104C44 -95 33 -93 32 -100C31 -104 36 -106 38 -103" fill="none" stroke="#8B6418" stroke-width="5.4" stroke-linecap="round"/><path d="M25 -100C25 -114 42 -116 43 -104C44 -95 33 -93 32 -100C31 -104 36 -106 38 -103" fill="none" stroke="' + GOUD + '" stroke-width="3.2" stroke-linecap="round"/>';
    // de albe (wit, met een kanten zoom) en de mantel
    g += pd('M-14 0L-10 -60H10L14 0Z', WIT) + pd('M-14 0q2.3 -4 4.6 0t4.6 0 4.6 0 4.6 0 4.6 0 4.6 0', 'none', 'stroke="#C9C0B0" stroke-width="1.4"');
    g += pd('M-27 0C-28 -24 -24 -46 -17 -62Q0 -71 17 -62C24 -46 28 -24 27 0H14L10 -60H-10L-14 0Z', ROOD) + pd('M-14 0L-10 -60M14 0L10 -60M-27 0H-14M14 0H27', 'none', 'stroke="' + GOUD + '" stroke-width="3"');
    g += pd('M-22 -40Q-20 -24 -21 -6', 'none', 'stroke="#A52634" stroke-width="2.4" stroke-linecap="round"') + pd('M22 -40Q20 -24 21 -6', 'none', 'stroke="#A52634" stroke-width="2.4" stroke-linecap="round"');
    g += '<circle cx="0" cy="-60" r="3.4" fill="' + GOUD + '" stroke="' + I + '" stroke-width="1.4"/>';
    // de armen: links zwaait hij, rechts houdt hij de staf vast (witte handschoenen)
    g += '<g class="fb-zwaai-sint">' + pd('M-15 -56C-24 -60 -30 -70 -33 -82', 'none', 'stroke="' + ROOD + '" stroke-width="9" stroke-linecap="round"') + pd('M-15 -56C-24 -60 -30 -70 -33 -82', 'none', 'stroke="' + I + '" stroke-width="1.2" stroke-linecap="round" opacity=".0"') + '<circle cx="-33.5" cy="-86" r="5" fill="#FFFFFF" stroke="' + I + '" stroke-width="1.8"/><path d="M-37 -88l-3 -5M-34.5 -90l-1 -6M-31.5 -90l1 -5.5" stroke="' + I + '" stroke-width="1.4" stroke-linecap="round"/></g>';
    g += pd('M15 -55C21 -50 24 -45 25 -40', 'none', 'stroke="' + ROOD + '" stroke-width="9" stroke-linecap="round"') + '<circle cx="25" cy="-40" r="5" fill="#FFFFFF" stroke="' + I + '" stroke-width="1.8"/><circle cx="23" cy="-38" r="1.6" fill="' + GOUD + '"/>';
    // het hoofd, de baard en de mijter
    g += '<circle cx="0" cy="-74" r="10.5" fill="#F1C9A5" stroke="' + I + '" stroke-width="2"/><circle cx="-5.5" cy="-71" r="2.6" fill="#F2A08C" opacity=".7"/><circle cx="5.5" cy="-71" r="2.6" fill="#F2A08C" opacity=".7"/>';
    g += pd('M-11 -74C-13 -60 -9 -46 0 -40C9 -46 13 -60 11 -74C7 -66 3 -67 0 -68C-3 -67 -7 -66 -11 -74Z', '#FFFFFF');
    g += pd('M-6 -55Q0 -52 6 -55M-4 -48Q0 -46 4 -48', 'none', 'stroke="#D8D2C6" stroke-width="1.6" stroke-linecap="round"');
    g += pd('M-7 -68Q-3 -71 0 -68Q3 -71 7 -68Q4 -64 0 -66Q-4 -64 -7 -68Z', '#FFFFFF', 'stroke="' + I + '" stroke-width="1.4"') + '<circle cx="-3.8" cy="-75.5" r="1.3" fill="' + I + '"/><circle cx="3.8" cy="-75.5" r="1.3" fill="' + I + '"/>';
    g += pd('M-7.5 -79.5q3.5 -2.5 6 -.6M7.5 -79.5q-3.5 -2.5 -6 -.6', 'none', 'stroke="#FFFFFF" stroke-width="2.6" stroke-linecap="round"');
    g += pd('M-11.5 -82L-10 -102Q0 -118 10 -102L11.5 -82Z', ROOD) + pd('M-11.5 -82H11.5', 'none', 'stroke="' + GOUD + '" stroke-width="4"') + pd('M-11 -83H11', 'none', 'stroke="' + I + '" stroke-width="1"');
    g += pd('M0 -112V-85', 'none', 'stroke="' + GOUD + '" stroke-width="2.6"') + pd('M-4.5 -101H4.5M0 -105.5V-96.5', 'none', 'stroke="' + GOUD + '" stroke-width="3.2" stroke-linecap="round"') + '<circle cx="0" cy="-101" r="1.6" fill="' + ROOD + '"/>';
    return g + '</g>';
  }
  // ---------- een roetveegpiet: een gewone huidskleur met een paar vegen roet van de schoorsteen, een kleurig pak met pofmouwen en een
  // pofbroek, een witte plooikraag en een baret met een grote veer. Wat hij vasthoudt: 'zwaai', 'zak' (een zak met pepernoten) of 'touw'.
  function piet(x, y, k, s, doet) {
    var g = '<g class="fb-piet" transform="translate(' + x + ' ' + y + ') scale(' + (s || 1) + ')">';
    g += pd('M-6 0V-16M6 0V-16', 'none', 'stroke="' + k.kous + '" stroke-width="5" stroke-linecap="round"');
    g += pd('M-11 1q0 -5 5 -5h4v5zM11 1q0 -5 -5 -5h-4v5z', I, 'stroke="' + I + '" stroke-width="1"') + '<rect x="-7" y="-3.6" width="3" height="2.4" fill="' + GOUD + '"/><rect x="4" y="-3.6" width="3" height="2.4" fill="' + GOUD + '"/>';
    // de pofbroek, gestreept
    g += pd('M-13 -16C-15 -26 -10 -31 0 -31C10 -31 15 -26 13 -16C8 -13 -8 -13 -13 -16Z', k.broek) + pd('M-6 -30Q-8 -22 -6 -14M0 -31V-13M6 -30Q8 -22 6 -14', 'none', 'stroke="' + k.streep + '" stroke-width="2.4"');
    // het wambuis met gouden knoopjes
    g += pd('M-10 -29L-11 -50Q0 -54 11 -50L10 -29Z', k.pak) + '<circle cx="0" cy="-45" r="1.4" fill="' + GOUD + '"/><circle cx="0" cy="-39" r="1.4" fill="' + GOUD + '"/><circle cx="0" cy="-33" r="1.4" fill="' + GOUD + '"/>';
    // de armen
    var arm = function (lx, ly, hx, hy, kl) { return '<g' + (kl ? ' class="' + kl + '"' : '') + '>' + pd('M' + lx + ' ' + ly + 'Q' + ((lx + hx) / 2 + (hx > 0 ? 3 : -3)) + ' ' + ((ly + hy) / 2) + ' ' + hx + ' ' + hy, 'none', 'stroke="' + I + '" stroke-width="8.4" stroke-linecap="round"') + pd('M' + lx + ' ' + ly + 'Q' + ((lx + hx) / 2 + (hx > 0 ? 3 : -3)) + ' ' + ((ly + hy) / 2) + ' ' + hx + ' ' + hy, 'none', 'stroke="' + k.mouw + '" stroke-width="5.6" stroke-linecap="round"') + '<circle cx="' + hx + '" cy="' + hy + '" r="3.6" fill="' + k.huid + '" stroke="' + I + '" stroke-width="1.5"/></g>'; };
    if (doet === 'zak') g += pd('M-20 -26c-4 -2 -6 -12 2 -15c6 -1 11 4 9 10c-1 5 -6 7 -11 5z', '#C9A267') + pd('M-18 -40q3 -3 6 0', 'none', 'stroke="' + I + '" stroke-width="1.6"') + arm(-9, -47, -16, -36);
    else g += arm(-9, -47, -15, -32);
    g += doet === 'touw' ? arm(9, -47, 20, -40) + pd('M20 -40Q40 -22 66 -8', 'none', 'stroke="#C9A267" stroke-width="2.6" stroke-linecap="round"') : arm(9, -47, 16, -64, 'fb-zwaai');
    g += pd('M-13 -50C-14 -45 -6 -44 -5 -49M13 -50C14 -45 6 -44 5 -49', k.mouw, 'stroke="' + I + '" stroke-width="1.6"');
    // de plooikraag
    g += '<ellipse cx="0" cy="-52" rx="11" ry="3.8" fill="#FFFFFF" stroke="' + I + '" stroke-width="1.6"/>' + pd('M-8 -53.5v3M-4 -54.5v4M0 -55v4.6M4 -54.5v4M8 -53.5v3', 'none', 'stroke="#C9C0B0" stroke-width="1"');
    // het hoofd: haar aan de zijkant, oren, ogen, een lach, blosjes en een paar roetvegen
    g += '<circle cx="0" cy="-62" r="9.4" fill="' + k.huid + '" stroke="' + I + '" stroke-width="2"/>';
    g += '<circle cx="-9.4" cy="-61" r="2.4" fill="' + k.huid + '" stroke="' + I + '" stroke-width="1.4"/><circle cx="9.4" cy="-61" r="2.4" fill="' + k.huid + '" stroke="' + I + '" stroke-width="1.4"/>';
    g += pd('M-9 -64q0 -6 4 -8M9 -64q0 -6 -4 -8', 'none', 'stroke="' + k.haar + '" stroke-width="3.4" stroke-linecap="round"');
    g += '<circle cx="-3.4" cy="-63" r="1.3" fill="' + I + '"/><circle cx="3.4" cy="-63" r="1.3" fill="' + I + '"/>' + pd('M-3.6 -58q3.6 3 7.2 0', 'none', 'stroke="' + I + '" stroke-width="1.5" stroke-linecap="round"');
    g += '<circle cx="-5.6" cy="-59.4" r="2.2" fill="#F2A08C" opacity=".55"/><circle cx="5.6" cy="-59.4" r="2.2" fill="#F2A08C" opacity=".55"/>';
    g += pd('M-7.2 -60.6q2 -1.6 3.6 -.2M3.8 -57.6q2 -.8 3.4 .4M1.2 -67.6q1.8 -1 3 .2', 'none', 'stroke="#4A4650" stroke-width="1.8" stroke-linecap="round" opacity=".42"');
    // de baret met een grote veer
    g += pd('M-12 -68C-12 -74 -4 -77 3 -76C10 -75 15 -72 13 -68C7 -66 -6 -66 -12 -68Z', k.baret) + pd('M-11 -68.4C-5 -66.6 7 -66.6 12.6 -68.6', 'none', 'stroke="' + GOUD + '" stroke-width="1.8"');
    g += pd('M8 -73C14 -82 22 -86 26 -84C22 -82 20 -78 17 -74C21 -76 24 -75 25 -73C18 -70 12 -70 8 -73Z', k.veer, 'stroke="' + I + '" stroke-width="1.3" stroke-linejoin="round"');
    return g + '</g>';
  }
  var PIET = [
    { pak: '#6A4C9C', mouw: '#E9B949', broek: '#6A4C9C', streep: '#E9B949', kous: '#E9B949', baret: '#3E2F6B', veer: '#FBF6E9', huid: '#F1C9A5', haar: '#7A4E2D' },
    { pak: '#2E8B62', mouw: '#E07A2E', broek: '#E07A2E', streep: '#2E8B62', kous: '#2E8B62', baret: '#C8323C', veer: '#F6CB2F', huid: '#C68C5E', haar: '#3A2414' },
    { pak: '#2F4C8F', mouw: '#C8323C', broek: '#C8323C', streep: '#2F4C8F', kous: '#C8323C', baret: '#2F4C8F', veer: '#E9B949', huid: '#E8B48C', haar: '#B9822F' },
    { pak: '#C8323C', mouw: '#2F4C8F', broek: '#2F4C8F', streep: '#E9B949', kous: '#2F4C8F', baret: '#E9B949', veer: '#C8323C', huid: '#8D5A3B', haar: '#2A1A10' }
  ];
  // ---------- het paard van de Sint: een schimmel met een rood zadeldek (x, y: de hoeven)
  function paard(x, y) {
    var g = '<g class="fb-paard" transform="translate(' + x + ' ' + y + ')">';
    g += pd('M18 -30C30 -32 34 -18 30 -8', 'none', 'stroke="#C9C5CC" stroke-width="5" stroke-linecap="round"');
    g += pd('M-14 0V-16M-6 0V-17M10 0V-17M17 0V-16', 'none', 'stroke="' + I + '" stroke-width="5.6" stroke-linecap="round"') + pd('M-14 0V-16M-6 0V-17M10 0V-17M17 0V-16', 'none', 'stroke="#ECEAEE" stroke-width="3.4" stroke-linecap="round"');
    g += '<ellipse cx="2" cy="-24" rx="22" ry="11" fill="#ECEAEE" stroke="' + I + '" stroke-width="2"/><ellipse cx="9" cy="-21" rx="6" ry="3" fill="#D9D5DC"/>';
    g += pd('M-4 -33h16v13h-16z', ROOD) + pd('M-4 -22h16', 'none', 'stroke="' + GOUD + '" stroke-width="2.4"');
    g += pd('M-16 -28C-22 -36 -24 -44 -22 -50L-12 -48C-12 -42 -10 -36 -6 -32Z', '#ECEAEE');
    g += pd('M-30 -50C-31 -56 -26 -60 -20 -58L-16 -54C-16 -48 -22 -44 -28 -45C-31 -46 -31 -48 -30 -50Z', '#ECEAEE') + '<circle cx="-23" cy="-53" r="1.3" fill="' + I + '"/><circle cx="-29" cy="-47.6" r=".9" fill="' + I + '"/>';
    g += pd('M-19 -58l1 -6 3 5z', '#ECEAEE', 'stroke="' + I + '" stroke-width="1.4"') + pd('M-17 -58C-12 -54 -10 -46 -8 -36', 'none', 'stroke="#B9B4BE" stroke-width="3.4" stroke-linecap="round"');
    g += pd('M-28 -49L-17 -54L-12 -47', 'none', 'stroke="' + ROOD + '" stroke-width="1.6"');
    return g + '</g>';
  }
  // ---------- de Stoomboot: een stoomboot met een kajuit, een stuurhuis, een hoge schoorsteen, reddingsboeien en vlaggetjes
  function boot() {
    var s = '<g id="fb-boot" class="fb-boot"><g class="fb-dein">';
    s += '<g class="fb-rook">' + [0, 1, 2, 3, 4].map(function (i) { return '<circle class="fb-wolk" style="--i:' + i + '" cx="597" cy="94" r="' + (9 + i * 2.2) + '" fill="var(--fb-rook)"/>'; }).join('') + '</g>';
    // de mast en de lijn met vlaggetjes van de boeg via de mast naar de vlaggenstok achteraan
    s += pd('M398 230V62', 'none', 'stroke="' + I + '" stroke-width="6" stroke-linecap="round"') + pd('M398 230V62', 'none', 'stroke="#8E5A3A" stroke-width="3.6" stroke-linecap="round"') + pd('M384 98H412', 'none', 'stroke="#8E5A3A" stroke-width="3.6" stroke-linecap="round"');
    s += pd('M400 64h22l-6 5 6 5h-22z', ROOD, 'stroke="' + I + '" stroke-width="1.6" stroke-linejoin="round"');
    var lijn = function (ax, ay, cx, cy, bx, by, n, start) { var t = pd('M' + ax + ' ' + ay + 'Q' + cx + ' ' + cy + ' ' + bx + ' ' + by, 'none', 'stroke="' + I + '" stroke-width="1.1" opacity=".7"'); for (var i = 1; i < n; i++) { var u = i / n, x = (1 - u) * (1 - u) * ax + 2 * u * (1 - u) * cx + u * u * bx, y = (1 - u) * (1 - u) * ay + 2 * u * (1 - u) * cy + u * u * by; t += '<path class="fb-vlagje" d="M' + r1(x - 4) + ' ' + r1(y) + 'h8l-4 9z" fill="' + [ROOD, GOUD, '#2F4C8F', WIT, '#2E8B62'][(i + start) % 5] + '" stroke="' + I + '" stroke-width=".7"/>'; } return t; };
    s += lijn(328, 226, 352, 150, 398, 64, 10, 0) + lijn(398, 64, 560, 70, 718, 190, 16, 3);
    // de vlaggenstok achteraan, met een wapperende vlag
    s += pd('M718 232V188', 'none', 'stroke="' + I + '" stroke-width="2.6"') + '<g class="fb-vlag">' + pd('M719 190h24v5h-24z', '#AE1C28', 'stroke="none"') + pd('M719 195h24v5h-24z', '#FFFFFF', 'stroke="none"') + pd('M719 200h24v5h-24z', '#21468B', 'stroke="none"') + pd('M719 190h24v15h-24z', 'none', 'stroke="' + I + '" stroke-width="1.2"') + '</g>';
    // de schoorsteen
    s += pd('M580 190V104h34V190', '#C8323C') + pd('M580 114h34v10h-34z', WIT, 'stroke="' + I + '" stroke-width="1.6"') + pd('M577 96h40v10h-40z', I, 'stroke="' + I + '" stroke-width="1.6"') + pd('M586 128V186', 'none', 'stroke="#E8676E" stroke-width="3" opacity=".7"');
    // de kajuit met ramen, een deur en twee reddingsboeien
    s += pd('M436 230V194Q436 188 442 188H652Q658 188 658 194V230Z', WIT);
    for (var x = 452; x < 600; x += 26) s += '<rect class="fb-raam" x="' + x + '" y="199" width="15" height="13" rx="2" fill="var(--fb-glas)" stroke="' + I + '" stroke-width="1.6"/>';
    s += '<rect x="610" y="196" width="18" height="34" rx="2" fill="#7A4E2D" stroke="' + I + '" stroke-width="1.6"/><circle cx="624" cy="214" r="1.6" fill="' + GOUD + '"/>';
    [[642, 211]].forEach(function (b) { s += '<circle cx="' + b[0] + '" cy="' + b[1] + '" r="8" fill="none" stroke="' + I + '" stroke-width="7"/><circle cx="' + b[0] + '" cy="' + b[1] + '" r="8" fill="none" stroke="#FFFFFF" stroke-width="4.6"/><circle cx="' + b[0] + '" cy="' + b[1] + '" r="8" fill="none" stroke="' + ROOD + '" stroke-width="4.6" stroke-dasharray="6.3 6.3"/>'; });
    // het bovendek met een reling en het stuurhuis
    s += pd('M440 188V178M466 188V178M492 188V178M580 188V178M610 188V178M636 188V178M656 188V178M440 178H656', 'none', 'stroke="' + I + '" stroke-width="1.8"');
    s += pd('M470 188V160Q470 156 474 156H560Q564 156 564 160V188Z', WIT) + pd('M464 158L470 148H564L570 158Z', '#8E5A3A');
    s += [478, 506, 534].map(function (x) { return '<rect class="fb-raam" x="' + x + '" y="163" width="20" height="14" rx="2" fill="var(--fb-glas)" stroke="' + I + '" stroke-width="1.6"/>'; }).join('');
    s += pd('M548 148V138h6V148', '#D9A72E', 'stroke="' + I + '" stroke-width="1.4"');
    // aan dek: de Sint voorop, een Piet met het touw, een Piet bovenop, en achteraan het paard
    s += piet(436, 188, PIET[2], 0.82) + paard(684, 230) + sint(372, 230, 1.02) + piet(416, 230, PIET[0], 0.95, 'touw');
    // de romp: donkerblauw met een rode streep bij het water, patrijspoorten, een anker en de naam
    s += pd('M330 236H714', 'none', 'stroke="' + I + '" stroke-width="2"') + pd('M334 230V219M352 230V219M370 230V219M664 230V219M684 230V219M704 230V219M332 219H376M662 219H712', 'none', 'stroke="' + I + '" stroke-width="1.8"');
    s += pd('M322 228L722 232L706 270Q520 288 350 274Q334 256 322 228Z', '#1F2E57', 'stroke="' + I + '" stroke-width="2.6" stroke-linejoin="round"');
    s += pd('M341 262Q520 276 710 260L706 270Q520 288 350 274Z', ROOD, 'stroke="none"') + pd('M326 236L719 239', 'none', 'stroke="#FFFFFF" stroke-width="2.6"');
    for (var i = 0; i < 8; i++) s += '<circle class="fb-raam" cx="' + (454 + i * 31) + '" cy="250" r="5" fill="var(--fb-glas)" stroke="#FFFFFF" stroke-width="2.2"/>';
    s += pd('M352 242v12M347 246h10M346 252q6 6 12 0', 'none', 'stroke="' + GOUD + '" stroke-width="2" stroke-linecap="round"');
    s += '<text x="398" y="256" font-family="Bricolage Grotesque, system-ui, sans-serif" font-weight="800" font-size="12.5" letter-spacing="1.6" fill="#FFFFFF" text-anchor="middle">STOOMBOOT</text>';
    s += pd('M322 228Q310 250 304 262', 'none', 'stroke="#FFFFFF" stroke-width="3" stroke-linecap="round" class="fb-boeggolf" opacity="0"');
    return s + '</g></g>';
  }
  // ---------- de Stoomboot in de verte (vóór de intocht): klein, in het water tussen de kades, met rook uit de schoorsteen
  function verreBoot() {
    var s = '<g class="fb-verweg"><g transform="translate(612 238) scale(.17)"><g class="fb-dein">';
    s += [0, 1, 2, 3].map(function (i) { return '<circle class="fb-wolk" style="--i:' + i + '" cx="75" cy="-140" r="' + (24 + i * 6) + '" fill="var(--fb-rook)"/>'; }).join('');
    s += pd('M-124 2V-166', 'none', 'stroke="' + I + '" stroke-width="9" stroke-linecap="round"') + pd('M-122 -164h40l-10 9 10 9h-40z', ROOD, 'stroke="' + I + '" stroke-width="5"');
    s += pd('M-196 -2Q-170 -90 -124 -164Q20 -150 190 -40', 'none', 'stroke="' + I + '" stroke-width="4" stroke-dasharray="14 10" opacity=".7"');
    s += pd('M58 -40V-128H92V-40Z', ROOD, 'stroke="' + I + '" stroke-width="6"') + pd('M58 -116h34v12h-34z', WIT, 'stroke="' + I + '" stroke-width="5"') + pd('M53 -136h44v12h-44z', I);
    s += pd('M-86 2V-36Q-86 -42 -80 -42H130Q136 -42 136 -36V2Z', WIT, 'stroke="' + I + '" stroke-width="6"');
    for (var x = -70; x < 110; x += 30) s += '<rect class="fb-raam" x="' + x + '" y="-30" width="16" height="14" fill="var(--fb-glas)" stroke="' + I + '" stroke-width="5"/>';
    s += pd('M-50 -42V-70H40V-42Z', WIT, 'stroke="' + I + '" stroke-width="6"') + pd('M-58 -68L-50 -80H40L48 -68Z', '#8E5A3A', 'stroke="' + I + '" stroke-width="5"');
    s += pd('M-200 0L200 4L184 42Q0 60 -172 46Q-188 28 -200 0Z', '#1F2E57', 'stroke="' + I + '" stroke-width="7" stroke-linejoin="round"');
    s += pd('M-181 34Q0 48 188 32L184 42Q0 60 -172 46Z', ROOD) + pd('M-196 8L197 12', 'none', 'stroke="#FFFFFF" stroke-width="8"');
    return s + '</g></g></g>';
  }
  // ---------- een grachtenhuis: een trapgevel, halsgevel, klokgevel of tuitgevel, met witte ramen, een deur en een hijsbalk
  function huis(x, b, h, kleur, soort, Y, deur) {
    var top = Y - h, t = '<g>', c = function (fx) { return r1(x + b * fx); };
    var gevel = soort === 'trap' ? 'M' + x + ' ' + top + 'H' + c(.12) + 'V' + (top - 9) + 'H' + c(.24) + 'V' + (top - 18) + 'H' + c(.36) + 'V' + (top - 27) + 'H' + c(.64) + 'V' + (top - 18) + 'H' + c(.76) + 'V' + (top - 9) + 'H' + c(.88) + 'V' + top + 'H' + (x + b)
      : soort === 'hals' ? 'M' + x + ' ' + top + 'Q' + c(.2) + ' ' + (top - 2) + ' ' + c(.28) + ' ' + (top - 14) + 'V' + (top - 30) + 'Q' + c(.5) + ' ' + (top - 40) + ' ' + c(.72) + ' ' + (top - 30) + 'V' + (top - 14) + 'Q' + c(.8) + ' ' + (top - 2) + ' ' + (x + b) + ' ' + top
      : soort === 'klok' ? 'M' + x + ' ' + top + 'C' + x + ' ' + (top - 10) + ' ' + c(.2) + ' ' + (top - 10) + ' ' + c(.24) + ' ' + (top - 22) + 'C' + c(.3) + ' ' + (top - 40) + ' ' + c(.7) + ' ' + (top - 40) + ' ' + c(.76) + ' ' + (top - 22) + 'C' + c(.8) + ' ' + (top - 10) + ' ' + (x + b) + ' ' + (top - 10) + ' ' + (x + b) + ' ' + top
      : 'M' + x + ' ' + top + 'L' + c(.5) + ' ' + r1(top - b * .48) + 'L' + (x + b) + ' ' + top;
    t += pd(gevel + 'V' + Y + 'H' + x + 'Z', kleur);
    t += '<rect x="' + x + '" y="' + top + '" width="' + b + '" height="' + h + '" fill="#000000" opacity="0"/>' + pd('M' + (x + b - 4) + ' ' + (top + 1) + 'V' + (Y - 1), 'none', 'stroke="#000000" stroke-width="5" opacity=".1"');
    t += pd('M' + (x - 1.5) + ' ' + (top + 1) + 'H' + (x + b + 1.5), 'none', 'stroke="' + WIT + '" stroke-width="3"');
    // de ramen (twee per verdieping, met een kruis), en in de gevel een rond raampje met een hijsbalk erboven
    var rijen = Math.max(1, Math.floor((h - 44) / 21));
    for (var r = 0; r < rijen; r++) for (var k = 0; k < 2; k++) { var rx = c(k ? .58 : .16), ry = top + 8 + r * 21, rw = r1(b * .26); t += '<rect class="fb-raam" x="' + rx + '" y="' + ry + '" width="' + rw + '" height="14" fill="var(--fb-glas)" stroke="' + WIT + '" stroke-width="2.4"/><path d="M' + r1(rx + rw / 2) + ' ' + ry + 'v14M' + rx + ' ' + (ry + 6) + 'h' + rw + '" stroke="' + WIT + '" stroke-width="1.6"/>'; }
    if (soort !== 'tuit' || b > 40) t += '<circle class="fb-raam" cx="' + c(.5) + '" cy="' + (top - (soort === 'trap' ? 13 : soort === 'tuit' ? 9 : 17)) + '" r="4" fill="var(--fb-glas)" stroke="' + WIT + '" stroke-width="2"/>';
    t += pd('M' + c(.5) + ' ' + (top - (soort === 'trap' ? 23 : soort === 'tuit' ? 15 : 29)) + 'v-5', 'none', 'stroke="' + I + '" stroke-width="2"');
    // de begane grond: een deur met een bovenlicht en een stoepje, en een raam
    var dx = c(deur ? .56 : .14), dw = r1(b * .3);
    t += '<rect x="' + dx + '" y="' + (Y - 27) + '" width="' + dw + '" height="27" fill="' + (deur || '#2E5E4E') + '" stroke="' + I + '" stroke-width="1.6"/><path class="fb-raam" d="M' + dx + ' ' + (Y - 27) + 'a' + r1(dw / 2) + ' ' + r1(dw / 2.4) + ' 0 0 1 ' + dw + ' 0z" fill="var(--fb-glas)" stroke="' + I + '" stroke-width="1.4"/>';
    var ox = c(deur ? .12 : .54); t += '<rect class="fb-raam" x="' + ox + '" y="' + (Y - 25) + '" width="' + r1(b * .32) + '" height="17" fill="var(--fb-glas)" stroke="' + WIT + '" stroke-width="2.4"/>';
    return t + '</g>';
  }
  // ---------- een mens op de kade (die zwaait), met een vlaggetje, een ballon of een papieren mijter
  function mens(x, Y, m, i) {
    var kind = m.kind, h = kind ? 24 : 34, top = Y - h, hr = kind ? 5.4 : 6.4, kl = ' style="--i:' + i + '"', g = '<g class="fb-mens"' + kl + '>';
    g += '<rect x="' + (x - (kind ? 5.5 : 7)) + '" y="' + (top + hr) + '" width="' + (kind ? 11 : 14) + '" height="' + (h - hr) + '" rx="5" fill="' + m.jas + '" stroke="' + I + '" stroke-width="1.5"/>';
    g += '<circle cx="' + x + '" cy="' + top + '" r="' + hr + '" fill="' + m.huid + '" stroke="' + I + '" stroke-width="1.5"/>';
    if (m.muts === 'mijter') g += pd('M' + (x - 5) + ' ' + (top - 3) + 'L' + (x - 4) + ' ' + (top - 11) + 'Q' + x + ' ' + (top - 17) + ' ' + (x + 4) + ' ' + (top - 11) + 'L' + (x + 5) + ' ' + (top - 3) + 'Z', ROOD, 'stroke="' + I + '" stroke-width="1.2"') + pd('M' + x + ' ' + (top - 13) + 'v7M' + (x - 2.4) + ' ' + (top - 10) + 'h4.8', 'none', 'stroke="' + GOUD + '" stroke-width="1.4"');
    else if (m.muts) g += pd('M' + (x - hr) + ' ' + (top - 1) + 'Q' + x + ' ' + (top - hr * 2.2) + ' ' + (x + hr) + ' ' + (top - 1) + 'Z', m.muts, 'stroke="' + I + '" stroke-width="1.2"');
    else g += pd('M' + (x - hr) + ' ' + (top - 1) + 'Q' + x + ' ' + (top - hr * 1.7) + ' ' + (x + hr) + ' ' + (top - 1), m.haar, 'stroke="none"');
    var ax = x + (kind ? 4 : 6), ay = top + hr + 3;
    g += '<g class="fb-arm">' + pd('M' + ax + ' ' + ay + 'l7 -11', 'none', 'stroke="' + m.jas + '" stroke-width="3.6" stroke-linecap="round"') + '<circle cx="' + (ax + 7) + '" cy="' + (ay - 12) + '" r="2.2" fill="' + m.huid + '"/>';
    if (m.vlag) g += pd('M' + (ax + 7) + ' ' + (ay - 12) + 'v-14', 'none', 'stroke="' + I + '" stroke-width="1.2"') + '<path d="M' + (ax + 7) + ' ' + (ay - 26) + 'h11v3.4h-11z" fill="#AE1C28"/><path d="M' + (ax + 7) + ' ' + (ay - 22.6) + 'h11v3.4h-11z" fill="#FFFFFF"/><path d="M' + (ax + 7) + ' ' + (ay - 19.2) + 'h11v3.4h-11z" fill="#21468B"/>';
    g += '</g>';
    if (m.ballon) g += pd('M' + (x - 6) + ' ' + (top + 12) + 'Q' + (x - 12) + ' ' + (top - 4) + ' ' + (x - 10) + ' ' + (top - 14) + 'v-2', 'none', 'stroke="' + I + '" stroke-width=".8"') + '<ellipse cx="' + (x - 10) + '" cy="' + (top - 22) + '" rx="6" ry="7.4" fill="' + m.ballon + '" stroke="' + I + '" stroke-width="1.3"/>';
    return g + '</g>';
  }
  // ---------- de scène: de lucht, de stad in de verte (met een molen), de huizen, de kade met mensen en een spandoek, het water en de boot
  function scene(fase) {
    var s = '<svg class="fb-svg" viewBox="0 0 960 300" preserveAspectRatio="xMidYMid slice" aria-hidden="true" focusable="false">';
    s += '<defs><linearGradient id="fbg-lucht" x1="0" y1="0" x2="0" y2="1"><stop offset="0" style="stop-color:var(--fb-l1)"/><stop offset="1" style="stop-color:var(--fb-l2)"/></linearGradient>' +
      '<linearGradient id="fbg-water" x1="0" y1="0" x2="0" y2="1"><stop offset="0" style="stop-color:var(--fb-w1)"/><stop offset="1" style="stop-color:var(--fb-w2)"/></linearGradient>' +
      '<radialGradient id="fbg-gloed"><stop offset="0" stop-color="#FFE9A8" stop-opacity=".9"/><stop offset="1" stop-color="#FFE9A8" stop-opacity="0"/></radialGradient></defs>';
    s += '<rect width="960" height="300" fill="url(#fbg-lucht)"/>';
    // de zon en wolken (overdag), of de maan en sterren ('s avonds)
    var wolk = function (x, y, k) { return '<g class="fb-wolkje" transform="translate(' + x + ' ' + y + ') scale(' + k + ')"><path d="M-40 10Q-44 -6 -26 -6Q-22 -22 -4 -18Q6 -30 22 -20Q40 -22 40 -4Q52 0 46 10Z" fill="#FFFFFF" stroke="#BFD6E6" stroke-width="2"/><path d="M-38 10H46" stroke="#D7E7F1" stroke-width="5" stroke-linecap="round"/></g>'; };
    s += '<g class="fb-dag"><circle cx="672" cy="48" r="44" fill="url(#fbg-gloed)"/><circle cx="672" cy="48" r="22" fill="#F6CB2F" stroke="#E0A92E" stroke-width="2"/>' + wolk(120, 40, .9) + wolk(470, 26, .7) + wolk(860, 30, .9) + '</g>';
    s += '<g class="fb-nacht"><circle cx="672" cy="48" r="40" fill="url(#fbg-gloed)" opacity=".35"/><circle cx="672" cy="48" r="19" fill="#FBF6E9"/><circle cx="680" cy="43" r="16" fill="var(--fb-l1)"/>' + [[60, 30], [210, 64], [300, 22], [420, 46], [520, 18], [640, 40], [760, 24], [880, 58], [930, 20], [340, 80], [700, 84]].map(function (p) { return '<circle cx="' + p[0] + '" cy="' + p[1] + '" r="1.7" fill="#FBF6E9"/>'; }).join('') + '</g>';
    // meeuwen
    s += [[300, 92, 0], [338, 78, 1], [760, 104, 2]].map(function (m) { return '<path class="fb-meeuw" style="--i:' + m[2] + '" d="M' + m[0] + ' ' + m[1] + 'q6 -7 12 0q6 -7 12 0" stroke="var(--fb-meeuw)" stroke-width="2.2" fill="none" stroke-linecap="round"/>'; }).join('');
    // de stad in de verte, met een kerktoren en een molen
    s += '<g class="fb-ver" fill="var(--fb-ver)"><path d="M300 214V190h18v-12h14v12h20v-20l10-14 10 14v20h24v-16h22v16h30v-22h16v22h20V180l8-26 8 26v34h26v-14h30v14h20v-18h24v18h26v-24h20v24h40V214Z"/><path d="M886 214v-40l8-6 8 6v40z"/><g class="fb-wieken" style="transform-origin:894px 168px"><path d="M894 168l-3 -34h6zM894 168l34 -3v6zM894 168l3 34h-6zM894 168l-34 3v-6z"/></g></g>';
    // de huizen op de kade links en aan de overkant rechts
    var L = [[0, 50, 120, '#B5533C', 'trap'], [50, 44, 102, '#8E5A3A', 'hals'], [94, 48, 128, '#C9A267', 'klok'], [142, 42, 108, '#A0473A', 'trap', '#1F3D6B'], [184, 46, 96, '#7B6B5B', 'tuit'], [230, 48, 118, '#B8823F', 'hals', '#7A2430'], [278, 44, 104, '#9B4D38', 'trap']];
    var R = [[700, 46, 110, '#9B4D38', 'trap'], [746, 42, 96, '#C7A06A', 'tuit', '#7A2430'], [788, 48, 124, '#8A5236', 'klok'], [836, 44, 104, '#B5533C', 'trap', '#1F3D6B'], [880, 46, 92, '#7C6A57', 'tuit'], [926, 44, 114, '#A9693E', 'hals']];
    s += '<g class="fb-stad">' + L.map(function (h) { return huis(h[0], h[1], h[2], h[3], h[4], 206, h[5]); }).join('') + R.map(function (h) { return huis(h[0], h[1], h[2], h[3], h[4], 214, h[5]); }).join('') + '</g>';
    // de Piet op het dak (als je je schoen zet): bij een schoorsteen op de tuitgevel aan de overkant
    if (fase !== 'intocht' && fase !== 'intocht-straks' && fase !== 'nog') s += '<g class="fb-dak">' + pd('M893 112V96h12v16z', '#A0473A') + pd('M891 94h16v4h-16z', I) + piet(915, 117, PIET[3], 0.6, 'zak') + '</g>';
    // de kade links: stenen, lantaarns, de mensen, een spandoek en een meerpaal; de kade aan de overkant
    s += pd('M0 206H330V214H0Z', '#8A8790') + pd('M0 214H330V244H0Z', '#9C5B3E');
    for (var x = 0; x < 330; x += 22) s += pd('M' + x + ' 222h20M' + (x + 11) + ' 232h20', 'none', 'stroke="#7A4031" stroke-width="1" opacity=".6"');
    s += pd('M700 214H960V244H700Z', '#9C5B3E') + pd('M700 214H960', 'none', 'stroke="#8A8790" stroke-width="5"');
    var lantaarn = function (x, Y) { return '<g class="fb-lantaarn"><circle class="fb-lgloed" cx="' + x + '" cy="' + (Y - 52) + '" r="22" fill="url(#fbg-gloed)"/>' + pd('M' + x + ' ' + Y + 'V' + (Y - 46), 'none', 'stroke="' + I + '" stroke-width="3"') + pd('M' + (x - 6) + ' ' + (Y - 46) + 'h12l-2 -10h-8z', 'var(--fb-glas)', 'stroke="' + I + '" stroke-width="1.6"') + pd('M' + (x - 7) + ' ' + (Y - 56) + 'h14l-7 -5z', I, 'stroke="none"') + '</g>'; };
    s += lantaarn(14, 206) + lantaarn(204, 206) + lantaarn(724, 214);
    var rnd = zaad(7), huiden = ['#F1C9A5', '#C68C5E', '#8D5A3B', '#E8B48C', '#B97A52', '#F6D6BC'], jassen = ['#2F4C8F', ROOD, GOUD, '#2E8B62', '#6A4C9C', '#E07A2E', '#3A3A44', '#1F6F8B'], haren = ['#3A2414', '#7A4E2D', '#B9822F', '#2A1A10', '#C9C0B0'];
    var mensen = [];
    for (var i = 0; i < 15; i++) { var kind = rnd() < .38; mensen.push({ x: 26 + i * 19 + rnd() * 6, kind: kind, jas: jassen[Math.floor(rnd() * jassen.length)], huid: huiden[Math.floor(rnd() * huiden.length)], haar: haren[Math.floor(rnd() * haren.length)], muts: kind && rnd() < .55 ? 'mijter' : rnd() < .25 ? [ROOD, '#2F4C8F', '#2E8B62'][Math.floor(rnd() * 3)] : '', vlag: rnd() < .4, ballon: i === 4 ? ROOD : i === 11 ? GOUD : '' }); }
    // het spandoek, tussen twee palen (zichtbaar als de boot heeft aangelegd)
    s += '<g class="fb-spandoek">' + pd('M30 206V104M300 206V104', 'none', 'stroke="' + I + '" stroke-width="3.4"') + pd('M30 108Q165 120 300 108V134Q165 146 30 134Z', WIT, 'stroke="' + I + '" stroke-width="2.4"') + pd('M34 113Q165 125 296 113', 'none', 'stroke="' + ROOD + '" stroke-width="3"') +
      '<text x="165" y="136" font-family="Bricolage Grotesque, system-ui, sans-serif" font-weight="800" font-size="17" fill="' + ROOD + '" text-anchor="middle" letter-spacing=".6" class="fb-welkom">' + (/^pakjesavond/.test(fase) ? 'HEERLIJK AVONDJE!' : 'WELKOM SINTERKLAAS!') + '</text>' +
      '<text x="165" y="136" font-family="Bricolage Grotesque, system-ui, sans-serif" font-weight="800" font-size="17" fill="' + ROOD + '" text-anchor="middle" letter-spacing=".6" class="fb-dagdag">DAG SINTERKLAASJE!</text></g>';
    s += '<g class="fb-mensen">' + mensen.map(function (m, i) { return mens(r1(m.x), 208, m, i); }).join('') + '</g>';
    s += pd('M300 208v-12h10v12z', I) + piet(276, 210, PIET[1], 0.66, 'zwaai');
    // het water: een verloop, de weerspiegeling van de boot en golfjes
    s += '<rect x="0" y="244" width="960" height="56" fill="url(#fbg-water)"/><rect x="330" y="236" width="370" height="10" fill="url(#fbg-water)"/>';
    s += '<g class="fb-spiegel" opacity=".22"><path d="M330 276Q520 292 712 274L700 300H346Z" fill="#0B1430"/><path d="M0 248H330V266H0ZM700 248H960V264H700Z" fill="#5A2E22"/></g>';
    var golf = function (y, b, o) { var d = 'M' + (-30 + o) + ' ' + y; for (var k = 0; k < 34; k++) d += 'q15 -' + b + ' 30 0'; return d; };
    s += '<g class="fb-golf">' + pd(golf(258, 4, 0), 'none', 'stroke="var(--fb-golf)" stroke-width="2.2" opacity=".75"') + pd(golf(276, 5, -14), 'none', 'stroke="var(--fb-golf)" stroke-width="2.4" opacity=".55"') + pd(golf(294, 5, 8), 'none', 'stroke="var(--fb-golf)" stroke-width="2" opacity=".4"') + '</g>';
    // het touw van de boot naar de meerpaal (als hij heeft aangelegd)
    s += pd('M330 232Q318 222 306 202', 'none', 'stroke="#C9A267" stroke-width="2.6" stroke-linecap="round" class="fb-touw"');
    return s + verreBoot() + boot() + '</svg>';
  }
  // ---------- het hoekje met de kachel, je schoen en je stapel cadeautjes
  var PAPIER = [['#C8323C', '#E9B949', 'streep'], ['#2F4C8F', '#FBF6E9', 'stip'], ['#2E8B62', '#C8323C', ''], ['#E9B949', '#6A4C9C', 'stip'], ['#6A4C9C', '#E9B949', 'streep'], ['#E07A2E', '#2F4C8F', ''], ['#FBF6E9', '#C8323C', 'stip']];
  function pakje(x, y, b, h, i, klas) {
    var p = PAPIER[i % PAPIER.length], g = '<g class="' + (klas || 'fb-pakje') + '">' + '<rect x="' + x + '" y="' + y + '" width="' + b + '" height="' + h + '" rx="2.5" fill="' + p[0] + '" stroke="' + I + '" stroke-width="1.8"/>';
    if (p[2] === 'streep') for (var k = 4; k < b - 2; k += 6) g += '<path d="M' + r1(x + k) + ' ' + (y + 1) + 'v' + (h - 2) + '" stroke="' + p[1] + '" stroke-width="1.6" opacity=".55"/>';
    if (p[2] === 'stip') for (var a = 4; a < b - 2; a += 6) for (var c = 4; c < h - 2; c += 6) g += '<circle cx="' + r1(x + a) + '" cy="' + r1(y + c) + '" r="1.1" fill="' + p[1] + '" opacity=".7"/>';
    g += '<path d="M' + r1(x + b / 2) + ' ' + y + 'v' + h + 'M' + x + ' ' + r1(y + h / 2) + 'h' + b + '" stroke="' + p[1] + '" stroke-width="2.8"/><path d="M' + r1(x + b / 2) + ' ' + y + 'q-8 -8 -10 -1q3 3 10 1zM' + r1(x + b / 2) + ' ' + y + 'q8 -8 10 -1q-3 3 -10 1z" fill="' + p[1] + '" stroke="' + I + '" stroke-width="1.2"/>';
    return g + '</g>';
  }
  // een leren kinderschoen met veters (de neus naar links), met een wortel voor het paard, een tekening voor de Sint en een suikerklontje
  function schoen(x, y, sch) {
    var g = '<g class="fb-klomp" transform="translate(' + x + ' ' + y + ')">';
    var gezet = sch.vandaagGezet, iets = sch.inSchoen > 0;
    if (gezet) g += '<g class="fb-wortel">' + pd('M70 0L88 -34L93 -31L76 2Z', '#E07A2E', 'stroke="' + I + '" stroke-width="1.6" stroke-linejoin="round"') + pd('M76 -14l6 2M81 -22l5 2', 'none', 'stroke="#B85A1E" stroke-width="1.4"') + pd('M90 -33Q86 -44 92 -48M91 -33Q96 -42 104 -42M90 -32Q82 -38 80 -46', 'none', 'stroke="#2E8B62" stroke-width="3" stroke-linecap="round"') + '</g>';
    if (gezet) g += '<g transform="rotate(-24 34 4)">' + pd('M14 -4h40v14h-40z', '#FFFFFF') + pd('M18 0q6 -3 10 2t10 -1 10 2', 'none', 'stroke="#2F4C8F" stroke-width="1.4"') + pd('M30 -4v14', 'none', 'stroke="' + ROOD + '" stroke-width="2.6"') + '</g>';
    if (iets) g += pakje(62, -18, 20, 18, sch.inSchoen + 2, 'fb-pakje fb-in-schoen');
    g += pd('M4 47C-1 38 4 31 14 29L44 23C50 14 54 6 60 3L86 1C93 1 96 6 96 12L97 47Z', '#A8683A', 'stroke="' + I + '" stroke-width="2.4" stroke-linejoin="round"');
    g += pd('M4 47C-1 38 4 31 14 29L28 26C25 33 25 41 29 47Z', '#8B5228', 'stroke="' + I + '" stroke-width="1.8" stroke-linejoin="round"') + pd('M86 1C93 1 96 6 96 12L97 47H82C84 34 84 18 80 5Z', '#8B5228', 'stroke="' + I + '" stroke-width="1.8" stroke-linejoin="round"');
    g += pd('M56 6Q57 -6 66 -7Q72 -7 72 -2Q66 0 60 3Z', '#C08048', 'stroke="' + I + '" stroke-width="1.6" stroke-linejoin="round"') + pd('M60 3Q73 -2 86 1Q74 7 60 3Z', '#2A1A10', 'stroke="' + I + '" stroke-width="1.6"');
    g += [[47, 22], [51, 16], [55, 10]].map(function (p) { return '<circle cx="' + p[0] + '" cy="' + p[1] + '" r="1.7" fill="' + GOUD + '" stroke="' + I + '" stroke-width=".8"/><circle cx="' + (p[0] + 12) + '" cy="' + (p[1] - 2) + '" r="1.7" fill="' + GOUD + '" stroke="' + I + '" stroke-width=".8"/>'; }).join('');
    g += pd('M47 22L63 14M51 16L67 8M59 20L49 15M63 14L53 9', 'none', 'stroke="' + ROOD + '" stroke-width="2" stroke-linecap="round"') + pd('M56 6q-8 -6 -6 -10q6 2 6 10q4 -8 10 -6q-2 5 -10 6', 'none', 'stroke="' + ROOD + '" stroke-width="1.8" stroke-linecap="round"');
    g += pd('M18 33Q30 29 41 28', 'none', 'stroke="#FFFFFF" stroke-width="2.4" stroke-linecap="round" opacity=".35"') + pd('M86 8Q90 22 90 40', 'none', 'stroke="#FFFFFF" stroke-width="2" stroke-linecap="round" opacity=".25"');
    g += pd('M2 52Q2 58 9 58H94Q100 58 100 51V47H2Z', '#3A2416', 'stroke="' + I + '" stroke-width="2.2" stroke-linejoin="round"') + pd('M8 45H95', 'none', 'stroke="#E0A86C" stroke-width="1.4" stroke-dasharray="3 3"') + pd('M14 55h6M30 55h6M46 55h6M62 55h6M78 55h6', 'none', 'stroke="#6E4A30" stroke-width="1.6"');
    if (gezet) g += pd('M106 50h9v8h-9zM106 50l3 -3h9l-3 3M115 58l3 -3v-8', '#FFFFFF', 'stroke="' + I + '" stroke-width="1.4" stroke-linejoin="round"');
    return g + '</g>';
  }
  function schoenPaneel(sch) {
    var s = '<svg class="fb-schoen-svg" viewBox="0 0 330 180" aria-hidden="true" focusable="false">';
    s += '<defs><radialGradient id="fbg-vuur"><stop offset="0" stop-color="#FFC95A" stop-opacity=".9"/><stop offset="1" stop-color="#FF8A3D" stop-opacity="0"/></radialGradient></defs>';
    // de vloer
    s += pd('M0 160H330V180H0Z', 'var(--fb-vloer)', 'stroke="none"') + pd('M0 160H330', 'none', 'stroke="' + I + '" stroke-width="2.4"') + pd('M60 160v20M150 160v20M240 160v20', 'none', 'stroke="' + I + '" stroke-width="1" opacity=".3"');
    // de open haard: stenen, een schoorsteenmantel met een kaars, en een vuur met houtblokken
    s += pd('M14 160V44H142V160Z', '#A0473A');
    for (var y = 50; y < 158; y += 12) s += pd('M14 ' + y + 'H142', 'none', 'stroke="#7A3329" stroke-width="1" opacity=".7"') + [0, 1, 2, 3, 4].map(function (k) { var x = 24 + k * 26 + ((y / 12) % 2 ? 13 : 0); return x < 140 ? pd('M' + x + ' ' + y + 'v12', 'none', 'stroke="#7A3329" stroke-width="1" opacity=".7"') : ''; }).join('');
    s += pd('M38 160V108Q38 82 78 82Q118 82 118 108V160Z', '#2A2430') + '<circle class="fb-gloei" cx="78" cy="140" r="38" fill="url(#fbg-vuur)"/>';
    s += pd('M50 156l50 -8M54 148l52 8', 'none', 'stroke="#6E4A30" stroke-width="7" stroke-linecap="round"') + '<g class="fb-vuur">' + pd('M58 150Q52 132 66 118Q66 132 72 134Q72 116 84 108Q82 126 90 130Q96 122 96 116Q104 132 96 150Z', '#E07A2E', 'stroke="none"') + pd('M66 150Q64 138 72 132Q74 140 78 140Q80 130 86 126Q86 138 90 150Z', '#F6CB2F', 'stroke="none"') + '</g>';
    s += pd('M4 34H152V46H4Z', '#7A4E2D') + pd('M4 34H152', 'none', 'stroke="#A0733F" stroke-width="2" opacity=".8"');
    s += pd('M118 34V18h8V34z', '#FBF6E9', 'stroke="' + I + '" stroke-width="1.4"') + '<path class="fb-vlam" d="M122 16q-4 -6 0 -11q4 5 0 11z" fill="#F6CB2F" stroke="#E07A2E" stroke-width="1"/>';
    s += pd('M24 34V20h22v14z', '#FFFFFF', 'stroke="' + I + '" stroke-width="1.4"') + pd('M28 30l4 -6 3 3 3 -5 4 8', 'none', 'stroke="' + ROOD + '" stroke-width="1.4"');
    // de schoen, voor de haard
    s += schoen(150, 102, sch);
    // de stapel: onderaan het meest, bovenop er hooguit een paar
    var n = sch.stapel, toon = Math.min(n, 15), plekken = [];
    for (var r = 0, k = 0; k < toon; r++) { var opRij = Math.max(1, 5 - r); for (var j = 0; j < opRij && k < toon; j++, k++) plekken.push([262 + j * 13 + r * 6.5 - (opRij - 4) * 0, 143 - r * 17]); }
    s += plekken.map(function (p, i) { return pakje(r1(p[0] - 10), p[1], 13 + (i % 3), 16, i); }).join('');
    if (n > toon) s += '<text x="324" y="40" font-family="Bricolage Grotesque, system-ui, sans-serif" font-weight="800" font-size="14" fill="var(--tg-tekst)" text-anchor="end">+' + (n - toon) + '</text>';
    return s + '</svg>';
  }

  // ================= geluidjes (Web Audio, pas na een aanraking; volgen het geluid van de rommeltjes)
  var ctx = null;
  function geluidAan() { try { var r = JSON.parse(localStorage.getItem('rommeltjes-v1') || 'null'); return !r || r.g !== 0; } catch (e) { return true; } }
  function audio() { if (!geluidAan()) return null; try { if (!ctx) ctx = new (window.AudioContext || window.webkitAudioContext)(); if (ctx.state === 'suspended') ctx.resume(); return ctx; } catch (e) { return null; } }
  function toon(f, t0, duur, soort, vol, naar) {
    var a = audio(); if (!a) return; var o = a.createOscillator(), g = a.createGain(), t = a.currentTime + t0;
    o.type = soort || 'sine'; o.frequency.setValueAtTime(f, t); if (naar) o.frequency.exponentialRampToValueAtTime(naar, t + duur);
    g.gain.setValueAtTime(0.0001, t); g.gain.exponentialRampToValueAtTime(vol || 0.05, t + 0.02); g.gain.exponentialRampToValueAtTime(0.0001, t + duur);
    o.connect(g); g.connect(a.destination); o.start(t); o.stop(t + duur + 0.05);
  }
  function toeter() {
    var a = audio(); if (!a) return;
    [196, 247].forEach(function (f) { var o = a.createOscillator(), fl = a.createBiquadFilter(), g = a.createGain(), t = a.currentTime; o.type = 'sawtooth'; o.frequency.value = f; fl.type = 'lowpass'; fl.frequency.value = 700; g.gain.setValueAtTime(0.0001, t); g.gain.exponentialRampToValueAtTime(0.05, t + 0.08); g.gain.setValueAtTime(0.05, t + 0.55); g.gain.exponentialRampToValueAtTime(0.0001, t + 0.85); o.connect(fl); fl.connect(g); g.connect(a.destination); o.start(t); o.stop(t + 0.9); });
  }
  var plop = function () { toon(420, 0, 0.18, 'sine', 0.07, 160); };
  var tring = function () { toon(880, 0, 0.25, 'triangle', 0.04); toon(1320, 0.12, 0.35, 'triangle', 0.035); };
  // papier dat scheurt: ruis door een filter dat omlaag schuift
  var scheur = function () {
    var a = audio(); if (!a) return;
    try {
      var n = Math.floor(a.sampleRate * 0.32), buf = a.createBuffer(1, n, a.sampleRate), d = buf.getChannelData(0);
      for (var i = 0; i < n; i++) d[i] = (Math.random() * 2 - 1) * (0.55 + 0.45 * Math.sin(i / 160));
      var src = a.createBufferSource(), fl = a.createBiquadFilter(), g = a.createGain(), t0 = a.currentTime;
      src.buffer = buf; fl.type = 'bandpass'; fl.Q.value = 1.3; fl.frequency.setValueAtTime(3200, t0); fl.frequency.exponentialRampToValueAtTime(1000, t0 + 0.3);
      g.gain.setValueAtTime(0.0001, t0); g.gain.exponentialRampToValueAtTime(0.09, t0 + 0.03); g.gain.exponentialRampToValueAtTime(0.0001, t0 + 0.31);
      src.connect(fl); fl.connect(g); g.connect(a.destination); src.start(t0);
    } catch (e) {}
  };

  // ================= het bord
  function stijl() {
    if (document.getElementById('fb-stijl')) return;
    var st = document.createElement('style'); st.id = 'fb-stijl';
    st.textContent = [
      ':root{--fb-l1:#7DB6E4;--fb-l2:#DDF0F8;--fb-w1:#4A86BC;--fb-w2:#2A5888;--fb-golf:#CFE6F4;--fb-glas:#A9CDE4;--fb-rook:#E9E4DA;--fb-ver:#A9C3D6;--fb-meeuw:#FFFFFF;--fb-vloer:#C99A62;--fb-papier:#FFFDF6}',
      'html[data-thema="donker"]{--fb-l1:#0E1838;--fb-l2:#33467C;--fb-w1:#20406E;--fb-w2:#0F2140;--fb-golf:#5C7DB0;--fb-glas:#F6CB2F;--fb-rook:#8A8794;--fb-ver:#24335C;--fb-meeuw:#C9D3E6;--fb-vloer:#6E4A30;--fb-papier:#2B2733}',
      '.tg-feest-bord{position:relative;display:grid;grid-template-columns:minmax(0,1fr) 330px;grid-template-areas:"scene scene" "tekst schoen";background:var(--fb-papier);color:var(--tg-tekst);border:3px solid #231A26;border-radius:18px;box-shadow:6px 7px 0 rgba(35,26,38,.22);overflow:hidden}',
      'html[data-thema="donker"] .tg-feest-bord{border-color:#F6F2EA;box-shadow:6px 7px 0 rgba(0,0,0,.4)}',
      // rust (zie rustWacht): alles wat beweegt staat even stil
      '#feest.fb-rust *,#feest.fb-rust *::before,#feest.fb-rust *::after{animation-play-state:paused!important}',
      '.fb-scene{grid-area:scene;position:relative;aspect-ratio:960/300;border-bottom:3px solid #231A26;overflow:hidden;background:var(--fb-l2)}',
      'html[data-thema="donker"] .fb-scene{border-bottom-color:#F6F2EA}',
      '.fb-svg{position:absolute;inset:0;width:100%;height:100%;display:block}',
      '.fb-nacht,.fb-lgloed{display:none}html[data-thema="donker"] .fb-nacht,html[data-thema="donker"] .fb-lgloed{display:inline}html[data-thema="donker"] .fb-dag{display:none}',
      '.fb-boot{cursor:pointer}',
      '.fb-spandoek,.fb-touw{opacity:0}.fb-aangemeerd .fb-spandoek,.fb-aangemeerd .fb-touw{opacity:1}',
      '.fb-tekst{grid-area:tekst;padding:1.15rem 1.4rem 1.3rem;min-width:0}',
      '.fb-label{display:inline-block;font-size:.78rem;font-weight:800;letter-spacing:.07em;text-transform:uppercase;background:#23252B;color:#F4F1EC;padding:.28rem .6rem .24rem;border-radius:4px;transform:rotate(-1.5deg)}',
      '.fb-kop{margin:.55rem 0 .3rem;font-size:clamp(1.45rem,3.6vw,2.1rem);font-weight:800;line-height:1.08}',
      '.fb-zin{margin:0 0 .85rem;font-size:1rem;line-height:1.45;max-width:36rem}',
      '.fb-knoppen{display:flex;flex-wrap:wrap;gap:.55rem;align-items:center}',
      '.fb-knop{font:inherit;font-weight:800;font-size:.98rem;padding:.62rem 1.1rem;border-radius:999px;border:2.5px solid var(--tg-knop-rand,#231A26);background:var(--tg-knop,#FFF);color:var(--tg-knop-tekst,#231A26);cursor:pointer;box-shadow:0 3px 0 rgba(35,26,38,.25)}',
      '.fb-knop.fb-hoofd{background:#C8323C;border-color:#231A26;color:#FFF}',
      '.fb-knop:focus-visible,.fb-klein:focus-visible{outline:3px solid var(--tg-focus,#2F4C8F);outline-offset:3px}',
      '.fb-kleintjes{display:flex;flex-wrap:wrap;gap:.2rem 1rem;margin-top:.55rem}',
      '.fb-klein{font:inherit;font-size:.82rem;font-weight:700;background:none;border:0;color:var(--tg-zacht);text-decoration:underline;cursor:pointer;padding:.3rem .2rem}',
      '.fb-schoen{grid-area:schoen;padding:.7rem 1rem .6rem 0;display:flex;flex-direction:column;justify-content:flex-end}',
      '.fb-schoen-svg{width:100%;height:auto;display:block}',
      '.fb-stapel{margin:.2rem 0 0;font-size:.85rem;font-weight:800;color:var(--tg-zacht);text-align:right}',
      '.fb-regen{position:absolute;inset:0;pointer-events:none;overflow:hidden}.fb-regen i{position:absolute;top:-14px;width:11px;height:10px;border-radius:50%;background:#B5733A;border:2px solid #231A26}',
      '.fb-dialoog{max-width:24rem;width:calc(100vw - 32px);border:3px solid #231A26;border-radius:16px;padding:1.2rem 1.3rem;background:var(--fb-papier);color:var(--tg-tekst);box-shadow:6px 7px 0 rgba(35,26,38,.3)}',
      '.fb-dialoog::backdrop{background:rgba(20,16,24,.45)}',
      '.fb-dialoog h2{margin:.2rem 0 .5rem;font-size:1.35rem}.fb-dialoog .fb-plaat{width:110px;margin:0 auto .4rem;display:block}',
      '.fb-gedicht{font-style:italic;line-height:1.5;margin:.5rem 0 .9rem}.fb-gedicht span{display:block}.fb-ondert{font-style:normal;font-weight:700;color:var(--tg-zacht);font-size:.9rem;margin-top:.3rem}',
      '.fb-spullen{list-style:none;margin:.4rem 0 1rem;padding:0;display:grid;gap:.6rem}.fb-spullen li{display:grid;grid-template-columns:52px 1fr;gap:.7rem;align-items:center}.fb-spullen svg{width:52px;height:52px}.fb-spullen b{display:block}.fb-spullen small{color:var(--tg-zacht)}',
      '.fb-leeg{color:var(--tg-zacht)}',
      // pakjesavond: de avond (ook in licht), het afscheid, en daarna een lege kade
      '.tg-feest-bord.fb-avond{--fb-l1:#141C44;--fb-l2:#5B4A7E;--fb-w1:#203C68;--fb-w2:#0E1D3A;--fb-golf:#6C86B8;--fb-glas:#F6CB2F;--fb-ver:#2A3560;--fb-meeuw:#C9D3E6}',
      '.fb-avond .fb-nacht,.fb-avond .fb-lgloed{display:inline}.fb-avond .fb-dag,.fb-avond .fb-meeuw{display:none}',
      '.fb-dagdag{display:none}.fb-afscheid .fb-welkom{display:none}.fb-afscheid .fb-dagdag{display:inline}',
      '.fb-weg .fb-boot,.fb-weg .fb-touw,.fb-afvaart .fb-touw{display:none}',
      '.fb-verweg{display:none}.fb-wacht .fb-verweg{display:inline}.fb-wacht .fb-boot,.fb-wacht .fb-touw{display:none}.fb-wacht .fb-spandoek{opacity:1}',
      '.fb-klok{display:inline-block;font-weight:800;white-space:nowrap}',
      '.fb-scene.fb-leeg .fb-boot,.fb-scene.fb-leeg .fb-touw,.fb-scene.fb-leeg .fb-spandoek,.fb-scene.fb-leeg .fb-mensen{display:none}',
      // het uitpakvenster
      '.fb-dialoog.fb-uitpak{max-width:30rem;text-align:center}',
      '.fb-uitpak h2{outline:none}.fb-uitpak .fb-knoppen{justify-content:center}.fb-uitpak .fb-gedicht{text-align:left;display:inline-block;margin:.3rem auto .9rem}',
      '.fb-teller{margin:.35rem 0 0;font-weight:800;color:var(--tg-zacht);font-size:.9rem}',
      '.fb-podium{position:relative;width:min(100%,250px);margin:.2rem auto .3rem;aspect-ratio:200/180}',
      '.fb-groot{width:100%;height:100%;padding:0;border:0;background:none;cursor:pointer;display:block;touch-action:none;border-radius:14px}',
      '.fb-groot svg{width:100%;height:100%;display:block;overflow:visible}',
      '.fb-groot:focus-visible{outline:3px solid var(--tg-focus,#2F4C8F);outline-offset:4px}',
      '.fb-hl,.fb-hr,.fb-strik,.fb-inhoud{transform-box:fill-box;transform-origin:center}',
      '.fb-inhoud{opacity:0}.fb-open .fb-inhoud{opacity:1}.fb-open .fb-hl,.fb-open .fb-hr,.fb-open .fb-strik{opacity:0}',
      '.fb-snippers{position:absolute;inset:0;pointer-events:none}.fb-snippers i{position:absolute;left:50%;top:42%;width:11px;height:7px;margin:-3px 0 0 -5px;border:1.5px solid #231A26;border-radius:1px;opacity:0}',
      '.fb-hint{margin:.2rem 0 .85rem;color:var(--tg-zacht)}.fb-voor{margin:.1rem 0 .2rem;color:var(--tg-zacht);font-size:.92rem}',
      '.fb-uitpak a.fb-knop{text-decoration:none;display:inline-block}',
      '@media (max-width:640px){.tg-feest-bord{grid-template-columns:minmax(0,1fr);grid-template-areas:"scene" "tekst" "schoen"}.fb-scene{aspect-ratio:720/300}.fb-schoen{padding:0 1rem .8rem}.fb-schoen-svg{max-width:290px;margin-left:auto}.fb-tekst{padding:1rem 1.05rem .6rem}}',
      '@media (prefers-reduced-motion:no-preference){',
      '  .tg-feest-bord:not(.fb-stil) .fb-dein{animation:fb-dein 3.2s ease-in-out infinite}',
      '  .tg-feest-bord:not(.fb-stil) .fb-wolk{animation:fb-rook 3.6s linear infinite;animation-delay:calc(var(--i)*-0.72s);transform-box:fill-box;transform-origin:center}',
      '  .tg-feest-bord:not(.fb-stil) .fb-golf{animation:fb-golf 6s linear infinite}',
      '  .tg-feest-bord:not(.fb-stil) .fb-zwaai,.tg-feest-bord:not(.fb-stil) .fb-zwaai-sint{animation:fb-zwaai 1.1s ease-in-out infinite alternate;transform-box:fill-box;transform-origin:0% 100%}',
      '  .tg-feest-bord:not(.fb-stil) .fb-zwaai-sint{transform-origin:100% 100%}',
      '  .tg-feest-bord:not(.fb-stil) .fb-arm{animation:fb-zwaai .9s ease-in-out infinite alternate;animation-delay:calc(var(--i)*-.17s);transform-box:fill-box;transform-origin:0% 100%}',
      '  .tg-feest-bord:not(.fb-stil) .fb-vuur{animation:fb-vuur .5s steps(2) infinite;transform-box:fill-box;transform-origin:50% 100%}',
      '  .tg-feest-bord:not(.fb-stil) .fb-vlam{animation:fb-vuur .7s steps(2) infinite;transform-box:fill-box;transform-origin:50% 100%}',
      '  .tg-feest-bord:not(.fb-stil) .fb-gloei{animation:fb-gloei 2.4s ease-in-out infinite alternate}',
      '  .tg-feest-bord:not(.fb-stil) .fb-vlag{animation:fb-wapper 1.3s ease-in-out infinite alternate;transform-box:fill-box;transform-origin:0% 50%}',
      '  .tg-feest-bord:not(.fb-stil) .fb-vlagje{animation:fb-wapper 1.1s ease-in-out infinite alternate;transform-box:fill-box;transform-origin:50% 0%}',
      '  .tg-feest-bord:not(.fb-stil) .fb-wieken{animation:fb-draai 9s linear infinite}',
      '  .tg-feest-bord:not(.fb-stil) .fb-meeuw{animation:fb-meeuw 7s ease-in-out infinite alternate;animation-delay:calc(var(--i)*-2.3s)}',
      '  .tg-feest-bord:not(.fb-stil) .fb-aangemeerd .fb-mens{animation:fb-juich 1.4s ease-in-out infinite;animation-delay:calc(var(--i)*-.31s)}',
      '  .fb-spandoek,.fb-touw{transition:opacity .7s ease .2s}',
      '  .fb-vaart .fb-boot{animation:fb-vaart 7s cubic-bezier(.2,.6,.35,1) both}',
      '  .fb-vaart .fb-boeggolf{animation:fb-boeg .5s ease-in-out infinite alternate}',
      '  .fb-regen i{animation:fb-val linear forwards}',
      '  .fb-afvaart .fb-boot{animation:fb-afvaart 7s cubic-bezier(.45,0,.8,.55) both}',
      '  .fb-afvaart .fb-boeggolf{animation:fb-boeg .5s ease-in-out infinite alternate}',
      '  .fb-groot.fb-wacht .fb-pak{animation:fb-wiebel 2.6s ease-in-out infinite;transform-box:fill-box;transform-origin:50% 100%}',
      '  .fb-groot.fb-wacht:hover .fb-strik{animation:fb-strikje .5s ease-in-out}',
      '  .fb-open .fb-hl{animation:fb-hl .75s ease-in both}.fb-open .fb-hr{animation:fb-hr .75s ease-in both}.fb-open .fb-strik{animation:fb-strikweg .7s ease-out both}',
      '  .fb-open .fb-inhoud{animation:fb-inhoud .65s .22s cubic-bezier(.2,1.4,.4,1) both}',
      '  .fb-snippers i{animation:fb-snip 1.05s cubic-bezier(.15,.7,.4,1) forwards}',
      '}',
      '@keyframes fb-afvaart{from{transform:translateX(0)}to{transform:translateX(760px)}}',
      '@keyframes fb-wiebel{0%,68%,100%{transform:rotate(0)}76%{transform:rotate(-3deg)}84%{transform:rotate(3deg)}92%{transform:rotate(-1.5deg)}}',
      '@keyframes fb-strikje{50%{transform:scale(1.12)}}',
      '@keyframes fb-hl{from{transform:none;opacity:1}to{transform:translate(-64px,34px) rotate(-30deg);opacity:0}}',
      '@keyframes fb-hr{from{transform:none;opacity:1}to{transform:translate(64px,34px) rotate(30deg);opacity:0}}',
      '@keyframes fb-strikweg{from{transform:none;opacity:1}to{transform:translate(0,-80px) rotate(180deg);opacity:0}}',
      '@keyframes fb-inhoud{from{transform:scale(.35);opacity:0}to{transform:none;opacity:1}}',
      '@keyframes fb-snip{0%{opacity:1;transform:translate(0,0) rotate(0)}80%{opacity:1}100%{opacity:0;transform:translate(var(--x),var(--y)) rotate(var(--r))}}',
      '@keyframes fb-dein{0%,100%{transform:translateY(0)}50%{transform:translateY(2.5px)}}',
      '@keyframes fb-rook{0%{transform:translate(0,0) scale(.6);opacity:0}15%{opacity:.9}100%{transform:translate(-40px,-78px) scale(1.6);opacity:0}}',
      '@keyframes fb-golf{to{transform:translateX(-60px)}}',
      '@keyframes fb-zwaai{from{transform:rotate(-12deg)}to{transform:rotate(14deg)}}',
      '@keyframes fb-vuur{50%{transform:scaleY(.86)}}',
      '@keyframes fb-gloei{from{opacity:.65}to{opacity:1}}',
      '@keyframes fb-wapper{from{transform:skewY(-6deg) scaleX(.94)}to{transform:skewY(5deg) scaleX(1)}}',
      '@keyframes fb-draai{to{transform:rotate(360deg)}}',
      '@keyframes fb-meeuw{0%{transform:translate(0,0)}50%{transform:translate(28px,-8px)}100%{transform:translate(60px,4px)}}',
      '@keyframes fb-juich{0%,60%,100%{transform:translateY(0)}30%{transform:translateY(-4px)}}',
      '@keyframes fb-vaart{from{transform:translateX(680px)}to{transform:translateX(0)}}',
      '@keyframes fb-boeg{from{opacity:.3}to{opacity:.95}}',
      '@keyframes fb-val{to{transform:translateY(330px) rotate(300deg)}}',
      '@keyframes fb-niets{to{opacity:1}}'
    ].join('\n');
    document.head.appendChild(st);
  }
  // de kijkhoek van de scène: op een smal scherm alleen het midden (de boot en een stukje kade)
  function kijkhoek() { var svg = bord && bord.querySelector('.fb-svg'); if (!svg) return; var smal = bord.clientWidth < 600; svg.setAttribute('viewBox', smal ? '40 0 720 300' : '0 0 960 300'); }

  var MAANDEN = ['januari', 'februari', 'maart', 'april', 'mei', 'juni', 'juli', 'augustus', 'september', 'oktober', 'november', 'december'];
  function datumTekst(d) { var a = String(d || '').slice(0, 10).split('-'); return a.length === 3 ? (+a[2]) + ' ' + MAANDEN[+a[1] - 1] : ''; }
  var WEEKDAG = ['Zondag', 'Maandag', 'Dinsdag', 'Woensdag', 'Donderdag', 'Vrijdag', 'Zaterdag'];
  function dagLabel(d) { var a = String(d || '').slice(0, 10).split('-'); return a.length === 3 ? WEEKDAG[new Date(Date.UTC(+a[0], +a[1] - 1, +a[2])).getUTCDay()] + ' ' + datumTekst(d) : ''; }
  // hoe lang nog tot de intocht
  function nogTijd(ms) { var m = Math.ceil(ms / 60000); if (m <= 1) return 'Nog heel even!'; var u = Math.floor(m / 60), r = m % 60; return 'Nog ' + (u ? meer(u, 'uur', 'uur') + (r ? ' en ' + meer(r, 'minuut', 'minuten') : '') : meer(r, 'minuut', 'minuten')) + '.'; }
  function teksten(s, sch, p, modus) {
    var t = { label: '', kop: '', zin: '', knoppen: [], stapel: '' }, zin = [];
    var pakjesTekst = sch.stapel ? meer(sch.stapel, 'cadeautje', 'cadeautjes') + ' op je stapel voor pakjesavond' : '';
    // vóór pakjesavond: per vijf mag je ze al uitpakken (F.kern.pakjes().vroeg); laat zien hoeveel er nog moeten komen
    var VR = F.KERN.VROEG || 5, nogTot = VR - ((p.open + sch.stapel) % VR);
    if (sch.stapel && s.fase !== 'pakjesavond-straks' && p.vroegTijd) pakjesTekst = meer(sch.stapel, 'cadeautje', 'cadeautjes') + ' op je stapel' + (p.vroeg ? '' : ' · nog ' + nogTot + ', dan mag je ze uitpakken');
    // de keuze: nu al uitpakken, of bewaren voor pakjesavond
    function vroegKeus() {
      if (!s.zeker || sch.inSchoen || !p.vroeg) return;
      zin.push(p.vroeg < VR ? 'Je kunt nog ' + meer(p.vroeg, 'cadeautje', 'cadeautjes') + ' uitpakken, of je bewaart ' + (p.vroeg === 1 ? 'het' : 'ze') + ' voor pakjesavond.'
        : sch.stapel > p.vroeg ? 'Er liggen ' + sch.stapel + ' cadeautjes op je stapel! De eerste ' + p.vroeg + ' mag je nu al uitpakken. Of bewaar je ze voor pakjesavond?'
        : 'Er liggen ' + p.vroeg + ' cadeautjes op je stapel! Pak je ze nu al uit, of bewaar je ze voor pakjesavond?');
      t.knoppen.push(['vroeg', p.vroeg === 1 ? 'Pak het nu uit' : 'Pak er ' + p.vroeg + ' uit']);
    }
    if (modus === 'intocht-straks') {
      t.label = dagLabel(s.J.intocht) + ': de intocht';
      t.kop = 'Vandaag komt Sinterklaas aan!';
      zin.push('Om ' + String(s.J.intocht).slice(11, 16) + ' vaart de Stoomboot de haven binnen. De vlaggetjes hangen al, en iedereen staat klaar op de kade.');
      zin.push('Kom dan terug: er ligt een cadeautje voor je klaar, en je mag voor het eerst je schoen zetten.');
      t.klok = nogTijd(F.KERN.moment(s.J.intocht) - F.kern.nu().t);
    } else if (s.fase === 'intocht' || s.fase === 'schoen') {
      t.label = s.fase === 'intocht' ? dagLabel(s.J.intocht) + ': de intocht' : 'Sinterklaas is in het land';
      t.kop = s.fase === 'intocht' ? 'Sinterklaas is in het land!' : 'Nog ' + meer(s.nachtjes, 'nachtje', 'nachtjes') + ' slapen';
      if (s.fase === 'intocht') zin.push('De Stoomboot is net aangekomen. Welkom, Sint!');
      if (!s.zeker) zin.push(navigator.onLine === false ? 'Zonder internet kun je je schoen nog niet zetten. Dat kan straks weer.' : 'Even kijken hoe laat het echt is…');
      else {
        if (s.fase === 'intocht' && !F.kern.heb('intocht26')) { zin.push('Er ligt een cadeautje voor je klaar.'); t.knoppen.push(['intocht', 'Pak je intochtcadeautje']); }
        if (sch.inSchoen) { zin.push('Er zit iets in je schoen!'); t.knoppen.push(['uit-schoen', 'Haal je cadeautje eruit']); }
        else if (sch.kanZetten) { zin.push(p.vroeg ? 'Zet je schoen ook weer bij de kachel.' : 'Zet je schoen bij de kachel. Morgen kijk je wat erin zit. Bij elke ' + VR + ' cadeautjes mag je ze al uitpakken, of je bewaart ze voor pakjesavond.'); t.knoppen.push(['schoen', 'Zet je schoen']); }
        else if (sch.vandaagGezet) zin.push('Je schoen staat klaar. Kom morgen kijken wat erin zit!');
        vroegKeus();
      }
      t.stapel = pakjesTekst;
    } else if (modus === 'pakjesavond-straks') {
      t.label = dagLabel(s.J.pakjesavond); t.kop = 'Vanavond is het pakjesavond!';
      if (sch.inSchoen && s.zeker) { zin.push('Er zit nog iets in je schoen!'); t.knoppen.push(['uit-schoen', 'Haal je cadeautje eruit']); }
      if (p.vroeg && !sch.inSchoen && s.zeker) zin.push('Om vijf uur mag je alles uitpakken.');
      else if (sch.stapel || sch.inSchoen) zin.push((sch.stapel ? 'Je hebt ' + meer(sch.stapel, 'cadeautje', 'cadeautjes') + ' op je stapel. ' : '') + 'Om vijf uur mag je uitpakken.');
      else if (!p.open) zin.push('Je zette dit jaar je schoen niet, maar om vijf uur kun je de Sint gerust mee uitzwaaien.');
      else zin.push('Je pakte al ' + meer(p.open, 'cadeautje', 'cadeautjes') + ' uit. Om vijf uur komt de Sint nog even langs.');
      vroegKeus();
      t.stapel = pakjesTekst;
    } else if (modus === 'pakjesavond' || modus === 'nog') {
      var nog = p.dicht || (p.mijter === 'dicht' ? 1 : 0);
      t.label = modus === 'nog' ? 'Van de Sint' : dagLabel(s.J.pakjesavond);
      if (modus === 'nog') { t.kop = 'Er ligt nog iets voor je!'; zin.push('De Sint is alweer naar huis, maar je stapel ligt hier nog. Je kunt uitpakken tot en met ' + datumTekst(s.uitpakTot) + '.'); }
      else if (p.dicht) { t.kop = 'Het is pakjesavond!'; zin.push('Er ' + (p.dicht === 1 ? 'ligt één cadeautje' : 'liggen ' + p.dicht + ' cadeautjes') + ' op je stapel. Pak ze een voor een uit!'); }
      else if (nog) { t.kop = 'Het is pakjesavond!'; zin.push('Wacht eens… er ligt nog één groot, glimmend pakje voor je!'); }
      else {
        t.kop = 'Dag Sinterklaasje!';
        zin.push(p.open ? 'Alles is uitgepakt. De Sint en zijn Pieten varen weer naar huis met de Stoomboot. Tot volgend jaar!' : 'Je zette dit jaar je schoen niet, maar zwaai de Sint en zijn Pieten gerust mee uit. Tot volgend jaar!');
        t.nog = 'Zwaai de Sint nog eens uit'; t.nogActie = 'afscheid';
      }
      if (nog) { if (!s.zeker) zin.push(navigator.onLine === false ? 'Zonder internet kun je nog niet uitpakken. Dat kan straks weer.' : 'Even kijken hoe laat het echt is…'); else t.knoppen.push(['uitpakken', 'Pak uit!']); }
      t.stapel = p.dicht ? meer(p.dicht, 'cadeautje', 'cadeautjes') + ' om uit te pakken' : p.open ? meer(p.open, 'cadeautje', 'cadeautjes') + ' uitgepakt' : '';
    }
    t.zin = zin.join(' ');
    t.knoppen.forEach(function (k, i) { k[2] = i === 0 ? 1 : 0; });
    t.knoppen.push(['spullen', 'Mijn feestspullen', 0]);
    if (modus === 'intocht' || modus === 'schoen') t.nog = modus === 'intocht' ? 'Bekijk de intocht nog een keer' : 'Bekijk de intocht';
    return t;
  }
  function knopHtml(k) { return '<button type="button" class="fb-knop' + (k[2] ? ' fb-hoofd' : '') + '" data-actie="' + k[0] + '">' + esc(k[1]) + '</button>'; }

  // het bord tekenen (alleen wat veranderde, zodat de knop zijn focus houdt)
  function teken() {
    var s = F.nu(); spul();
    var p = F.kern.pakjes(), rest = p.dicht + (p.mijter === 'dicht' ? 1 : 0);
    // de kersttijd (en tot en met versieringTot, zolang het bijzondere kerstcadeau nog klaarligt)
    var kk = F.kern.kerst();
    // oud en nieuw (31 december tot en met de nieuwjaarsgroet): een eigen bord, met wat er nog van de kerst en de Sint klaarligt
    if (s.feest === 'oud' || s.feest === 'nieuwjaar') { tekenOud(s, kk, p, rest); return; }
    if (OV) { OV.weg(); OV = null; } clearInterval(aftelKlok);
    var kmodus = s.feest === 'kerst' ? s.fase : s.winter && kk.kanBijzonder ? 'na' : '';
    if (kmodus) { tekenKerst(s, kk, p, rest, kmodus); return; }
    var sint = s.feest === 'sint' && (s.fase === 'intocht-straks' || s.fase === 'intocht' || s.fase === 'schoen' || s.fase === 'pakjesavond-straks' || s.fase === 'pakjesavond');
    var modus = sint ? s.fase : s.uitpakken && rest ? 'nog' : '';
    if (!modus) { if (bord) { bord.remove(); bord = null; } sec.hidden = true; pepernoten(false); laatsteSig = ''; laatsteFase = ''; return; }
    s.J = F.kern.nu().J; s.uitpakTot = s.J.uitpakkenTot;
    var sch = F.kern.schoen(), t = teksten(s, sch, p, modus), afscheid = modus === 'pakjesavond' && !rest, sig = JSON.stringify([t, sch.dagen, sch.stapel, s.versiering, p.dicht, p.mijter]);
    sec.hidden = false; stijl();
    if (!bord || laatsteFase !== modus) {
      if (bord) bord.remove();
      bord = document.createElement('div'); bord.className = 'tg-feest-bord fb-sint'; bord.setAttribute('role', 'region'); bord.setAttribute('aria-labelledby', 'fb-kop');
      bord.innerHTML = '<div class="fb-scene ' + (modus === 'nog' ? 'fb-leeg' : modus === 'intocht-straks' ? 'fb-wacht' : 'fb-aangemeerd') + '">' + scene(modus) + '<div class="fb-regen" aria-hidden="true"></div></div>' +
        '<div class="fb-tekst"><span class="fb-label"></span><h2 class="fb-kop" id="fb-kop"></h2><p class="fb-zin" aria-live="polite"></p><div class="fb-knoppen"></div><div class="fb-kleintjes"><button type="button" class="fb-klein fb-nogknop" data-actie="nog" hidden></button><button type="button" class="fb-klein fb-uitknop" aria-pressed="false"></button></div></div>' +
        '<div class="fb-schoen"><div class="fb-schoen-plek"></div><p class="fb-stapel"></p></div>';
      sec.appendChild(bord); laatsteFase = modus; laatsteSig = '';
      bord.addEventListener('click', klik);
      kijkhoek();
      if (modus === 'intocht') intocht(false);
    }
    bord.classList.toggle('fb-stil', !s.versiering);
    bord.classList.toggle('fb-avond', modus === 'pakjesavond');
    var sc = bord.querySelector('.fb-scene');
    sc.classList.toggle('fb-afscheid', afscheid);
    if (!afscheid) sc.classList.remove('fb-weg', 'fb-afvaart');
    else if (!UP && !sc.classList.contains('fb-afvaart')) afscheidVaart(false);
    if (sig !== laatsteSig) {
      var focus = document.activeElement && bord.contains(document.activeElement) ? document.activeElement.getAttribute('data-actie') : null;
      bord.querySelector('.fb-label').textContent = t.label;
      bord.querySelector('.fb-kop').textContent = t.kop;
      bord.querySelector('.fb-zin').textContent = t.zin;
      bord.querySelector('.fb-knoppen').innerHTML = t.knoppen.map(knopHtml).join('');
      var nog = bord.querySelector('.fb-nogknop'); nog.hidden = !t.nog; nog.textContent = t.nog || ''; nog.setAttribute('data-actie', t.nogActie || 'nog');
      var u = bord.querySelector('.fb-uitknop'); u.textContent = s.versiering ? 'Versiering uit' : 'Versiering aan'; u.setAttribute('aria-pressed', String(!s.versiering));
      bord.querySelector('.fb-schoen-plek').innerHTML = schoenPaneel(sch);
      if (t.klok) { var zn = bord.querySelector('.fb-zin'), kl = document.createElement('span'); kl.className = 'fb-klok'; kl.textContent = t.klok; zn.appendChild(document.createTextNode(' ')); zn.appendChild(kl); }
      bord.querySelector('.fb-stapel').textContent = t.stapel || (sch.gezet || p.open ? '' : 'Nog geen cadeautjes op je stapel');
      if (focus) { var k = bord.querySelector('[data-actie="' + focus + '"]') || bord.querySelector('.fb-knop'); if (k) k.focus(); }
      laatsteSig = sig;
      herbouw();
    }
    pepernoten(s.versiering && s.feest === 'sint');
    // vóór de intocht loopt de klok mee (en om de tijd van de intocht vaart de boot vanzelf binnen)
    clearTimeout(wachtKlok); if (modus === 'intocht-straks') wachtKlok = setTimeout(teken, 15000);
  }
  var wachtKlok = 0;
  // de rommeltjes weten dat het bord er is (een oppervlak om iets op te leggen), en de pepernoten
  var herbouwKlok = 0;
  function herbouw() { clearTimeout(herbouwKlok); herbouwKlok = setTimeout(function () { var R = window.__rommeltjes; if (R && R.bouwWereld) { R.bouwWereld(); R.teken(1); } }, 60); }
  var peperKlok = 0;
  function pepernoten(aan) {
    var R = window.__rommeltjes;
    if (!R || !R.pepernoten) { clearTimeout(peperKlok); peperKlok = setTimeout(function () { pepernoten(aan); }, 400); return; }
    try { R.pepernoten(aan); } catch (e) { if (window.reportError) reportError(e); }
  }

  // ================= de intocht: de boot vaart binnen en legt aan, dan het welkom en een regen van pepernoten
  var vaartKlok = 0;
  function intocht(opnieuw) {
    if (!bord) return;
    var sc = bord.querySelector('.fb-scene'), dag = F.nu().dag, eerste = F.app().zag !== dag;
    if (!opnieuw && !eerste) return;
    if (eerste) F.zetApp('zag', dag);
    clearTimeout(vaartKlok);
    if (minder || bord.classList.contains('fb-stil')) { sc.classList.add('fb-aangemeerd'); return; }
    sc.classList.remove('fb-aangemeerd', 'fb-vaart'); void sc.offsetWidth; sc.classList.add('fb-vaart');
    vaartKlok = setTimeout(function () { sc.classList.remove('fb-vaart'); sc.classList.add('fb-aangemeerd'); if (opnieuw) toeter(); regen(); }, 7000);
  }
  function regen() {
    var r = bord && bord.querySelector('.fb-regen'); if (!r || minder || bord.classList.contains('fb-stil')) return;
    r.innerHTML = '';
    for (var i = 0; i < 22; i++) { var p = document.createElement('i'); p.style.left = (Math.random() * 96 + 2) + '%'; p.style.animationDuration = (1.6 + Math.random() * 1.6) + 's'; p.style.animationDelay = (Math.random() * 1.4) + 's'; r.appendChild(p); }
    setTimeout(function () { if (r) r.innerHTML = ''; }, 5000);
  }

  // ================= het afscheid: de Stoomboot vaart weer weg (op pakjesavond, als alles is uitgepakt; per apparaat één keer vanzelf)
  function afscheidVaart(opnieuw) {
    if (!bord) return;
    var sc = bord.querySelector('.fb-scene'), dag = F.nu().dag, eerste = F.app().weg !== dag;
    if (!opnieuw && !eerste) { if (!sc.classList.contains('fb-afvaart')) sc.classList.add('fb-weg'); return; }
    if (eerste) F.zetApp('weg', dag);
    clearTimeout(vaartKlok);
    if (minder || bord.classList.contains('fb-stil')) { sc.classList.add('fb-weg'); return; }
    sc.classList.remove('fb-weg', 'fb-afvaart'); void sc.offsetWidth; sc.classList.add('fb-afvaart'); toeter();
    vaartKlok = setTimeout(function () { sc.classList.remove('fb-afvaart'); sc.classList.add('fb-weg'); }, 7000);
  }

  // ================= de feestrommeltjes op de homepage (voor altijd, als je ze uitpakte): in de rommelkast
  var RSPUL = { 'hp-chocoletter': 'chocoletter', 'hp-worteltje': 'worteltje', mijter26: 'goudmijter', 'hp-kerstbal': 'kerstbal', 'hp-sneeuwbol': 'sneeuwbol', munt2027: 'nieuwjaarsmunt' }, spulKlok = 0, spulVorig = '';
  function spul() {
    var l = []; for (var id in RSPUL) if (F.kern.heb(id)) l.push(RSPUL[id]);
    var sig = l.join(); if (sig === spulVorig) return;
    var R = window.__rommeltjes;
    if (!R || !R.feestRommels) { clearTimeout(spulKlok); spulKlok = setTimeout(spul, 400); return; }
    spulVorig = sig;
    try { R.feestRommels(l); } catch (e) { if (window.reportError) reportError(e); }
  }

  // ================= kerst: de kerstkalender (6 tot en met 24 december), de boom, de kerstdagen en de dagen erna
  // De deurtjes staan in feest.js (DEURTJES, K.kerst, K.openDeur); elk geopend deurtje hangt iets in de boom. Met alle 19 deurtjes het
  // bijzondere kerstcadeau (de gouden piek en het Sterrenrendier), en op de kerstdagen voor iedereen een cadeau onder de boom.
  var KX = 600;   // het midden van de boom in de scène
  // waar het ding van elk deurtje in de boom hangt: rijen van boven naar onder, een vaste volgorde over de boom verspreid
  var ORN = (function () {
    var rijen = [[96, 2], [132, 3], [168, 4], [206, 4], [244, 6]], plek = [], z = zaad(11);
    rijen.forEach(function (r) { var hw = (r[0] - 40) * 0.56; for (var k = 0; k < r[1]; k++) { var u = r[1] === 1 ? 0 : -0.72 + 1.44 * k / (r[1] - 1); plek.push([r1(KX + u * hw + (z() - 0.5) * 8), r1(r[0] + (z() - 0.5) * 8)]); } });
    var volg = [9, 2, 15, 5, 12, 0, 17, 7, 13, 3, 10, 16, 1, 8, 18, 4, 11, 14, 6];
    return volg.map(function (p) { return plek[p]; });
  })();
  var KL_BAL = [ROOD, GOUD, '#3A6FD8', '#E07A2E', '#C9CED6', '#6A4C9C', '#2E8B62'];
  function ornament(i) {
    var p = ORN[i], x = p[0], y = p[1], kl = KL_BAL[i % KL_BAL.length], soort = i % 5;
    var s = '<g class="fk-orn" data-o="' + i + '">';
    if (soort === 1) s += lijn('M' + x + ' ' + (y - 13) + 'v4', '#C9CED6', 1.4) + pd(sterPad(x, y, 10), GOUD, 'stroke="' + I + '" stroke-width="1.6" stroke-linejoin="round"');
    else if (soort === 2) s += lijn('M' + (x - 3) + ' ' + (y + 11) + 'V' + (y - 2) + 'Q' + (x - 3) + ' ' + (y - 9) + ' ' + (x + 3) + ' ' + (y - 9) + 'Q' + (x + 9) + ' ' + (y - 9) + ' ' + (x + 9) + ' ' + (y - 3), I, 6.5) +
      lijn('M' + (x - 3) + ' ' + (y + 11) + 'V' + (y - 2) + 'Q' + (x - 3) + ' ' + (y - 9) + ' ' + (x + 3) + ' ' + (y - 9) + 'Q' + (x + 9) + ' ' + (y - 9) + ' ' + (x + 9) + ' ' + (y - 3), '#FFFFFF', 4) +
      lijn('M' + (x - 3) + ' ' + (y + 11) + 'V' + (y - 2) + 'Q' + (x - 3) + ' ' + (y - 9) + ' ' + (x + 3) + ' ' + (y - 9) + 'Q' + (x + 9) + ' ' + (y - 9) + ' ' + (x + 9) + ' ' + (y - 3), ROOD, 4, 'stroke-dasharray="3 3.2" stroke-linecap="butt"');
    else if (soort === 3) s += lijn('M' + x + ' ' + (y - 13) + 'v3', '#C9CED6', 1.4) + p3('M' + (x - 8) + ' ' + (y + 6) + 'Q' + (x - 8) + ' ' + (y - 10) + ' ' + x + ' ' + (y - 10) + 'Q' + (x + 8) + ' ' + (y - 10) + ' ' + (x + 8) + ' ' + (y + 6) + 'Z', GOUD, 1.8) + '<circle cx="' + x + '" cy="' + (y + 7.5) + '" r="2.4" fill="#B8862C" stroke="' + I + '" stroke-width="1.2"/>';
    else s += lijn('M' + x + ' ' + (y - 16) + 'v4', '#C9CED6', 1.4) + bal(x, y, 8.5, kl, soort === 0 ? WIT : null);
    return s + '</g>';
  }
  function kerstHuis(x, w, h, kl, dak, z) {
    var Y = 236, top = Y - h, s = '<rect x="' + x + '" y="' + top + '" width="' + w + '" height="' + h + '" fill="' + kl + '"/>';
    if (dak === 0) s += '<path d="M' + (x - 3) + ' ' + top + 'L' + (x + w / 2) + ' ' + (top - w * 0.45) + 'L' + (x + w + 3) + ' ' + top + 'Z" fill="' + kl + '"/><path d="M' + (x - 4) + ' ' + (top + 1) + 'L' + (x + w / 2) + ' ' + (top - w * 0.45 - 1) + 'L' + (x + w + 4) + ' ' + (top + 1) + 'L' + (x + w - 4) + ' ' + (top + 2) + 'L' + (x + w / 2) + ' ' + (top - w * 0.3) + 'L' + (x + 4) + ' ' + (top + 2) + 'Z" fill="var(--fk-sneeuw)" opacity=".95"/>';
    else { for (var k = 0; k < 3; k++) s += '<rect x="' + (x + k * w / 6) + '" y="' + (top - (k + 1) * 9) + '" width="' + (w - k * w / 3) + '" height="9" fill="' + kl + '"/><rect x="' + (x + k * w / 6 - 1) + '" y="' + (top - (k + 1) * 9 - 2) + '" width="' + (w - k * w / 3 + 2) + '" height="3" fill="var(--fk-sneeuw)" opacity=".95"/>'; }
    for (var r = 0; r < Math.floor((h - 14) / 22); r++) for (var c = 0; c < Math.floor((w - 8) / 14); c++) if (z() < 0.62) {
      var wx = x + 7 + c * 14, wy = top + 10 + r * 22, ex = z();
      s += '<rect class="fk-raam" x="' + wx + '" y="' + wy + '" width="7" height="10" fill="var(--fk-raam)" opacity="' + (0.55 + z() * 0.45).toFixed(2) + '"/>' +
        '<path d="M' + (wx + 3.5) + ' ' + wy + 'v10M' + wx + ' ' + (wy + 5) + 'h7" stroke="' + kl + '" stroke-width="1" opacity=".7"/><rect x="' + (wx - 1) + '" y="' + (wy + 10) + '" width="9" height="1.6" fill="var(--fk-sneeuw)" opacity=".9"/>' +
        (ex < 0.12 ? '<circle cx="' + (wx + 3.5) + '" cy="' + (wy + 5) + '" r="2.4" fill="none" stroke="#2E8B62" stroke-width="1.4"/><circle cx="' + (wx + 3.5) + '" cy="' + (wy + 7.4) + '" r=".8" fill="' + ROOD + '"/>' : ex < 0.2 ? '<path d="' + sterPad(wx + 3.5, wy + 5, 2.8) + '" fill="#FFF3C4"/>' : '');
    }
    // een schoorsteen met een pluimpje rook
    if (z() < 0.45) { var sx = x + w * (dak === 0 ? 0.68 : 0.78) - 3, sy = top - (dak === 0 ? w * 0.27 : 9); s += '<rect x="' + r1(sx) + '" y="' + r1(sy - 10) + '" width="6" height="12" fill="' + kl + '"/><rect x="' + r1(sx - 1) + '" y="' + r1(sy - 12) + '" width="8" height="3" fill="var(--fk-sneeuw)"/>' +
      '<g class="fk-rook" style="--i:' + Math.floor(z() * 5) + '"><circle cx="' + r1(sx + 3) + '" cy="' + r1(sy - 18) + '" r="3" fill="#FFFFFF" opacity=".35"/><circle cx="' + r1(sx + 6) + '" cy="' + r1(sy - 26) + '" r="4" fill="#FFFFFF" opacity=".25"/><circle cx="' + r1(sx + 10) + '" cy="' + r1(sy - 35) + '" r="5" fill="#FFFFFF" opacity=".15"/></g>'; }
    return s;
  }
  function kerstScene() {
    var z = zaad(5), s = '<svg class="fb-svg" viewBox="0 0 960 300" preserveAspectRatio="xMidYMax slice" aria-hidden="true" focusable="false"><defs><linearGradient id="fk-lucht" x1="0" y1="0" x2="0" y2="1"><stop offset="0" style="stop-color:var(--fk-l1)"/><stop offset="1" style="stop-color:var(--fk-l2)"/></linearGradient><radialGradient id="fk-boomgloed"><stop offset="0" stop-color="#FFD77A" stop-opacity=".32"/><stop offset="1" stop-color="#FFD77A" stop-opacity="0"/></radialGradient></defs>';
    s += '<rect width="960" height="300" fill="url(#fk-lucht)"/>';
    for (var k = 0; k < 34; k++) s += '<circle class="fk-ster" cx="' + r1(z() * 960) + '" cy="' + r1(z() * 150) + '" r="' + r1(0.7 + z() * 1.3) + '" fill="#FFF8DE" opacity="' + (0.4 + z() * 0.5).toFixed(2) + '" style="--i:' + k % 7 + '"/>';
    s += '<circle cx="120" cy="64" r="44" fill="#FFF4D6" opacity=".14"/><circle cx="120" cy="64" r="24" fill="#FFF4D6"/><circle cx="111" cy="58" r="4.5" fill="#EBDDB6"/><circle cx="127" cy="72" r="3" fill="#EBDDB6"/><circle cx="126" cy="55" r="2" fill="#EBDDB6"/>';
    // de stad in de verte, met sneeuw op de daken
    var x = -14, hz = zaad(9);
    while (x < 970) { var w = 30 + Math.floor(hz() * 34), h = 46 + Math.floor(hz() * 70); s += kerstHuis(x, w, h, hz() < 0.5 ? 'var(--fk-huis)' : 'var(--fk-huis2)', hz() < 0.5 ? 0 : 1, hz); x += w + 2 + Math.floor(hz() * 6); }
    s += '<path d="M0 238Q240 222 480 236T960 232V300H0Z" fill="var(--fk-sneeuw2)"/>';
    // dennetjes in de sneeuw
    [[34, 236, 0.6], [910, 234, 0.75], [946, 240, 0.5], [470, 238, 0.45]].forEach(function (d) { s += '<g transform="translate(' + d[0] + ' ' + d[1] + ') scale(' + d[2] + ')">' + p3('M0 -80L26 -26H14L34 0H-34L-14 -26H-26Z', '#24684A', 2.4) + lijn('M-20 -27H-8M8 -27H20M-28 -2H-10M10 -2H28', '#FFFFFF', 4, 'opacity=".9"') + '</g>'; });
    s += '<path d="M0 262Q300 248 600 264T960 256V300H0Z" fill="var(--fk-sneeuw)"/>';
    // de lantaarn met een krans
    s += lijn('M360 272V150', I, 6) + lijn('M360 272V150', '#4A4A52', 3.4) + p3('M350 150H370L374 132H346Z', '#3A3A40', 2) + '<circle class="fk-gloed" cx="360" cy="140" r="26" fill="#FFD77A" opacity=".28"/>' + p3('M349 132L352 112H368L371 132Z', '#FFE7A0', 2) + p3('M346 112H374L360 100Z', '#3A3A40', 2) +
      '<circle cx="360" cy="196" r="13" fill="none" stroke="#24684A" stroke-width="7"/><circle cx="360" cy="196" r="13" fill="none" stroke="#3FA372" stroke-width="3" stroke-dasharray="2 4"/><circle cx="353" cy="188" r="2" fill="' + ROOD + '"/><circle cx="368" cy="192" r="2" fill="' + ROOD + '"/><circle cx="356" cy="207" r="2" fill="' + ROOD + '"/>' + p3('M360 184L352 178V188ZM360 184L368 178V188Z', ROOD, 1.4);
    // een houten hekje met sneeuw, voetstapjes en een slee met pakjes
    s += '<g>' + lijn('M240 258H330M240 270H330', '#6E4A30', 3.4);
    for (var hk = 0; hk < 6; hk++) { var hx = 244 + hk * 17; s += p3('M' + (hx - 3) + ' 278V252L' + hx + ' 247L' + (hx + 3) + ' 252V278Z', '#8A5A3A', 1.6) + '<path d="M' + (hx - 4) + ' 251Q' + hx + ' 244 ' + (hx + 4) + ' 251Z" fill="#FFFFFF"/>'; }
    s += '<path d="M238 257Q285 252 332 257V259H238Z" fill="#FFFFFF" opacity=".9"/></g>';
    var vs = zaad(21);
    for (var st2 = 0; st2 < 9; st2++) { var fx = 262 + st2 * 26, fy = 288 - st2 * 1.6 + (st2 % 2 ? 4 : 0); s += '<ellipse cx="' + r1(fx) + '" cy="' + r1(fy) + '" rx="4" ry="2" fill="var(--fk-sneeuw2)" transform="rotate(' + r1(-8 + vs() * 6) + ' ' + r1(fx) + ' ' + r1(fy) + ')"/>'; }
    s += '<g>' + lijn('M418 288H470Q480 288 480 278', I, 5) + lijn('M418 288H470Q480 288 480 278', '#C9CED6', 3) + lijn('M428 280v8M462 280v8', I, 2.4) +
      p3('M420 268H470V281H420Z', ROOD, 2.4) + lijn('M424 271H466', '#E0505A', 2) + p3('M426 254H446V268H426Z', '#3A6FD8', 2) + lijn('M436 254V268M426 261H446', GOUD, 2.4) +
      p3('M448 258H464V268H448Z', '#2E8B62', 2) + lijn('M456 258V268', '#FFFFFF', 2.2) + p3('M436 254Q430 246 428 250Q429 254 436 254ZM436 254Q442 246 444 250Q443 254 436 254Z', GOUD, 1.4) +
      '<path d="M420 268Q445 263 470 268V270H420Z" fill="#FFFFFF" opacity=".9"/>' + lijn('M418 282Q404 280 398 270', '#8A5A3A', 2.4) + '</g>';
    // een roodborstje op de lantaarn
    s += '<g>' + p3('M352 99Q352 92 359 92Q364 92 366 95L370 94L367 98Q366 103 359 103Q352 103 352 99Z', '#8A5A3A', 1.6) + p3('M354 99Q354 94 359 95Q361 99 357 102Q354 102 354 99Z', '#E0602E', 1) +
      '<circle cx="362.5" cy="95" r=".9" fill="' + I + '"/>' + p3('M366 94.5L370 95L366 96Z', '#3A3A40', 0.8) + lijn('M357 103v2M361 103v2', '#3A3A40', 1) + '</g>';
    // de sneeuwpop
    s += '<ellipse cx="200" cy="284" rx="34" ry="6" fill="#231A26" opacity=".08"/><circle cx="200" cy="262" r="24" fill="#FFFFFF" stroke="' + I + '" stroke-width="2.6"/><circle cx="200" cy="228" r="17" fill="#FFFFFF" stroke="' + I + '" stroke-width="2.6"/><circle cx="200" cy="202" r="12.5" fill="#FFFFFF" stroke="' + I + '" stroke-width="2.6"/>' +
      p3('M186 193H214V189H209V172H191V189H186Z', '#23252B', 2) + lijn('M191 186H209', ROOD, 3) + '<circle cx="195" cy="200" r="1.8" fill="' + I + '"/><circle cx="205" cy="200" r="1.8" fill="' + I + '"/>' + p3('M200 204L214 207L200 208Z', '#E07A2E', 1.4) +
      p3('M186 214Q200 220 214 214L215 220Q200 226 185 220Z', ROOD, 2) + p3('M207 219L213 236L206 236L203 221Z', ROOD, 1.8) + lijn('M184 226L164 212M168 215L162 216M216 226L236 214M232 217L238 214', '#6E4A30', 2.6) + '<circle cx="200" cy="230" r="1.8" fill="' + I + '"/><circle cx="200" cy="240" r="1.8" fill="' + I + '"/>';
    // de grote boom: lagen van onder naar boven, met sneeuw op de takken
    s += '<ellipse cx="' + KX + '" cy="294" rx="150" ry="8" fill="#231A26" opacity=".1"/>' + p3('M' + (KX - 13) + ' 262H' + (KX + 13) + 'V286H' + (KX - 13) + 'Z', '#6E4A30', 2.4) +
      p3('M' + (KX - 36) + ' 282H' + (KX + 36) + 'L' + (KX + 30) + ' 300H' + (KX - 30) + 'Z', '#7A4E2D', 2.6) + lijn('M' + (KX - 34) + ' 289H' + (KX + 34), GOUD, 3);
    s += '<circle cx="' + KX + '" cy="180" r="165" fill="url(#fk-boomgloed)"/>';
    for (var t = 4; t >= 0; t--) {
      var tp = 40 + t * 40, bt = tp + 66, hw = 32 + t * 25, n = 3 + t, onder = '';
      // de onderkant van een laag: takjes die een beetje doorhangen
      for (var q = n; q > 0; q--) { var xa = KX + hw - (2 * hw) * (n - q) / n, xb = KX + hw - (2 * hw) * (n - q + 1) / n; onder += 'Q' + r1((xa + xb) / 2) + ' ' + r1(bt + 12) + ' ' + r1(xb) + ' ' + bt; }
      // de zijkanten met twee inkepingen (takjes), rechts van boven naar onder en links van onder naar boven
      var kep = [[0.34, 0.34], [0.24, 0.38], [0.68, 0.68], [0.56, 0.72]], zij = '', zijL = '';
      kep.forEach(function (v) { zij += 'L' + r1(KX + hw * v[0]) + ' ' + r1(tp + 66 * v[1]); });
      kep.slice().reverse().forEach(function (v) { zijL += 'L' + r1(KX - hw * v[0]) + ' ' + r1(tp + 66 * v[1]); });
      s += p3('M' + KX + ' ' + tp + zij + 'L' + (KX + hw) + ' ' + bt + onder + zijL + 'Z', '#2E8B62', 2.8) +
        lijn('M' + r1(KX - hw * 0.45) + ' ' + r1(bt - 18) + 'l6 -5M' + r1(KX - hw * 0.1) + ' ' + r1(bt - 30) + 'l5 -5M' + r1(KX + hw * 0.25) + ' ' + r1(bt - 14) + 'l6 -4', '#3FA372', 2, 'opacity=".8"') +
        pd('M' + KX + ' ' + (tp + 4) + 'L' + r1(KX + hw * 0.2) + ' ' + r1(tp + 66 * 0.38) + 'L' + r1(KX + hw * 0.52) + ' ' + r1(tp + 66 * 0.72) + 'L' + (KX + hw - 6) + ' ' + (bt - 2) + 'Q' + (KX + hw * 0.4) + ' ' + (bt + 5) + ' ' + KX + ' ' + (bt + 5) + 'Z', '#1F6B47', 'opacity=".55"') +
        lijn('M' + (KX - hw + 4) + ' ' + (bt - 1) + 'Q' + (KX - hw * 0.5) + ' ' + (bt + 7) + ' ' + KX + ' ' + (bt + 6) + 'Q' + (KX + hw * 0.5) + ' ' + (bt + 7) + ' ' + (KX + hw - 4) + ' ' + (bt - 1), '#FFFFFF', 4.5, 'opacity=".92"');
    }
    // lichtjes in slingers om de boom
    [1, 2, 3, 4].forEach(function (t) {
      var tp = 40 + t * 40, bt = tp + 66, hw = 32 + t * 25, y0 = bt - 22, a = [KX - hw * 0.72, y0 - 6], b = [KX, y0 + 8], c = [KX + hw * 0.72, y0 - 6];
      s += lijn('M' + r1(a[0]) + ' ' + r1(a[1]) + 'Q' + b[0] + ' ' + b[1] + ' ' + r1(c[0]) + ' ' + r1(c[1]), '#3A3A40', 1.2);
      for (var k = 0, n = 3 + t; k <= n; k++) { var u = k / n, lx = (1 - u) * (1 - u) * a[0] + 2 * u * (1 - u) * b[0] + u * u * c[0], ly = (1 - u) * (1 - u) * a[1] + 2 * u * (1 - u) * b[1] + u * u * c[1], kl = ['#FFE27A', '#FF8A7A', '#9FD7FF', '#FFF1C9'][(k + t) % 4];
        s += '<g class="fk-lamp ' + ((k + t) % 2 ? 'fk-b' : 'fk-a') + '"><circle cx="' + r1(lx) + '" cy="' + r1(ly + 2) + '" r="6" fill="' + kl + '" opacity=".3"/><circle cx="' + r1(lx) + '" cy="' + r1(ly + 2) + '" r="2.6" fill="' + kl + '" stroke="rgba(0,0,0,.35)" stroke-width=".8"/></g>'; }
    });
    // gouden slingers
    [2, 3, 4].forEach(function (t) {
      var tp = 40 + t * 40, bt = tp + 66, hw = 32 + t * 25, y0 = bt - 8;
      s += lijn('M' + r1(KX - hw * 0.86) + ' ' + r1(y0 - 4) + 'Q' + r1(KX - hw * 0.1) + ' ' + r1(y0 - 22) + ' ' + r1(KX + hw * 0.6) + ' ' + r1(y0 - 34), '#B8862C', 3.4, 'opacity=".55"') +
        lijn('M' + r1(KX - hw * 0.86) + ' ' + r1(y0 - 4) + 'Q' + r1(KX - hw * 0.1) + ' ' + r1(y0 - 22) + ' ' + r1(KX + hw * 0.6) + ' ' + r1(y0 - 34), '#F6CB2F', 2.4, 'stroke-dasharray="1.6 2.4"');
    });
    for (var i = 0; i < 19; i++) s += ornament(i);
    // de gouden piek (het bijzondere kerstcadeau)
    s += '<g class="fk-piek"><circle cx="' + KX + '" cy="30" r="30" fill="#FFE27A" opacity=".25"/>';
    for (var q = 0; q < 8; q++) { var an = q * Math.PI / 4; s += lijn('M' + r1(KX + Math.cos(an) * 19) + ' ' + r1(30 + Math.sin(an) * 19) + 'L' + r1(KX + Math.cos(an) * 30) + ' ' + r1(30 + Math.sin(an) * 30), '#F6CB2F', 2.6, 'opacity=".7"'); }
    s += pd(sterPad(KX, 30, 17), GOUD, 'stroke="' + I + '" stroke-width="2.4" stroke-linejoin="round"') + lijn('M' + (KX - 6) + ' 24L' + (KX - 2) + ' 18', '#FFF3C4', 2.6) + '</g>';
    // cadeautjes onder de boom (op de kerstdagen en daarna), en het cadeau voor jou
    s += '<g class="fk-deco">' + p3('M640 272H676V296H640Z', '#3A6FD8', 2.2) + lijn('M658 272V296M640 284H676', GOUD, 3) + p3('M680 280H706V296H680Z', '#E9B949', 2) + lijn('M693 280V296', ROOD, 2.6) + '</g>';
    s += '<g class="fk-kado" data-actie="onderboom"><ellipse cx="538" cy="297" rx="30" ry="4" fill="#231A26" opacity=".15"/>' + p3('M512 262H564V296H512Z', ROOD, 2.6) + p3('M508 254H568V266H508Z', '#E0505A', 2.4) + pd('M534 254V296H542V254Z', GOUD, 'stroke="' + I + '" stroke-width="1.6"') +
      p3('M538 254Q522 238 516 246Q516 256 538 254Z', GOUD, 2) + p3('M538 254Q554 238 560 246Q560 256 538 254Z', GOUD, 2) + p3('M556 268L576 262L580 272L560 278Z', '#FFF8E8', 1.6) + lijn('M563 270h10', ROOD, 1.4) + '</g>';
    // sneeuw die valt (alleen als de versiering aan staat en bij beweging)
    var vz = zaad(13);
    for (var v = 0; v < 26; v++) s += '<circle class="fk-vlok" cx="' + r1(vz() * 960) + '" cy="-6" r="' + r1(1.4 + vz() * 1.8) + '" fill="#FFFFFF" opacity=".85" style="animation-duration:' + (6 + vz() * 7).toFixed(1) + 's;animation-delay:-' + (vz() * 12).toFixed(1) + 's"/>';
    return s + '</svg>';
  }
  // een deurtje van de kalender: elke dag een eigen deurtje (achtergrond met een patroontje, een eigen tekening, een knopje en de datum op een labeltje)
  var DEUR_KL = [['#C8323C', '#B02A33'], ['#2E8B62', '#257552'], ['#2B3D78', '#233265'], ['#7A4E2D', '#6A4226'], ['#6A4C9C', '#5A3F86'], ['#E07A2E', '#C86A24']];
  function dl(d, kl, w, rest) { return '<path d="' + d + '" fill="none" stroke="' + kl + '" stroke-width="' + (w || 1.4) + '" stroke-linecap="round" stroke-linejoin="round"' + (rest ? ' ' + rest : '') + '/>'; }
  function df(d, f, w) { return '<path d="' + d + '" fill="' + f + '" stroke="' + I + '" stroke-width="' + (w || 1.3) + '" stroke-linejoin="round" stroke-linecap="round"/>'; }
  function dc(x, y, r, f, w) { return '<circle cx="' + x + '" cy="' + y + '" r="' + r + '" fill="' + f + '"' + (w === 0 ? '' : ' stroke="' + I + '" stroke-width="' + (w || 1.3) + '"') + '/>'; }
  // de tekeningen, in een vak van ongeveer 4 tot 34 (x) en 4 tot 32 (y)
  var DEUR_MOTIEF = {
    6: function () { var s = ''; for (var k = 0; k < 6; k++) { var a = k * Math.PI / 3, x = r1(19 + Math.cos(a) * 12), y = r1(18 + Math.sin(a) * 12), x2 = r1(19 + Math.cos(a) * 8), y2 = r1(18 + Math.sin(a) * 8), b1 = a + 0.7, b2 = a - 0.7;
      s += dl('M19 18L' + x + ' ' + y, '#FFFFFF', 2.2) + dl('M' + x2 + ' ' + y2 + 'L' + r1(x2 + Math.cos(b1) * 4) + ' ' + r1(y2 + Math.sin(b1) * 4) + 'M' + x2 + ' ' + y2 + 'L' + r1(x2 + Math.cos(b2) * 4) + ' ' + r1(y2 + Math.sin(b2) * 4), '#FFFFFF', 1.6); }
      return s + dc(19, 18, 2.6, '#CFE6FF', 0); },
    7: function () { return '<ellipse cx="19" cy="9" rx="7" ry="9" fill="#FFD77A" opacity=".35"/>' + df('M19 3Q24 9 19 13Q14 9 19 3Z', '#F6CB2F') + df('M19 6.5Q21 9.5 19 11.5Q17 9.5 19 6.5Z', '#FFF3C4', 0.6) + dl('M19 13v2', I, 1.2) + df('M13 15H25V31H13Z', '#FBF6E9') + dl('M16 15v7', '#E8DDC6', 2) + df('M9 31H29L27 34H11Z', GOUD); },
    8: function () { var bel = function (x, y, r) { return '<g transform="rotate(' + r + ' ' + x + ' ' + y + ')">' + df('M' + (x - 7) + ' ' + (y + 9) + 'Q' + (x - 6) + ' ' + y + ' ' + x + ' ' + (y - 3) + 'Q' + (x + 6) + ' ' + y + ' ' + (x + 7) + ' ' + (y + 9) + 'Z', GOUD) + dc(x, y + 10.5, 1.8, '#B8862C') + dl('M' + (x - 4) + ' ' + (y + 3) + 'q1 -3 3 -4', '#FFF3C4', 1.2) + '</g>'; };
      return bel(12, 15, -14) + bel(26, 15, 14) + df('M19 7Q14 3 12 6Q13 9 19 7ZM19 7Q24 3 26 6Q25 9 19 7Z', ROOD) + dc(19, 7, 1.8, ROOD); },
    9: function () { var d = 'M14 32V13Q14 5 21 5Q28 5 28 12'; return dl(d, I, 7) + dl(d, '#FFFFFF', 4.6) + dl(d, ROOD, 4.6, 'stroke-dasharray="3.2 3.2" stroke-linecap="butt"') + dl('M15.5 30V14', '#FFFFFF', 1, 'opacity=".7"'); },
    10: function () { var blad = function (r) { return '<g transform="rotate(' + r + ' 19 19)">' + df('M19 19Q15 13 8 13Q10 16 8 18Q11 19 10 22Q15 22 19 19Z', '#2E8B62') + dl('M19 19L10 16', '#1F6B47', 0.9) + '</g>'; };
      return blad(0) + blad(120) + blad(240) + dc(17, 17, 3.2, ROOD) + dc(22, 18, 3.2, ROOD) + dc(19.5, 22, 3.2, ROOD) + dc(16, 16, 0.9, '#FFB3B3', 0); },
    11: function () { return df('M13 4H25V20L29 26Q31 30 27 32Q23 34 19 30L13 24Z', ROOD) + df('M12 4H26V10H12Z', '#FFFFFF') + dl('M14 14h10M14 18h10', '#FFFFFF', 1.6) + df('M22 29Q24 27 27 28Q29 30 27 32Q24 33 22 29Z', '#FFFFFF', 1); },
    12: function () { var want = function (x, kl) { return df('M' + (x - 5) + ' 30V14Q' + (x - 5) + ' 6 ' + (x + 1) + ' 6Q' + (x + 6) + ' 6 ' + (x + 6) + ' 14V30Z', kl) + df('M' + (x - 5) + ' 16Q' + (x - 10) + ' 14 ' + (x - 9) + ' 20Q' + (x - 8) + ' 23 ' + (x - 5) + ' 23Z', kl) + df('M' + (x - 6) + ' 27H' + (x + 7) + 'V32H' + (x - 6) + 'Z', '#FFFFFF') + dl('M' + (x - 2) + ' 13h5M' + (x - 2) + ' 17h5M' + (x - 2) + ' 21h5', '#FFFFFF', 1.2); };
      return dl('M12 8Q19 2 26 8', '#FFFFFF', 1.2) + want(11, '#3A6FD8') + want(27, ROOD); },
    13: function () { return df('M8 17L19 6L30 17V32H8Z', '#C68A4A') + df('M6 18L19 5L32 18', 'none', 2.2) + dl('M6 18L19 5L32 18', '#FFFFFF', 1.4, 'stroke-dasharray="1.6 1.4"') + df('M16 32V24Q19 21 22 24V32Z', '#7A4E2D') + df('M10 20H15V25H10ZM23 20H28V25H23Z', '#FFD77A', 1) + dc(13, 29, 1.6, ROOD, 0.6) + dc(26, 29, 1.6, '#2E8B62', 0.6) + dc(19, 14, 1.8, '#FFFFFF', 0.8); },
    14: function () { return dc(19, 26, 7.5, '#FFFFFF') + dc(19, 14, 5.5, '#FFFFFF') + df('M14 9.5H24V8H22V2.5H16V8H14Z', '#23252B', 1) + dl('M16 7.5h6', ROOD, 1.2) + dc(17, 13.5, 0.8, I, 0) + dc(21, 13.5, 0.8, I, 0) + df('M19 15L23.5 16.2L19 16.6Z', '#E07A2E', 0.6) + df('M13.5 18.5Q19 21 24.5 18.5L25 20.5Q19 23 13 20.5Z', ROOD, 1) + dc(19, 24, 0.8, I, 0) + dc(19, 27.5, 0.8, I, 0) + dl('M12 22L6 17M26 22L32 17', '#6E4A30', 1.3); },
    15: function () { return dl('M19 3v5', '#C9CED6', 1.2) + df('M17 7H21V10H17Z', '#C9CED6', 1) + dc(19, 20, 11, '#6A4C9C') + dl('M8.5 17Q19 22 29.5 17', GOUD, 2.4) + dl('M9 24Q19 29 29 24', '#FFFFFF', 1.3, 'stroke-dasharray="1.4 2.2"') + dl('M12 15Q13 11 16 10', '#FFFFFF', 1.8, 'opacity=".6"'); },
    16: function () { return df('M6 22H28Q32 22 32 18V14', 'none', 0) + df('M7 18H29V24H7Z', ROOD) + df('M10 18L12 12H20L22 18Z', GOUD, 1) + dl('M4 28H30Q35 28 35 22', I, 2.6) + dl('M4 28H30Q35 28 35 22', '#C9CED6', 1.4) + dl('M10 24v4M24 24v4', I, 1.4) + df('M13 12H19V8H13Z', '#3A6FD8', 1) + dl('M16 8v4', GOUD, 1); },
    17: function () { return '<circle cx="19" cy="20" r="11" fill="#FFD77A" opacity=".3"/>' + dl('M19 2v3', I, 1.4) + df('M15 5H23L25 9H13Z', '#3A3A40') + df('M14 9H24V27H14Z', '#FFE7A0') + dl('M19 9v18M14 18h10', '#3A3A40', 1.1) + df('M17 14Q19 11 21 14Q21 17 19 18Q17 17 17 14Z', '#E07A2E', 0.6) + df('M12 27H26V30H12Z', '#3A3A40'); },
    18: function () { return dc(19, 18, 11, 'none', 0) + '<circle cx="19" cy="18" r="11" fill="none" stroke="' + I + '" stroke-width="7.4"/><circle cx="19" cy="18" r="11" fill="none" stroke="#2E8B62" stroke-width="5"/><circle cx="19" cy="18" r="11" fill="none" stroke="#3FA372" stroke-width="2" stroke-dasharray="1.5 3"/>' +
      dc(11, 13, 1.4, ROOD, 0.6) + dc(28, 15, 1.4, ROOD, 0.6) + dc(26, 26, 1.4, GOUD, 0.6) + dc(12, 25, 1.4, GOUD, 0.6) + df('M19 29L14 33L15 27ZM19 29L24 33L23 27Z', ROOD, 1) + dc(19, 28.5, 1.8, ROOD, 1); },
    19: function () { return dl('M5 28H33', '#6E4A30', 2.2) + df('M10 22Q10 12 19 12Q26 12 27 17L32 16L28 21Q26 27 18 27Q10 27 10 22Z', '#8A5A3A') + df('M12 21Q12 14 19 15Q21 20 16 25Q12 25 12 21Z', '#E0602E', 1) + df('M26 14L31 15L26 16.5Z', '#3A3A40', 0.8) + dc(23.5, 15.5, 1, I, 0) + dl('M15 27v2M20 27v2', '#3A3A40', 1); },
    20: function () { return dl('M14 9q-2 -3 0 -6M19 9q-2 -3 0 -6M24 9q-2 -3 0 -6', '#FFFFFF', 1.3, 'opacity=".85"') + df('M9 12H27V28Q27 32 23 32H13Q9 32 9 28Z', '#3A6FD8') + df('M27 16Q33 16 33 21Q33 26 27 26', 'none', 2) + df('M9 12Q18 9 27 12Q18 15 9 12Z', '#6E3F1A', 1) + dc(15, 11.5, 2, '#FFFFFF', 0.8) + dc(19.5, 11, 2, '#FFFFFF', 0.8) + dl('M12 22h12', '#FFFFFF', 1.4, 'stroke-dasharray="2 2"'); },
    21: function () { var s = df('M19 4Q27 10 26 20Q25 30 19 32Q13 30 12 20Q11 10 19 4Z', '#9A6234'); for (var r = 0; r < 5; r++) for (var c = 0; c < 3; c++) s += dl('M' + (13.5 + c * 5 + (r % 2) * 2.5) + ' ' + (10 + r * 4.5) + 'q2 2 4 0', '#5E3A1C', 1.2); return s + dl('M19 4v-2', '#5E3A1C', 1.4); },
    22: function () { return dl('M13 10Q8 6 9 2M11 7L7 6M25 10Q30 6 29 2M27 7L31 6', '#7A4E2D', 1.6) + df('M12 14Q12 8 19 8Q26 8 26 14Q26 20 23 26Q19 30 15 26Q12 20 12 14Z', '#A0703F') + df('M10 13Q7 11 8 15Q10 16 12 15ZM28 13Q31 11 30 15Q28 16 26 15Z', '#A0703F', 1) + dc(16, 16, 1, I, 0) + dc(22, 16, 1, I, 0) + dc(19, 26, 3, ROOD) + dc(18, 25, 0.9, '#FFB3B3', 0); },
    23: function () { return '<circle cx="19" cy="7" r="6" fill="#FFE27A" opacity=".35"/>' + df('M19 2L20.6 5.6L24.4 5.8L21.4 8.2L22.4 11.8L19 9.8L15.6 11.8L16.6 8.2L13.6 5.8L17.4 5.6Z', GOUD, 1) + df('M19 11L27 21H23L29 29H9L15 21H11Z', '#2E8B62') + dl('M14 21h10M12 29h14', '#FFFFFF', 1.4, 'opacity=".85"') + df('M17 29H21V33H17Z', '#7A4E2D', 1) + dc(16, 18, 1.2, ROOD, 0.5) + dc(22, 25, 1.2, GOUD, 0.5) + dc(15, 26, 1.2, '#3A6FD8', 0.5); },
    24: function () { return df('M9 16H29V31H9Z', ROOD) + df('M7 11H31V17H7Z', '#E0505A') + df('M17 11V31H21V11Z', GOUD, 1) + df('M19 11Q11 2 8 6Q8 11 19 11ZM19 11Q27 2 30 6Q30 11 19 11Z', GOUD) + dc(19, 11, 2, '#F2C744', 1) + dl('M24 22l3 -3M11 26l3 -3', '#FFFFFF', 1, 'opacity=".5"'); }
  };
  function deurVoor(nr, i) {
    var kl = DEUR_KL[i % DEUR_KL.length], id = 'fkd' + nr, mot = DEUR_MOTIEF[nr] || DEUR_MOTIEF[6 + (i % 19)];
    var s = '<svg viewBox="0 0 48 48" aria-hidden="true" focusable="false"><defs><pattern id="' + id + '" width="8" height="8" patternUnits="userSpaceOnUse" patternTransform="rotate(' + (i % 2 ? 45 : 0) + ')">' +
      (i % 3 === 0 ? '<circle cx="4" cy="4" r="1" fill="#FFFFFF" opacity=".16"/>' : i % 3 === 1 ? '<path d="M0 4H8" stroke="#FFFFFF" stroke-width="1.6" opacity=".12"/>' : '<path d="M4 1.5v5M1.5 4h5" stroke="#FFFFFF" stroke-width="1" opacity=".18"/>') + '</pattern></defs>' +
      '<rect width="48" height="48" fill="' + kl[0] + '"/><rect width="48" height="48" fill="url(#' + id + ')"/>' +
      '<rect x="2.5" y="2.5" width="43" height="43" rx="3" fill="none" stroke="' + kl[1] + '" stroke-width="2"/><rect x="3.5" y="3.5" width="41" height="41" rx="2.5" fill="none" stroke="#FFFFFF" stroke-width=".8" opacity=".35"/>' +
      '<g transform="translate(4 3)">' + mot() + '</g>' +
      // het knopje van het deurtje en een plukje sneeuw bovenop
      '<circle cx="42" cy="24" r="1.9" fill="' + GOUD + '" stroke="' + I + '" stroke-width="1"/>' +
      '<path d="M3 3.5Q8 1 13 3.5Q18 1.5 24 3.5Q30 1 35 3.5Q40 1.5 45 3.5V6Q40 7.5 35 6Q30 8 24 6Q18 7.5 13 6Q8 8 3 6Z" fill="#FFFFFF" opacity=".92"/>' +
      // de datum op een labeltje
      '<path d="M27 35H44Q45.5 35 45.5 36.5V43.5Q45.5 45 44 45H27Q25.5 45 25.5 43.5V36.5Q25.5 35 27 35Z" fill="#FFF8E8" stroke="' + I + '" stroke-width="1.3"/>' +
      '<text x="35.5" y="43.3" text-anchor="middle" font-family="Bricolage Grotesque, system-ui, sans-serif" font-weight="800" font-size="10" fill="' + I + '">' + nr + '</text>';
    return s + '</svg>';
  }
  function datumNr(nr) { return nr + ' december'; }
  function kerstTeksten(s, k, p, rest, modus) {
    var t = { label: '', kop: '', zin: '', knoppen: [] }, zin = [], n = naam(), J = F.kern.nu().J, vd = null;
    k.deurtjes.forEach(function (d) { if (d.i === k.vandaag) vd = d; });
    var nachtjes = Math.max(0, F.KERN.dagNr(String(J.kerstdagenVan).slice(0, 10)) - F.KERN.dagNr(s.dag));
    var offline = navigator.onLine === false ? 'Zonder internet kun je het deurtje nog niet openen. Dat kan straks weer.' : 'Even kijken hoe laat het echt is…';
    if (modus === 'kalender') {
      t.label = ['Zondag', 'Maandag', 'Dinsdag', 'Woensdag', 'Donderdag', 'Vrijdag', 'Zaterdag'][new Date(s.dag + 'T12:00:00Z').getUTCDay()] + ' ' + datumTekst(s.dag);
      if (vd && !vd.open) { t.kop = 'Deurtje ' + vd.nr + ' wacht op je!'; zin.push('Elke dag gaat er één deurtje open, met iets voor een van de spellen. Een deurtje dat je mist, blijft dicht.'); if (s.zeker) t.knoppen.push(['deur-vandaag', 'Open deurtje ' + vd.nr]); else zin.push(offline); }
      else {
        t.kop = nachtjes > 1 ? 'Nog ' + nachtjes + ' nachtjes tot kerst' : 'Morgen is het kerst!';
        if (k.vandaag < k.tot) zin.push('Morgen gaat deurtje ' + (vd ? vd.nr + 1 : '') + ' open. Kom je dan weer kijken?');
        else zin.push('Dat was het laatste deurtje. Je opende er dit jaar ' + k.open + ' van de ' + k.aantal + '.');
      }
    } else if (modus === 'kerstdagen') {
      t.label = s.dag === String(J.kerstdagenVan).slice(0, 10) ? 'Eerste kerstdag' : 'Tweede kerstdag';
      t.kop = 'Vrolijk kerstfeest' + (n ? ', ' + n : '') + '!';
      if (k.onderBoom === 'dicht') { zin.push('Onder de boom ligt een cadeautje voor je.'); if (s.zeker) t.knoppen.push(['onderboom', 'Kijk onder de boom']); else zin.push(offline.replace('het deurtje', 'het cadeautje')); }
      else zin.push('Fijne kerstdagen! Geniet ervan, en tot snel.');
    } else {
      t.label = 'Fijne feestdagen'; t.kop = 'Wat een mooie boom!';
      zin.push(k.open ? 'Je opende dit jaar ' + k.open + ' van de ' + k.aantal + ' deurtjes. Alles staat in Mijn feestspullen, en in de spellen.' : 'Volgend jaar is er weer een kerstkalender, met elke dag een deurtje.');
    }
    if (k.kanBijzonder) { zin.push('Je opende alle ' + k.aantal + ' deurtjes! Er ligt een bijzonder kerstcadeau voor je.'); t.knoppen.push(['bijzonder', 'Pak je bijzondere kerstcadeau uit']); }
    if (rest && s.uitpakken) { zin.push('En er ' + (rest === 1 ? 'ligt nog één cadeautje' : 'liggen nog ' + rest + ' cadeautjes') + ' van de Sint voor je.'); t.knoppen.push(['uitpakken', 'Pak je Sint-cadeautjes uit']); }
    t.zin = zin.join(' ');
    t.knoppen.forEach(function (b, i) { b[2] = i === 0 ? 1 : 0; });
    t.knoppen.push(['spullen', 'Mijn feestspullen', 0]);
    return t;
  }
  function deurHtml(d) {
    var st = d.open ? 'fk-open' : d.kan ? 'fk-kan' : d.gemist ? 'fk-gemist' : 'fk-later', x = d.id && SPUL[d.id];
    var lab = 'Deurtje ' + d.nr + (d.open ? ', open: ' + (x ? x.naam : '') : d.kan ? ', vandaag: open hem' : d.gemist ? ', gemist' : ', gaat open op ' + datumNr(d.nr));
    return '<button type="button" class="fk-deur ' + st + '" data-actie="deur" data-i="' + d.i + '" aria-label="' + esc(lab) + '"><span class="fk-binnen">' + (d.open && x ? x.teken() : '') + '</span><span class="fk-voor">' + deurVoor(d.nr, d.i) + '</span></button>';
  }
  function bijzHtml(k) {
    var st = k.bijzonder === 'open' ? 'fk-open' : k.kanBijzonder ? 'fk-kan' : 'fk-later', mis = k.deurtjes.some(function (d) { return d.gemist; });
    var tekst = k.bijzonder === 'open' ? 'Bijzonder cadeau' : k.kanBijzonder ? 'Pak uit!' : mis ? 'Volgend jaar' : 'Alle 19 open?';
    var lab = k.bijzonder === 'open' ? 'Het bijzondere kerstcadeau: de gouden piek, uitgepakt' : k.kanBijzonder ? 'Het bijzondere kerstcadeau: pak het uit' : mis ? 'Het bijzondere kerstcadeau is voor wie alle 19 deurtjes opent. Je miste er een; volgend jaar weer een kans.' : 'Het bijzondere kerstcadeau: open alle 19 deurtjes';
    return '<button type="button" class="fk-bijz ' + st + '" data-actie="bijzonder" aria-label="' + esc(lab) + '"><svg viewBox="0 0 48 48" aria-hidden="true" focusable="false">' + (k.bijzonder === 'open' ? '<path d="' + sterPad(24, 24, 18) + '" fill="#E9B949" stroke="#231A26" stroke-width="1.6" stroke-linejoin="round"/>' :
      '<rect x="8" y="18" width="32" height="24" fill="#E9B949" stroke="#231A26" stroke-width="2"/><rect x="5" y="12" width="38" height="8" fill="#F2C744" stroke="#231A26" stroke-width="2"/><path d="M21 12v30h6V12z" fill="#C8323C"/><path d="M24 12Q14 2 11 7Q11 13 24 12ZM24 12Q34 2 37 7Q37 13 24 12Z" fill="#C8323C" stroke="#231A26" stroke-width="1.4"/>') + '</svg><span>' + esc(tekst) + '</span></button>';
  }
  // het bord in de kersttijd (zoals teken() voor de Sint)
  function tekenKerst(s, k, p, rest, modus) {
    var t = kerstTeksten(s, k, p, rest, modus), piek = F.kern.heb('piek26');
    var sig = JSON.stringify([t, k.deurtjes.map(function (d) { return d.open ? 1 : d.kan ? 2 : d.gemist ? 3 : 0; }), k.bijzonder, k.kanBijzonder, k.onderBoom, s.versiering, piek]);
    sec.hidden = false; stijl(); kerstStijl();
    if (!bord || laatsteFase !== 'k-' + modus) {
      if (bord) bord.remove();
      bord = document.createElement('div'); bord.className = 'tg-feest-bord fb-kerst'; bord.setAttribute('role', 'region'); bord.setAttribute('aria-labelledby', 'fb-kop');
      bord.innerHTML = '<div class="fb-scene fk-scene">' + kerstScene() + '</div>' +
        '<div class="fb-tekst"><span class="fb-label"></span><h2 class="fb-kop" id="fb-kop"></h2><p class="fb-zin" aria-live="polite"></p><div class="fb-knoppen"></div><div class="fb-kleintjes"><button type="button" class="fb-klein fb-uitknop" aria-pressed="false"></button></div></div>' +
        '<div class="fk-kal"><div class="fk-kalkop"><span class="fk-tape">Kerstkalender</span><span class="fk-teller"></span></div><div class="fk-raster"></div><p class="fk-hint" aria-live="polite"></p></div>';
      sec.appendChild(bord); laatsteFase = 'k-' + modus; laatsteSig = '';
      bord.addEventListener('click', klik);
      kijkhoek();
    }
    bord.classList.toggle('fb-stil', !s.versiering);
    if (sig !== laatsteSig) {
      var a = document.activeElement, focus = a && bord.contains(a) ? [a.getAttribute('data-actie'), a.getAttribute('data-i')] : null;
      bord.querySelector('.fb-label').textContent = t.label;
      bord.querySelector('.fb-kop').textContent = t.kop;
      bord.querySelector('.fb-zin').textContent = t.zin;
      bord.querySelector('.fb-knoppen').innerHTML = t.knoppen.map(knopHtml).join('');
      var u = bord.querySelector('.fb-uitknop'); u.textContent = s.versiering ? 'Versiering uit' : 'Versiering aan'; u.setAttribute('aria-pressed', String(!s.versiering));
      bord.querySelector('.fk-teller').textContent = k.open + ' van de ' + k.aantal + ' open';
      bord.querySelector('.fk-raster').innerHTML = k.deurtjes.map(deurHtml).join('') + bijzHtml(k);
      k.deurtjes.forEach(function (d, i) { var o = bord.querySelector('.fk-orn[data-o="' + i + '"]'); if (o) o.classList.toggle('fk-aan', d.open); });
      bord.querySelector('.fk-piek').classList.toggle('fk-aan', piek);
      bord.querySelector('.fk-kado').classList.toggle('fk-aan', k.onderBoom === 'dicht' && s.zeker);
      bord.querySelector('.fk-deco').classList.toggle('fk-aan', modus !== 'kalender');
      if (focus && focus[0]) { var f = bord.querySelector('[data-actie="' + focus[0] + '"]' + (focus[1] ? '[data-i="' + focus[1] + '"]' : '')) || bord.querySelector('.fk-kan') || bord.querySelector('.fb-knop'); if (f && f.focus) f.focus(); }
      laatsteSig = sig;
      herbouw();
    }
    pepernoten(false);
  }
  var bel = function () { toon(1046.5, 0, 0.6, 'sine', 0.045); toon(1568, 0.07, 0.7, 'sine', 0.03); toon(2093, 0.14, 0.6, 'sine', 0.02); };
  var waarTekst = function (x) { return x.wat + (x.spel ? (/^je /.test(x.spel) ? ', op ' : ', in ') + x.spel : ''); };
  // een deurtje openen of nog eens bekijken
  function deurKlik(i) {
    var k = F.kern.kerst(), d = null, hint = bord && bord.querySelector('.fk-hint');
    k.deurtjes.forEach(function (x) { if (x.i === i) d = x; });
    if (!d) return;
    if (d.open) { deurVenster(d.id, d.nr, false); return; }
    if (d.later) { if (hint) hint.textContent = 'Deurtje ' + d.nr + ' gaat open op ' + datumNr(d.nr) + '.'; return; }
    if (d.gemist) { if (hint) hint.textContent = 'Deurtje ' + d.nr + ' heb je gemist. Een gemist deurtje blijft dicht, maar morgen is er weer een nieuw.'; return; }
    if (!d.kan) { if (hint) hint.textContent = navigator.onLine === false ? 'Zonder internet kun je het deurtje nog niet openen.' : 'Even kijken hoe laat het echt is…'; return; }
    var r = F.kern.openDeur(i); if (!r) { if (hint) hint.textContent = 'Dat lukte even niet. Probeer het zo nog eens.'; return; }
    var knop = bord && bord.querySelector('.fk-deur[data-i="' + i + '"]'), x = SPUL[r.id];
    if (knop) { knop.classList.remove('fk-kan'); knop.querySelector('.fk-binnen').innerHTML = x ? x.teken() : ''; knop.classList.add('fk-open'); }
    bel(); F.melden();
    setTimeout(function () { deurVenster(r.id, r.nr, true); }, minder ? 0 : 620);
  }
  function deurVenster(id, nr, nieuw, label) {
    var x = SPUL[id] || { naam: 'Een kerstverrassing', wat: 'Om lekker van te genieten', teken: function () { return plaat(icKerstbal()); } };
    var d = venster('<span class="fb-label">' + esc(label || 'Deurtje ' + nr) + '</span><span class="fb-plaat' + (nieuw ? ' fk-nieuw' : '') + '">' + x.teken() + '</span><h2>' + esc(x.naam) + '</h2><p class="fb-voor">' + esc(waarTekst(x)) + '</p>' + gedichtHtml(id) +
      '<div class="fb-knoppen"><button type="button" class="fb-knop fb-hoofd" data-dicht>' + (nieuw ? 'Fijn!' : 'Sluiten') + '</button>' + (x.pagina ? '<a class="fb-knop" href="' + esc(x.pagina) + '">Naar ' + esc(x.knop || x.spel) + '</a>' : '') + '</div>', 'fk-deurvenster');
    d.addEventListener('close', function () { teken(); });
  }
  // het bijzondere kerstcadeau ('bijzonder') of het cadeau onder de boom ('boom'): een groot pakje om open te maken
  function kerstKado(soort) {
    if (UP) return;
    var goud = soort === 'bijzonder', ob = (F.KERN.ONDERBOOM || {})[F.nu().jaar], id0 = goud ? 'piek26' : ob, x0 = SPUL[id0];
    if (!x0) return;
    var d = venster('<div class="fb-up" aria-live="polite"></div>', 'fb-uitpak');
    UP = { d: d, staat: 'dicht' };
    var box = d.querySelector('.fb-up');
    box.innerHTML = '<span class="fb-label">' + (goud ? 'Het bijzondere kerstcadeau' : 'Onder de boom') + '</span>' +
      '<div class="fb-podium"><button type="button" class="fb-groot fb-wacht" data-pak aria-label="Pak het cadeau uit">' + grootPakje(2, goud, x0.teken().replace('<svg ', '<svg x="40" y="34" width="120" height="120" ')) + '</button><div class="fb-snippers" aria-hidden="true"></div></div>' +
      '<div class="fb-onder"><h2>' + (goud ? 'Voor wie alle 19 deurtjes opende' : 'Er ligt iets onder de boom!') + '</h2><p class="fb-hint">Tik op het pakje, of trek aan het lint.</p>' +
      '<div class="fb-knoppen"><button type="button" class="fb-knop fb-hoofd" data-pak>Pak uit!</button><button type="button" class="fb-knop" data-dicht>Later</button></div></div>';
    box.querySelector('.fb-knop[data-pak]').focus();
    function open() {
      if (!UP || UP.staat !== 'dicht') return;
      var r = goud ? F.kern.pakBijzonder() : F.kern.pakOnderBoom();
      if (!r) { var h = box.querySelector('.fb-hint'); if (h) h.textContent = navigator.onLine === false ? 'Zonder internet kun je het nog niet uitpakken. Probeer het straks nog eens.' : 'Dat lukte even niet. Probeer het zo nog eens.'; return; }
      UP.staat = 'open';
      var pod = box.querySelector('.fb-podium'), knop = pod.querySelector('.fb-groot');
      knop.classList.remove('fb-wacht'); knop.setAttribute('tabindex', '-1'); knop.removeAttribute('data-pak'); knop.setAttribute('aria-label', x0.naam);
      pod.classList.add('fb-open'); snippers(pod); scheur(); setTimeout(bel, 380);
      var extra = '';
      if (goud) { var rd = SPUL['rb-sterrenrendier']; if (rd) extra = '<div class="fk-extra">' + rd.teken() + '<p><b>En een holo-feestkaart: ' + esc(rd.naam) + '</b><br>In de Feestset van Rommelbeesten.</p></div>'; }
      box.querySelector('.fb-onder').innerHTML = '<h2 tabindex="-1">' + esc(x0.naam) + '</h2><p class="fb-voor">' + esc(waarTekst(x0)) + '</p>' + gedichtHtml(id0) + extra +
        '<div class="fb-knoppen"><button type="button" class="fb-knop fb-hoofd" data-dicht>' + (goud ? 'Wat mooi!' : 'Fijn!') + '</button>' + (goud ? '<a class="fb-knop" href="rommelbeesten.html">Naar Rommelbeesten</a>' : '') + '</div>';
      box.querySelector('.fb-onder h2').focus();
      F.melden();
    }
    d.addEventListener('close', function () { UP = null; F.melden(); teken(); });
    d.addEventListener('click', function (e) { var k = e.target.closest && e.target.closest('[data-pak]'); if (k) open(); });
    var van = null;
    d.addEventListener('pointerdown', function (e) { if (e.target.closest && e.target.closest('.fb-groot')) van = [e.clientX, e.clientY]; });
    d.addEventListener('pointermove', function (e) { if (van && Math.hypot(e.clientX - van[0], e.clientY - van[1]) > 28) { van = null; open(); } });
    d.addEventListener('pointerup', function () { van = null; });
  }
  function kerstStijl() {
    if (document.getElementById('fk-stijl')) return;
    var st = document.createElement('style'); st.id = 'fk-stijl';
    st.textContent = [
      ':root{--fk-l1:#2B3D78;--fk-l2:#8098D2;--fk-sneeuw:#FAFCFF;--fk-sneeuw2:#DDE7F3;--fk-huis:#3A4A7E;--fk-huis2:#46568C;--fk-raam:#FFD77A;--fk-hout:#F7EBD2}',
      'html[data-thema="donker"]{--fk-l1:#0A1130;--fk-l2:#2B3B70;--fk-sneeuw:#E2EAF5;--fk-sneeuw2:#B7C5D9;--fk-huis:#18214A;--fk-huis2:#1F2A56;--fk-raam:#F6CB2F;--fk-hout:#2E2A36}',
      '.tg-feest-bord.fb-kerst{grid-template-columns:minmax(0,1fr) 410px;grid-template-areas:"scene scene" "tekst kal"}',
      '.fk-scene{background:var(--fk-l2)}',
      '.fk-orn,.fk-piek,.fk-kado,.fk-deco{display:none}.fk-orn.fk-aan,.fk-piek.fk-aan,.fk-kado.fk-aan,.fk-deco.fk-aan{display:inline}',
      '.fk-kado{cursor:pointer}',
      '.fk-vlok{display:none}',
      '.fk-kal{grid-area:kal;padding:1rem 1.1rem 1.1rem 0;min-width:0}',
      '.fk-kalkop{display:flex;align-items:center;justify-content:space-between;gap:.6rem;margin-bottom:.55rem}',
      '.fk-tape{display:inline-block;font-size:.78rem;font-weight:800;letter-spacing:.07em;text-transform:uppercase;background:#2E8B62;color:#FFF;padding:.28rem .6rem .24rem;border-radius:4px;transform:rotate(1.5deg)}',
      '.fk-teller{font-size:.85rem;font-weight:800;color:var(--tg-zacht)}',
      '.fk-raster{display:grid;grid-template-columns:repeat(7,minmax(0,1fr));gap:6px;padding:8px;background:var(--fk-hout);border:2.5px solid #231A26;border-radius:12px;box-shadow:inset 0 2px 0 rgba(255,255,255,.5)}',
      'html[data-thema="donker"] .fk-raster{border-color:#F6F2EA}',
      '.fk-deur,.fk-bijz{position:relative;aspect-ratio:1/1;min-height:36px;padding:0;margin:0;border:2.5px solid #231A26;border-radius:9px;background:#FFF8E8;cursor:pointer;perspective:320px;font:inherit;color:inherit}',
      'html[data-thema="donker"] .fk-deur,html[data-thema="donker"] .fk-bijz{border-color:#F6F2EA;background:#3A3546}',
      '.fk-voor{position:absolute;inset:0;border-radius:6px;overflow:hidden;transform-origin:0 50%;backface-visibility:hidden}.fk-voor svg,.fk-binnen svg{display:block;width:100%;height:100%}',
      '.fk-binnen{position:absolute;inset:0;border-radius:6px;opacity:0;padding:3px;box-sizing:border-box;background:radial-gradient(circle at 50% 45%,#FFF3D0 0,#FFE2A0 55%,#E9B96A 100%);box-shadow:inset 3px 0 6px rgba(80,40,10,.35)}',
      'html[data-thema="donker"] .fk-binnen{background:radial-gradient(circle at 50% 45%,#6A5532 0,#4A3A28 60%,#2E2418 100%)}',
      '.fk-open .fk-binnen{opacity:1}.fk-open .fk-voor{transform:rotateY(-74deg);box-shadow:-3px 0 4px rgba(0,0,0,.25);pointer-events:none}',
      '.fk-gemist .fk-voor{filter:grayscale(.9);opacity:.45}.fk-gemist{cursor:default}.fk-later{cursor:default}',
      '.fk-kan::after,.fk-bijz.fk-kan::after{content:"";position:absolute;inset:-6px;border-radius:13px;border:3px solid #F2C744;pointer-events:none}',
      '.fk-deur:focus-visible,.fk-bijz:focus-visible{outline:3px solid var(--tg-focus,#2F4C8F);outline-offset:3px}',
      '.fk-bijz{grid-column:span 2;aspect-ratio:auto;display:flex;align-items:center;gap:.35rem;padding:0 .45rem;font-size:.78rem;font-weight:800;line-height:1.1;text-align:left}',
      '.fk-bijz svg{width:30px;height:30px;flex:none}.fk-bijz.fk-later{opacity:.7}.fk-bijz.fk-kan{background:#FFF1C2}html[data-thema="donker"] .fk-bijz.fk-kan{background:#5A4A22}',
      '.fk-hint{margin:.45rem 0 0;font-size:.85rem;color:var(--tg-zacht);min-height:1.2em}',
      '.fk-extra{display:grid;grid-template-columns:64px 1fr;gap:.7rem;align-items:center;text-align:left;margin:.2rem 0 .9rem}.fk-extra svg{width:64px;height:64px}.fk-extra p{margin:0}',
      '@media (max-width:640px){.tg-feest-bord.fb-kerst{grid-template-columns:minmax(0,1fr);grid-template-areas:"scene" "tekst" "kal"}.fk-kal{padding:0 1rem 1rem}.fk-raster{gap:4px;padding:6px}.fk-bijz{font-size:.62rem;gap:.2rem;padding:0 .25rem}.fk-bijz svg{width:20px;height:20px}}',
      '@media (prefers-reduced-motion:no-preference){',
      '  .fb-kerst:not(.fb-stil) .fk-vlok{display:inline;animation:fk-val linear infinite}',
      '  .fb-kerst:not(.fb-stil) .fk-lamp.fk-a{animation:fk-brand 2.4s ease-in-out infinite}',
      '  .fb-kerst:not(.fb-stil) .fk-lamp.fk-b{animation:fk-brand 2.4s ease-in-out -1.2s infinite}',
      '  .fb-kerst:not(.fb-stil) .fk-ster{animation:fk-brand 3.6s ease-in-out infinite;animation-delay:calc(var(--i)*-.5s)}',
      '  .fb-kerst:not(.fb-stil) .fk-gloed{animation:fb-gloei 2.4s ease-in-out infinite alternate}',
      '  .fb-kerst:not(.fb-stil) .fk-rook{animation:fk-rook 5s ease-in-out infinite;animation-delay:calc(var(--i)*-1s)}',
      '  .fb-kerst:not(.fb-stil) .fk-kado.fk-aan{animation:fb-wiebel 2.6s ease-in-out infinite;transform-box:fill-box;transform-origin:50% 100%}',
      '  .fk-voor{transition:transform .7s cubic-bezier(.3,1.3,.5,1)}',
      '  .fk-kan::after{animation:fk-puls 1.8s ease-in-out infinite}',
      '  .fb-kerst:not(.fb-stil) .fk-kan .fk-voor{animation:fb-wiebel 2.6s ease-in-out infinite;transform-origin:50% 100%}',
      '  .fk-nieuw svg{animation:fb-inhoud .6s cubic-bezier(.2,1.4,.4,1) both}',
      '}',
      '@keyframes fk-val{from{transform:translateY(0)}to{transform:translateY(312px)}}',
      '@keyframes fk-brand{0%,100%{opacity:1}50%{opacity:.4}}',
      '@keyframes fk-rook{0%{transform:translateY(0);opacity:.4}50%{opacity:1}100%{transform:translateY(-8px);opacity:0}}',
      '@keyframes fk-puls{0%,100%{opacity:.55}50%{opacity:1}}'
    ].join('\n');
    document.head.appendChild(st);
  }

  // ================= oud en nieuw: oliebollen op oudjaar, aftellen, vuurwerk om middernacht, de nieuwjaarsmunt en de nieuwjaarsgroet
  // De kern staat in feest.js (OUDJAAR, MUNT, K.oud, pakOudjaar, pakMunt); de vuurwerkmotor ook (RommelFeest.vuurwerk).
  function oliebol(x, y, r, z) {
    var s = '<circle cx="' + x + '" cy="' + y + '" r="' + r + '" fill="#B8742F" stroke="' + I + '" stroke-width="' + r1(Math.max(1.2, r * .16)) + '"/>';
    s += '<path d="M' + r1(x - r * .8) + ' ' + r1(y + r * .25) + 'Q' + x + ' ' + r1(y + r * 1.05) + ' ' + r1(x + r * .8) + ' ' + r1(y + r * .25) + 'Q' + x + ' ' + r1(y + r * .62) + ' ' + r1(x - r * .8) + ' ' + r1(y + r * .25) + 'Z" fill="#8A4F22" opacity=".55"/>';
    s += '<circle cx="' + r1(x - r * .35) + '" cy="' + r1(y - r * .35) + '" r="' + r1(r * .28) + '" fill="#D9984F" opacity=".7"/>';
    // rozijnen en poedersuiker
    s += '<circle cx="' + r1(x + r * .38) + '" cy="' + r1(y + r * .12) + '" r="' + r1(r * .13) + '" fill="#3A1F14"/><circle cx="' + r1(x - r * .1) + '" cy="' + r1(y + r * .42) + '" r="' + r1(r * .11) + '" fill="#3A1F14"/>';
    s += '<path d="M' + r1(x - r * .75) + ' ' + r1(y - r * .3) + 'Q' + r1(x - r * .5) + ' ' + r1(y - r * 1.02) + ' ' + x + ' ' + r1(y - r * .98) + 'Q' + r1(x + r * .6) + ' ' + r1(y - r * .98) + ' ' + r1(x + r * .78) + ' ' + r1(y - r * .25) + 'Q' + r1(x + r * .4) + ' ' + r1(y - r * .5) + ' ' + r1(x + r * .1) + ' ' + r1(y - r * .38) + 'Q' + r1(x - r * .3) + ' ' + r1(y - r * .55) + ' ' + r1(x - r * .75) + ' ' + r1(y - r * .3) + 'Z" fill="#FFFFFF" opacity=".93"/>';
    var zz = zaad(z || 3);
    for (var i = 0; i < 4; i++) s += '<circle cx="' + r1(x + (zz() - .5) * r * 1.3) + '" cy="' + r1(y - r * .2 + (zz() - .5) * r * .7) + '" r="' + r1(r * .07) + '" fill="#FFFFFF"/>';
    return s;
  }
  function icOliebollen() {
    return '<ellipse cx="60" cy="98" rx="44" ry="7" fill="#231A26" opacity=".14"/>' + pd('M14 64Q16 98 60 100Q104 98 106 64Z', '#F7EBD2', 'stroke="' + I + '" stroke-width="3"') + pd('M18 74Q60 86 102 74', 'none', 'stroke="#2F4C8F" stroke-width="3" opacity=".7"') +
      oliebol(40, 60, 15, 1) + oliebol(78, 60, 15, 2) + oliebol(59, 46, 16, 3) + pd('M10 64H110', 'none', 'stroke="' + I + '" stroke-width="3" stroke-linecap="round"');
  }
  function kraam(x0, y0, k) {
    // een houten kraam met een gestreepte luifel, een bord OLIEBOLLEN, een pan met stoom, een bak oliebollen en lampjes langs de luifel
    var s = '<g transform="translate(' + x0 + ' ' + y0 + ') scale(' + k + ')">';
    s += pd('M8 -8V-118M212 -8V-118', 'none', 'stroke="' + I + '" stroke-width="9"') + pd('M8 -8V-118M212 -8V-118', 'none', 'stroke="#8E5A3A" stroke-width="5.6"');
    s += pd('M14 -96H206V-38H14Z', '#3A2A2E');   // binnen in de kraam
    // de pan met olie en stoom, en de verkoper
    s += '<g class="fo-stoom">' + [0, 1, 2].map(function (i) { return '<path class="fo-wolk" style="--i:' + i + '" d="M' + (150 + i * 12) + ' -66q-7 -9 0 -18q7 -9 0 -18" stroke="#FFFFFF" stroke-width="3" fill="none" stroke-linecap="round" opacity=".7"/>'; }).join('') + '</g>';
    s += pd('M138 -62H186L182 -44H142Z', '#2A2A30', 'stroke="' + I + '" stroke-width="2"') + pd('M140 -60H184', 'none', 'stroke="#E9B949" stroke-width="3"');
    s += mens(124, -36, { kind: false, jas: '#FBF6E9', huid: '#E8B48C', haar: '#3A2414', muts: '#FFFFFF' }, 0);
    // de toonbank, met de bak oliebollen
    s += pd('M0 -40H220V0H0Z', '#C8323C', 'stroke="' + I + '" stroke-width="3"') + pd('M0 -40H220V-32H0Z', '#C9A267', 'stroke="' + I + '" stroke-width="2.4"');
    s += '<text x="110" y="-11" text-anchor="middle" font-family="Bricolage Grotesque, system-ui, sans-serif" font-weight="800" font-size="15" letter-spacing="1.4" fill="#FBF6E9">VERS UIT DE PAN</text>';
    s += pd('M18 -56H112L106 -40H24Z', '#F7EBD2', 'stroke="' + I + '" stroke-width="2.2"');
    [[34, -50, 2], [52, -52, 1], [70, -50, 3], [88, -52, 2], [44, -60, 3], [62, -61, 1], [80, -60, 2]].forEach(function (b, i) { s += oliebol(b[0], b[1], 9, i + 1); });
    // de luifel: rood-wit gestreept, met een golfrand
    s += pd('M-6 -118H226L232 -96H-12Z', '#FBF6E9', 'stroke="' + I + '" stroke-width="3" stroke-linejoin="round"');
    for (var i = 0; i < 9; i++) if (i % 2 === 0) s += pd('M' + (-6 + i * 26) + ' -118H' + (20 + i * 26) + 'L' + (r1(18.2 + i * 26.9)) + ' -96H' + r1(-12 + i * 26.9) + 'Z', ROOD);
    var rand = 'M-12 -96'; for (var j = 0; j < 9; j++) rand += 'q' + r1(244 / 18) + ' 14 ' + r1(244 / 9) + ' 0'; s += pd(rand + 'Z', '#FBF6E9', 'stroke="' + I + '" stroke-width="2.6" stroke-linejoin="round"');
    for (var m = 0; m < 9; m++) if (m % 2 === 0) s += pd('M' + r1(-12 + m * 244 / 9) + ' -96q' + r1(244 / 18) + ' 14 ' + r1(244 / 9) + ' 0z', ROOD, 'stroke="' + I + '" stroke-width="1.6"');
    // lampjes langs de luifel
    for (var l = 0; l < 10; l++) s += '<circle class="fo-lamp ' + (l % 2 ? 'fo-b' : 'fo-a') + '" cx="' + r1(-4 + l * 25) + '" cy="-80" r="3.6" fill="' + ['#F2C744', '#FF5A5F', '#FFF1C9', '#3FD18A'][l % 4] + '" stroke="' + I + '" stroke-width="1"/>';
    // het bord bovenop
    s += pd('M40 -150H180V-122H40Z', '#FBF6E9', 'stroke="' + I + '" stroke-width="3"') + pd('M60 -122V-118M160 -122V-118', 'none', 'stroke="' + I + '" stroke-width="3"');
    s += '<text x="110" y="-130" text-anchor="middle" font-family="Bricolage Grotesque, system-ui, sans-serif" font-weight="800" font-size="19" letter-spacing="1.6" fill="' + ROOD + '">OLIEBOLLEN</text>';
    return s + '</g>';
  }
  function icKraam() { return '<ellipse cx="60" cy="106" rx="54" ry="5" fill="#231A26" opacity=".14"/>' + kraam(7, 104, .5); }
  function muntSvg(cx, cy, r, jaar) {
    return '<circle cx="' + cx + '" cy="' + cy + '" r="' + r + '" fill="#E0A92E" stroke="' + I + '" stroke-width="' + r1(r * .09) + '"/><circle cx="' + cx + '" cy="' + cy + '" r="' + r1(r * .82) + '" fill="#F6CB2F" stroke="#B9801E" stroke-width="' + r1(r * .05) + '"/>' +
      '<path d="M' + r1(cx - r * .55) + ' ' + r1(cy - r * .4) + 'A' + r1(r * .7) + ' ' + r1(r * .7) + ' 0 0 1 ' + r1(cx + r * .2) + ' ' + r1(cy - r * .68) + '" stroke="#FFF4C2" stroke-width="' + r1(r * .1) + '" fill="none" stroke-linecap="round"/>' +
      '<text x="' + cx + '" y="' + r1(cy + r * .2) + '" text-anchor="middle" font-family="Bricolage Grotesque, system-ui, sans-serif" font-weight="800" font-size="' + r1(r * .58) + '" fill="#8A5A12">' + jaar + '</text>' +
      '<path d="' + sterPad(cx, r1(cy - r * .5), r1(r * .14)) + '" fill="#8A5A12"/><path d="' + sterPad(r1(cx - r * .42), r1(cy + r * .45), r1(r * .09)) + '" fill="#8A5A12"/><path d="' + sterPad(r1(cx + r * .42), r1(cy + r * .45), r1(r * .09)) + '" fill="#8A5A12"/>';
  }
  function icMunt() { return '<ellipse cx="60" cy="102" rx="36" ry="6" fill="#231A26" opacity=".14"/>' + muntSvg(60, 58, 40, 2027); }
  function icVuurwerkfiches() {
    var f = function (x, y, kl) { return '<circle cx="' + x + '" cy="' + y + '" r="24" fill="' + kl + '" stroke="' + I + '" stroke-width="3"/><circle cx="' + x + '" cy="' + y + '" r="24" fill="none" stroke="#F6CB2F" stroke-width="5" stroke-dasharray="7 8.1"/><circle cx="' + x + '" cy="' + y + '" r="14" fill="#1B2550" stroke="#F6CB2F" stroke-width="2"/>' +
      [0, 1, 2, 3, 4, 5, 6, 7].map(function (i) { var a = i * Math.PI / 4; return '<path d="M' + r1(x + Math.cos(a) * 3) + ' ' + r1(y + Math.sin(a) * 3) + 'L' + r1(x + Math.cos(a) * 10) + ' ' + r1(y + Math.sin(a) * 10) + '" stroke="' + ['#F2C744', '#FF5A5F', '#FFFFFF', '#3FD18A'][i % 4] + '" stroke-width="2" stroke-linecap="round"/>'; }).join(''); };
    return '<ellipse cx="60" cy="104" rx="44" ry="6" fill="#231A26" opacity=".14"/>' + f(38, 74, '#1B2550') + f(80, 72, '#1B2550') + f(59, 42, '#2F4C8F');
  }
  // de scène: een plein met grachtenhuizen, de oliebollenkraam, mensen, en in de lucht de klok of de nieuwjaarswens (het vuurwerk zelf op een doekje erover)
  function oudScene(modus, jaar) {
    var s = '<svg class="fb-svg" viewBox="0 0 960 300" preserveAspectRatio="xMidYMid slice" aria-hidden="true" focusable="false">';
    s += '<defs><linearGradient id="fbg-lucht" x1="0" y1="0" x2="0" y2="1"><stop offset="0" style="stop-color:var(--fb-l1)"/><stop offset="1" style="stop-color:var(--fb-l2)"/></linearGradient>' +
      '<radialGradient id="fbg-gloed"><stop offset="0" stop-color="#FFE9A8" stop-opacity=".9"/><stop offset="1" stop-color="#FFE9A8" stop-opacity="0"/></radialGradient></defs>';
    s += '<rect width="960" height="300" fill="url(#fbg-lucht)"/>';
    var wolk = function (x, y, k) { return '<g class="fb-wolkje" transform="translate(' + x + ' ' + y + ') scale(' + k + ')"><path d="M-40 10Q-44 -6 -26 -6Q-22 -22 -4 -18Q6 -30 22 -20Q40 -22 40 -4Q52 0 46 10Z" fill="#FFFFFF" stroke="#BFD6E6" stroke-width="2"/></g>'; };
    s += '<g class="fb-dag"><circle cx="800" cy="50" r="44" fill="url(#fbg-gloed)"/><circle cx="800" cy="50" r="21" fill="#F6CB2F" stroke="#E0A92E" stroke-width="2"/>' + wolk(140, 44, .9) + wolk(620, 30, .7) + '</g>';
    s += '<g class="fb-nacht"><circle cx="800" cy="50" r="40" fill="url(#fbg-gloed)" opacity=".35"/><circle cx="800" cy="50" r="18" fill="#FBF6E9"/><circle cx="808" cy="45" r="15" fill="var(--fb-l1)"/>' +
      [[60, 30], [190, 64], [300, 22], [520, 18], [660, 40], [880, 58], [930, 20], [110, 90], [720, 96]].map(function (p) { return '<circle cx="' + p[0] + '" cy="' + p[1] + '" r="1.6" fill="#FFFFFF" opacity=".8"/>'; }).join('') + '</g>';
    // de klok die aftelt, en de nieuwjaarswens
    s += '<g class="fo-aftelbord"><rect x="345" y="18" width="200" height="84" rx="14" fill="#1B1830" stroke="#E9B949" stroke-width="4"/><text x="445" y="41" text-anchor="middle" font-family="Bricolage Grotesque, system-ui, sans-serif" font-weight="800" font-size="13" letter-spacing="2" fill="#E9B949">AFTELLEN NAAR ' + jaar + '</text>' +
      '<text class="fo-aftel" x="445" y="90" text-anchor="middle" font-family="Bricolage Grotesque, system-ui, sans-serif" font-weight="800" font-size="46" fill="#FBF6E9" style="font-variant-numeric:tabular-nums">5:00</text></g>';
    s += '<g class="fo-wens"><text x="460" y="58" text-anchor="middle" font-family="Bricolage Grotesque, system-ui, sans-serif" font-weight="800" font-size="34" letter-spacing="2" fill="#F2C744" stroke="#231A26" stroke-width="5" paint-order="stroke">GELUKKIG NIEUWJAAR!</text>' +
      '<text x="460" y="112" text-anchor="middle" font-family="Bricolage Grotesque, system-ui, sans-serif" font-weight="800" font-size="52" letter-spacing="3" fill="#FBF6E9" stroke="#231A26" stroke-width="6" paint-order="stroke">' + jaar + '</text></g>';
    // de huizen langs het plein
    var H = [[0, 50, 112, '#B5533C', 'trap'], [50, 44, 96, '#8E5A3A', 'hals'], [94, 46, 120, '#C9A267', 'klok'], [140, 42, 100, '#A0473A', 'tuit', '#1F3D6B'], [500, 46, 104, '#7B6B5B', 'trap'], [546, 48, 118, '#B8823F', 'hals', '#7A2430'], [594, 44, 96, '#9B4D38', 'tuit'], [638, 46, 110, '#8A5236', 'klok'], [684, 44, 100, '#B5533C', 'trap', '#1F3D6B'], [728, 46, 92, '#7C6A57', 'tuit'], [774, 48, 116, '#A9693E', 'hals'], [822, 44, 104, '#9B4D38', 'trap'], [866, 46, 96, '#C7A06A', 'klok', '#7A2430'], [912, 48, 112, '#8E5A3A', 'trap']];
    s += '<g class="fb-ver" fill="var(--fb-ver)"><path d="M180 236V200h22v-14h16v14h20v-34l10 -16 10 16v34h22v-18h26v18h30v-24h18v24h20V184l8 -24 8 24v52h34V236Z"/></g>';
    s += '<g class="fb-stad">' + H.map(function (h) { return huis(h[0], h[1], h[2], h[3], h[4], 236, h[5]); }).join('') + '</g>';
    // een vlaggenlijn met lampjes over het plein
    var lijn = 'M0 150Q240 186 480 150Q720 186 960 150';
    s += pd(lijn, 'none', 'stroke="' + I + '" stroke-width="1.4" opacity=".7"');
    for (var i = 0; i < 24; i++) { var u = (i + .5) / 24, x = u * 960, v = (u * 2) % 1, y = 150 + 2 * v * (1 - v) * 36 * .5 * 2; s += '<circle class="fo-lamp ' + (i % 2 ? 'fo-b' : 'fo-a') + '" cx="' + r1(x) + '" cy="' + r1(y + 3) + '" r="3.4" fill="' + ['#F2C744', '#FF5A5F', '#4C86F0', '#FFF1C9', '#3FD18A'][i % 5] + '" stroke="' + I + '" stroke-width=".9"/>'; }
    // het plein met kinderkopjes
    s += pd('M0 236H960V300H0Z', 'var(--fo-plein)');
    for (var r = 0; r < 4; r++) for (var c = 0; c < 40; c++) s += '<rect x="' + (c * 24 + (r % 2) * 12) + '" y="' + (242 + r * 15) + '" width="20" height="11" rx="4" fill="var(--fo-steen)"/>';
    s += pd('M0 236H960', 'none', 'stroke="' + I + '" stroke-width="2" opacity=".5"');
    // een lantaarn
    s += '<g class="fb-lantaarn"><circle class="fb-lgloed" cx="900" cy="178" r="22" fill="url(#fbg-gloed)"/>' + pd('M900 236V188', 'none', 'stroke="' + I + '" stroke-width="3"') + pd('M894 188h12l-2 -10h-8z', 'var(--fb-glas)', 'stroke="' + I + '" stroke-width="1.6"') + '</g>';
    // de kraam, en mensen in de rij en op het plein (die zwaaien en juichen)
    s += kraam(150, 236, 1);
    var rnd = zaad(17), jassen = ['#2F4C8F', ROOD, GOUD, '#2E8B62', '#6A4C9C', '#E07A2E', '#3A3A44'], huiden = ['#F1C9A5', '#C68C5E', '#8D5A3B', '#E8B48C', '#B97A52'], haren = ['#3A2414', '#7A4E2D', '#B9822F', '#2A1A10', '#C9C0B0'];
    var mx = [418, 442, 470, 520, 548, 600, 640, 690, 732, 770];
    s += '<g class="fb-mensen">' + mx.map(function (x, i) { var kind = rnd() < .35; return mens(x, 262 + (i % 2) * 8, { kind: kind, jas: jassen[Math.floor(rnd() * jassen.length)], huid: huiden[Math.floor(rnd() * huiden.length)], haar: haren[Math.floor(rnd() * haren.length)], muts: rnd() < .4 ? [ROOD, '#2F4C8F', '#2E8B62', '#FBF6E9'][Math.floor(rnd() * 4)] : '' }, i); }).join('') + '</g>';
    return s + '</svg>';
  }
  // de tafel naast de tekst: een schaal oliebollen om van te happen, een busje poedersuiker, en rond middernacht de nieuwjaarsmunt
  var HAP = { n: 0 }, ORDE = [5, 4, 3, 2, 1, 0, 6], BOLPLEK = [[86, 74], [130, 76], [174, 74], [106, 58], [152, 58], [128, 42], [98, 80]];
  function tafelHtml(o) {
    var s = '<button type="button" class="fo-schaal" data-actie="hap" aria-label="Neem een oliebol"><svg class="fo-tafel-svg" viewBox="0 0 330 180" aria-hidden="true" focusable="false">';
    s += pd('M0 150H330V180H0Z', 'var(--fb-vloer)', 'stroke="none"') + pd('M20 112H310L300 150H30Z', '#FBF6E9', 'stroke="' + I + '" stroke-width="2.6"');
    for (var i = 0; i < 14; i++) s += pd('M' + (24 + i * 20) + ' 112L' + (34 + i * 19.3) + ' 150', 'none', 'stroke="' + ROOD + '" stroke-width="5" opacity=".35"');
    s += pd('M40 150V174M290 150V174', 'none', 'stroke="' + I + '" stroke-width="5"');
    // het busje poedersuiker
    s += pd('M232 112V70Q232 64 238 64H262Q268 64 268 70V112Z', '#FBF6E9', 'stroke="' + I + '" stroke-width="2.6"') + pd('M234 64Q250 50 266 64Z', '#C9CED6', 'stroke="' + I + '" stroke-width="2.4"') + '<circle cx="246" cy="58" r="1.6" fill="' + I + '"/><circle cx="254" cy="58" r="1.6" fill="' + I + '"/>' +
      '<text x="250" y="96" text-anchor="middle" font-family="Bricolage Grotesque, system-ui, sans-serif" font-weight="800" font-size="10" fill="#2F4C8F">SUIKER</text>';
    // de schaal met zeven oliebollen (wat je opat is weg; na de laatste komt er een nieuwe lading)
    s += '<ellipse cx="130" cy="114" rx="80" ry="8" fill="#231A26" opacity=".14"/>' + pd('M52 82Q56 116 130 118Q204 116 208 82Z', '#F7EBD2', 'stroke="' + I + '" stroke-width="3"') + pd('M58 92Q130 106 202 92', 'none', 'stroke="#2F4C8F" stroke-width="3" opacity=".7"');
    BOLPLEK.forEach(function (b, i) { var o2 = ORDE.indexOf(i); s += '<g class="fo-bol" data-b="' + i + '"' + (o2 >= 0 && o2 < HAP.n ? ' style="display:none"' : '') + '>' + oliebol(b[0], b[1], 17, i + 1) + '</g>'; });
    s += pd('M46 82H214', 'none', 'stroke="' + I + '" stroke-width="3" stroke-linecap="round"');
    s += '<g class="fo-suiker" aria-hidden="true"></g></svg></button>';
    if (o.munt === 'dicht') s += '<button type="button" class="fo-munt" data-actie="munt" aria-label="Pak de nieuwjaarsmunt ' + o.jaar + '"><svg viewBox="0 0 80 80" aria-hidden="true" focusable="false"><circle cx="40" cy="40" r="38" fill="url(#fo-muntgloed)"/><defs><radialGradient id="fo-muntgloed"><stop offset="0" stop-color="#FFE9A8" stop-opacity=".9"/><stop offset="1" stop-color="#FFE9A8" stop-opacity="0"/></radialGradient></defs>' + muntSvg(40, 40, 26, o.jaar) + '</svg></button>';
    return s;
  }
  function oudTeksten(s, o, k, rest, modus, uur) {
    var t = { label: '', kop: '', zin: '', knoppen: [] }, zin = [], n = naam(), J = s.J, jaar = o.jaar;
    var offline = navigator.onLine === false ? 'Zonder internet kun je het nog niet pakken. Dat kan straks weer.' : 'Even kijken hoe laat het echt is…';
    if (modus === 'oudjaar') {
      t.label = dagLabel(J.oudjaar) + (uur >= 18 ? ': oudjaarsavond' : ': oudjaar');
      t.kop = 'Het is oudjaar' + (n ? ', ' + n : '') + '!';
      zin.push('De oliebollen zijn net uit de pan. Neem er gerust een: tik op de schaal.');
      if (s.t < F.KERN.moment(J.muntVan)) zin.push('Vanavond om ' + String(J.muntVan).slice(11, 16) + ' ligt er een gouden nieuwjaarsmunt op tafel, en om middernacht is er vuurwerk.');
      else zin.push('Om middernacht begint ' + jaar + ', met vuurwerk.');
    } else if (modus === 'aftellen') {
      t.label = dagLabel(J.oudjaar) + ': oudjaarsavond';
      t.kop = 'Aftellen naar ' + jaar + '!';
      zin.push('Nog even, dan is het ' + jaar + '. Blijf kijken: om middernacht gaat het vuurwerk de lucht in.');
    } else if (modus === 'vuurwerk') {
      t.label = dagLabel(J.middernacht);
      t.kop = 'Gelukkig nieuwjaar' + (n ? ', ' + n : '') + '!';
      zin.push('Welkom in ' + jaar + '! Fijn dat je er bent.');
    } else {
      var eerste = s.dag === String(J.middernacht).slice(0, 10);
      t.label = dagLabel(s.dag);
      t.kop = eerste ? 'Gelukkig nieuwjaar' + (n ? ', ' + n : '') + '!' : 'Een goed ' + jaar + '!';
      zin.push('De beste wensen van Ruben, voor een jaar vol spelletjes, puzzels en rommel.');
    }
    if (o.oudjaar === 'dicht') { zin.push('Neem ook een zak oliebollen mee voor onderweg: daar zit iets in voor Ruben de Duiker en de Vlaaienbakker.'); if (o.kanOudjaar) t.knoppen.push(['oudjaar', 'Neem een zak oliebollen mee']); else zin.push(offline); }
    if (o.munt === 'dicht') { zin.push('Er ligt een gouden munt met ' + jaar + ' op tafel!'); if (o.kanMunt) t.knoppen.push(['munt', 'Pak de nieuwjaarsmunt']); else zin.push(offline); }
    else if (o.munt === 'open' && modus !== 'oudjaar') zin.push('Je nieuwjaarsmunt rolt nu over je homepage.');
    if (k.kanBijzonder) { zin.push('Er ligt nog een bijzonder kerstcadeau voor je.'); t.knoppen.push(['bijzonder', 'Pak je bijzondere kerstcadeau uit']); }
    if (rest && s.uitpakken) { zin.push('En er ' + (rest === 1 ? 'ligt nog één cadeautje' : 'liggen nog ' + rest + ' cadeautjes') + ' van de Sint voor je.'); t.knoppen.push(['uitpakken', 'Pak je Sint-cadeautjes uit']); }
    t.zin = zin.join(' ');
    t.knoppen.forEach(function (b, i) { b[2] = i === 0 ? 1 : 0; });
    t.knoppen.push(['spullen', 'Mijn feestspullen', 0]);
    return t;
  }
  // het bord met oud en nieuw (zoals teken() voor de Sint)
  var OV = null, aftelKlok = 0, oudVorig = '';
  function tekenOud(s, k, p, rest) {
    var modus = s.fase, o = F.kern.oud(), nu = F.kern.nu(), uur = F.KERN.nlDelen(nu.t).u;
    s.J = nu.J; s.t = nu.t;
    var avond = modus !== 'oudjaar' && modus !== 'groet' ? true : modus === 'oudjaar' ? uur >= 17 : uur < 8 || uur >= 17;
    var t = oudTeksten(s, o, k, rest, modus, uur), sig = JSON.stringify([t, o.munt, o.oudjaar, s.versiering, avond]);
    sec.hidden = false; stijl(); kerstStijl(); oudStijl();
    if (!bord || laatsteFase !== 'o-' + modus) {
      if (bord) bord.remove();
      if (OV) { OV.weg(); OV = null; }
      bord = document.createElement('div'); bord.className = 'tg-feest-bord fb-oud'; bord.setAttribute('role', 'region'); bord.setAttribute('aria-labelledby', 'fb-kop');
      bord.innerHTML = '<div class="fb-scene fo-scene fo-' + modus + '">' + oudScene(modus, o.jaar) + '<canvas class="fo-vuur" aria-hidden="true"></canvas></div>' +
        '<div class="fb-tekst"><span class="fb-label"></span><h2 class="fb-kop" id="fb-kop"></h2><p class="fb-zin" aria-live="polite"></p><div class="fb-knoppen"></div><div class="fb-kleintjes"><button type="button" class="fb-klein fb-uitknop" aria-pressed="false"></button></div></div>' +
        '<div class="fo-tafel"></div>';
      sec.appendChild(bord); laatsteFase = 'o-' + modus; laatsteSig = ''; oudVorig = '';
      bord.addEventListener('click', klik);
      kijkhoek();
      if (modus === 'vuurwerk' && !minder) { setTimeout(function () { if (F) F.knal(1); }, 50); }
    }
    bord.classList.toggle('fb-stil', !s.versiering);
    bord.classList.toggle('fb-avond', avond);
    if (sig !== laatsteSig) {
      var a = document.activeElement, focus = a && bord.contains(a) ? a.getAttribute('data-actie') : null;
      bord.querySelector('.fb-label').textContent = t.label;
      bord.querySelector('.fb-kop').textContent = t.kop;
      bord.querySelector('.fb-zin').textContent = t.zin;
      bord.querySelector('.fb-knoppen').innerHTML = t.knoppen.map(knopHtml).join('');
      var u = bord.querySelector('.fb-uitknop'); u.textContent = s.versiering ? 'Versiering uit' : 'Versiering aan'; u.setAttribute('aria-pressed', String(!s.versiering));
      var tsig = o.munt + '|' + o.jaar;
      if (tsig !== oudVorig) { bord.querySelector('.fo-tafel').innerHTML = tafelHtml(o); oudVorig = tsig; }
      if (focus) { var f = bord.querySelector('[data-actie="' + focus + '"]') || bord.querySelector('.fb-knop'); if (f && f.focus) f.focus(); }
      laatsteSig = sig;
      herbouw();
    }
    // het vuurwerk boven het plein: om middernacht volop, bij het aftellen af en toe, op oudjaarsavond en die nacht een enkele pijl
    var tempo = modus === 'vuurwerk' ? 10 : modus === 'aftellen' ? 2.2 : s.oudNacht ? 1.1 : 0;
    if (tempo && s.versiering && !minder && F.vuurwerk) {
      if (!OV) OV = F.vuurwerk(bord.querySelector('.fo-vuur'), { tempo: tempo, max: modus === 'vuurwerk' ? 3.2 : 1, nacht: true, knal: function (kr) { if (modus === 'vuurwerk' && Math.random() < .6) F.knal(kr * .8); } });
      OV.start(tempo);
    } else if (OV) OV.stop();
    // de klok bij het aftellen, elke seconde
    clearInterval(aftelKlok);
    if (modus === 'aftellen') {
      var tik = function () {
        var el = bord && bord.querySelector('.fo-aftel'); if (!el) { clearInterval(aftelKlok); return; }
        var ms = F.KERN.moment(F.kern.nu().J.middernacht) - F.klok();
        if (ms <= 0) { clearInterval(aftelKlok); F.melden(); teken(); return; }
        var sec2 = Math.ceil(ms / 1000); el.textContent = Math.floor(sec2 / 60) + ':' + ('0' + sec2 % 60).slice(-2);
      };
      tik(); aftelKlok = setInterval(tik, 1000);
    }
    pepernoten(false);
  }
  // een hap van een oliebol: een wolkje poedersuiker, en na de laatste een nieuwe lading
  function hap() {
    var sv = bord && bord.querySelector('.fo-tafel-svg'); if (!sv) return;
    if (HAP.n >= ORDE.length) return;
    var nr = ORDE[HAP.n], b = sv.querySelector('.fo-bol[data-b="' + nr + '"]'), pos = BOLPLEK[nr];
    if (b) b.style.display = 'none'; HAP.n++;
    toon(220, 0, .09, 'triangle', .05, 140); toon(180, .08, .08, 'triangle', .04, 120);
    var w = sv.querySelector('.fo-suiker');
    if (w && !minder) {
      var g = '';
      for (var i = 0; i < 7; i++) { var x = pos[0] + (Math.random() - .5) * 26, y = pos[1] + (Math.random() - .5) * 12; g += '<circle class="fo-poeder" cx="' + r1(x) + '" cy="' + r1(y) + '" r="' + r1(4 + Math.random() * 5) + '" fill="#FFFFFF" style="--dx:' + Math.round((Math.random() - .5) * 30) + 'px;--dy:' + Math.round(-14 - Math.random() * 22) + 'px"/>'; }
      w.innerHTML = g + '<text class="fo-mmm" x="' + pos[0] + '" y="' + (pos[1] - 22) + '" text-anchor="middle" font-family="Bricolage Grotesque, system-ui, sans-serif" font-weight="800" font-size="16" fill="' + ROOD + '">Mmm!</text>';
      setTimeout(function () { if (w) w.innerHTML = ''; }, 1100);
    }
    if (HAP.n >= ORDE.length) setTimeout(function () { HAP.n = 0; var sv2 = bord && bord.querySelector('.fo-tafel-svg'), l = sv2 ? sv2.querySelectorAll('.fo-bol') : []; for (var i = 0; i < l.length; i++) l[i].style.display = ''; }, 1400);
  }
  // de zak oliebollen of de nieuwjaarsmunt: een venster met wat erin zit
  function oudKado(soort) {
    var r = soort === 'munt' ? F.kern.pakMunt() : F.kern.pakOudjaar();
    if (!r) { F.melden(); return; }
    tring(); F.melden();
    var hoofd = SPUL[r[0]], extra = r.slice(1).map(function (id) { var x = SPUL[id]; return x ? '<div class="fk-extra">' + x.teken() + '<p><b>En ' + esc(x.naam.toLowerCase()) + '</b><br>' + esc(waarTekst(x)) + '</p></div>' : ''; }).join('');
    var d = venster('<span class="fb-label">' + (soort === 'munt' ? 'De nieuwjaarsmunt' : 'Een zak oliebollen') + '</span><span class="fb-plaat fk-nieuw">' + hoofd.teken() + '</span><h2>' + esc(hoofd.naam) + '</h2><p class="fb-voor">' + esc(waarTekst(hoofd)) + '</p>' + gedichtHtml(r[0]) + extra +
      '<div class="fb-knoppen"><button type="button" class="fb-knop fb-hoofd" data-dicht>' + (soort === 'munt' ? 'Gelukkig nieuwjaar!' : 'Lekker!') + '</button>' + (hoofd.pagina ? '<a class="fb-knop" href="' + esc(hoofd.pagina) + '">Naar ' + esc(hoofd.knop || hoofd.spel) + '</a>' : '') + '</div>', 'fk-deurvenster');
    d.addEventListener('close', function () { teken(); });
  }
  function oudStijl() {
    if (document.getElementById('fo-stijl')) return;
    var st = document.createElement('style'); st.id = 'fo-stijl';
    st.textContent = [
      '.tg-feest-bord.fb-oud{--fo-plein:#A39488;--fo-steen:#B3A598;grid-template-areas:"scene scene" "tekst schoen"}',
      'html[data-thema="donker"] .tg-feest-bord.fb-oud,.tg-feest-bord.fb-oud.fb-avond{--fo-plein:#3E3A4C;--fo-steen:#4A4558}',
      '.fo-vuur{position:absolute;inset:0;width:100%;height:100%;pointer-events:none}',
      '.fo-aftelbord,.fo-wens{display:none}.fo-aftellen .fo-aftelbord{display:inline}.fo-vuurwerk .fo-wens{display:inline}',
      '.fo-groet .fo-wens{display:inline;opacity:.92}',
      '.fo-tafel{grid-area:schoen;position:relative;padding:.7rem 1rem .6rem 0;display:flex;flex-direction:column;justify-content:flex-end}',
      '.fo-schaal{display:block;width:100%;padding:0;border:0;background:none;cursor:pointer;border-radius:14px}',
      '.fo-schaal:focus-visible,.fo-munt:focus-visible{outline:3px solid var(--tg-focus,#2F4C8F);outline-offset:3px}',
      '.fo-tafel-svg{display:block;width:100%;height:auto;overflow:visible}',
      '.fo-munt{position:absolute;right:calc(1rem + 2%);bottom:calc(.6rem + 34%);width:22%;max-width:76px;aspect-ratio:1/1;padding:0;border:0;background:none;cursor:pointer;border-radius:50%}',
      '.fo-munt svg{display:block;width:100%;height:100%}',
      '@media (max-width:640px){.tg-feest-bord.fb-oud{grid-template-areas:"scene" "tekst" "schoen"}.fo-tafel{padding:0 1rem .8rem}.fo-schaal{max-width:290px;margin-left:auto}}',
      '@media (prefers-reduced-motion:no-preference){',
      '  .fb-oud:not(.fb-stil) .fo-lamp.fo-a{animation:fk-brand 2.4s ease-in-out infinite}',
      '  .fb-oud:not(.fb-stil) .fo-lamp.fo-b{animation:fk-brand 2.4s ease-in-out -1.2s infinite}',
      '  .fb-oud:not(.fb-stil) .fo-wolk{animation:fo-stoom 2.6s ease-out infinite;animation-delay:calc(var(--i)*-.85s)}',
      '  .fb-oud:not(.fb-stil) .fo-munt svg{animation:fo-glim 2.2s ease-in-out infinite}',
      '  .fo-poeder{animation:fo-poeder 1s ease-out forwards}.fo-mmm{animation:fo-mmm 1s ease-out forwards}',
      '  .fo-vuurwerk .fo-wens{animation:fo-wens .9s cubic-bezier(.2,1.4,.4,1) both;transform-box:fill-box;transform-origin:center}',
      '  .fo-schaal:active .fo-tafel-svg{transform:translateY(1px)}',
      '}',
      '@keyframes fo-stoom{0%{opacity:0;transform:translateY(6px)}30%{opacity:.75}100%{opacity:0;transform:translateY(-16px)}}',
      '@keyframes fo-glim{0%,100%{transform:rotate(-6deg) scale(1)}50%{transform:rotate(6deg) scale(1.06)}}',
      '@keyframes fo-poeder{from{opacity:.95;transform:translate(0,0)}to{opacity:0;transform:translate(var(--dx),var(--dy)) scale(1.6)}}',
      '@keyframes fo-mmm{from{opacity:1;transform:translateY(0)}to{opacity:0;transform:translateY(-14px)}}',
      '@keyframes fo-wens{from{transform:scale(.4);opacity:0}to{transform:none;opacity:1}}',
      '@keyframes fk-brand{0%,100%{opacity:1}50%{opacity:.4}}'
    ].join('\n');
    document.head.appendChild(st);
  }

  // ================= pakjesavond: de cadeautjes een voor een uitpakken
  // UP: het venster dat openstaat { d, staat: 'dicht' | 'open' | 'klaar', i, id, goud }
  var UP = null;
  var ONBEKEND = { naam: 'Een handje pepernoten', wat: 'Om lekker op te knabbelen', teken: function () { return plaat(icPepernotenregen()); } };
  var ONBEKEND_GEDICHT = ['Een handje pepernoten, rond en bruin en zoet,', 'omdat je je schoen zette, en dat deed je goed!'];
  function grootPakje(i, goud, inhoud) {
    var p = goud ? ['#E9B949', ROOD, 'glans'] : PAPIER[i % PAPIER.length];
    var s = '<svg viewBox="0 0 200 180" aria-hidden="true" focusable="false"><g class="fb-inhoud"><ellipse cx="100" cy="166" rx="54" ry="7" fill="#231A26" opacity=".14"/>' + inhoud + '</g><g class="fb-pak">';
    var helft = function (x0, klas) {
      var g = '<g class="' + klas + '"><rect x="' + x0 + '" y="64" width="60" height="98" fill="' + p[0] + '" stroke="' + I + '" stroke-width="3"/>';
      if (p[2] === 'streep') for (var k = 6; k < 60; k += 10) g += '<path d="M' + (x0 + k) + ' 66v94" stroke="' + p[1] + '" stroke-width="3" opacity=".5"/>';
      if (p[2] === 'stip') for (var a = 8; a < 58; a += 11) for (var c = 74; c < 158; c += 11) g += '<circle cx="' + (x0 + a) + '" cy="' + c + '" r="2.2" fill="' + p[1] + '" opacity=".7"/>';
      if (p[2] === 'glans') g += '<path d="M' + (x0 + 8) + ' 150L' + (x0 + 40) + ' 72M' + (x0 + 22) + ' 156L' + (x0 + 54) + ' 80" stroke="#FFF3C4" stroke-width="5" stroke-linecap="round" opacity=".75"/>';
      g += '<rect x="' + x0 + '" y="104" width="60" height="13" fill="' + p[1] + '" stroke="' + I + '" stroke-width="2.4"/>';
      g += '<rect x="' + (klas === 'fb-hl' ? 93 : 100) + '" y="64" width="7" height="98" fill="' + p[1] + '" stroke="' + I + '" stroke-width="2.4"/>';
      return g + '</g>';
    };
    s += helft(40, 'fb-hl') + helft(100, 'fb-hr');
    s += '<g class="fb-strik">' + pd('M100 64Q72 30 64 48Q62 64 100 64Z', p[1], 'stroke="' + I + '" stroke-width="2.6" stroke-linejoin="round"') + pd('M100 64Q128 30 136 48Q138 64 100 64Z', p[1], 'stroke="' + I + '" stroke-width="2.6" stroke-linejoin="round"') +
      pd('M96 66L84 92L92 90L97 98ZM104 66L116 92L108 90L103 98Z', p[1], 'stroke="' + I + '" stroke-width="2.2" stroke-linejoin="round"') + '<circle cx="100" cy="64" r="7" fill="' + p[1] + '" stroke="' + I + '" stroke-width="2.4"/></g>';
    return s + '</g></svg>';
  }
  // vroeg: alvast uitpakken vóór pakjesavond (hooguit wat F.kern.pakjes().vroeg toestaat, alleen wat op je stapel ligt)
  function uitpakVenster(vroeg) {
    if (UP) return;
    var p0 = F.kern.pakjes(); if (vroeg && !p0.vroeg) return;
    var d = venster('<div class="fb-up" aria-live="polite"></div>', 'fb-uitpak');
    UP = { d: d, staat: 'dicht', vroeg: !!vroeg, n: p0.vroeg, k: 0 };
    d.addEventListener('close', function () {
      UP = null; F.melden(); teken();
      var s = F.nu(), p = F.kern.pakjes();
      if (s.fase === 'pakjesavond' && !p.dicht && p.mijter !== 'dicht') afscheidVaart(false);
    });
    d.addEventListener('click', function (e) {
      var k = e.target.closest && e.target.closest('[data-pak], [data-verder], [data-spullen]'); if (!k) return;
      if (k.hasAttribute('data-pak')) upOpen();
      else if (k.hasAttribute('data-verder')) upVolgende();
      else { d.close(); spullenVenster(); }
    });
    // trekken aan het lint: indrukken op het pakje en een stukje slepen
    var van = null;
    d.addEventListener('pointerdown', function (e) { if (e.target.closest && e.target.closest('.fb-groot')) van = [e.clientX, e.clientY]; });
    d.addEventListener('pointermove', function (e) { if (van && Math.hypot(e.clientX - van[0], e.clientY - van[1]) > 28) { van = null; upOpen(); } });
    d.addEventListener('pointerup', function () { van = null; });
    upVolgende();
  }
  function upVolgende() {
    var p = F.kern.pakjes(), st = p.lijst.filter(function (x) { return x.s; });
    if (UP.vroeg) {
      if (p.vroeg && st.length) { UP.staat = 'dicht'; UP.i = st[0].i; UP.id = st[0].id; UP.goud = false; }
      else UP.staat = 'klaar';
    }
    else if (p.dicht) { UP.staat = 'dicht'; UP.i = p.lijst[0].i; UP.id = p.lijst[0].id; UP.goud = false; }
    else if (p.mijter === 'dicht') { UP.staat = 'dicht'; UP.i = null; UP.id = F.KERN.MIJTER[F.nu().jaar]; UP.goud = true; }
    else UP.staat = 'klaar';
    var box = UP.d.querySelector('.fb-up'), totaal = p.dicht + p.open;
    if (UP.staat === 'klaar' && UP.vroeg) {
      var sch = F.kern.schoen(), VR = F.KERN.VROEG || 5;
      box.innerHTML = '<span class="fb-label">Alvast uitgepakt</span><span class="fb-plaat">' + plaat(icPepernotenregen()) + '</span><h2 tabindex="-1">' + (UP.k ? 'Je pakte er ' + UP.k + ' uit!' : 'Er ligt nu niets om uit te pakken') + '</h2>' +
        '<p>' + (UP.k ? 'Ze staan in Mijn feestspullen, en in de spellen. ' : '') + (sch.stapel ? 'Er ' + (sch.stapel === 1 ? 'ligt nog één cadeautje' : 'liggen nog ' + sch.stapel + ' cadeautjes') + ' op je stapel. ' : '') +
        'Bij de volgende ' + VR + ' cadeautjes mag je weer uitpakken. Wat er dan nog ligt, pak je uit op pakjesavond.</p>' +
        '<div class="fb-knoppen"><button type="button" class="fb-knop fb-hoofd" data-dicht>Sluiten</button><button type="button" class="fb-knop" data-spullen>Mijn feestspullen</button></div>';
      box.querySelector('[data-dicht]').focus(); return;
    }
    if (UP.staat === 'klaar') {
      var mijter = p.mijter === 'open', avond = F.nu().fase === 'pakjesavond';
      box.innerHTML = '<span class="fb-label">Pakjesavond</span><span class="fb-plaat">' + (mijter ? SPUL.mijter26.teken() : plaat(icPepernotenregen())) + '</span><h2 tabindex="-1">Alles uitgepakt!</h2>' +
        '<p>Je kreeg dit jaar ' + meer(p.open, 'cadeautje', 'cadeautjes') + ' van de Sint' + (mijter ? ', en de Gouden Mijter' : '') + '. Alles staat in Mijn feestspullen, en in de spellen.</p>' +
        (avond ? '<p>Nu gaat de Sint weer naar huis. Zwaai je hem uit?</p>' : '') +
        '<div class="fb-knoppen"><button type="button" class="fb-knop fb-hoofd" data-dicht>' + (avond ? 'Zwaai de Sint uit' : 'Sluiten') + '</button><button type="button" class="fb-knop" data-spullen>Mijn feestspullen</button></div>';
      box.querySelector('[data-dicht]').focus(); return;
    }
    var x = SPUL[UP.id] || ONBEKEND;
    box.innerHTML = '<span class="fb-label">' + (UP.vroeg ? 'Alvast uitpakken' : 'Pakjesavond') + '</span><p class="fb-teller">' + (UP.goud ? 'Nog één pakje…' : UP.vroeg ? 'Cadeautje ' + (UP.k + 1) + ' van ' + Math.max(UP.n, UP.k + 1) : 'Cadeautje ' + (p.open + 1) + ' van ' + totaal) + '</p>' +
      '<div class="fb-podium"><button type="button" class="fb-groot fb-wacht" data-pak aria-label="Pak het cadeautje uit">' + grootPakje(UP.i == null ? 3 : UP.i, UP.goud, x.teken().replace('<svg ', '<svg x="40" y="34" width="120" height="120" ')) + '</button><div class="fb-snippers" aria-hidden="true"></div></div>' +
      '<div class="fb-onder"><h2>' + (UP.goud ? 'Wacht eens, er ligt nog een groot, glimmend pakje!' : 'Wat zou erin zitten?') + '</h2><p class="fb-hint">Tik op het pakje, of trek aan het lint.</p>' +
      '<div class="fb-knoppen"><button type="button" class="fb-knop fb-hoofd" data-pak>Pak uit!</button><button type="button" class="fb-knop" data-dicht>Later verder</button></div></div>';
    box.querySelector('.fb-knop[data-pak]').focus();
  }
  function upOpen() {
    if (!UP || UP.staat !== 'dicht') return;
    var r = UP.goud ? F.kern.pakMijter() : F.kern.pakUit(UP.i), box = UP.d.querySelector('.fb-up');
    if (!r) { var h = box.querySelector('.fb-hint'); if (h) h.textContent = navigator.onLine === false ? 'Zonder internet kun je nog niet uitpakken. Probeer het straks nog eens.' : 'Dat lukte even niet. Probeer het zo nog eens.'; return; }
    UP.staat = 'open';
    UP.k++;
    var pod = box.querySelector('.fb-podium'), knop = pod.querySelector('.fb-groot'), p = F.kern.pakjes(), x = SPUL[UP.id] || ONBEKEND, meerNog = UP.vroeg ? p.vroeg > 0 : p.dicht || p.mijter === 'dicht';
    knop.classList.remove('fb-wacht'); knop.setAttribute('tabindex', '-1'); knop.removeAttribute('data-pak'); knop.setAttribute('aria-label', x.naam);
    pod.classList.add('fb-open'); snippers(pod); scheur(); setTimeout(tring, 380);
    var g = GEDICHT[UP.id] ? gedichtHtml(UP.id) : '<p class="fb-gedicht">' + ONBEKEND_GEDICHT.map(function (r) { return '<span>' + esc(r) + '</span>'; }).join('') + '<span class="fb-ondert">Sint en Piet</span></p>';
    box.querySelector('.fb-onder').innerHTML = '<h2 tabindex="-1">' + esc(x.naam) + '</h2><p class="fb-voor">' + esc(x.wat + (x.spel ? (/^je homepage/.test(x.spel) ? ', op ' : ', in ') + x.spel : '')) + '</p>' + g +
      '<div class="fb-knoppen"><button type="button" class="fb-knop fb-hoofd" data-verder>' + (meerNog ? 'Volgende cadeautje' : 'Klaar') + '</button>' + (x.pagina ? '<a class="fb-knop" href="' + esc(x.pagina) + '">Naar ' + esc(x.knop || x.spel) + '</a>' : '') + '</div>';
    box.querySelector('.fb-onder h2').focus();
    F.melden();
  }
  function snippers(pod) {
    if (minder) return;
    var box = pod.querySelector('.fb-snippers'), kl = [ROOD, GOUD, '#2F4C8F', '#2E8B62', '#6A4C9C', WIT, '#E07A2E'];
    for (var k = 0; k < 22; k++) {
      var e = document.createElement('i'), a = Math.random() * Math.PI * 2, r = 70 + Math.random() * 90;
      e.style.setProperty('--x', Math.round(Math.cos(a) * r) + 'px'); e.style.setProperty('--y', Math.round(Math.sin(a) * r * 0.8 - 40) + 'px'); e.style.setProperty('--r', Math.round(Math.random() * 720 - 360) + 'deg');
      e.style.background = kl[k % kl.length]; e.style.animationDelay = (Math.random() * 0.12).toFixed(2) + 's'; box.appendChild(e);
    }
    setTimeout(function () { box.innerHTML = ''; }, 1500);
  }

  // ================= vensters
  function venster(html, klas) {
    var d = document.createElement('dialog'); d.className = 'fb-dialoog ' + (klas || ''); d.innerHTML = html;
    document.body.appendChild(d);
    d.addEventListener('close', function () { d.remove(); });
    d.addEventListener('click', function (e) { if (e.target === d || (e.target.closest && e.target.closest('[data-dicht]'))) d.close(); });
    try { d.showModal(); } catch (e) { d.setAttribute('open', ''); }
    var k = d.querySelector('[data-dicht]'); if (k) k.focus();
    return d;
  }
  function gedichtHtml(id) {
    var g = GEDICHT[id]; if (!g) return '';
    var n = naam();
    return '<p class="fb-gedicht">' + (n ? '<span>Lieve ' + esc(n) + ',</span>' : '') + g.map(function (r) { return '<span>' + esc(r) + '</span>'; }).join('') + '<span class="fb-ondert">' + esc((SPUL[id] && SPUL[id].van) || 'Sint en Piet') + '</span></p>';
  }
  function cadeauVenster(id) {
    var x = SPUL[id];
    venster('<span class="fb-label">Een cadeautje voor jou</span><span class="fb-plaat">' + x.teken() + '</span><h2>' + esc(x.naam) + '</h2>' + gedichtHtml(id) +
      '<p class="fb-leeg">Het staat nu in Mijn feestspullen.</p><div class="fb-knoppen"><button type="button" class="fb-knop fb-hoofd" data-dicht>Dank je wel, Sint!</button></div>');
  }
  function spullenVenster() {
    var s = F.kern.lees(), sch = F.kern.schoen(), heb = s.st.filter(function (id) { return SPUL[id]; });
    var lijst = heb.length ? '<ul class="fb-spullen">' + heb.map(function (id) { var x = SPUL[id]; return '<li>' + x.teken() + '<span><b>' + esc(x.naam) + '</b><small>' + esc(x.wat + ' · ' + x.feest) + '</small></span></li>'; }).join('') + '</ul>' : '<p class="fb-leeg">Nog niets. Kom op de feestdagen langs, dan vult je feestkast zich vanzelf.</p>';
    var schoen = sch.gezet ? '<p>Je schoen stond ' + meer(sch.gezet, 'keer', 'keer') + ' klaar. ' + (sch.stapel ? meer(sch.stapel, 'cadeautje ligt', 'cadeautjes liggen') + ' op je stapel' : '') + (sch.inSchoen ? (sch.stapel ? ', en ' : '') + meer(sch.inSchoen, 'cadeautje zit', 'cadeautjes zitten') + ' nog in je schoen' : '') + (sch.uitgepakt ? (sch.stapel || sch.inSchoen ? '; ' : '') + meer(sch.uitgepakt, 'cadeautje', 'cadeautjes') + ' heb je al uitgepakt' : '') + '. ' + (F.nu().uitpakken ? 'Je pakt ze uit op het feestbord.' : 'Bij elke ' + (F.KERN.VROEG || 5) + ' cadeautjes mag je ze al uitpakken; de rest op pakjesavond.') + '</p>' : '';
    var kk = F.kern.kerst(), kerst = kk.open ? '<p>Je opende ' + kk.open + ' van de ' + kk.aantal + ' deurtjes van de kerstkalender' + (kk.bijzonder === 'open' ? ', en kreeg het bijzondere kerstcadeau' : '') + '.</p>' : '';
    venster('<span class="fb-label">Mijn feestspullen</span><h2>Wat je met de feestdagen kreeg</h2>' + lijst + schoen + kerst +
      '<p class="fb-leeg">Wat je krijgt, gaat mee naar je andere apparaten als je ze hebt gekoppeld.</p><div class="fb-knoppen"><button type="button" class="fb-knop" data-dicht>Sluiten</button></div>');
  }

  // ================= klikken
  function klik(e) {
    var k = e.target.closest && e.target.closest('[data-actie], .fb-uitknop, .fb-boot');
    if (!k) return;
    if (k.classList.contains('fb-boot')) { toeter(); var z = bord.querySelectorAll('.fb-zwaai'); for (var i = 0; i < z.length; i++) { try { z[i].animate([{ transform: 'rotate(-20deg)' }, { transform: 'rotate(20deg)' }, { transform: 'rotate(-10deg)' }], { duration: 600 }); } catch (x) {} } return; }
    if (k.classList.contains('fb-uitknop')) { F.zetApp('uit', F.app().uit ? 0 : 1); return; }
    var a = k.getAttribute('data-actie');
    if (a === 'schoen') { if (F.kern.zetSchoen()) { plop(); F.melden(); var kl = bord.querySelector('.fb-klomp'); if (kl && !minder && kl.animate) { try { kl.animate([{ transform: 'translate(150px,102px)' }, { transform: 'translate(150px,94px)' }, { transform: 'translate(150px,102px)' }], { duration: 450, easing: 'ease-out' }); } catch (x) {} } } else F.melden(); }
    else if (a === 'uit-schoen') { var n = F.kern.haalUitSchoen(); if (n) { tring(); F.melden(); } }
    else if (a === 'intocht') { if (F.kern.krijg('intocht26')) { tring(); F.melden(); cadeauVenster('intocht26'); } else F.melden(); }
    else if (a === 'spullen') spullenVenster();
    else if (a === 'nog') intocht(true);
    else if (a === 'uitpakken') uitpakVenster();
    else if (a === 'vroeg') uitpakVenster(true);
    else if (a === 'afscheid') afscheidVaart(true);
    else if (a === 'deur') deurKlik(+k.getAttribute('data-i'));
    else if (a === 'hap') hap();
    else if (a === 'oudjaar') oudKado('oudjaar');
    else if (a === 'munt') oudKado('munt');
    else if (a === 'deur-vandaag') deurKlik(F.kern.kerst().vandaag);
    else if (a === 'onderboom') { if (F.kern.kerst().kanOnderBoom) kerstKado('boom'); }
    else if (a === 'bijzonder') {
      var kb = F.kern.kerst(), hint = bord.querySelector('.fk-hint');
      if (kb.kanBijzonder) kerstKado('bijzonder');
      else if (kb.bijzonder === 'open') deurVenster('piek26', 0, false, 'Het bijzondere kerstcadeau');
      else if (hint) hint.textContent = kb.deurtjes.some(function (d) { return d.gemist; }) ? 'Het bijzondere kerstcadeau is voor wie alle 19 deurtjes opent. Je miste er een, dus dit jaar niet. Volgend jaar is er een nieuwe kalender!' : 'Open alle 19 deurtjes, elke dag één, dan krijg je op 24 december een bijzonder kerstcadeau.';
    }
  }

  // ================= rust (sinds 11 december 2026)
  // Wat op het bord beweegt (de lampjes in de boom, de rook, de sneeuw in de tekening, de golven, de boot) staat stil zolang de homepage
  // nog laadt (tot hp-klaar), als het bord niet in beeld is, als het tabblad verborgen is, en na een minuut niets doen (net als de sneeuw
  // van feest.js). Bij de volgende beweging, toets, tik of scroll gaat het verder. Dat scheelt veel rekenwerk: elk bewegend deeltje laat
  // de browser elk beeldje de hele tekening opnieuw tekenen.
  var RUST = 60000, inBeeld = true, actief = Date.now(), rustKlok = 0;
  function zetRust() {
    if (!sec) return;
    clearTimeout(rustKlok);
    var klaar = document.body.classList.contains('hp-klaar') || !document.getElementById('hp-wacht'), weg = Date.now() - actief;
    var stil = !klaar || !inBeeld || document.hidden || weg > RUST;
    sec.classList.toggle('fb-rust', stil);
    if (!klaar) rustKlok = setTimeout(zetRust, 250);
    else if (!stil) rustKlok = setTimeout(zetRust, RUST - weg + 100);
  }
  function rustWacht() {
    zetRust();
    var wek = function () { actief = Date.now(); if (sec.classList.contains('fb-rust')) zetRust(); };
    ['pointerdown', 'pointermove', 'keydown', 'scroll', 'wheel', 'touchstart'].forEach(function (e) { addEventListener(e, wek, { passive: true }); });
    document.addEventListener('visibilitychange', function () { if (!document.hidden) actief = Date.now(); zetRust(); });
    if ('IntersectionObserver' in window) new IntersectionObserver(function (l) { inBeeld = l[l.length - 1].isIntersecting; zetRust(); }).observe(sec);
  }

  // ================= starten (feest.js roept dit aan, zodra de stand bekend is)
  function start(RF) {
    if (F) return; F = RF; minder = F.minder;
    var wacht = 0;
    (function zoek() {
      sec = document.getElementById('feest');
      if (!sec) { if (++wacht < 50) setTimeout(zoek, 100); return; }
      rustWacht();
      F.klaar(function () { teken(); });
      addEventListener('resize', function () { kijkhoek(); });
    })();
  }
  window.RommelFeestHome = { start: start, teken: function () { if (F) teken(); }, SPUL: SPUL, intocht: function () { intocht(true); } };
})();
