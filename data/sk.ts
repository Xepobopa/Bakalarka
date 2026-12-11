import type { Dictionary } from './types';

export const sk: Dictionary = {
  ui: {
    header: {
      brand: 'DataLab',
      toggleThemeTitle: 'Prepnúť papierový / tmavý motív',
      themePaper: 'Papier',
      themeDark: 'Tmavý',
      languageSwitchLabel: 'Jazyk',
    },
    dashboard: {
      heading: 'Moduly',
      completedLabel: 'dokončené',
      openModule: 'Otvoriť modul',
      inDevelopment: 'Vo vývoji',
      plannedModule: 'Plánovaný modul',
    },
    workspace: {
      tabs: {
        explore: '1. Preskúmaj',
        learn: '2. Nauč sa',
        practice: '3. Precvič si',
        check: '4. Over si',
      },
      howItWorks: 'Ako to funguje',
    },
    caesar: {
      wheelTitle: 'Šifrovací kotúč',
      outerPlain: 'Vonkajší: Otvorený',
      innerCipher: 'Vnútorný: Šifra',
      shiftLabel: 'Posun',
      plaintextInput: 'Otvorený text (vstup)',
      ciphertextInput: 'Zašifrovaný text (vstup)',
      encrypt: 'Šifrovať',
      decrypt: 'Dešifrovať',
      inputPlaceholder: 'Zadaj správu...',
      characterMapping: 'Mapovanie znakov (kliknutím zvýrazni)',
      ciphertextOutput: 'Zašifrovaný výstup',
      decryptedPlaintext: 'Dešifrovaný text',
    },
    vigenere: {
      plaintextLabel: 'Otvorený text',
      keywordLabel: 'Kľúčové slovo (A–Z)',
      keywordPlaceholder: 'KEY',
      breakdownLabel: 'Správa / Kľúč / Šifra (klikni na stĺpec)',
      colPrefix: 'Stĺp.',
      rowPrefix: 'Riad.',
      rowsHint: 'Riadky: Otvorený text → Opakovaný kľúč → Zašifrovaný text',
      resultLabel: 'Výsledok:',
      tabulaRectaTitle: 'Tabula Recta (26 × 26)',
      tabulaRectaLegend: 'Stĺpce = Otvorený text · Riadky = Kľúč · Klikni na písmeno',
    },
    rle: {
      bitmapTitle: 'Bitmapa 8×8 (klikni alebo potiahni)',
      bitmapLegend: '0=svetlý · 1=tmavý',
      presets: {
        letterA: 'Písmeno A',
        smiley: 'Smajlík',
        stripes: 'Pásy',
        checker: 'Šachovnica',
        clear: 'Vymazať',
      },
      rawBitstream: 'Surový bitový tok (64 bitov)',
      rleTokensHeader: 'Ukladané RLE tokeny ({count})',
      countByBit: 'počet × bit',
      formatNote: 'Každý token používa 4 bity na počet od 1 do 15 a 1 bit na hodnotu. Dlhšie úseky sa delia: 64 rovnakých pixelov je 15 + 15 + 15 + 15 + 4 (25 bitov).',
      sizeComparison: 'Porovnanie veľkosti (5 bitov / token)',
      expansion: 'zväčšenie',
      saved: 'úspora',
      original: 'Pôvodne',
      rlePrefix: 'RLE',
      bitsUnit: 'bitov',
      bitsPerTokenSuffix: '× 5 bitov',
      expansionNote:
        'Veľa krátkych úsekov môže vyžadovať viac bitov než pôvodná bitmapa.',
    },
    huffman: {
      sampleTextLabel: 'Vzorový text (A–Z)',
      sampleTextPlaceholder: 'BANANA',
      treeAssemblyHeader: 'Zostavenie stromu (zostávajúce uzly: {count})',
      mergePrompt: 'Kliknutím na dva uzly s najnižšou váhou ich spoj do spoločného rodiča.',
      autoStep: 'Automatický krok',
      reset: 'Resetovať',
      mergeError: 'Vyber dva uzly s najnižšími váhami ({a} a {b}).',
      nodeLabel: 'Uzol',
      weightPrefix: 'váha:',
      treeTitle: 'Huffmanov strom (0 = Vľavo, 1 = Vpravo)',
      rebuild: 'Zostaviť znova',
      prefixCodebook: 'Prefixová kódová tabuľka',
      bitOne: 'bit',
      bitFew: 'bity',
      bitMany: 'bitov',
      encodedBitstream: 'Zakódovaný tok: {encoded} bitov oproti {ascii} bitom pri 8 bitoch na znak',
      smallerThanAscii: 'Zakódovaný tok je o {percent} % menší',
      comparisonNote: 'Porovnáva sa iba zakódovaný tok. Strom alebo kódová tabuľka a ďalšie metadáta sa nezapočítavajú, preto nemusí ísť o veľkosť celého komprimovaného súboru.',
    },
    flashcards: {
      mastered: 'Zvládnuté:',
      clickToFlip: 'Klikni pre otočenie',
      markedAsKnown: 'Označené ako známe',
      term: 'Pojem',
      definition: 'Definícia',
      clickToFlipBack: 'Klikni pre návrat',
      reviewAgain: 'Zopakovať',
      gotIt: 'Viem to',
    },
    practice: {
      hideWorkbench: 'Skryť pracovný nástroj',
      showWorkbench: 'Zobraziť pracovný nástroj',
      taskLabel: 'Úloha',
      solvedLabel: 'vyriešené',
      currentRle: 'Aktuálne RLE:',
      checkAnswer: 'Skontrolovať odpoveď',
      showHintOne: 'Zobraziť nápovedu (1/2)',
      showNextHint: 'Ďalšia nápoveda (2/2)',
      allHintsShown: 'Všetky nápovedy zobrazené',
      nextTask: 'Ďalšia úloha',
      hintPrefix: 'Nápoveda',
      wrongFeedback: 'Nie celkom správne. Skontroluj svoj postup alebo použi nástroj nižšie.',
      correctTitle: 'Správne',
      whyThisWorks: 'Prečo to funguje:',
      caesarWorkbenchTitle: 'Pracovný nástroj — Caesarov kotúč',
      vigenereWorkbenchTitle: 'Pracovný nástroj — Vigenèrova tabuľka',
    },
    quiz: {
      selfCheckSummary: 'Autotest · {count} otázok · Bez nápovedy',
      scoreLabel: 'Skóre:',
      explanationLabel: 'Vysvetlenie:',
      retake: 'Zopakovať test',
      submit: 'Vyhodnotiť',
    },
  },

  modules: {
    encryption: {
      id: 'encryption',
      num: '01',
      title: 'Šifrovanie',
      subtitle: 'Caesarova šifra, Vigenèrova šifra',
      accent: 'enc',
      levels: {
        basic: {
          id: 'caesar',
          label: '1. Caesarova šifra',
          name: 'Caesarova šifra',
          intro: {
            idea: 'Posuň každé písmeno v správe dopredu alebo dozadu o pevný počet pozícií v abecede.',
            steps: [
              'Zvoľ si číselný kľúč (posun k od 1 do 25).',
              'Nájdi každé písmeno otvoreného textu na vonkajšom prstenci a odčítaj priradené písmeno na vnútornom prstenci.',
              'Na dešifrovanie posúvaj písmená v opačnom smere o rovnaký kľúč.',
            ],
            realWorld:
              'Historicky sa používala vo vojenskej korešpondencii, no dnes je triviálne prelomiteľná, pretože existuje iba 25 netriviálnych kľúčov.',
          },
          cards: [
            {
              id: 'c1',
              tag: 'Kľúč',
              front: 'Kľúč posunu (k)',
              back: 'Celé číslo od 1 do 25 určujúce, o koľko pozícií sa každé písmeno posunie v abecede.',
            },
            {
              id: 'c2',
              tag: 'Terminológia',
              front: 'Otvorený vs. zašifrovaný text',
              back: 'Otvorený text (plaintext) je pôvodný čitateľný vstup ("HELLO"). Zašifrovaný text (ciphertext) je výsledok po zašifrovaní ("KHOOR").',
            },
            {
              id: 'c3',
              tag: 'Aritmetika',
              front: 'Cyklický posun (modulo 26)',
              back: 'Keď posun prekročí Z, počítanie pokračuje znova od A. Vzorec: (index + k) mod 26.',
            },
            {
              id: 'c4',
              tag: 'Kryptoanalýza',
              front: 'Útok hrubou silou (Brute-Force)',
              back: 'Vyskúšanie každého možného kľúča, kým nevznikne čitateľný text. Pri iba 25 kľúčoch možno Caesarovu šifru prelomiť ručne za pár minút.',
            },
            {
              id: 'c5',
              tag: 'Slabina',
              front: 'Monoalfabetická substitúcia',
              back: 'Každé písmeno otvoreného textu sa vždy zmení na to isté písmeno šifry, čím sa zachováva prirodzená frekvencia písmen v jazyku.',
            },
          ],
          tasks: [
            {
              id: 'ct1',
              difficulty: 'Ľahká',
              prompt: 'Dešifruj zachytené slovo nižšie pomocou posunu Shift = 4.',
              given: 'Zašifrovaný text: WIGVIX  |  Posun: 4',
              placeholder: 'Otvorené slovo',
              answer: 'SECRET',
              hints: [
                'Prepni nástroj kotúča do režimu Dešifrovať (alebo čítaj z vnútorného prstenca na vonkajší) s posunom 4.',
                'W sa mapuje na S, I na E, G na C.',
              ],
              takeaway:
                'Dešifrovanie je presný opak šifrovania s použitím rovnakého zdieľaného kľúča.',
            },
            {
              id: 'ct2',
              difficulty: 'Stredná',
              prompt: 'Zašifruj slovo "SCHOOL" pomocou Caesarovho posunu o 7.',
              given: 'Otvorený text: SCHOOL  |  Posun: 7',
              placeholder: 'Zašifrovaný text',
              answer: 'ZJOVVS',
              hints: [
                'Nastav posun 7 v režime Šifrovať. Nájdi S na vonkajšom prstenci a prečítaj vnútorný prstenec.',
                'S → Z, C → J, H → O.',
              ],
              takeaway:
                'Opakované písmená ("OO") sa zašifrujú na rovnaké písmená ("VV"), čo prezrádza štruktúru slova.',
            },
            {
              id: 'ct3',
              difficulty: 'Ťažká',
              prompt:
                'Prelom tento zašifrovaný text bez znalosti kľúča. Upravuj posun, kým sa neobjaví čitateľná anglická fráza.',
              given: 'Zašifrovaný text: YMJ XNRUQJ HTIJ',
              placeholder: 'Prelomená fráza',
              answer: 'THE SIMPLE CODE',
              hints: [
                'Pozri si prvé trojpísmenové slovo "YMJ" — medzi časté 3-písmenové anglické slová patria THE a AND.',
                'Vyskúšaj posun 5 v režime Dešifrovať: Y → T, M → H, J → E.',
              ],
              takeaway: 'Malý priestor kľúčov (25 možností) umožňuje jednoduché prehľadanie všetkých kombinácií.',
            },
          ],
          quiz: [
            {
              q: 'Na aké písmeno sa pri posune Shift = 3 zašifruje písmeno "Y" v 26-písmenovej abecede?',
              options: ['A', 'B', 'C', 'Z'],
              correct: 1,
              explanation: 'Y (24) + 3 = 27. Modulo 26 prejde za Z na A (0) a B (1).',
            },
            {
              q: 'Koľko netriviálnych kľúčov existuje v štandardnej 26-písmenovej Caesarovej šifre?',
              options: ['10', '25', '26', '256'],
              correct: 1,
              explanation: 'Posun o 0 (alebo 26) text vôbec nezmení, takže zostáva 25 aktívnych kľúčov.',
            },
            {
              q: 'Prečo je Caesarova šifra zraniteľná voči frekvenčnej analýze?',
              options: [
                'Odstraňuje medzery a interpunkciu',
                'Každé písmeno otvoreného textu sa vždy mapuje na to isté zašifrované písmeno',
                'Kľúč sa mení po každom slove',
                'Šifruje iba samohlásky',
              ],
              correct: 1,
              explanation:
                'Monoalfabetické mapovanie zachováva frekvenciu výskytu písmen: najčastejšie písmeno v šifre zvyčajne zodpovedá najčastejšiemu písmenu jazyka.',
            },
            {
              q: 'Ak bola správa zašifrovaná posunom Shift = 9, ktorý dopredný posun ju dešifruje?',
              options: ['9', '17', '18', '25'],
              correct: 1,
              explanation: '9 + 17 = 26 ≡ 0 (mod 26), čím sa každé písmeno vráti na pôvodnú pozíciu.',
            },
            {
              q: 'Čo sa stane, ak dvakrát po sebe použiješ Caesarov posun o 13 (ROT13)?',
              options: [
                'Text bude dvakrát bezpečnejší',
                'Získaš späť pôvodný otvorený text',
                'Všetky písmená sa zmenia na Z',
                'Text sa skomprimuje',
              ],
              correct: 1,
              explanation: '13 + 13 = 26 ≡ 0 (mod 26), takže ROT13 je inverznou operáciou samo k sebe.',
            },
          ],
        },

        advanced: {
          id: 'vigenere',
          label: '2. Vigenèrova šifra',
          name: 'Vigenèrova šifra',
          intro: {
            idea: 'Použi opakujúce sa kľúčové slovo, aby sa posun menil od písmena k písmenu — akoby sa striedalo viacero Caesarových kotúčov.',
            steps: [
              'Opakuj kľúčové slovo pod správou tak, aby sa každé písmeno textu spárovalo s písmenom kľúča.',
              'Nájdi písmeno otvoreného textu v hornom stĺpci a písmeno kľúča v ľavom riadku tabuľky Tabula Recta.',
              'Na priesečníku riadku a stĺpca odčítaj zašifrovaný znak.',
            ],
            realWorld:
              'Stáročia odolávala kryptoanalýze, pretože rovnaké písmená otvoreného textu sa šifrujú na rôzne znaky, čo vyrovnáva jednoduchú frekvenciu písmen.',
          },
          cards: [
            {
              id: 'v1',
              tag: 'Klasifikácia',
              front: 'Polyalfabetická šifra',
              back: 'Šifra využívajúca viacero substitučných abecied. To isté písmeno otvoreného textu môže vytvoriť rôzne zašifrované písmená podľa svojej pozície.',
            },
            {
              id: 'v2',
              tag: 'Mechanizmus',
              front: 'Kľúčový prúd (Keystream)',
              back: 'Opakovaná postupnosť písmen kľúčového slova zarovnaná so správou (napr. KEYKEYKEY...).',
            },
            {
              id: 'v3',
              tag: 'Referenčná mriežka',
              front: 'Tabula Recta',
              back: 'Tabuľka 26×26 posunutých abecied, kde každý riadok začína o jedno písmeno ďalej než predchádzajúci.',
            },
            {
              id: 'v4',
              tag: 'Bezpečnosť',
              front: 'Vyrovnané frekvencie',
              back: 'Keďže písmeno "E" sa môže v jednej správe zašifrovať na viacero rôznych písmen, obyčajné počítanie frekvencií zlyháva.',
            },
            {
              id: 'v5',
              tag: 'Hraničný prípad',
              front: 'Dĺžka kľúča = 1',
              back: 'Ak má kľúčové slovo len jedno písmeno, na každej pozícii platí rovnaký posun a Vigenèrova šifra sa zredukuje na obyčajnú Caesarovu šifru.',
            },
          ],
          tasks: [
            {
              id: 'vt1',
              difficulty: 'Ľahká',
              prompt:
                'Pomocou tabuľky Tabula Recta nižšie nájdi zašifrované písmeno, ak Otvorený text = "G" a Kľúč = "D".',
              given: 'Stĺpec: G  |  Riadok: D',
              placeholder: 'Jedno písmeno',
              answer: 'J',
              hints: [
                'Nájdi stĺpec G v hornej hlavičke a riadok D na ľavej strane.',
                'D zodpovedá posunu +3 (A=0, B=1, C=2, D=3). G + 3 = J.',
              ],
              takeaway: 'Každé políčko v tabuľke Tabula Recta počíta súčet (Stĺpec + Riadok) mod 26.',
            },
            {
              id: 'vt2',
              difficulty: 'Stredná',
              prompt: 'Zašifruj slovo "DATA" pomocou kľúčového slova "CAT".',
              given: 'Otvorený text: DATA  |  Kľúčové slovo: CAT',
              placeholder: '4-písmenová šifra',
              answer: 'FAMC',
              hints: [
                'Zopakuj CAT na dĺžku 4 písmen: kľúčový prúd je C-A-T-C.',
                'D+C = F, A+A = A, T+T = M, A+C = C.',
              ],
              takeaway:
                'Všimni si, že dve písmená "A" v slove DATA sa zašifrovali na rôzne znaky ("A" a "C").',
            },
            {
              id: 'vt3',
              difficulty: 'Ťažká',
              prompt: 'Dešifruj text "XOA", ak vieš, že kľúčové slovo je "SUN".',
              given: 'Zašifrovaný text: XOA  |  Kľúčové slovo: SUN',
              placeholder: '3-písmenové slovo',
              answer: 'FUN',
              hints: [
                'Pre každé písmeno prejdi do riadku kľúča vľavo (S, U, N), nájdi v ňom zašifrované písmeno (X, O, A) a prečítaj názov stĺpca navrchu.',
                'Odčítaj posuny kľúča modulo 26: X − S = F, O − U = U, A − N = N.',
              ],
              takeaway:
                'Dešifrovanie obráti postup: v riadku kľúča vyhľadáš šifrovaný znak a hore odčítaš stĺpec.',
            },
          ],
          quiz: [
            {
              q: 'Ak je kľúčové slovo "CODE", aký je kľúčový prúd pre 11-písmenovú správu "INFORMATION"?',
              options: ['CODECODECOD', 'CODEAAAAAAA', 'INFORMATION', 'EDOCEDOCEDO'],
              correct: 0,
              explanation: 'Kľúčové slovo sa cyklicky opakuje, kým nedosiahne dĺžku správy.',
            },
            {
              q: 'Čo sa stane, keď má Vigenèrovo kľúčové slovo dĺžku 1 (napr. "D")?',
              options: [
                'Stane sa neprelomiteľným',
                'Správa sa presne ako Caesarova šifra',
                'Správa sa obráti odzadu',
                'Vytvorí binárny výstup',
              ],
              correct: 1,
              explanation: 'Jediné opakujúce sa písmeno aplikuje na každý znak rovnaký konštantný posun.',
            },
            {
              q: 'Prečo sa rovnaké písmená v otvorenom texte môžu vo Vigenèrovej šifre zmeniť na odlišné písmená?',
              options: [
                'Vkladá sa náhodný šum',
                'Zarovnávajú sa s rôznymi písmenami opakujúceho sa kľúča',
                'Samohlásky a spoluhlásky používajú iné tabuľky',
                'Abeceda sa na párnych pozíciách obracia',
              ],
              correct: 1,
              explanation: 'Každá pozícia dostáva svoj posun od prislúchajúceho písmena v kľúčovom prúde.',
            },
            {
              q: 'Čo je prvým krokom pri lámaní Vigenèrovej šifry bez znalosti kľúča?',
              options: [
                'Určenie dĺžky kľúčového slova pomocou opakujúcich sa vzorov',
                'Spočítanie všetkých medzier',
                'Prevod textu do ASCII',
                'Zoradenie písmen podľa abecedy',
              ],
              correct: 0,
              explanation:
                'Keď poznáme dĺžku kľúča N, šifrovaný text sa rozpadne na N nezávislých Caesarových šifier.',
            },
            {
              q: 'Čím sa stane Vigenèrova šifra, ak je kľúč skutočne náhodný, nikdy sa nezopakuje a je rovnako dlhý ako správa?',
              options: ['Binárnym RLE', 'Jednorazovou tabuľkou (One-Time Pad)', 'Huffmanovým kódom', 'ROT13'],
              correct: 1,
              explanation:
                'Neopakujúci sa náhodný kľúčový prúd rovnako dlhý ako otvorený text je One-Time Pad, ktorý je teoreticky neprelomiteľný.',
            },
          ],
        },
      },
    },

    compression: {
      id: 'compression',
      num: '02',
      title: 'Kompresia',
      subtitle: 'Binárne RLE, Huffmanovo kódovanie',
      accent: 'comp',
      levels: {
        basic: {
          id: 'rle',
          label: '1. Binárne RLE',
          name: 'Binárne RLE',
          intro: {
            idea: 'Kódovanie dĺžky behu (Run-Length Encoding, RLE) nahrádza po sebe idúce rovnaké bity počtom a hodnotou bitu — namiesto desiatich samostatných núl uloží "10×0".',
            steps: [
              'Čítaj binárny obrázok alebo dátový tok zľava doprava, riadok po riadku.',
              'Zoskup za sebou idúce rovnaké bity do súvislého úseku ("behu").',
              'Každý úsek zapíš ako počet×bit; v tomto modeli rozdeľ úseky dlhšie než 15 na tokeny s dĺžkou najviac 15.',
            ],
            realWorld:
              'Veľmi účinné pri faxových prenosoch, čiernobielych obrázkoch a ikonách s jednoliatymi plochami, no pri šume alebo šachovnicovom vzore objem dát zväčšuje.',
          },
          cards: [
            {
              id: 'r1',
              tag: 'Kategória',
              front: 'Bezstratová kompresia',
              back: 'Kompresia, ktorá umožňuje obnoviť pôvodné dáta bit po bite bez akejkoľvek straty (nevyhnutná pre text, kód, ZIP, PNG).',
            },
            {
              id: 'r2',
              tag: 'Algoritmus',
              front: 'Kódovanie dĺžky behu (RLE)',
              back: 'Ukladá po sebe idúce rovnaké hodnoty ako dvojice počet + hodnota. Tento model delí úseky dlhšie než 15 na viac tokenov.',
            },
            {
              id: 'r3',
              tag: 'Najlepší prípad',
              front: 'Dlhé jednoliate úseky',
              back: 'Dáta s veľkými jednoliatymi oblasťami (napr. biele okraje naskenovanej strany) dosahujú vysoký kompresný pomer.',
            },
            {
              id: 'r4',
              tag: 'Najhorší prípad',
              front: 'Zväčšenie dát (expanzia)',
              back: 'Ak sa bity rýchlo striedajú (01010101), ukladanie počtu pre každý jednotlivý bit spôsobí, že výstup je väčší než pôvodný vstup.',
            },
            {
              id: 'r5',
              tag: 'Reprezentácia',
              front: 'Prevod z 2D do 1D',
              back: 'Pred aplikovaním RLE na obrázok sa 2D mriežka pixelov prečíta riadok po riadku do jednorozmerného (1D) toku hodnôt.',
            },
          ],
          tasks: [
            {
              id: 'rt1',
              difficulty: 'Ľahká',
              prompt:
                'Zakóduj túto 12-bitovú postupnosť do formátu RLE ako "počet×bit" oddelené medzerami (napr. 4x0 2x1):',
              given: '000001111000',
              placeholder: 'napr. 5x0 4x1 3x0',
              answer: '5x0 4x1 3x0',
              normalizeRle: true,
              hints: [
                'Spočítaj úvodné nuly, potom stredné jednotky a nakoniec koncové nuly.',
                '5 núl, 4 jednotky, 3 nuly.',
              ],
              takeaway: 'Tri krátke tokeny reprezentujú 12 samostatných bitov.',
            },
            {
              id: 'rt2',
              difficulty: 'Stredná',
              prompt: 'Dekóduj túto RLE postupnosť späť na surový reťazec núl a jednotiek (bez medzier):',
              given: '2×1  4×0  3×1  1×0',
              placeholder: '10-bitový reťazec',
              answer: '1100001110',
              hints: [
                '2×1 sa rozvinie na 11; 4×0 sa rozvinie na 0000.',
                'Spoj všetky štyri skupiny: 11 + 0000 + 111 + 0.',
              ],
              takeaway: 'Dekompresia jednoducho zopakuje každý bit podľa uloženého počtu.',
            },
            {
              id: 'rt3',
              difficulty: 'Ťažká',
              prompt:
                'Vyfarbi mriežku 4×4 nižšie tak, aby jej riadkový RLE zápis zodpovedal: 5×0  2×1  2×0  2×1  5×0',
              given: 'Cieľové RLE: 5×0  2×1  2×0  2×1  5×0',
              isGridTask: true,
              targetGrid: [
                0, 0, 0, 0,
                0, 1, 1, 0,
                0, 1, 1, 0,
                0, 0, 0, 0,
              ],
              hints: [
                'Prvých 5 pixelov je 0 (celý 1. riadok plus prvé políčko 2. riadku).',
                'Vyplň 4 stredové políčka štvorca 4×4 hodnotou 1.',
              ],
              takeaway:
                'Čítanie riadok po riadku mení 2D tvary na striedajúce sa úseky pozadia a popredia.',
            },
          ],
          quiz: [
            {
              q: 'Ktorá binárna postupnosť sa najlepšie skomprimuje pomocou RLE?',
              options: [
                '0101010101010101',
                '0000000011111111',
                '1011010011010110',
                '0110011001100110',
              ],
              correct: 1,
              explanation:
                'Dva úseky dĺžky 8 (8×0 8×1) vyžadujú oveľa menej tokenov než striedajúce sa bity.',
            },
            {
              q: 'Čo sa stane, keď RLE použijeme na šachovnicový vzor (01010101...)?',
              options: [
                'Veľkosť súboru klesne o 50 %',
                'Výstup bude väčší než pôvodné dáta',
                'Obrázok sa zašifruje',
                'Polovica pixelov sa zahodí',
              ],
              correct: 1,
              explanation:
                'Pri čítaní po riadkoch vzniká veľa krátkych úsekov, takže ukladanie ich počtov zväčšuje objem dát.',
            },
            {
              q: 'Je binárne RLE stratová alebo bezstratová metóda kompresie?',
              options: [
                'Bezstratová — obnovia sa presne pôvodné bity',
                'Stratová — jemné detaily sa odstránia',
                'Ani jedna — ide o šifrovací algoritmus',
                'Stratová iba pre jednotkové bity',
              ],
              correct: 0,
              explanation: 'Každý počet opakovaní aj hodnota bitu sa zachovávajú presne.',
            },
            {
              q: 'Koľko pixelov spolu predstavuje zápis: 12×0  4×1  8×0?',
              options: ['3', '12', '24', '32'],
              correct: 2,
              explanation: 'Súčet dĺžok úsekov: 12 + 4 + 8 = 24 pixelov.',
            },
            {
              q: 'Prečo RLE dobre funguje na čiernobielych faxových dokumentoch?',
              options: [
                'Faxové linky sú šifrované',
                'Textové strany obsahujú dlhé súvislé úseky bieleho pozadia',
                'Faxy používajú 3D pixely',
                'RLE odstraňuje všetky samohlásky',
              ],
              correct: 1,
              explanation: 'Dlhé vodorovné úseky bielych pixelov sa skomprimujú do minima tokenov.',
            },
          ],
        },

        advanced: {
          id: 'huffman',
          label: '2. Huffmanovo kódovanie',
          name: 'Huffmanovo kódovanie',
          intro: {
            idea: 'Priraď častejším znakom kratšie binárne kódy a zriedkavejším dlhšie kódy, čím znížiš priemerný počet bitov na znak.',
            steps: [
              'Spočítaj frekvenciu (váhu) každého znaku v texte.',
              'Opakovane spájaj dva uzly s najnižšími váhami do rodičovského uzla, kým nevznikne jediný strom.',
              'Ľavé vetvy označ ako 0 a pravé ako 1, potom odčítaj cestu od koreňa ku každému listu.',
            ],
            realWorld:
              'Kľúčová bezstratová kompresná fáza v archívoch ZIP, obrázkoch PNG/JPEG a zvuku MP3.',
          },
          cards: [
            {
              id: 'h1',
              tag: 'Princíp',
              front: 'Kódovanie s premenlivou dĺžkou',
              back: 'Na rozdiel od 8-bitového zápisu každého znaku Huffmanovo kódovanie priraďuje častejším znakom kratšie a zriedkavejším dlhšie kódy.',
            },
            {
              id: 'h2',
              tag: 'Konštrukcia',
              front: 'Pažravé spájanie (Greedy)',
              back: 'Vždy spoj dva uzly s najmenšou frekvenciou. Tým sa zriedkavé znaky zatlačia hlbšie do stromu.',
            },
            {
              id: 'h3',
              tag: 'Dekódovanie',
              front: 'Prefixová vlastnosť',
              back: 'Znaky ležia iba v listových uzloch, takže žiadny kód nie je začiatkom iného kódu — čo umožňuje jednoznačné dekódovanie bez oddeľovačov.',
            },
            {
              id: 'h4',
              tag: 'Porovnanie',
              front: '8-bitový zápis a Huffman',
              back: 'Model porovnáva zakódovaný tok s 8 bitmi na znak bez stromu alebo kódovej tabuľky a ďalších metadát; nemusí teda ísť o veľkosť celého súboru.',
            },
            {
              id: 'h5',
              tag: 'Obmedzenie',
              front: 'Rovnomerné rozdelenie',
              back: 'Pri rovnakých frekvenciách majú kódy podobné dĺžky. Úspora závisí od zvoleného kódu s pevnou dĺžkou, s ktorým porovnávame.',
            },
          ],
          tasks: [
            {
              id: 'ht1',
              difficulty: 'Ľahká',
              prompt: 'Pomocou tabuľky { A = 0, N = 10, B = 11 } dekóduj krátky kód 10.',
              given: 'Kód: 10  |  A=0, N=10, B=11',
              placeholder: 'Jedno písmeno',
              answer: 'N',
              hints: [
                'Nájdi kód 10 v zadanej kódovej tabuľke.',
                'Kód 10 patrí písmenu N.',
              ],
              takeaway: 'Kódová tabuľka priraďuje každému bitovému zápisu príslušný znak.',
            },
            {
              id: 'ht2',
              difficulty: 'Stredná',
              prompt:
                'Pomocou Huffmanovej kódovej tabuľky { A = 0, N = 10, B = 11 } dekóduj tento tok bitov na slovo:',
              given: 'Bitový tok: 110100100',
              placeholder: 'Dekódované slovo',
              answer: 'BANANA',
              hints: [
                'Čítaj zľava doprava: "11" je B, nasledujúca "0" je A, ďalšie "10" je N...',
                'Rozdeľ si tok ako: 11 | 0 | 10 | 0 | 10 | 0.',
              ],
              takeaway: 'Bezprefixové kódy nepotrebujú medzi znakmi žiadne medzery ani oddeľovače.',
            },
            {
              id: 'ht3',
              difficulty: 'Ťažká',
              prompt: 'Pre BANANA porovnaj tabuľky A: { A=0, N=10, B=11 } a B: { B=0, A=10, N=11 }. O koľko bitov menej zaberie zakódovaný tok s tabuľkou A než s B?',
              given: 'BANANA  |  A sa vyskytuje 3-krát, N 2-krát, B raz',
              placeholder: 'Počet bitov',
              answer: '2',
              hints: [
                'Vynásob dĺžku kódu frekvenciou každého znaku a výsledky pre každú tabuľku sčítaj.',
                'Tabuľka A potrebuje 3×1 + 2×2 + 1×2 = 9 bitov; tabuľka B potrebuje 3×2 + 2×2 + 1×1 = 11 bitov.',
              ],
              takeaway: 'Priradenie najkratšieho kódu najčastejšiemu znaku tu ušetrí 2 bity toku; tabuľky a ďalšie metadáta nie sú započítané.',
            },
          ],
          quiz: [
            {
              q: 'Ktoré dva uzly sa spájajú v každom kroku stavby Huffmanovho stromu?',
              options: [
                'Dva uzly s najvyššími váhami',
                'Dva uzly s najnižšími váhami',
                'Abecedne susediace písmená',
                'Samohláska a spoluhláska',
              ],
              correct: 1,
              explanation:
                'Spájanie dvoch uzlov s najmenšou váhou posúva zriedkavé znaky hlbšie do stromu.',
            },
            {
              q: 'Prečo nemôže byť žiadny Huffmanov kód prefixom (začiatkom) iného kódu?',
              options: [
                'Úvodné nuly sú zakázané',
                'Znaky sú umiestnené iba v listových uzloch',
                'Všetky kódy majú párnu dĺžku',
                'Medzery sa vkladajú automaticky',
              ],
              correct: 1,
              explanation:
                'Dekódovanie sa zastaví hneď po dosiahnutí listu, takže žiadna cesta nemôže pokračovať cez iný symbol.',
            },
            {
              q: 'Ako sa pri štyroch rovnako častých znakoch líši dĺžka Huffmanovho toku od pevného 2-bitového kódu na znak?',
              options: [
                'Je rovnaká',
                'Je vždy polovičná',
                'Je vždy dvojnásobná',
                'Nedá sa dekódovať',
              ],
              correct: 0,
              explanation:
                'Každý znak dostane 2-bitový Huffmanov kód, rovnako ako v pevnom 2-bitovom zápise. Metadáta sa nezapočítavajú.',
            },
            {
              q: 'Ak má písmeno "E" 1-bitový kód a vyskytne sa 50-krát, koľko bitov zaberie týchto 50 výskytov?',
              options: ['50 bitov', '100 bitov', '400 bitov', '8 bitov'],
              correct: 0,
              explanation: '50 × 1 bit = 50 bitov toku oproti 400 bitom pri 8 bitoch na znak; metadáta nie sú započítané.',
            },
            {
              q: 'Čo musí byť uložené spolu s Huffmanovým bitovým tokom, aby ho prijímač dokázal dekódovať?',
              options: [
                'Kľúč Caesarovho posunu',
                'Huffmanov strom alebo kódová tabuľka',
                'Pôvodný neskomprimovaný súbor',
                'Pixelová mriežka 8×8',
              ],
              correct: 1,
              explanation:
                'Keďže kódy sa prispôsobujú frekvenciám konkrétneho súboru, dekodér potrebuje kódovú tabuľku alebo frekvencie.',
            },
          ],
        },
      },
    },
  },

  plannedModules: [
    {
      id: 'encoding',
      num: '03',
      title: 'Kódovanie',
      subtitle: 'ASCII, UTF-8, detekcia chýb',
    },
    {
      id: 'steganography',
      num: '04',
      title: 'Steganografia',
      subtitle: 'Skrývanie do textu a LSB obrazu',
    },
  ],
};
