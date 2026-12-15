// Kitchen Perfumery: an inspired-by La Vie Est Belle recipe.
//
// Craft notes:
// - Built only from the publicly listed note pyramid: blackcurrant and pear
//   on top; iris, jasmine and orange blossom in the heart; praline, vanilla,
//   patchouli and tonka bean in the base. This is an original kitchen recipe,
//   not the proprietary formula.
// - Every ingredient is a ready-made fragrance oil/accord a beginner can buy
//   and weigh in grams — nothing to extract at home. Praline and vanilla
//   carry the sweet dry-down, iris is the largest floral so the heart reads
//   powdery, and patchouli stays low so it grounds without turning earthy.
// - Concentrate is 9.5g in 40.5g of carrier: a 50g batch at roughly 19%
//   fragrance, strong enough to smell like perfume, small enough to remake.
// - The entry closes on a single patch-test safety note, with nothing after
//   it, so the last thing a maker reads is the caution.

import { mkdirSync, writeFileSync } from "node:fs";

type Note = { name: string; grams: number };

const top: Note[] = [
  { name: "blackcurrant", grams: 0.8 },
  { name: "pear", grams: 0.7 },
];

const heart: Note[] = [
  { name: "iris", grams: 1.4 },
  { name: "jasmine", grams: 1.0 },
  { name: "orange blossom", grams: 0.8 },
];

const base: Note[] = [
  { name: "praline", grams: 1.6 },
  { name: "vanilla", grams: 1.4 },
  { name: "patchouli", grams: 0.8 },
  { name: "tonka bean", grams: 1.0 },
];

const carrierGrams = 40.5;

const weigh = (notes: Note[]): string =>
  notes.map((n) => `${n.name} ${n.grams.toFixed(1)}g`).join(", ");

const concentrateGrams = [...top, ...heart, ...base].reduce(
  (sum, n) => sum + n.grams,
  0,
);

const sections: string[] = [
  "Sweet Iris, Kitchen-Batch (inspired-by, not the original formula)",
  "Use ready-made fragrance oils/accords, weighed on a 0.01g scale.",
  `Top: ${weigh(top)}.`,
  `Heart: ${weigh(heart)}.`,
  `Base: ${weigh(base)}.`,
  `Concentrate total: ${concentrateGrams.toFixed(1)}g. Carrier: ${carrierGrams.toFixed(1)}g perfumer's alcohol (or fractionated coconut oil for a roller).`,
  "Juicy opening, powdery floral heart, warm sweet dry-down.",
  "1) Add base, then heart, then top oils to a clean glass bottle; swirl 30 seconds.",
  "2) Add carrier, cap, shake gently 20 seconds.",
  "3) Macerate in a dark cupboard 14 days, shaking once daily; rest 2 more days, then bottle.",
  "Safety: patch-test a drop on inner elbow and wait 24 hours before wearing; stop if irritation occurs.",
];

const entry = sections.join("\n");

// --- validation against the bounty gate -------------------------------------
const requiredNotes = [
  "blackcurrant",
  "pear",
  "iris",
  "jasmine",
  "orange blossom",
  "praline",
  "vanilla",
  "patchouli",
  "tonka bean",
];

if (entry.length < 1 || entry.length > 800) {
  throw new Error(`entry must be 1-800 characters, got ${entry.length}`);
}
for (const note of requiredNotes) {
  if (!entry.toLowerCase().includes(note)) {
    throw new Error(`missing note: ${note}`);
  }
}
if (!entry.toLowerCase().includes("patch")) {
  throw new Error("missing patch-test safety note");
}

// Revision guard: the weighed amounts must add up to a mixable batch, and
// the safety note must stay the final line.
const allNotes = [...top, ...heart, ...base];
if (allNotes.some((n) => !(n.grams > 0))) {
  throw new Error("every note must have a positive gram amount");
}
const batchGrams = concentrateGrams + carrierGrams;
if (Math.abs(concentrateGrams - 9.5) > 0.001 || Math.abs(batchGrams - 50) > 0.001) {
  throw new Error(
    `batch must total 50.0g (9.5g concentrate + carrier), got ${batchGrams.toFixed(1)}g`,
  );
}
const lines = entry.split("\n");
if (!lines[lines.length - 1].toLowerCase().includes("patch-test")) {
  throw new Error("patch-test safety note must be the last line");
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", entry);

console.log(entry);
console.log(`\n--- ${entry.length} characters ---`);
