import type { Lesson } from './types';

export const vigenereLesson: Record<'en' | 'sk', Lesson> = {
  en: {
    stages: [
      { title: 'Recall and question', minutes: 5, teacher: 'Recall a Caesar shift and ask how changing the shift might hide repeated letters.', students: 'Explain a Caesar shift and predict the effect of using different shifts.', outcome: 'Students connect changing shifts with a repeating keyword.', tabs: [] },
      { title: 'Explore the table', minutes: 11, teacher: 'In Explore demonstrate a keyword repeated over a message, the row and column, and how the selected cell is read.', students: 'Change the keyword and inspect the mapping for repeated letters; record a key alignment.', outcome: 'Students read a table cell and align keyword letters correctly.', tabs: ['explore'] },
      { title: 'Practice encryption and decryption', minutes: 13, teacher: 'Set the three Practice exercises; model reverse lookup only if needed and use hints progressively.', students: 'Find one letter, encrypt DATA with CAT, then decrypt XOA with SUN; check each answer.', outcome: 'Students apply both forward and reverse lookup to short examples.', tabs: ['practice'] },
      { title: 'Individual check', minutes: 6, teacher: 'Assign Check and invite students to explain one answer rather than only report a score.', students: 'Complete the self-check and identify a question to discuss.', outcome: 'The responses show whether students understand key repetition and varying shifts.', tabs: ['check'] },
      { title: 'Discussion and exit question', minutes: 5, teacher: 'Ask how to find a plaintext letter in a key row and collect a short written explanation.', students: 'Describe reverse lookup and compare it with encryption.', outcome: 'The exit responses reveal confusion between row, ciphertext and plaintext.', tabs: [] },
    ],
    difficulties: ['If students stop repeating the key too early, write message and repeated key in aligned rows.', 'If students subtract in the wrong direction, find the ciphertext inside the key row and read the plaintext column.'],
    optional: 'Use Learn cards on keyword repetition and the single-letter key as a comparison with Caesar if time remains.',
  },
  sk: {
    stages: [
      { title: 'Opakovanie a otázka', minutes: 5, teacher: 'Pripomeňte Caesarov posun a spýtajte sa, ako by meniaci sa posun mohol skryť opakované písmená.', students: 'Vysvetlia Caesarov posun a odhadnú účinok rôznych posunov.', outcome: 'Žiaci prepoja meniace sa posuny s opakovaným kľúčovým slovom.', tabs: [] },
      { title: 'Skúmanie tabuľky', minutes: 11, teacher: 'V časti Explore ukážte opakovanie kľúča nad správou, riadok a stĺpec aj odčítanie vybraného políčka.', students: 'Menia kľúč a sledujú priradenia opakovaných písmen; zapíšu zarovnanie kľúča.', outcome: 'Žiaci odčítajú políčko a správne zarovnajú písmená kľúča.', tabs: ['explore'] },
      { title: 'Precvičenie šifrovania a dešifrovania', minutes: 13, teacher: 'Zadajte tri úlohy v časti Practice; spätné vyhľadávanie ukážte podľa potreby a nápovedy sprístupňujte postupne.', students: 'Nájdu jedno písmeno, zašifrujú DATA kľúčom CAT a dešifrujú XOA kľúčom SUN; odpovede overia.', outcome: 'Žiaci použijú pri krátkych príkladoch priame aj spätné vyhľadávanie.', tabs: ['practice'] },
      { title: 'Samostatné overenie', minutes: 6, teacher: 'Zadajte časť Check a vyzvite žiakov vysvetliť jednu odpoveď, nielen oznámiť skóre.', students: 'Vyplnia autotest a vyberú otázku na diskusiu.', outcome: 'Odpovede ukážu porozumenie opakovaniu kľúča a meniacim sa posunom.', tabs: ['check'] },
      { title: 'Diskusia a výstupný lístok', minutes: 5, teacher: 'Spýtajte sa, ako nájsť otvorené písmeno v riadku kľúča, a zozbierajte krátke písomné vysvetlenia.', students: 'Opíšu spätné vyhľadávanie a porovnajú ho so šifrovaním.', outcome: 'Z odpovedí zistíte zámeny riadka, šifrovaného a otvoreného písmena.', tabs: [] },
    ],
    difficulties: ['Ak žiaci prestanú opakovať kľúč priskoro, zapíšte správu a opakovaný kľúč do zarovnaných riadkov.', 'Ak odčítavajú nesprávnym smerom, nájdite šifrovaný znak v riadku kľúča a odčítajte stĺpec otvoreného textu.'],
    optional: 'Ak zostane čas, využite kartičky Learn o opakovaní kľúča a jednopísmenovom kľúči na porovnanie s Caesarovou šifrou.',
  },
};
