export const ALPHABET: string[] = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ'.split('');

export interface VigenereMappedChar {
  char: string;
  keyChar: string | null;
  out: string;
  pIdx: number;
  kIdx: number;
}

export interface RLERun {
  bit: number;
  count: number;
}

export interface HuffmanNode {
  id: string;
  char: string | null;
  weight: number;
  left: HuffmanNode | null;
  right: HuffmanNode | null;
}

export type RLEPresetKey = 'letterA' | 'smiley' | 'stripes' | 'checker' | 'clear';

export const RLE_PRESETS: Record<RLEPresetKey, number[]> = {
  letterA: [
    0, 0, 0, 1, 1, 0, 0, 0,
    0, 0, 1, 0, 0, 1, 0, 0,
    0, 1, 0, 0, 0, 0, 1, 0,
    0, 1, 1, 1, 1, 1, 1, 0,
    0, 1, 0, 0, 0, 0, 1, 0,
    0, 1, 0, 0, 0, 0, 1, 0,
    0, 1, 0, 0, 0, 0, 1, 0,
    0, 0, 0, 0, 0, 0, 0, 0,
  ],
  smiley: [
    0, 0, 0, 0, 0, 0, 0, 0,
    0, 0, 1, 0, 0, 1, 0, 0,
    0, 0, 1, 0, 0, 1, 0, 0,
    0, 0, 0, 0, 0, 0, 0, 0,
    0, 1, 0, 0, 0, 0, 1, 0,
    0, 0, 1, 1, 1, 1, 0, 0,
    0, 0, 0, 0, 0, 0, 0, 0,
    0, 0, 0, 0, 0, 0, 0, 0,
  ],
  stripes: Array.from({ length: 64 }, (_, i) => (Math.floor(i / 8) % 2 === 0 ? 0 : 1)),
  checker: Array.from({ length: 64 }, (_, i) => (Math.floor(i / 8) + (i % 8)) % 2),
  clear: Array<number>(64).fill(0),
};

/**
 * Shifts A–Z characters in `text` forward (or backward when `decrypt` is true) modulo 26.
 */
export function caesarTransform(text: string, shift: number, decrypt = false): string {
  const dir = decrypt ? -shift : shift;
  const s = ((dir % 26) + 26) % 26;
  return text
    .toUpperCase()
    .split('')
    .map((ch) => {
      const idx = ALPHABET.indexOf(ch);
      if (idx === -1) return ch;
      return ALPHABET[(idx + s) % 26];
    })
    .join('');
}

/**
 * Maps each character of `text` through a repeating Vigenère `keyword`.
 */
export function vigenereTransform(text: string, keyword: string): VigenereMappedChar[] {
  const cleanKey = keyword.toUpperCase().replace(/[^A-Z]/g, '') || 'A';
  let keyIdx = 0;
  return text
    .toUpperCase()
    .split('')
    .map((ch) => {
      const pIdx = ALPHABET.indexOf(ch);
      if (pIdx === -1) {
        return { char: ch, keyChar: null, out: ch, pIdx: -1, kIdx: -1 };
      }
      const kChar = cleanKey[keyIdx % cleanKey.length];
      const kIdx = ALPHABET.indexOf(kChar);
      keyIdx++;
      return {
        char: ch,
        keyChar: kChar,
        out: ALPHABET[(pIdx + kIdx) % 26],
        pIdx,
        kIdx,
      };
    });
}

/**
 * Compresses a 1D bit array into consecutive run-length pairs.
 */
export function computeRLE(bitsArray: number[]): RLERun[] {
  if (!bitsArray.length) return [];
  const runs: RLERun[] = [];
  let current = bitsArray[0];
  let count = 1;
  for (let i = 1; i < bitsArray.length; i++) {
    if (bitsArray[i] === current) {
      count++;
    } else {
      runs.push({ bit: current, count });
      current = bitsArray[i];
      count = 1;
    }
  }
  runs.push({ bit: current, count });
  return runs;
}

/**
 * Builds sorted initial Huffman leaf nodes from character frequencies in `word`.
 */
export function buildInitialHuffmanNodes(word: string): HuffmanNode[] {
  const clean = word.toUpperCase().replace(/[^A-Z]/g, '') || 'BANANA';
  const freq: Record<string, number> = {};
  for (const ch of clean) {
    freq[ch] = (freq[ch] || 0) + 1;
  }
  return Object.entries(freq)
    .map(([char, weight], i) => ({
      id: `leaf-${char}-${i}`,
      char,
      weight,
      left: null,
      right: null,
    }))
    .sort((a, b) => a.weight - b.weight || (a.char ?? '').localeCompare(b.char ?? ''));
}

/**
 * Extracts prefix-free binary codes from a completed Huffman tree.
 */
export function extractHuffmanCodes(
  node: HuffmanNode | null,
  prefix = '',
  map: Record<string, string> = {}
): Record<string, string> {
  if (!node) return map;
  if (node.char) {
    map[node.char] = prefix || '0';
    return map;
  }
  extractHuffmanCodes(node.left, `${prefix}0`, map);
  extractHuffmanCodes(node.right, `${prefix}1`, map);
  return map;
}
