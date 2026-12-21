// Good Girl, Inspired: A Kitchen Perfumery Recipe
// Deterministic generator: writes one <=1000-character recipe to /output/entry.txt
// (falls back to ./output/entry.txt when /output is not writable locally).
import { mkdirSync, writeFileSync } from "node:fs";
import { dirname } from "node:path";

type Note = { name: string; grams: number; role: string };

// A 30 g batch at 20% fragrance strength. The floral heart leads, coffee and
// cacao give the dark middle, and almond/tonka/vanilla form the sweet base.
// Almond is kept smallest: it reads loud and sweet even in a tiny amount.
const notes: Note[] = [
  { name: "almond", grams: 0.5, role: "sweet opening" },
  { name: "coffee", grams: 0.8, role: "dark middle" },
  { name: "tuberose", grams: 1.2, role: "bright floral heart" },
  { name: "jasmine sambac", grams: 1.0, role: "bright floral heart" },
  { name: "tonka bean", grams: 0.7, role: "warm sweet base" },
  { name: "cacao", grams: 0.8, role: "dark middle" },
  { name: "vanilla", grams: 1.0, role: "sweet base" },
];
const carrierGrams = 24.0; // perfumer's alcohol: the carrier, not a scent note

const oilTotal = notes.reduce((sum, n) => sum + n.grams, 0);
const batchTotal = oilTotal + carrierGrams;
const strength = Math.round((oilTotal / batchTotal) * 100);
const g = (x: number): string => x.toFixed(1) + " g";

const byName = new Map(notes.map((n) => [n.name, n.grams]));
const amt = (name: string): string => `${name} ${g(byName.get(name) ?? 0)}`;

const lines: string[] = [
  `Good Girl, Inspired — kitchen perfume, ${g(batchTotal)} batch at ${strength}%`,
  `Use skin-safe fragrance oils/absolutes, only these notes; obey ` +
    `any lower supplier skin limit.`,
  `Bright floral heart: ${amt("tuberose")}, ${amt("jasmine sambac")}`,
  `Coffee-cacao middle: ${amt("coffee")}, ${amt("cacao")}`,
  `Sweet base: ${amt("vanilla")}, ${amt("tonka bean")}, ${amt("almond")} ` +
    `(almond is loudest, hence smallest)`,
  `Carrier (not a note): perfumer's alcohol ${g(carrierGrams)}`,
  `Mix: tare a glass bottle on a 0.1 g scale, add the alcohol, then weigh ` +
    `in vanilla, tonka bean and cacao; swirl. Add coffee and almond, then both ` +
    `florals last. Cap, shake 30 seconds.`,
  `Macerate/cure: label with the date; rest capped in a dark, cool cupboard 14 ` +
    `days (best 3-4 weeks), shaking gently daily the first week. The florals ` +
    `soften into the base as it rests; then pour into a spray bottle.`,
  `Patch test first: 1 drop inside the elbow, wait 24 hours; use only if no ` +
    `redness, itching or burning. Keep from eyes, broken skin, flames and ` +
    `children; never drink it. Spray lightly — it is concentrated.`,
];

const text = lines.join("\n") + "\n";
if (text.length > 1000) {
  throw new Error(`entry is ${text.length} characters, over the 1000 limit`);
}

const target = process.env.ENTRY_OUT ?? "/output/entry.txt";
try {
  mkdirSync(dirname(target), { recursive: true });
  writeFileSync(target, text, "utf8");
} catch {
  mkdirSync("output", { recursive: true });
  writeFileSync("output/entry.txt", text, "utf8");
}
console.log(`wrote ${text.length} characters`);
