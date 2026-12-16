/**
 * Anatomy plates shown faintly behind category and subdivision pages.
 * Public-domain engravings from Gray's Anatomy (1918 edition via Wikimedia Commons;
 * 1913 edition via USF ClipArt ETC), stored as grayscale JPEGs in /public/plates.
 */

export type Plate = { src: string; caption: string };

const p = (file: string, caption: string): Plate => ({ src: `/plates/${file}.jpg`, caption });

const PLATES = {
  hpb: p("hpb", "Fig. 1100 — The pancreas and duodenum. Gray's Anatomy, 1918."),
  liver: p("liver", "Fig. 1085 — The liver. Gray's Anatomy, 1918."),
  pancreas: p("pancreas", "Fig. 1099 — Pancreas and duodenum. Gray's Anatomy, 1918."),
  biliary: p("biliary", "The gall bladder and bile ducts. Gray's Anatomy, 1913."),
  gi: p("gi", "Fig. 1052 — The stomach. Gray's Anatomy, 1918."),
  esophagus: p("esophagus", "The esophagus in the neck and chest. Gray's Anatomy, 1913."),
  stomach: p("stomach", "Fig. 1050 — The stomach, sectioned. Gray's Anatomy, 1918."),
  smallBowel: p(
    "small-bowel",
    "Fig. 1070 — Mesentery of the small intestine. Gray's Anatomy, 1918.",
  ),
  colon: p("colon", "Fig. 1043 — Cecum and ileocecal region. Gray's Anatomy, 1918."),
  rectum: p("rectum", "Fig. 1077 — The rectum, opened. Gray's Anatomy, 1918."),
  peritoneum: p(
    "peritoneum",
    "Fig. 1035 — The peritoneum, sagittal section. Gray's Anatomy, 1918.",
  ),
  endocrine: p("endocrine", "Fig. 1174 — Thyroid gland and its veins. Gray's Anatomy, 1918."),
  thyroid: p("thyroid", "The thyroid gland. Gray's Anatomy, 1913."),
  parathyroid: p("parathyroid", "The parathyroid glands, from behind. Gray's Anatomy, 1913."),
  adrenal: p("adrenal", "Fig. 1183 — The suprarenal glands. Gray's Anatomy, 1918."),
  breast: p("breast", "Fig. 1215 — Lateral thorax and axilla. Gray's Anatomy, 1918."),
  skinLayers: p("skin-layers", "Fig. 942 — Layers of the skin. Gray's Anatomy, 1918."),
  skin: p("skin", "Fig. 940 — Section of the skin. Gray's Anatomy, 1918."),
  thigh: p("thigh", "Fig. 430 — Muscles of the thigh. Gray's Anatomy, 1918."),
  abdomen: p("abdomen", "Fig. 1220 — Regions of the abdomen. Gray's Anatomy, 1918."),
};

// Order matters: first match wins (e.g. "parathyroid" before "thyroid").
const SUB_RULES: [RegExp, Plate][] = [
  [/parathyroid/i, PLATES.parathyroid],
  [/thyroid/i, PLATES.thyroid],
  [/adrenal|suprarenal/i, PLATES.adrenal],
  [/liver|hepat/i, PLATES.liver],
  [/pancrea/i, PLATES.pancreas],
  [/biliar|bile|gall/i, PLATES.biliary],
  [/esophag|oesophag/i, PLATES.esophagus],
  [/stomach|gastric/i, PLATES.stomach],
  [/small bowel|small intestine|duoden|jejun|ile(um|al)/i, PLATES.smallBowel],
  [/colon|colorectal|cec(um|al)/i, PLATES.colon],
  [/rect|anal|anus/i, PLATES.rectum],
  [/periton|hipec|crs/i, PLATES.peritoneum],
  [/melanoma|skin/i, PLATES.skin],
  [/sarcoma/i, PLATES.thigh],
];

const CAT_RULES: [RegExp, Plate][] = [
  [/hpb|hepato|pancrea/i, PLATES.hpb],
  [/endocrine/i, PLATES.endocrine],
  [/breast/i, PLATES.breast],
  [/melanoma|sarcoma|skin/i, PLATES.skinLayers],
  [/\bgi\b|gastro|intestin|colorectal/i, PLATES.gi],
];

export function categoryPlate(name: string | undefined): Plate {
  return CAT_RULES.find(([re]) => re.test(name ?? ""))?.[1] ?? PLATES.abdomen;
}

/** Subdivision plate by name; falls back to its category's plate. */
export function subdivisionPlate(name: string, categoryName: string | undefined): Plate {
  return SUB_RULES.find(([re]) => re.test(name))?.[1] ?? categoryPlate(categoryName);
}

export function roman(n: number): string {
  const map: [number, string][] = [
    [10, "X"],
    [9, "IX"],
    [5, "V"],
    [4, "IV"],
    [1, "I"],
  ];
  let out = "";
  for (const [v, s] of map) while (n >= v) ((out += s), (n -= v));
  return out;
}
