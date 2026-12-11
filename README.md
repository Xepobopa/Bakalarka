# Edukačny softver na pochopenie princípov šifrovania

# Sifrovanie
Project has next directions:
 * Sifrovanie
 * Kodovanie
 * Stenografia
 * kompresia

## Compression models / Modely kompresie

- EN: Binary RLE scans the bitmap row by row. Each 5-bit token stores a 1–15 count in four bits and the bit value in one bit; longer runs are split. The comparison excludes other file overhead.
- SK: Binárne RLE číta bitmapu po riadkoch. Každý 5-bitový token ukladá počet 1–15 v štyroch bitoch a hodnotu v jednom bite; dlhšie úseky sa delia. Porovnanie nezahŕňa ďalšie režijné dáta súboru.
- EN: The Huffman model compares only the encoded stream with an 8-bit-per-character representation. The tree or codebook and other metadata are excluded.
- SK: Huffmanov model porovnáva iba zakódovaný tok s 8-bitovým zápisom znakov. Strom alebo kódová tabuľka a ďalšie metadáta sa nezapočítavajú.

## For teachers / Pre učiteľov

- EN: The home page opens proposed 40-minute Caesar and Vigenère lesson plans. Answer keys use the same exercise and self-check data as the student modules. The collapsed answers are publicly accessible, not protected.
- SK: Z hlavnej stránky možno otvoriť návrhy 40-minútových hodín o Caesarovej a Vigenèrovej šifre. Kľúče odpovedí používajú rovnaké údaje ako žiacke úlohy a autotesty. Zbalené odpovede sú verejne dostupné, nie sú chránené.

## Navigation / Navigácia

- EN: Lesson plans are at `/teachers/caesar` and `/teachers/vigenere`. Student views use `/modules/{encryption|compression}/{algorithm}/{explore|learn|practice|check}`. A link opened from a lesson retains a return button for that lesson.
- SK: Scenáre hodín sú na adresách `/teachers/caesar` a `/teachers/vigenere`. Žiacke časti používajú `/modules/{encryption|compression}/{algorithm}/{explore|learn|practice|check}`. Odkaz otvorený zo scenára zachová tlačidlo návratu k danému scenáru.
- EN: Route validation happens before the response is streamed so unknown addresses return HTTP 404. This route opts out of instant-navigation validation; URL-dependent navigation can block.
- SK: Adresa sa overuje pred streamovaním odpovede, aby neznáme adresy vrátili HTTP 404. Táto trasa nepodlieha kontrole okamžitej navigácie; navigácia závislá od adresy môže čakať na odpoveď.