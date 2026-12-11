import type { Dictionary } from './types';

export const en: Dictionary = {
  ui: {
    header: {
      brand: 'DataLab',
      toggleThemeTitle: 'Toggle Paper / Dark theme',
      themePaper: 'Paper',
      themeDark: 'Dark',
      languageSwitchLabel: 'Language',
    },
    dashboard: {
      heading: 'Modules',
      completedLabel: 'completed',
      openModule: 'Open module',
      inDevelopment: 'In development',
      plannedModule: 'Planned module',
    },
    workspace: {
      tabs: {
        explore: '1. Explore',
        learn: '2. Learn',
        practice: '3. Practice',
        check: '4. Check',
      },
      howItWorks: 'How it works',
    },
    caesar: {
      wheelTitle: 'Cipher Wheel',
      outerPlain: 'Outer: Plain',
      innerCipher: 'Inner: Cipher',
      shiftLabel: 'Shift',
      plaintextInput: 'Plaintext Input',
      ciphertextInput: 'Ciphertext Input',
      encrypt: 'Encrypt',
      decrypt: 'Decrypt',
      inputPlaceholder: 'Type message...',
      characterMapping: 'Character Mapping (click to highlight)',
      ciphertextOutput: 'Ciphertext Output',
      decryptedPlaintext: 'Decrypted Plaintext',
    },
    vigenere: {
      plaintextLabel: 'Plaintext',
      keywordLabel: 'Keyword (A–Z)',
      keywordPlaceholder: 'KEY',
      breakdownLabel: 'Message / Key / Ciphertext (click a column)',
      colPrefix: 'Col',
      rowPrefix: 'Row',
      rowsHint: 'Rows: Plaintext → Repeated Key → Ciphertext',
      resultLabel: 'Result:',
      tabulaRectaTitle: 'Tabula Recta (26 × 26)',
      tabulaRectaLegend: 'Columns = Plaintext · Rows = Key · Click any letter',
    },
    rle: {
      bitmapTitle: '8×8 Bitmap (click or drag)',
      bitmapLegend: '0=light · 1=dark',
      presets: {
        letterA: 'Letter A',
        smiley: 'Smiley',
        stripes: 'Stripes',
        checker: 'Checkerboard',
        clear: 'Clear',
      },
      rawBitstream: 'Raw Bitstream (64 bits)',
      rleTokensHeader: 'RLE storage tokens ({count})',
      countByBit: 'count × bit',
      formatNote: 'Each token uses 4 bits for a count from 1 to 15 and 1 bit for the value. Longer runs are split: 64 identical pixels become 15 + 15 + 15 + 15 + 4 (25 bits).',
      sizeComparison: 'Size Comparison (5 bits / token)',
      expansion: 'expansion',
      saved: 'saved',
      original: 'Original',
      rlePrefix: 'RLE',
      bitsUnit: 'bits',
      bitsPerTokenSuffix: '× 5 bits',
      expansionNote:
        'Many short runs can require more bits to store than the raw bitmap.',
    },
    huffman: {
      sampleTextLabel: 'Sample Text (A–Z)',
      sampleTextPlaceholder: 'BANANA',
      treeAssemblyHeader: 'Tree Assembly ({count} nodes remaining)',
      mergePrompt: 'Click the two nodes with the smallest weights to merge them.',
      autoStep: 'Auto-step',
      reset: 'Reset',
      mergeError: 'Select the two nodes with the lowest weights ({a} and {b}).',
      nodeLabel: 'Node',
      weightPrefix: 'wt:',
      treeTitle: 'Huffman Tree (0 = Left, 1 = Right)',
      rebuild: 'Rebuild',
      prefixCodebook: 'Prefix Codebook',
      bitOne: 'bit',
      bitFew: 'bits',
      bitMany: 'bits',
      encodedBitstream: 'Encoded stream: {encoded} bits vs {ascii} bits at 8 bits per character',
      smallerThanAscii: 'Encoded stream: {percent}% smaller',
      comparisonNote: 'Only the encoded stream is compared. The tree or codebook and other metadata are excluded, so this is not necessarily the size of the complete compressed file.',
    },
    flashcards: {
      mastered: 'Mastered:',
      clickToFlip: 'Click to flip',
      markedAsKnown: 'Marked as known',
      term: 'Term',
      definition: 'Definition',
      clickToFlipBack: 'Click to flip back',
      reviewAgain: 'Review again',
      gotIt: 'Got it',
    },
    practice: {
      hideWorkbench: 'Hide workbench tool',
      showWorkbench: 'Show workbench tool',
      taskLabel: 'Task',
      solvedLabel: 'solved',
      currentRle: 'Current RLE:',
      checkAnswer: 'Check answer',
      showHintOne: 'Show hint (1/2)',
      showNextHint: 'Show next hint (2/2)',
      allHintsShown: 'All hints shown',
      nextTask: 'Next task',
      hintPrefix: 'Hint',
      wrongFeedback: 'Not quite right. Check your steps or use the workbench tool below.',
      correctTitle: 'Correct',
      whyThisWorks: 'Why this works:',
      caesarWorkbenchTitle: 'Workbench Tool — Caesar Wheel',
      vigenereWorkbenchTitle: 'Workbench Tool — Vigenère Table',
    },
    quiz: {
      selfCheckSummary: 'Self-check · {count} questions · No hints',
      scoreLabel: 'Score:',
      explanationLabel: 'Explanation:',
      retake: 'Retake',
      submit: 'Submit',
    },
  },

  modules: {
    encryption: {
      id: 'encryption',
      num: '01',
      title: 'Encryption',
      subtitle: 'Caesar Cipher, Vigenère Cipher',
      accent: 'enc',
      levels: {
        basic: {
          id: 'caesar',
          label: '1. Caesar Cipher',
          name: 'Caesar Cipher',
          intro: {
            idea: 'Shift every letter in a message forward or backward by a fixed number of positions in the alphabet.',
            steps: [
              'Choose a numeric key (shift k from 1 to 25).',
              'Locate each plaintext letter on the outer ring and read the aligned letter on the inner ring.',
              'To decrypt, shift in the opposite direction by the same key.',
            ],
            realWorld:
              'Historically used for military correspondence, but trivially broken today because only 25 non-trivial keys exist.',
          },
          cards: [
            {
              id: 'c1',
              tag: 'Key',
              front: 'Shift Key (k)',
              back: 'An integer between 1 and 25 specifying how many positions each letter moves along the alphabet.',
            },
            {
              id: 'c2',
              tag: 'Terminology',
              front: 'Plaintext vs. Ciphertext',
              back: 'Plaintext is the original readable input ("HELLO"). Ciphertext is the transformed output ("KHOOR") after encryption.',
            },
            {
              id: 'c3',
              tag: 'Arithmetic',
              front: 'Modulo 26 Wrap-around',
              back: 'When a shift passes Z, counting continues from A. Formula: (index + k) mod 26.',
            },
            {
              id: 'c4',
              tag: 'Cryptanalysis',
              front: 'Brute-Force Attack',
              back: 'Testing every possible key until readable text emerges. With only 25 keys, Caesar can be cracked by hand in minutes.',
            },
            {
              id: 'c5',
              tag: 'Weakness',
              front: 'Monoalphabetic Substitution',
              back: 'Each plaintext letter always maps to the same ciphertext letter, preserving the natural frequency distribution of the language.',
            },
          ],
          tasks: [
            {
              id: 'ct1',
              difficulty: 'Easy',
              prompt: 'Decrypt the intercepted word below using Shift = 4.',
              given: 'Ciphertext: WIGVIX  |  Shift: 4',
              placeholder: 'Plaintext word',
              answer: 'SECRET',
              hints: [
                'Switch the wheel tool to Decrypt mode (or read from the inner ring to the outer ring) with Shift = 4.',
                'W maps to S, I maps to E, G maps to C.',
              ],
              takeaway: 'Decryption is the exact inverse of encryption using the same shared key.',
            },
            {
              id: 'ct2',
              difficulty: 'Medium',
              prompt: 'Encrypt the word "SCHOOL" with a Caesar shift of 7.',
              given: 'Plaintext: SCHOOL  |  Shift: 7',
              placeholder: 'Ciphertext',
              answer: 'ZJOVVS',
              hints: [
                'Set Shift = 7 in Encrypt mode. Find S on the outer ring and read the inner ring.',
                'S → Z, C → J, H → O.',
              ],
              takeaway:
                'Repeated letters ("OO") become repeated ciphertext letters ("VV"), leaking structural patterns.',
            },
            {
              id: 'ct3',
              difficulty: 'Hard',
              prompt:
                'Crack this ciphertext without knowing the key. Adjust the shift until a readable English phrase appears.',
              given: 'Ciphertext: YMJ XNRUQJ HTIJ',
              placeholder: 'Cracked phrase',
              answer: 'THE SIMPLE CODE',
              hints: [
                'Look at the first 3-letter word "YMJ" — common English 3-letter words include THE and AND.',
                'Try Shift = 5 in Decrypt mode: Y → T, M → H, J → E.',
              ],
              takeaway: 'A small keyspace (25 keys) makes exhaustive search effortless.',
            },
          ],
          quiz: [
            {
              q: 'With Shift = 3, what does the letter "Y" encrypt to in the 26-letter alphabet?',
              options: ['A', 'B', 'C', 'Z'],
              correct: 1,
              explanation: 'Y (24) + 3 = 27. Modulo 26 wraps past Z to A (0) and B (1).',
            },
            {
              q: 'How many non-trivial keys exist in a standard English Caesar cipher?',
              options: ['10', '25', '26', '256'],
              correct: 1,
              explanation: 'A shift of 0 (or 26) leaves the text unchanged, leaving 25 active keys.',
            },
            {
              q: 'Why is the Caesar cipher vulnerable to frequency analysis?',
              options: [
                'It removes spaces and punctuation',
                'Each plaintext letter always maps to the same ciphertext letter',
                'The key changes after every word',
                'It only encrypts vowels',
              ],
              correct: 1,
              explanation:
                'Monoalphabetic mapping preserves letter frequencies: the most common letter in the ciphertext usually corresponds to E.',
            },
            {
              q: 'If a message was encrypted with Shift = 9, which forward shift decrypts it?',
              options: ['9', '17', '18', '25'],
              correct: 1,
              explanation: '9 + 17 = 26 ≡ 0 (mod 26), returning every letter to its original position.',
            },
            {
              q: 'What happens if you apply a Caesar shift of 13 twice (ROT13)?',
              options: [
                'The text becomes twice as secure',
                'You recover the original plaintext',
                'All letters become Z',
                'The text is compressed',
              ],
              correct: 1,
              explanation: '13 + 13 = 26 ≡ 0 (mod 26), so ROT13 is its own inverse.',
            },
          ],
        },

        advanced: {
          id: 'vigenere',
          label: '2. Vigenère Cipher',
          name: 'Vigenère Cipher',
          intro: {
            idea: 'Use a repeating keyword so the shift varies from letter to letter — equivalent to cycling through multiple Caesar wheels.',
            steps: [
              'Repeat the keyword underneath the message so every plaintext letter pairs with a key letter.',
              'Find the plaintext letter along the top column and the key letter along the left row of the Tabula Recta.',
              'Read the encrypted character at the intersection of that row and column.',
            ],
            realWorld:
              'Resisted cryptanalysis for centuries because identical plaintext letters encrypt to different ciphertext letters, flattening simple frequency counts.',
          },
          cards: [
            {
              id: 'v1',
              tag: 'Classification',
              front: 'Polyalphabetic Cipher',
              back: 'A cipher using multiple substitution alphabets. The same plaintext letter can produce different ciphertext letters depending on its position.',
            },
            {
              id: 'v2',
              tag: 'Mechanics',
              front: 'Keystream',
              back: 'The repeated sequence of keyword letters aligned with the message (e.g., KEYKEYKEY...).',
            },
            {
              id: 'v3',
              tag: 'Reference Grid',
              front: 'Tabula Recta',
              back: 'A 26×26 grid of shifted alphabets where each row starts one letter further along than the row above.',
            },
            {
              id: 'v4',
              tag: 'Security',
              front: 'Flattened Frequencies',
              back: 'Because "E" may encrypt to several different letters in one message, simple single-letter frequency counting fails.',
            },
            {
              id: 'v5',
              tag: 'Edge Case',
              front: 'Keyword Length = 1',
              back: 'If the keyword is a single letter, every position uses the same shift, reducing Vigenère to a standard Caesar cipher.',
            },
          ],
          tasks: [
            {
              id: 'vt1',
              difficulty: 'Easy',
              prompt:
                'Using the Tabula Recta below, find the encrypted letter when Plaintext = "G" and Key letter = "D".',
              given: 'Column: G  |  Row: D',
              placeholder: 'Single letter',
              answer: 'J',
              hints: [
                'Locate column G across the top and row D down the left side.',
                'D corresponds to a shift of +3 (A=0, B=1, C=2, D=3). G + 3 = J.',
              ],
              takeaway: 'Every cell in the Tabula Recta computes (Column + Row) mod 26.',
            },
            {
              id: 'vt2',
              difficulty: 'Medium',
              prompt: 'Encrypt the word "DATA" using the keyword "CAT".',
              given: 'Plaintext: DATA  |  Keyword: CAT',
              placeholder: '4-letter ciphertext',
              answer: 'FAMC',
              hints: [
                'Repeat CAT to cover 4 letters: the keystream is C-A-T-C.',
                'D+C = F, A+A = A, T+T = M, A+C = C.',
              ],
              takeaway:
                'Notice how the two "A"s in DATA encrypted to different letters ("A" and "C").',
            },
            {
              id: 'vt3',
              difficulty: 'Hard',
              prompt: 'Decrypt the ciphertext "XOA" knowing that the keyword is "SUN".',
              given: 'Ciphertext: XOA  |  Keyword: SUN',
              placeholder: '3-letter plaintext',
              answer: 'FUN',
              hints: [
                'For each letter, go to the key row on the left (S, U, N), find the ciphertext letter (X, O, A), and read the column header.',
                'Subtract the key shifts modulo 26: X − S = F, O − U = U, A − N = N.',
              ],
              takeaway:
                'Decryption reverses the lookup: locate the ciphertext inside the key row and read the top column.',
            },
          ],
          quiz: [
            {
              q: 'If the keyword is "CODE", what is the keystream for the 11-letter message "INFORMATION"?',
              options: ['CODECODECOD', 'CODEAAAAAAA', 'INFORMATION', 'EDOCEDOCEDO'],
              correct: 0,
              explanation: 'The keyword repeats cyclically until it matches the length of the message.',
            },
            {
              q: 'What happens when a Vigenère keyword has length 1 (e.g., "D")?',
              options: [
                'It becomes unbreakable',
                'It behaves identically to a Caesar cipher',
                'The message is reversed',
                'It produces binary output',
              ],
              correct: 1,
              explanation: 'A single repeating letter applies one constant shift to every character.',
            },
            {
              q: 'Why can identical letters in plaintext encrypt to different letters in Vigenère?',
              options: [
                'Random noise is inserted',
                'They align with different letters of the repeating keyword',
                'Vowels and consonants use different tables',
                'The alphabet reverses on even positions',
              ],
              correct: 1,
              explanation: 'Each position receives its shift from the corresponding letter in the keystream.',
            },
            {
              q: 'What is the first step in breaking a Vigenère cipher without the key?',
              options: [
                'Determining the keyword length via repeating patterns',
                'Counting total spaces',
                'Converting text to ASCII',
                'Sorting the letters alphabetically',
              ],
              correct: 0,
              explanation:
                'Once keyword length N is found, the ciphertext splits into N independent Caesar ciphers.',
            },
            {
              q: 'If a keyword is truly random, never reused, and as long as the message, what does Vigenère become?',
              options: ['Binary RLE', 'A One-Time Pad', 'Huffman Coding', 'ROT13'],
              correct: 1,
              explanation:
                'A non-repeating random keystream of equal length to the plaintext is a One-Time Pad, which is theoretically unbreakable.',
            },
          ],
        },
      },
    },

    compression: {
      id: 'compression',
      num: '02',
      title: 'Compression',
      subtitle: 'Binary RLE, Huffman Coding',
      accent: 'comp',
      levels: {
        basic: {
          id: 'rle',
          label: '1. Binary RLE',
          name: 'Binary RLE',
          intro: {
            idea: 'Run-Length Encoding (RLE) replaces consecutive identical bits with a count and the bit value — storing "10×0" instead of ten separate zeros.',
            steps: [
              'Read the binary image or data stream left-to-right, row by row.',
              'Group consecutive identical bits into a continuous "run".',
              'Record each run as count×bit; in this model, split runs longer than 15 into tokens of at most 15.',
            ],
            realWorld:
              'Effective for fax transmission, monochrome graphics, and solid-color icons, but expands file size on noisy or alternating patterns.',
          },
          cards: [
            {
              id: 'r1',
              tag: 'Category',
              front: 'Lossless Compression',
              back: 'Compression that allows the original data to be reconstructed bit-for-bit with zero loss (essential for text, code, ZIP, PNG).',
            },
            {
              id: 'r2',
              tag: 'Algorithm',
              front: 'Run-Length Encoding (RLE)',
              back: 'Stores consecutive identical values as count + value pairs. This model splits runs longer than 15 into multiple tokens.',
            },
            {
              id: 'r3',
              tag: 'Best Case',
              front: 'Long Uniform Runs',
              back: 'Data with large uniform regions (e.g., white margins on a scanned page) achieves high compression ratios.',
            },
            {
              id: 'r4',
              tag: 'Worst Case',
              front: 'Data Expansion',
              back: 'When bits alternate rapidly (01010101), storing a count for every single bit makes the output larger than the raw input.',
            },
            {
              id: 'r5',
              tag: 'Representation',
              front: '2D to 1D Flattening',
              back: 'Before applying RLE to an image, the 2D grid of pixels is scanned row-by-row into a 1D stream of values.',
            },
          ],
          tasks: [
            {
              id: 'rt1',
              difficulty: 'Easy',
              prompt:
                'Encode this 12-bit sequence into RLE format using "count×bit" separated by spaces (e.g., 4x0 2x1):',
              given: '000001111000',
              placeholder: 'e.g. 5x0 4x1 3x0',
              answer: '5x0 4x1 3x0',
              normalizeRle: true,
              hints: [
                'Count the leading zeros, then the middle ones, then the trailing zeros.',
                '5 zeros, 4 ones, 3 zeros.',
              ],
              takeaway: 'Three short run tokens represent 12 individual bits.',
            },
            {
              id: 'rt2',
              difficulty: 'Medium',
              prompt: 'Decode this RLE sequence back into a raw string of 0s and 1s (no spaces):',
              given: '2×1  4×0  3×1  1×0',
              placeholder: '10-bit string',
              answer: '1100001110',
              hints: [
                '2×1 expands to 11; 4×0 expands to 0000.',
                'Concatenate all four groups: 11 + 0000 + 111 + 0.',
              ],
              takeaway: 'Decompression simply repeats each bit by its stored run count.',
            },
            {
              id: 'rt3',
              difficulty: 'Hard',
              prompt: 'Paint the 4×4 grid below so its row-by-row RLE matches: 5×0  2×1  2×0  2×1  5×0',
              given: 'Target RLE: 5×0  2×1  2×0  2×1  5×0',
              isGridTask: true,
              targetGrid: [
                0, 0, 0, 0,
                0, 1, 1, 0,
                0, 1, 1, 0,
                0, 0, 0, 0,
              ],
              hints: [
                'The first 5 pixels are 0 (entire row 1 plus the first cell of row 2).',
                'Fill the 4 center cells of the 4×4 square with 1.',
              ],
              takeaway:
                'Row-by-row scanning turns 2D shapes into alternating runs of background and foreground bits.',
            },
          ],
          quiz: [
            {
              q: 'Which binary sequence compresses best with RLE?',
              options: [
                '0101010101010101',
                '0000000011111111',
                '1011010011010110',
                '0110011001100110',
              ],
              correct: 1,
              explanation:
                'Two runs of length 8 (8×0 8×1) require far fewer tokens than alternating bits.',
            },
            {
              q: 'What happens when RLE is applied to a checkerboard pattern (01010101...)?',
              options: [
                'File size shrinks by 50%',
                'The output becomes larger than the original',
                'The image becomes encrypted',
                'Half the pixels are discarded',
              ],
              correct: 1,
              explanation:
                'The row-by-row stream contains many short runs, so storing their counts causes data expansion.',
            },
            {
              q: 'Is Binary RLE a lossy or lossless compression method?',
              options: [
                'Lossless — exact original bits are restored',
                'Lossy — fine details are removed',
                'Neither — it is an encryption cipher',
                'Lossy only for 1-bits',
              ],
              correct: 0,
              explanation: 'Every run count and bit value is preserved exactly.',
            },
            {
              q: 'How many total pixels are represented by: 12×0  4×1  8×0?',
              options: ['3', '12', '24', '32'],
              correct: 2,
              explanation: 'Sum of run lengths: 12 + 4 + 8 = 24 pixels.',
            },
            {
              q: 'Why does RLE work well on monochrome fax documents?',
              options: [
                'Fax lines are encrypted',
                'Text pages contain large continuous spans of white background',
                'Faxes use 3D pixels',
                'RLE removes all vowels',
              ],
              correct: 1,
              explanation: 'Long horizontal runs of white pixels compress into very few tokens.',
            },
          ],
        },

        advanced: {
          id: 'huffman',
          label: '2. Huffman Coding',
          name: 'Huffman Coding',
          intro: {
            idea: 'Assign shorter binary codes to frequent characters and longer codes to rare ones, reducing the average bits per symbol.',
            steps: [
              'Count the frequency (weight) of each character in the text.',
              'Repeatedly merge the two nodes with the smallest weights into a parent node until one tree remains.',
              'Label left branches 0 and right branches 1, then read each character’s path from root to leaf.',
            ],
            realWorld: 'A core lossless compression stage inside ZIP archives, PNG/JPEG images, and MP3 audio.',
          },
          cards: [
            {
              id: 'h1',
              tag: 'Principle',
              front: 'Variable-Length Coding',
              back: 'Unlike an 8-bit-per-character representation, Huffman coding assigns shorter codes to frequent symbols and longer codes to rarer ones.',
            },
            {
              id: 'h2',
              tag: 'Construction',
              front: 'Greedy Merging',
              back: 'Always combine the two lowest-frequency nodes next. This pushes rare symbols deeper down the tree.',
            },
            {
              id: 'h3',
              tag: 'Decoding',
              front: 'Prefix-Free Property',
              back: 'Characters sit only at leaf nodes, so no code is ever the start of another code — allowing unambiguous decoding without separators.',
            },
            {
              id: 'h4',
              tag: 'Comparison',
              front: '8-bit representation vs. Huffman',
              back: 'The model compares the encoded stream with 8 bits per character, excluding the tree or codebook and other metadata; it is not necessarily the complete compressed file size.',
            },
            {
              id: 'h5',
              tag: 'Limitation',
              front: 'Uniform Distribution',
              back: 'Equal frequencies produce similarly sized codes. Savings depend on the fixed-length representation used for comparison.',
            },
          ],
          tasks: [
            {
              id: 'ht1',
              difficulty: 'Easy',
              prompt: 'Using the codebook { A = 0, N = 10, B = 11 }, decode the short code 10.',
              given: 'Code: 10  |  A=0, N=10, B=11',
              placeholder: 'Single letter',
              answer: 'N',
              hints: [
                'Find the code 10 in the given codebook.',
                'The code 10 is assigned to N.',
              ],
              takeaway: 'A codebook maps each bit sequence to its corresponding symbol.',
            },
            {
              id: 'ht2',
              difficulty: 'Medium',
              prompt:
                'Using the Huffman codebook { A = 0, N = 10, B = 11 }, decode this bitstream into a word:',
              given: 'Bitstream: 110100100',
              placeholder: 'Decoded word',
              answer: 'BANANA',
              hints: [
                'Read left to right: "11" is B, next "0" is A, next "10" is N...',
                'Split as: 11 | 0 | 10 | 0 | 10 | 0.',
              ],
              takeaway: 'Prefix-free codes require no spaces or delimiters between symbols.',
            },
            {
              id: 'ht3',
              difficulty: 'Hard',
              prompt: 'For BANANA, compare the codebooks A: { A=0, N=10, B=11 } and B: { B=0, A=10, N=11 }. How many fewer bits does A use than B for the encoded stream?',
              given: 'BANANA  |  A appears 3 times, N 2 times, B once',
              placeholder: 'Number of bits',
              answer: '2',
              hints: [
                'Multiply each code length by the frequency of its symbol, then add the results for each codebook.',
                'Codebook A uses 3×1 + 2×2 + 1×2 = 9 bits; codebook B uses 3×2 + 2×2 + 1×1 = 11 bits.',
              ],
              takeaway: 'Giving the most frequent symbol the shortest code saves 2 stream bits here; codebook and other metadata are excluded.',
            },
          ],
          quiz: [
            {
              q: 'Which two nodes are merged at each step of building a Huffman tree?',
              options: [
                'The two nodes with the highest weights',
                'The two nodes with the lowest weights',
                'Alphabetically adjacent letters',
                'A vowel and a consonant',
              ],
              correct: 1,
              explanation:
                'Merging the two lowest-weight nodes pushes rare characters deeper into the tree.',
            },
            {
              q: 'Why can no Huffman code be a prefix of another code?',
              options: [
                'Leading zeros are forbidden',
                'Characters are placed only at the leaf nodes',
                'All codes have even length',
                'Spaces are inserted automatically',
              ],
              correct: 1,
              explanation:
                'Decoding stops as soon as a leaf is reached, so no path can continue through another symbol.',
            },
            {
              q: 'For four equally frequent symbols, how does Huffman stream length compare with a fixed 2-bit-per-symbol code?',
              options: [
                'It is the same',
                'It is always half as long',
                'It is always twice as long',
                'It cannot be decoded',
              ],
              correct: 0,
              explanation:
                'Each symbol receives a 2-bit Huffman code, matching the fixed 2-bit representation. This excludes metadata.',
            },
            {
              q: 'If "E" has a 1-bit code and appears 50 times, how many bits do those 50 occurrences use?',
              options: ['50 bits', '100 bits', '400 bits', '8 bits'],
              correct: 0,
              explanation: '50 × 1 bit = 50 stream bits, versus 400 bits at 8 bits per character; metadata is excluded.',
            },
            {
              q: 'What must be stored alongside a Huffman-compressed bitstream so the receiver can decode it?',
              options: [
                'A Caesar shift key',
                'The Huffman tree or codebook',
                'The original uncompressed file',
                'An 8×8 pixel grid',
              ],
              correct: 1,
              explanation:
                'Because the codes adapt to each file’s frequencies, the decoder needs the codebook or frequency table.',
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
      title: 'Encoding',
      subtitle: 'ASCII, UTF-8, Error Detection',
    },
    {
      id: 'steganography',
      num: '04',
      title: 'Steganography',
      subtitle: 'Text & LSB Image Hiding',
    },
  ],
};
