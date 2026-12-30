/*
  STATISTIKK FOR GOLF OG ØL
  -------------------------
  Fyll inn de ekte tallene her. Sidene tegnes automatisk ut fra dette.

  - Sett  eksempeldata: false  når tallene er ekte. Da forsvinner
    "Eksempeldata"-merket på sidene.
  - Topplistene sorteres automatisk fra høyest til lavest.
  - Bildene til kåringene legges i bilder/ med filnavnet du skriver i "bilde".
  - Golftallene er fra Supabase. Øltallene er regnet ut fra anslag.
*/

window.STATS = {

  // Ekte tall fra Supabase (Baleza), hentet 30.12.2026.
  // 102 runder: fem dobbeltførte runder er talt én gang.
  golf: {
    eksempeldata: false,

    // Åtte store tall på "Nøkkeltall"-siden
    nokkeltall: [
      { verdi: 102,  tekst: 'Runder spilt på 40 dager og 8 baner' },
      { verdi: 96.7, tekst: 'Slag i snitt per runde (26,4 over par)' },
      { verdi: 75,   tekst: 'Beste runde: Kristian, Bærum 14. juli' },
      { verdi: 151,  tekst: 'Dårligste runde: Jesper, Sandnes 18. april' },
      // Snittene gjelder de seks spillerne med mer enn én runde
      { verdi: 89.3,  tekst: 'Snitt av spillernes beste runde*' },
      { verdi: 114.5, tekst: 'Snitt av spillernes dårligste runde*' },
      { verdi: 43,    tekst: 'Runder under 90 slag, 6 av dem under 80' },
      { verdi: 39,    tekst: 'Runder på 100 slag eller mer' },
    ],

    // Første toppliste (spillere med mer enn én runde)
    toppliste: {
      tittel: 'Flest runder spilt',
      enhet: 'runder',
      data: [
        ['Kristian', 26],
        ['Erik Johannes', 21],
        ['Lars', 20],
        ['Harald', 14],
        ['Jesper', 10],
        ['Daniel', 8],
      ],
    },

    // Andre toppliste (Peder har bare én runde)
    toppliste2: {
      tittel: 'Beste runde',
      enhet: 'slag',
      lavestBest: true,   // lavest tall vinner
      data: [
        ['Kristian', 75],
        ['Erik Johannes', 78],
        ['Harald', 82],
        ['Daniel', 95],
        ['Lars', 96],
        ['Peder', 97],
        ['Jesper', 110],
      ],
    },

    // Tabell med alle spillerne
    tabell: {
      kolonner: ['Spiller', 'Runder', 'Snitt', 'Beste', 'Dårligste', 'Seire*'],
      rader: [
        ['Kristian',      26, '84,4',  75,  94,  '18 av 23'],
        ['Erik Johannes', 21, '89,5',  78,  102, '11 av 20'],
        ['Harald',        14, '90,1',  82,  104, '2 av 11'],
        ['Peder',         1,  '97,0',  97,  97,  '0 av 1'],
        ['Daniel',        8,  '104,0', 95,  115, '0 av 7'],
        ['Lars',          20, '107,9', 96,  121, '0 av 18'],
        ['Jesper',        10, '122,0', 110, 151, '0 av 10'],
      ],
    },

    // Fra scorekortene (18. mai og utover)
    moro: [
      { verdi: 3,  tekst: 'Eagles, alle slått av Kristian' },
      { verdi: 38, tekst: 'Birdies: Kristian 17, Erik Johannes 13, Harald 5, Lars 2, Peder 1' },
      { verdi: 10, enhet: 'slag', tekst: 'Verste enkelthull: Jesper på hull 13, Asker 24. mai' },
      { verdi: 14, enhet: 'hull', tekst: 'Vanskeligst på Asker: 1,83 over par i snitt' },
      { verdi: 9,  enhet: 'hull', tekst: 'Enklest på Asker: 0,93 over par i snitt' },
    ],

    // Tre kåringer med bilde
    kaaringer: [
      { pris: 'Årets golfer',    vinner: 'Kristian',      tekst: '84,4 i snitt og 18 seire',       bilde: 'golf-pris-1.jpg' },
      { pris: 'Årets utfordrer', vinner: 'Erik Johannes', tekst: '11 seire og 78 som beste runde', bilde: 'golf-pris-2.jpg' },
      { pris: 'Årets formkurve', vinner: 'Jesper',        tekst: 'Fra 151 i april til 110 i mai',  bilde: 'golf-pris-3.jpg' },
    ],
  },

  // Anslag: 7,5 øl per uke x 52 uker x 9 personer = 3510 øl à 0,5 liter og 50 kr
  // = 1755 liter og 175 500 kr. Per anledning: 10 øl per AW, 15 per helgedag, 7 personer i snitt.
  ol: {
    eksempeldata: false,

    nokkeltall: [
      { verdi: 3510, tekst: 'Øl drukket av gjengen' },
      { verdi: 1755, tekst: 'Liter totalt, i halvlitere' },
      { verdi: 390,  tekst: 'Øl på hver av oss ni, 7,5 i uka' },
      { verdi: 176,  enhet: 'tusen', tekst: 'Kroner brukt på øl (175 500 kr)' },
    ],

    // 50 kr per øl, snitt av butikk og utepils. 102 golfrunder og 9859 golfslag.
    penger: [
      { verdi: 19.5, enhet: 'tusen', tekst: 'Kroner på hver av oss ni' },
      { verdi: 481,  enhet: 'kr', tekst: 'Hver eneste dag, hele året' },
      { verdi: 1721, tekst: 'Kroner i øl per golfrunde' },
      { verdi: 18,   enhet: 'kr', tekst: 'I øl per golfslag' },
    ],

    toppliste: {
      tittel: 'Så mye går det på',
      enhet: 'øl',
      data: [
        ['Hel helg, alle', 210],
        ['Helgedag, alle', 105],
        ['AW, alle', 70],
        ['Hel helg, én pers', 30],
        ['AW, én pers', 10],
      ],
    },

    // Søylediagram: årsforbruket etter hvor mange som møter hver gang
    perMaaned: {
      tittel: 'Derfor bør noen bli hjemme',
      data: [
        ['5 stk', 2507], ['6 stk', 3009], ['7 stk (2026)', 3510], ['8 stk', 4011], ['9 stk', 4513],
      ],
    },

    // 16,8 cm per halvlitersboks, 24 per brett, 150 liter per badekar, 102 golfrunder
    moro: [
      { verdi: 590, enhet: 'meter', tekst: 'Boksene i høyden, som 1,8 Eiffeltårn' },
      { verdi: 146, enhet: 'brett', tekst: 'Med 24 halvlitere i hvert' },
      { verdi: 12,  enhet: 'badekar', tekst: 'Nesten fulle, med 150 liter i hvert' },
      { verdi: 34,  enhet: 'øl', tekst: 'Per golfrunde vi spilte i år' },
      // 215 kcal per halvliter, 80 kcal per km (ca. 80 kg), 7700 kcal per kilo fett
      { verdi: 755, enhet: 'tusen', tekst: 'Kalorier inn (kcal)' },
      { verdi: 9433, tekst: 'Kilometer jogging for å forbrenne alt' },
      { verdi: 25,  enhet: 'maraton', tekst: 'På hver av oss ni, bare for å gå i null' },
      { verdi: 98,  enhet: 'kilo', tekst: 'Kroppsfett, hvis ingen jogger' },
    ],

    kaaringer: [
      { pris: 'Årets arena',       vinner: 'Helgeturen',       tekst: '30 øl per pers på én helg',              bilde: 'ol-pris-1.jpg' },
      { pris: 'Årets treningsøkt', vinner: 'Halvliterløftet',  tekst: '1 755 kilo løftet til munnen',     bilde: 'ol-pris-2.jpg' },
      { pris: 'Årets løgn',        vinner: '«Bare én til»',    tekst: 'Det ble ti. Hver eneste AW.',    bilde: 'ol-pris-3.jpg' },
    ],
  },

};
