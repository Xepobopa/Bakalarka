import type { Lesson } from './types';

export const caesarLesson: Record<'en' | 'sk', Lesson> = {
  en: {
    stages: [
      { title: 'Opening question', minutes: 4, teacher: 'Ask how a message might be hidden by replacing letters; write A → D and ask what rule could produce it.', students: 'Suggest and discuss a fixed shift.', outcome: 'The class proposes a shift of three.', tabs: [] },
      { title: 'Investigate the wheel', minutes: 10, teacher: 'In Explore demonstrate shift 3 and the transition past Z; switch between encrypt and decrypt.', students: 'Try several letters in pairs, including Y, and reverse a substitution.', outcome: 'Students can explain wraparound and the inverse shift.', tabs: ['explore'] },
      { title: 'Independent practice', minutes: 14, teacher: 'Assign the three Practice tasks; offer the hints in order when needed and ask pairs to explain their shifts.', students: 'Decrypt, encrypt and try shifts to recover the phrase; check answers in the application.', outcome: 'Students apply a known key and experience the small keyspace.', tabs: ['practice'] },
      { title: 'Check understanding', minutes: 7, teacher: 'Ask students to complete Check individually, then discuss one misconception without projecting the answer key.', students: 'Complete the self-check and explain a selected response to a partner.', outcome: 'Responses reveal whether students understand wraparound and fixed substitution.', tabs: ['check'] },
      { title: 'Closing discussion and exit question', minutes: 5, teacher: 'Ask why repeated letters remain repeated and whether this cipher is suitable for protecting a secret; collect a one-sentence exit response.', students: 'Explain a limitation and give an example of a repeated-letter pattern.', outcome: 'The exit responses show whether students can connect the fixed mapping to a weakness.', tabs: [] },
    ],
    difficulties: ['If students move in the wrong direction, mark plaintext and ciphertext and undo one letter on the wheel.', 'For wraparound, number A–Z from 0 to 25 and trace past Z back to A.'],
    optional: 'Review the Learn cards on modular arithmetic and frequency analysis after the core activities.',
  },
  sk: {
    stages: [
      { title: 'Úvodná otázka', minutes: 4, teacher: 'Spýtajte sa, ako možno skryť správu nahrádzaním písmen; zapíšte A → D a vyzvite žiakov nájsť pravidlo.', students: 'Navrhujú a diskutujú o pevnom posune.', outcome: 'Trieda navrhne posun o tri miesta.', tabs: [] },
      { title: 'Skúmanie kotúča', minutes: 10, teacher: 'V časti Explore ukážte posun 3 a prechod za Z; prepnite medzi šifrovaním a dešifrovaním.', students: 'Vo dvojiciach skúšajú písmená vrátane Y a obrátia jedno priradenie.', outcome: 'Žiaci vysvetlia návrat na začiatok abecedy a opačný posun.', tabs: ['explore'] },
      { title: 'Samostatné precvičovanie', minutes: 14, teacher: 'Zadajte tri úlohy v časti Practice; podľa potreby postupne sprístupnite nápovedy a požiadajte dvojice o vysvetlenie posunu.', students: 'Dešifrujú, šifrujú a skúšaním posunov odhalia frázu; odpovede overia v aplikácii.', outcome: 'Žiaci použijú známy kľúč a vyskúšajú malý priestor kľúčov.', tabs: ['practice'] },
      { title: 'Overenie porozumenia', minutes: 7, teacher: 'Požiadajte žiakov o samostatné vyplnenie časti Check a rozoberte jedno nedorozumenie bez premietnutia kľúča odpovedí.', students: 'Vyplnia autotest a vysvetlia spolužiakovi vybranú odpoveď.', outcome: 'Odpovede ukážu porozumenie cyklickému posunu a pevnému nahrádzaniu.', tabs: ['check'] },
      { title: 'Záverečná diskusia a výstupný lístok', minutes: 5, teacher: 'Spýtajte sa, prečo sa opakované písmená zachovajú a či je šifra vhodná na ochranu tajomstva; zozbierajte jednovetové odpovede.', students: 'Vysvetlia obmedzenie a uvedú príklad opakovaného vzoru.', outcome: 'Z odpovedí zistíte, či žiaci prepájajú pevné nahrádzanie so slabinou šifry.', tabs: [] },
    ],
    difficulties: ['Ak žiaci posúvajú nesprávnym smerom, označte otvorený a šifrovaný text a vráťte jedno písmeno pomocou kotúča.', 'Pri prechode cez koniec očíslujte A–Z od 0 po 25 a sledujte návrat zo Z na A.'],
    optional: 'Po hlavných aktivitách si zopakujte kartičky Learn o počítaní modulo a frekvenčnej analýze.',
  },
};
