/**
 * Landmark literature shown on condition pages.
 *
 * Trials are matched to a condition by its title and tags (see TOPICS below), so a
 * condition picks up the right papers without any database setup. Trial selection
 * follows the SSO Annals "Landmark Series" topics (surgonc.org/annals/the-landmark-series).
 * Facts are taken from each paper's PubMed abstract; links go to the paper's DOI.
 */

export type Landmark = {
  name: string;
  year: number;
  journal: string;
  n: string;
  population: string;
  outcomes: string;
  url: string;
};

const doi = (d: string) => `https://doi.org/${d}`;

export const LANDMARKS: Record<string, Landmark> = {
  // ---------- Breast ----------
  b04: {
    name: "NSABP B-04",
    year: 2002,
    journal: "N Engl J Med",
    n: "1,665 (1,079 cN0; 586 cN+)",
    population:
      "Radical mastectomy vs total mastectomy ± axillary irradiation; cN0 women also had a total mastectomy with delayed ALND only if nodes became positive.",
    outcomes:
      "25-year follow-up: no difference in DFS, distant DFS or OS between arms in node-negative or node-positive women. Ended the Halsted radical mastectomy.",
    url: doi("10.1056/NEJMoa020128"),
  },
  b06: {
    name: "NSABP B-06",
    year: 2002,
    journal: "N Engl J Med",
    n: "1,851",
    population:
      "Invasive breast cancer ≤4 cm: total mastectomy vs lumpectomy vs lumpectomy + whole-breast RT.",
    outcomes:
      "20-year: no difference in DFS, distant DFS or OS. Ipsilateral recurrence 14.3% with RT vs 39.2% without (P<0.001). Established breast-conserving therapy.",
    url: doi("10.1056/NEJMoa022152"),
  },
  milan1: {
    name: "Milan I",
    year: 2002,
    journal: "N Engl J Med",
    n: "701",
    population:
      "Tumors ≤2 cm: Halsted radical mastectomy vs quadrantectomy + axillary dissection + RT.",
    outcomes:
      "20-year all-cause mortality 41.7% vs 41.2% (P=1.0); breast-cancer death 26.1% vs 24.3%. Local recurrence higher with BCT (8.8% vs 2.3%).",
    url: doi("10.1056/NEJMoa020989"),
  },
  b32: {
    name: "NSABP B-32",
    year: 2010,
    journal: "Lancet Oncol",
    n: "5,611 (3,989 SLN-negative)",
    population: "Clinically node-negative: SLNB + ALND vs SLNB alone (ALND only if SLN positive).",
    outcomes:
      "In SLN-negative women, 8-yr OS 91.8% vs 90.3% (HR 1.20, P=0.12) and DFS 82.4% vs 81.5%; regional recurrence 8 vs 14. SLNB alone is standard for SLN-negative.",
    url: doi("10.1016/S1470-2045(10)70207-2"),
  },
  z0011: {
    name: "ACOSOG Z0011",
    year: 2017,
    journal: "JAMA",
    n: "891",
    population:
      "cT1–2 cN0, 1–2 positive SLNs, lumpectomy + whole-breast RT: completion ALND vs no further axillary surgery.",
    outcomes:
      "10-yr OS 86.3% (SLNB alone) vs 83.6% (ALND), noninferior; DFS 80.2% vs 78.2%; no difference in regional recurrence. ALND omitted for limited SLN disease with BCT.",
    url: doi("10.1001/jama.2017.11470"),
  },
  ibcsg2301: {
    name: "IBCSG 23-01",
    year: 2013,
    journal: "Lancet Oncol",
    n: "934",
    population: "Tumors ≤5 cm with ≥1 micrometastatic (≤2 mm) SLN: ALND vs no ALND.",
    outcomes:
      "5-yr DFS 87.8% without ALND vs 84.4% with ALND (noninferior); regional recurrence <1%. ALND unnecessary for SLN micrometastases.",
    url: doi("10.1016/S1470-2045(13)70035-4"),
  },
  amaros: {
    name: "AMAROS (EORTC 10981-22023)",
    year: 2014,
    journal: "Lancet Oncol",
    n: "4,806 randomized; 1,425 SLN-positive analysed",
    population: "T1–2 cN0 with positive SLN: ALND vs axillary radiotherapy.",
    outcomes:
      "5-yr axillary recurrence 0.43% (ALND) vs 1.19% (RT); no difference in DFS or OS. Lymphoedema roughly halved with axillary RT.",
    url: doi("10.1016/S1470-2045(14)70460-7"),
  },
  z1071: {
    name: "ACOSOG Z1071",
    year: 2013,
    journal: "JAMA",
    n: "756",
    population:
      "cN1 breast cancer after neoadjuvant chemotherapy: SLN surgery followed by ALND in all.",
    outcomes:
      "False-negative rate 12.6% with ≥2 SLNs (above the 10% target); nodal pCR 41%. FNR falls with dual tracer and ≥3 SLNs removed (basis for targeted axillary dissection).",
    url: doi("10.1001/jama.2013.278932"),
  },
  sentina: {
    name: "SENTINA",
    year: 2013,
    journal: "Lancet Oncol",
    n: "1,737",
    population: "SLNB before vs after neoadjuvant chemotherapy, including cN+ converting to ycN0.",
    outcomes:
      "After cN+→ycN0: detection 80.1%, FNR 14.2% (24.3% with 1 node, 18.5% with 2). Repeat SLNB after NAC unreliable (detection 60.8%, FNR 51.6%).",
    url: doi("10.1016/S1470-2045(13)70166-9"),
  },
  sound: {
    name: "SOUND",
    year: 2023,
    journal: "JAMA Oncol",
    n: "1,405",
    population: "Tumors ≤2 cm with negative axillary ultrasound, BCT: SLNB vs no axillary surgery.",
    outcomes:
      "5-yr distant DFS 97.7% vs 98.0% (noninferior). Axillary surgery can be omitted in selected small, US-negative tumors.",
    url: doi("10.1001/jamaoncol.2023.3759"),
  },
  insema: {
    name: "INSEMA",
    year: 2025,
    journal: "N Engl J Med",
    n: "5,502",
    population: "cT1–2 cN0 (US-negative), BCT: no axillary surgery vs SLNB (1:4).",
    outcomes: "5-yr invasive DFS 91.9% without surgery vs 91.7% with SLNB (HR 0.91), noninferior.",
    url: doi("10.1056/NEJMoa2412063"),
  },
  calgb9343: {
    name: "CALGB 9343",
    year: 2013,
    journal: "J Clin Oncol",
    n: "636",
    population: "Women ≥70 with T1 N0 ER+ cancer after lumpectomy: tamoxifen ± whole-breast RT.",
    outcomes:
      "10-yr freedom from locoregional recurrence 98% with RT vs 90% without; no difference in mastectomy, distant metastasis, breast-cancer-specific or overall survival (OS 67% vs 66%).",
    url: doi("10.1200/JCO.2012.45.2615"),
  },
  prime2: {
    name: "PRIME II",
    year: 2015,
    journal: "Lancet Oncol",
    n: "1,326",
    population:
      "Women ≥65, low-risk HR+ node-negative after BCS on endocrine therapy: whole-breast RT vs none.",
    outcomes: "5-yr ipsilateral recurrence 1.3% vs 4.1% (P=0.0002); OS 93.9% in both arms.",
    url: doi("10.1016/S1470-2045(14)71221-5"),
  },
  ma20: {
    name: "MA.20",
    year: 2015,
    journal: "N Engl J Med",
    n: "1,832",
    population:
      "Node-positive or high-risk node-negative after BCS: whole-breast RT ± regional nodal irradiation.",
    outcomes:
      "10-yr OS 82.8% vs 81.8% (P=0.38); DFS 82.0% vs 77.0% (P=0.01); more pneumonitis and lymphoedema with nodal RT.",
    url: doi("10.1056/NEJMoa1415340"),
  },
  fastforward: {
    name: "FAST-Forward",
    year: 2020,
    journal: "Lancet",
    n: "4,096",
    population:
      "Invasive breast cancer (pT1–3 N0–1) after surgery: 40 Gy/15 fractions vs 27 or 26 Gy/5 fractions over 1 week.",
    outcomes:
      "5-yr ipsilateral relapse 2.1% with 40 Gy; 26 Gy/5 fractions noninferior with similar late normal-tissue effects.",
    url: doi("10.1016/S0140-6736(20)30932-6"),
  },
  b17b24: {
    name: "NSABP B-17 & B-24",
    year: 2011,
    journal: "J Natl Cancer Inst",
    n: "2,612 (B-17 813; B-24 1,799)",
    population: "DCIS after lumpectomy: ± RT (B-17); lumpectomy + RT ± tamoxifen (B-24).",
    outcomes:
      "15-yr invasive ipsilateral recurrence 19.4% lumpectomy alone vs 8.9% with RT; tamoxifen reduced it further (10.0% → 8.5%). Invasive recurrence raised mortality; DCIS recurrence did not.",
    url: doi("10.1093/jnci/djr027"),
  },
  rtog9804: {
    name: "RTOG 9804",
    year: 2015,
    journal: "J Clin Oncol",
    n: "636",
    population:
      "Good-risk DCIS (screen-detected, low/intermediate grade, ≤2.5 cm, margins ≥3 mm): RT vs observation.",
    outcomes:
      "7-yr local failure 0.9% with RT vs 6.7% observed (HR 0.11); low recurrence even without RT.",
    url: doi("10.1200/JCO.2014.57.9029"),
  },
  b18: {
    name: "NSABP B-18",
    year: 2008,
    journal: "J Clin Oncol",
    n: "1,493",
    population: "Operable breast cancer: AC chemotherapy before vs after surgery.",
    outcomes:
      "No difference in DFS or OS; more breast conservation with neoadjuvant therapy, and pCR predicted superior DFS and OS.",
    url: doi("10.1200/JCO.2007.15.0235"),
  },
  createx: {
    name: "CREATE-X",
    year: 2017,
    journal: "N Engl J Med",
    n: "910",
    population:
      "HER2-negative residual disease after neoadjuvant chemotherapy: adjuvant capecitabine vs none.",
    outcomes:
      "5-yr DFS 74.1% vs 67.6% (HR 0.70) and OS 89.2% vs 83.6% (HR 0.59); greatest benefit in triple-negative (DFS 69.8% vs 56.1%).",
    url: doi("10.1056/NEJMoa1612645"),
  },
  katherine: {
    name: "KATHERINE",
    year: 2019,
    journal: "N Engl J Med",
    n: "1,486",
    population:
      "HER2+ residual invasive disease after neoadjuvant taxane + trastuzumab: T-DM1 vs trastuzumab.",
    outcomes: "3-yr invasive DFS 88.3% vs 77.0% (HR 0.50).",
    url: doi("10.1056/NEJMoa1814017"),
  },
  kn522: {
    name: "KEYNOTE-522",
    year: 2020,
    journal: "N Engl J Med",
    n: "1,174",
    population:
      "Stage II–III triple-negative: neoadjuvant chemotherapy ± pembrolizumab, then adjuvant pembrolizumab/placebo.",
    outcomes: "pCR 64.8% vs 51.2%; fewer EFS events (7.4% vs 11.8%, HR 0.63).",
    url: doi("10.1056/NEJMoa1910549"),
  },
  tailorx: {
    name: "TAILORx",
    year: 2018,
    journal: "N Engl J Med",
    n: "10,273 (6,711 with RS 11–25 randomized)",
    population:
      "HR+ HER2– node-negative, 21-gene recurrence score 11–25: endocrine therapy ± chemotherapy.",
    outcomes:
      "Endocrine therapy alone noninferior (9-yr invasive DFS 83.3% vs 84.3%); some chemotherapy benefit in women ≤50 with RS 16–25.",
    url: doi("10.1056/NEJMoa1804710"),
  },
  rxponder: {
    name: "RxPONDER",
    year: 2021,
    journal: "N Engl J Med",
    n: "5,083",
    population: "HR+ HER2– with 1–3 positive nodes and RS ≤25: endocrine therapy ± chemotherapy.",
    outcomes:
      "Postmenopausal: no chemotherapy benefit (5-yr invasive DFS 91.9% vs 91.3%). Premenopausal: chemotherapy benefit (89.0% vs 93.9%).",
    url: doi("10.1056/NEJMoa2108873"),
  },
  mindact: {
    name: "MINDACT",
    year: 2016,
    journal: "N Engl J Med",
    n: "6,693",
    population:
      "Early breast cancer with discordant clinical vs 70-gene (MammaPrint) genomic risk.",
    outcomes:
      "High clinical/low genomic risk without chemotherapy: 5-yr distant-metastasis-free survival 94.7%, only 1.5 points lower than with chemotherapy.",
    url: doi("10.1056/NEJMoa1602253"),
  },

  // ---------- Melanoma ----------
  who: {
    name: "WHO Melanoma Trial",
    year: 1988,
    journal: "N Engl J Med",
    n: "612",
    population: "Primary melanoma ≤2 mm: 1-cm vs ≥3-cm excision margins.",
    outcomes:
      "No difference in nodal or distant metastasis or survival; 1-cm margins safe for thin melanoma.",
    url: doi("10.1056/NEJM198805053181804"),
  },
  intergroup: {
    name: "Intergroup Melanoma Surgical Trial",
    year: 1993,
    journal: "Ann Surg",
    n: "486",
    population: "1–4 mm melanoma of the trunk or proximal extremities: 2-cm vs 4-cm margins.",
    outcomes:
      "Local recurrence 0.8% vs 1.7% and 5-yr survival 79.5% vs 83.7% (both NS); skin grafting fell from 46% to 11% with 2-cm margins.",
    url: doi("10.1097/00000658-199309000-00005"),
  },
  ukmsg: {
    name: "UK MSG (Thomas)",
    year: 2004,
    journal: "N Engl J Med",
    n: "900",
    population: "Melanoma ≥2 mm thick: 1-cm vs 3-cm margins.",
    outcomes:
      "1-cm margins increased locoregional recurrence (HR 1.26, P=0.05); no difference in overall survival.",
    url: doi("10.1056/NEJMoa030681"),
  },
  mslt1: {
    name: "MSLT-I",
    year: 2014,
    journal: "N Engl J Med",
    n: "2,001",
    population:
      "Primary cutaneous melanoma: wide excision + SLNB (immediate CLND if positive) vs wide excision + nodal observation.",
    outcomes:
      "No overall melanoma-specific survival difference; improved DFS with SLNB, and improved distant DFS and MSS in node-positive intermediate-thickness (1.2–3.5 mm) melanoma.",
    url: doi("10.1056/NEJMoa1310460"),
  },
  mslt2: {
    name: "MSLT-II",
    year: 2017,
    journal: "N Engl J Med",
    n: "1,934 analysed",
    population:
      "Positive SLN: immediate completion lymph node dissection vs nodal ultrasound surveillance.",
    outcomes:
      "3-yr melanoma-specific survival 86% in both arms; slightly better regional control with CLND. CLND no longer routine.",
    url: doi("10.1056/NEJMoa1613210"),
  },
  decog: {
    name: "DeCOG-SLT",
    year: 2016,
    journal: "Lancet Oncol",
    n: "483",
    population: "Positive SLN (mostly ≤1 mm deposits): CLND vs observation.",
    outcomes:
      "3-yr distant-metastasis-free survival 77.0% (observation) vs 74.9% (CLND); no survival benefit from CLND.",
    url: doi("10.1016/S1470-2045(16)00141-8"),
  },
  s1801: {
    name: "SWOG S1801",
    year: 2023,
    journal: "N Engl J Med",
    n: "313",
    population:
      "Resectable stage IIIB–IV melanoma: neoadjuvant + adjuvant pembrolizumab vs adjuvant pembrolizumab only.",
    outcomes: "2-yr EFS 72% vs 49% (P=0.004) with similar toxicity.",
    url: doi("10.1056/NEJMoa2211437"),
  },
  nadina: {
    name: "NADINA",
    year: 2024,
    journal: "N Engl J Med",
    n: "423",
    population:
      "Resectable macroscopic stage III melanoma: 2 cycles neoadjuvant ipilimumab + nivolumab vs surgery then adjuvant nivolumab.",
    outcomes: "12-month EFS 83.7% vs 57.2% (HR 0.32); major pathological response 59%.",
    url: doi("10.1056/NEJMoa2402604"),
  },
  cm238: {
    name: "CheckMate 238",
    year: 2017,
    journal: "N Engl J Med",
    n: "906",
    population: "Resected stage IIIB–IV melanoma: adjuvant nivolumab vs ipilimumab.",
    outcomes: "12-month RFS 70.5% vs 60.8% (HR 0.65); grade 3–4 toxicity 14.4% vs 45.9%.",
    url: doi("10.1056/NEJMoa1709030"),
  },
  kn054: {
    name: "KEYNOTE-054",
    year: 2018,
    journal: "N Engl J Med",
    n: "1,019",
    population: "Resected high-risk stage III melanoma: adjuvant pembrolizumab vs placebo.",
    outcomes: "1-yr RFS 75.4% vs 61.0% (HR 0.57).",
    url: doi("10.1056/NEJMoa1802357"),
  },
  combiad: {
    name: "COMBI-AD",
    year: 2017,
    journal: "N Engl J Med",
    n: "870",
    population:
      "Resected stage III BRAF V600E/K melanoma: adjuvant dabrafenib + trametinib vs placebo.",
    outcomes: "3-yr RFS 58% vs 39% (HR 0.47); 3-yr OS 86% vs 77%.",
    url: doi("10.1056/NEJMoa1708539"),
  },

  // ---------- Sarcoma / GIST ----------
  rosenberg: {
    name: "NCI amputation vs limb-sparing (Rosenberg)",
    year: 1982,
    journal: "Ann Surg",
    n: "43",
    population:
      "High-grade extremity soft-tissue sarcoma: amputation vs limb-sparing resection + RT (both with chemotherapy).",
    outcomes:
      "Slightly more local recurrence with limb-sparing (4 vs 0) but no difference in DFS or OS. Established limb salvage.",
    url: doi("10.1097/00000658-198209000-00009"),
  },
  yang: {
    name: "NCI adjuvant RT (Yang)",
    year: 1998,
    journal: "J Clin Oncol",
    n: "141 (91 high-grade, 50 low-grade)",
    population: "Extremity sarcoma after limb-sparing surgery: postoperative RT vs none.",
    outcomes:
      "RT significantly reduced local recurrence in high- and low-grade tumors, with no overall survival difference.",
    url: doi("10.1200/JCO.1998.16.1.197"),
  },
  sr2: {
    name: "NCIC SR2 (O'Sullivan)",
    year: 2002,
    journal: "Lancet",
    n: "190",
    population: "Extremity soft-tissue sarcoma: preoperative (50 Gy) vs postoperative (66 Gy) RT.",
    outcomes:
      "Wound complications 35% preop vs 17% postop; similar local control; preop RT has less late fibrosis.",
    url: doi("10.1016/S0140-6736(02)09292-9"),
  },
  strass: {
    name: "STRASS (EORTC 62092)",
    year: 2020,
    journal: "Lancet Oncol",
    n: "266",
    population: "Primary retroperitoneal sarcoma: preoperative RT + surgery vs surgery alone.",
    outcomes:
      "No improvement in abdominal recurrence-free survival (4.5 vs 5.0 yrs, HR 1.01). Preop RT not routine for RPS.",
    url: doi("10.1016/S1470-2045(20)30446-0"),
  },
  z9001: {
    name: "ACOSOG Z9001",
    year: 2009,
    journal: "Lancet",
    n: "713",
    population: "Resected primary GIST ≥3 cm: adjuvant imatinib 1 year vs placebo.",
    outcomes: "1-yr RFS 98% vs 83% (HR 0.35).",
    url: doi("10.1016/S0140-6736(09)60500-6"),
  },
  ssg18: {
    name: "SSG XVIII",
    year: 2012,
    journal: "JAMA",
    n: "400",
    population: "High-risk resected GIST: adjuvant imatinib 1 year vs 3 years.",
    outcomes:
      "3 years improved 5-yr RFS (65.6% vs 47.9%) and OS (92.0% vs 81.7%). 3 years is standard for high-risk GIST.",
    url: doi("10.1001/jama.2012.347"),
  },

  // ---------- Colon ----------
  int0035: {
    name: "Intergroup 0035 (Moertel)",
    year: 1990,
    journal: "N Engl J Med",
    n: "1,296",
    population:
      "Resected stage II (B2) and III (C) colon cancer: observation vs levamisole ± 5-FU.",
    outcomes:
      "Stage III: 5-FU + levamisole cut recurrence 41% and death 33%. First proof of adjuvant benefit in stage III.",
    url: doi("10.1056/NEJM199002083220602"),
  },
  mosaic: {
    name: "MOSAIC",
    year: 2004,
    journal: "N Engl J Med",
    n: "2,246",
    population: "Resected stage II–III colon cancer: adjuvant 5-FU/LV ± oxaliplatin (FOLFOX4).",
    outcomes:
      "3-yr DFS 78.2% vs 72.9% (HR 0.77); grade 3 neuropathy 12.4% during treatment, 1.1% at 1 year.",
    url: doi("10.1056/NEJMoa032709"),
  },
  idea: {
    name: "IDEA",
    year: 2018,
    journal: "N Engl J Med",
    n: "12,834",
    population: "Stage III colon cancer, pooled 6 trials: 3 vs 6 months of FOLFOX/CAPOX.",
    outcomes:
      "Noninferiority not met overall; 3 months of CAPOX noninferior, and 3 months adequate for low-risk (T1–3 N1). 6 months better for T4/N2.",
    url: doi("10.1056/NEJMoa1713709"),
  },
  foxtrot: {
    name: "FOxTROT",
    year: 2023,
    journal: "J Clin Oncol",
    n: "1,053",
    population:
      "Locally advanced (cT3–4) operable colon cancer: 6 weeks neoadjuvant FOLFOX then surgery vs upfront surgery.",
    outcomes:
      "2-yr residual/recurrent disease 16.9% vs 21.5% (RR 0.72); marked downstaging, more complete resections. Little benefit in dMMR tumors.",
    url: doi("10.1200/JCO.22.00046"),
  },
  cost: {
    name: "COST",
    year: 2004,
    journal: "N Engl J Med",
    n: "872",
    population: "Colon adenocarcinoma: laparoscopic-assisted vs open colectomy.",
    outcomes:
      "3-yr recurrence 16% vs 18% and OS 86% vs 85%; port-site recurrence <1%; faster recovery laparoscopically.",
    url: doi("10.1056/NEJMoa032651"),
  },
  color: {
    name: "COLOR",
    year: 2005,
    journal: "Lancet Oncol",
    n: "1,248",
    population: "Colon cancer: laparoscopic vs open resection (short-term outcomes).",
    outcomes:
      "Less blood loss, faster bowel recovery and shorter stay laparoscopically; equal node yield; 17% conversion.",
    url: doi("10.1016/S1470-2045(05)70221-7"),
  },
  clasicc: {
    name: "MRC CLASICC",
    year: 2005,
    journal: "Lancet",
    n: "794",
    population: "Colorectal cancer: laparoscopic-assisted vs open surgery (short-term outcomes).",
    outcomes:
      "29% conversion; similar margins and in-hospital mortality, except more positive CRM after laparoscopic anterior resection for rectal cancer.",
    url: doi("10.1016/S0140-6736(05)66545-2"),
  },

  // ---------- Rectal ----------
  dutchtme: {
    name: "Dutch TME",
    year: 2001,
    journal: "N Engl J Med",
    n: "1,861",
    population: "Resectable rectal cancer: short-course RT (5×5 Gy) + TME vs TME alone.",
    outcomes: "2-yr local recurrence 2.4% vs 8.2% (P<0.001); no OS difference.",
    url: doi("10.1056/NEJMoa010580"),
  },
  cao: {
    name: "German CAO/ARO/AIO-94",
    year: 2004,
    journal: "N Engl J Med",
    n: "823",
    population: "Stage II–III rectal cancer: preoperative vs postoperative chemoradiotherapy.",
    outcomes:
      "5-yr local relapse 6% vs 13% (P=0.006); less acute and long-term toxicity preop; OS 76% vs 74%. Made preop CRT standard.",
    url: doi("10.1056/NEJMoa040694"),
  },
  cr07: {
    name: "MRC CR07 / NCIC C016",
    year: 2009,
    journal: "Lancet",
    n: "1,350",
    population: "Operable rectal cancer: short-course preop RT vs selective postop CRT for CRM+.",
    outcomes: "3-yr local recurrence 4.4% vs 10.6% (HR 0.39); DFS 77.5% vs 71.5%.",
    url: doi("10.1016/S0140-6736(09)60484-0"),
  },
  rapido: {
    name: "RAPIDO",
    year: 2021,
    journal: "Lancet Oncol",
    n: "920",
    population:
      "High-risk locally advanced rectal cancer: short-course RT → CAPOX/FOLFOX → TME vs long-course CRT → TME ± adjuvant chemo.",
    outcomes: "3-yr disease-related treatment failure 23.7% vs 30.4% (HR 0.75);",
    url: doi("10.1016/S1470-2045(20)30555-6"),
  },
  prodige23: {
    name: "PRODIGE 23",
    year: 2021,
    journal: "Lancet Oncol",
    n: "461",
    population:
      "cT3–4 rectal cancer: neoadjuvant mFOLFIRINOX → CRT → TME → adjuvant chemo vs CRT → TME → adjuvant chemo.",
    outcomes: "3-yr DFS 76% vs 69% (HR 0.69).",
    url: doi("10.1016/S1470-2045(21)00079-6"),
  },
  prospect: {
    name: "PROSPECT (Alliance N1048)",
    year: 2023,
    journal: "N Engl J Med",
    n: "1,194",
    population:
      "cT2N1, cT3N0–1 rectal cancer eligible for sphincter-sparing surgery: neoadjuvant FOLFOX (selective CRT) vs CRT.",
    outcomes:
      "FOLFOX noninferior: 5-yr DFS 80.8% vs 78.6%; similar OS and local recurrence; only 9% needed CRT.",
    url: doi("10.1056/NEJMoa2303269"),
  },
  opra: {
    name: "OPRA",
    year: 2022,
    journal: "J Clin Oncol",
    n: "324",
    population:
      "Stage II–III rectal cancer: induction chemo → CRT vs CRT → consolidation chemo, then watch-and-wait if clinical complete response.",
    outcomes: "3-yr DFS 76% both arms; TME-free survival 41% (induction) vs 53% (consolidation).",
    url: doi("10.1200/JCO.22.00032"),
  },
  jcog0212: {
    name: "JCOG0212",
    year: 2012,
    journal: "Lancet Oncol",
    n: "701",
    population:
      "Clinical stage II–III low rectal cancer without enlarged lateral nodes: TME ± lateral lymph node dissection.",
    outcomes:
      "LLND added ~100 min and more blood loss; 7% had lateral node metastases. (Later results: noninferiority not confirmed for TME alone, with fewer local recurrences after LLND.)",
    url: doi("10.1016/S1470-2045(12)70158-4"),
  },
  color2: {
    name: "COLOR II",
    year: 2015,
    journal: "N Engl J Med",
    n: "1,044",
    population: "Rectal cancer within 15 cm of the anal verge: laparoscopic vs open resection.",
    outcomes: "3-yr locoregional recurrence 5.0% both; DFS 74.8% vs 70.8%; OS 86.7% vs 83.6%.",
    url: doi("10.1056/NEJMoa1414882"),
  },
  z6051: {
    name: "ACOSOG Z6051",
    year: 2015,
    journal: "JAMA",
    n: "486",
    population:
      "Stage II–III rectal cancer after neoadjuvant therapy: laparoscopic vs open resection.",
    outcomes: "Composite successful resection 81.7% vs 86.9%; noninferiority not shown.",
    url: doi("10.1001/jama.2015.10529"),
  },
  alacart: {
    name: "ALaCaRT",
    year: 2015,
    journal: "JAMA",
    n: "475",
    population: "T1–T3 rectal cancer <15 cm from verge: laparoscopic vs open resection.",
    outcomes: "Successful resection 82% vs 89%; noninferiority not shown.",
    url: doi("10.1001/jama.2015.12009"),
  },
  rolarr: {
    name: "ROLARR",
    year: 2017,
    journal: "JAMA",
    n: "471",
    population: "Rectal cancer: robotic-assisted vs conventional laparoscopic resection.",
    outcomes: "Conversion 8.1% vs 12.2% (NS); CRM+ 5.1% vs 6.3%; no difference in complications.",
    url: doi("10.1001/jama.2017.7219"),
  },

  // ---------- Colorectal liver metastases ----------
  eortc40983: {
    name: "EORTC 40983",
    year: 2013,
    journal: "Lancet Oncol",
    n: "364",
    population:
      "≤4 resectable CRLM: perioperative FOLFOX4 (6 cycles before + 6 after) + surgery vs surgery alone.",
    outcomes:
      "Improved PFS (earlier report); long-term OS not different: 5-yr 51.2% vs 47.8% (HR 0.88, P=0.34).",
    url: doi("10.1016/S1470-2045(13)70447-9"),
  },
  newepoc: {
    name: "New EPOC",
    year: 2014,
    journal: "Lancet Oncol",
    n: "257",
    population:
      "Resectable/suboptimally resectable CRLM, KRAS wild-type: perioperative chemotherapy ± cetuximab.",
    outcomes:
      "PFS worse with cetuximab (14.1 vs 20.5 months, HR 1.48). No cetuximab for resectable CRLM.",
    url: doi("10.1016/S1470-2045(14)70105-6"),
  },
  jcog0603: {
    name: "JCOG0603",
    year: 2021,
    journal: "J Clin Oncol",
    n: "300",
    population: "Liver-only CRLM after hepatectomy: adjuvant mFOLFOX6 vs observation.",
    outcomes: "5-yr DFS 49.8% vs 38.7% (HR 0.67), but OS 71.2% vs 83.1% (not improved).",
    url: doi("10.1200/JCO.21.01032"),
  },
  portier: {
    name: "FFCD ACHBTH AURC 9002 (Portier)",
    year: 2006,
    journal: "J Clin Oncol",
    n: "173",
    population: "Resected CRLM: adjuvant 5-FU/folinic acid vs surgery alone.",
    outcomes: "5-yr DFS 33.5% vs 26.7% (P=0.028); OS trend only (51.1% vs 41.1%, P=0.13).",
    url: doi("10.1200/JCO.2006.06.8353"),
  },
  kemeny: {
    name: "MSKCC adjuvant HAI (Kemeny)",
    year: 1999,
    journal: "N Engl J Med",
    n: "156",
    population:
      "Resected CRLM: hepatic arterial infusion floxuridine + systemic 5-FU vs systemic therapy alone.",
    outcomes: "2-yr OS 86% vs 72% (P=0.03); 2-yr hepatic-recurrence-free survival 90% vs 60%.",
    url: doi("10.1056/NEJM199912303412702"),
  },

  // ---------- Peritoneal ----------
  verwaal: {
    name: "Dutch CRS/HIPEC (Verwaal)",
    year: 2003,
    journal: "J Clin Oncol",
    n: "105",
    population:
      "Colorectal peritoneal carcinomatosis: CRS + HIPEC (MMC) + systemic chemo vs systemic 5-FU/LV ± palliative surgery.",
    outcomes:
      "Median OS 22.3 vs 12.6 months (P=0.032); 8% treatment mortality; best with complete cytoreduction.",
    url: doi("10.1200/JCO.2003.04.187"),
  },
  prodige7: {
    name: "PRODIGE 7",
    year: 2021,
    journal: "Lancet Oncol",
    n: "265",
    population:
      "Colorectal peritoneal metastases (PCI ≤25), complete CRS: + oxaliplatin HIPEC (30 min) vs CRS alone.",
    outcomes:
      "Median OS 41.7 vs 41.2 months (HR 1.00); more late complications with HIPEC. CRS is the key component.",
    url: doi("10.1016/S1470-2045(20)30599-4"),
  },
  colopec: {
    name: "COLOPEC",
    year: 2019,
    journal: "Lancet Gastroenterol Hepatol",
    n: "204",
    population:
      "T4 or perforated colon cancer: adjuvant oxaliplatin HIPEC + systemic chemo vs systemic chemo alone.",
    outcomes: "18-month peritoneal-metastasis-free survival 80.9% vs 76.2% (NS).",
    url: doi("10.1016/S2468-1253(19)30239-0"),
  },
  prophylochip: {
    name: "PROPHYLOCHIP (PRODIGE 15)",
    year: 2020,
    journal: "Lancet Oncol",
    n: "150",
    population:
      "Colorectal cancer at high risk of peritoneal metastases: second-look surgery + oxaliplatin HIPEC vs surveillance.",
    outcomes: "3-yr DFS 44% vs 53% (HR 0.97); 41% grade 3–4 complications. No benefit.",
    url: doi("10.1016/S1470-2045(20)30322-3"),
  },
  yanggastric: {
    name: "Gastric CRS/HIPEC (Yang)",
    year: 2011,
    journal: "Ann Surg Oncol",
    n: "68",
    population: "Gastric cancer with peritoneal carcinomatosis: CRS + HIPEC vs CRS alone.",
    outcomes: "Median OS 11.0 vs 6.5 months (P=0.046) with similar serious adverse events.",
    url: doi("10.1245/s10434-011-1631-5"),
  },

  // ---------- Gastric / esophageal ----------
  int0116: {
    name: "INT-0116 (Macdonald)",
    year: 2001,
    journal: "N Engl J Med",
    n: "556",
    population:
      "Resected gastric/GEJ adenocarcinoma: adjuvant 5-FU chemoradiotherapy vs surgery alone.",
    outcomes:
      "Median OS 36 vs 27 months (HR for death with surgery alone 1.35); mostly D0/D1 dissections.",
    url: doi("10.1056/NEJMoa010187"),
  },
  magic: {
    name: "MAGIC",
    year: 2006,
    journal: "N Engl J Med",
    n: "503",
    population:
      "Resectable gastric, GEJ or lower esophageal adenocarcinoma: perioperative ECF vs surgery alone.",
    outcomes: "5-yr OS 36% vs 23% (HR 0.75); downstaging without added surgical morbidity.",
    url: doi("10.1056/NEJMoa055531"),
  },
  flot4: {
    name: "FLOT4",
    year: 2019,
    journal: "Lancet",
    n: "716",
    population: "Resectable ≥cT2 or N+ gastric/GEJ adenocarcinoma: perioperative FLOT vs ECF/ECX.",
    outcomes: "Median OS 50 vs 35 months (HR 0.77) with similar serious adverse events.",
    url: doi("10.1016/S0140-6736(18)32557-1"),
  },
  critics: {
    name: "CRITICS",
    year: 2018,
    journal: "Lancet Oncol",
    n: "788",
    population:
      "Resectable gastric cancer after preop ECX/EOX and surgery: postop chemotherapy vs chemoradiotherapy.",
    outcomes:
      "Median OS 43 vs 37 months (HR 1.01); postop CRT added nothing after adequate preop chemo.",
    url: doi("10.1016/S1470-2045(18)30132-3"),
  },
  d1d2: {
    name: "Dutch D1D2",
    year: 2010,
    journal: "Lancet Oncol",
    n: "996 eligible (711 curative)",
    population: "Gastric cancer: D1 vs D2 lymphadenectomy.",
    outcomes:
      "15-yr OS 21% vs 29% (P=0.34) but fewer gastric-cancer deaths (48% vs 37%) and local recurrences with D2; higher early morbidity with splenopancreatectomy.",
    url: doi("10.1016/S1470-2045(10)70070-X"),
  },
  class01: {
    name: "CLASS-01",
    year: 2019,
    journal: "JAMA",
    n: "1,056",
    population:
      "Locally advanced (cT2–4a) distal gastric cancer: laparoscopic vs open distal gastrectomy with D2.",
    outcomes: "3-yr DFS 76.5% vs 77.8% (noninferior); OS 83.1% vs 85.2%.",
    url: doi("10.1001/jama.2019.5359"),
  },
  klass01: {
    name: "KLASS-01",
    year: 2019,
    journal: "JAMA Oncol",
    n: "1,416",
    population: "Stage I gastric cancer: laparoscopic vs open distal gastrectomy.",
    outcomes: "5-yr OS 94.2% vs 93.3% (noninferior); cancer-specific survival 97.1% vs 97.2%.",
    url: doi("10.1001/jamaoncol.2018.6727"),
  },
  cross: {
    name: "CROSS",
    year: 2012,
    journal: "N Engl J Med",
    n: "366",
    population:
      "Resectable esophageal/GEJ cancer (75% adenocarcinoma): carboplatin/paclitaxel + 41.4 Gy then surgery vs surgery alone.",
    outcomes: "R0 92% vs 69%; pCR 29%; median OS 49.4 vs 24.0 months.",
    url: doi("10.1056/NEJMoa1112088"),
  },
  neocrtec: {
    name: "NEOCRTEC5010",
    year: 2018,
    journal: "J Clin Oncol",
    n: "451",
    population:
      "Locally advanced thoracic esophageal squamous cell carcinoma: neoadjuvant CRT (vinorelbine/cisplatin, 40 Gy) + surgery vs surgery alone.",
    outcomes: "Median OS 100.1 vs 66.5 months (HR 0.71); DFS 100.1 vs 41.7 months.",
    url: doi("10.1200/JCO.2018.79.1483"),
  },
  esopec: {
    name: "ESOPEC",
    year: 2025,
    journal: "N Engl J Med",
    n: "438",
    population:
      "Resectable esophageal adenocarcinoma: perioperative FLOT vs CROSS chemoradiotherapy.",
    outcomes: "3-yr OS 57.4% vs 50.7% (HR 0.70); PFS 51.6% vs 35.0%.",
    url: doi("10.1056/NEJMoa2409408"),
  },
  cm577: {
    name: "CheckMate 577",
    year: 2021,
    journal: "N Engl J Med",
    n: "794",
    population:
      "Esophageal/GEJ cancer with residual disease after neoadjuvant CRT and R0 resection: adjuvant nivolumab vs placebo.",
    outcomes: "Median DFS 22.4 vs 11.0 months (HR 0.69).",
    url: doi("10.1056/NEJMoa2032125"),
  },
  time: {
    name: "TIME",
    year: 2012,
    journal: "Lancet",
    n: "115",
    population:
      "Resectable esophageal/GEJ cancer: minimally invasive (thoracoscopic) vs open esophagectomy.",
    outcomes: "In-hospital pulmonary infection 12% vs 34% (RR 0.35); similar mortality.",
    url: doi("10.1016/S0140-6736(12)60516-9"),
  },

  // ---------- Pancreas ----------
  espac1: {
    name: "ESPAC-1",
    year: 2004,
    journal: "N Engl J Med",
    n: "289",
    population:
      "Resected pancreatic cancer, 2×2 factorial: chemoradiotherapy and/or 5-FU chemotherapy.",
    outcomes:
      "5-yr OS 21% with chemotherapy vs 8% without; chemoradiotherapy harmful (10% vs 20%).",
    url: doi("10.1056/NEJMoa032295"),
  },
  conko001: {
    name: "CONKO-001",
    year: 2013,
    journal: "JAMA",
    n: "368",
    population: "R0/R1 resected pancreatic cancer: adjuvant gemcitabine vs observation.",
    outcomes: "Median DFS 13.4 vs 6.7 months; 5-yr OS 20.7% vs 10.4% (HR 0.76).",
    url: doi("10.1001/jama.2013.279201"),
  },
  espac4: {
    name: "ESPAC-4",
    year: 2017,
    journal: "Lancet",
    n: "730",
    population: "Resected pancreatic cancer: adjuvant gemcitabine + capecitabine vs gemcitabine.",
    outcomes: "Median OS 28.0 vs 25.5 months (HR 0.82).",
    url: doi("10.1016/S0140-6736(16)32409-6"),
  },
  prodige24: {
    name: "PRODIGE 24 / CCTG PA.6",
    year: 2018,
    journal: "N Engl J Med",
    n: "493",
    population:
      "Resected pancreatic cancer, good performance status: adjuvant mFOLFIRINOX vs gemcitabine.",
    outcomes:
      "Median DFS 21.6 vs 12.8 months; median OS 54.4 vs 35.0 months (HR 0.64); more grade 3–4 toxicity (76% vs 53%).",
    url: doi("10.1056/NEJMoa1809775"),
  },
  preopanc: {
    name: "PREOPANC",
    year: 2022,
    journal: "J Clin Oncol",
    n: "246",
    population:
      "Resectable and borderline resectable pancreatic cancer: neoadjuvant gemcitabine-based CRT vs upfront surgery.",
    outcomes: "OS HR 0.73; 5-yr OS 20.5% vs 6.5%, consistent across resectable and borderline.",
    url: doi("10.1200/JCO.21.02233"),
  },
  a021501: {
    name: "Alliance A021501",
    year: 2022,
    journal: "JAMA Oncol",
    n: "126",
    population: "Borderline resectable pancreatic cancer: preop mFOLFIRINOX vs mFOLFIRINOX + SBRT.",
    outcomes:
      "Median OS 29.8 vs 17.1 months; RT arm closed early for inferior R0 rate. No benefit from adding SBRT.",
    url: doi("10.1001/jamaoncol.2022.2319"),
  },
  s1505: {
    name: "SWOG S1505",
    year: 2021,
    journal: "JAMA Oncol",
    n: "147 (102 eligible)",
    population:
      "Resectable PDAC: perioperative mFOLFIRINOX vs gemcitabine/nab-paclitaxel (phase 2).",
    outcomes: "2-yr OS 47% vs 48%; median OS 23.2 vs 23.6 months; neither beat the 40% benchmark.",
    url: doi("10.1001/jamaoncol.2020.7328"),
  },
  norpact1: {
    name: "NORPACT-1",
    year: 2024,
    journal: "Lancet Gastroenterol Hepatol",
    n: "140",
    population:
      "Resectable pancreatic head cancer: 4 cycles neoadjuvant FOLFIRINOX vs upfront surgery (phase 2).",
    outcomes:
      "18-month survival 60% vs 73% (ITT); median OS 25.1 vs 38.5 months. No benefit from neoadjuvant FOLFIRINOX.",
    url: doi("10.1016/S2468-1253(23)00405-3"),
  },
  yeo: {
    name: "Johns Hopkins extended lymphadenectomy (Yeo)",
    year: 2002,
    journal: "Ann Surg",
    n: "294",
    population:
      "Periampullary adenocarcinoma: standard pylorus-preserving PD vs PD + distal gastrectomy + extended retroperitoneal lymphadenectomy.",
    outcomes:
      "No survival difference; more delayed gastric emptying and pancreatic fistula, longer stay with extended resection.",
    url: doi("10.1097/00000658-200209000-00012"),
  },
  leopard: {
    name: "LEOPARD",
    year: 2019,
    journal: "Ann Surg",
    n: "108",
    population: "Left-sided pancreatic tumors: minimally invasive vs open distal pancreatectomy.",
    outcomes:
      "Functional recovery 4 vs 6 days; less blood loss and delayed gastric emptying; similar major complications.",
    url: doi("10.1097/SLA.0000000000002979"),
  },
  diploma: {
    name: "DIPLOMA",
    year: 2023,
    journal: "Lancet Reg Health Eur",
    n: "258",
    population:
      "Resectable pancreatic body/tail cancer: minimally invasive vs open distal pancreatectomy.",
    outcomes: "R0 73% vs 69% (noninferior); similar node yield, recurrence and OS (HR 0.99).",
    url: doi("10.1016/j.lanepe.2023.100673"),
  },

  // ---------- Neuroendocrine ----------
  clarinet: {
    name: "CLARINET",
    year: 2014,
    journal: "N Engl J Med",
    n: "204",
    population:
      "Advanced nonfunctioning G1–2 enteropancreatic NET (Ki-67 <10%): lanreotide vs placebo.",
    outcomes: "24-month PFS 65.1% vs 33.0% (HR 0.47); no OS or quality-of-life difference.",
    url: doi("10.1056/NEJMoa1316158"),
  },
  promid: {
    name: "PROMID",
    year: 2009,
    journal: "J Clin Oncol",
    n: "85",
    population:
      "Treatment-naive metastatic well-differentiated midgut NET: octreotide LAR vs placebo.",
    outcomes:
      "Time to progression 14.3 vs 6 months (HR 0.34); greatest effect with low liver burden and resected primary.",
    url: doi("10.1200/JCO.2009.22.8510"),
  },
  netter1: {
    name: "NETTER-1",
    year: 2017,
    journal: "N Engl J Med",
    n: "229",
    population:
      "Progressive SSTR-positive metastatic midgut NET: ¹⁷⁷Lu-Dotatate + octreotide vs high-dose octreotide.",
    outcomes: "20-month PFS 65.2% vs 10.8%; response 18% vs 3%.",
    url: doi("10.1056/NEJMoa1607427"),
  },
  radiant3: {
    name: "RADIANT-3",
    year: 2011,
    journal: "N Engl J Med",
    n: "410",
    population: "Advanced progressive pancreatic NET: everolimus vs placebo.",
    outcomes: "Median PFS 11.0 vs 4.6 months (HR 0.35).",
    url: doi("10.1056/NEJMoa1009290"),
  },
  sunitinib: {
    name: "Sunitinib in pNET (Raymond)",
    year: 2011,
    journal: "N Engl J Med",
    n: "171",
    population: "Advanced progressive well-differentiated pancreatic NET: sunitinib vs placebo.",
    outcomes: "Median PFS 11.4 vs 5.5 months (HR 0.42); stopped early for benefit.",
    url: doi("10.1056/NEJMoa1003825"),
  },
  e2211: {
    name: "ECOG-ACRIN E2211",
    year: 2023,
    journal: "J Clin Oncol",
    n: "144",
    population: "Advanced pancreatic NET: temozolomide vs capecitabine + temozolomide (CAPTEM).",
    outcomes: "Median PFS 22.7 vs 14.4 months (HR 0.58); OS 58.7 vs 53.8 months (NS).",
    url: doi("10.1200/JCO.22.01013"),
  },

  // ---------- Liver / biliary ----------
  milanhcc: {
    name: "Milan criteria (Mazzaferro)",
    year: 1996,
    journal: "N Engl J Med",
    n: "48",
    population:
      "Cirrhosis with small HCC (single ≤5 cm or ≤3 nodules ≤3 cm) undergoing liver transplant.",
    outcomes: "4-yr OS 75% and RFS 83%; 85% and 92% within criteria vs 50% and 59% beyond.",
    url: doi("10.1056/NEJM199603143341104"),
  },
  chenrfa: {
    name: "Ablation vs resection for small HCC (Chen)",
    year: 2006,
    journal: "Ann Surg",
    n: "180",
    population: "Solitary HCC ≤5 cm: percutaneous local ablation vs partial hepatectomy.",
    outcomes:
      "4-yr OS 67.9% vs 64.0% and DFS 46.4% vs 51.6% (NS); fewer complications with ablation.",
    url: doi("10.1097/01.sla.0000201480.65519.b8"),
  },
  storm: {
    name: "STORM",
    year: 2015,
    journal: "Lancet Oncol",
    n: "1,114",
    population: "HCC after resection or ablation: adjuvant sorafenib vs placebo.",
    outcomes: "No improvement in recurrence-free survival (HR 0.94); more toxicity.",
    url: doi("10.1016/S1470-2045(15)00198-9"),
  },
  imbrave050: {
    name: "IMbrave050",
    year: 2023,
    journal: "Lancet",
    n: "668",
    population:
      "High-risk HCC after resection or ablation: atezolizumab + bevacizumab vs active surveillance.",
    outcomes: "Improved RFS at interim analysis (HR 0.72); grade 3–4 AEs 41% vs 13%.",
    url: doi("10.1016/S0140-6736(23)01796-8"),
  },
  bilcap: {
    name: "BILCAP",
    year: 2019,
    journal: "Lancet Oncol",
    n: "447",
    population:
      "Resected biliary tract cancer (cholangiocarcinoma, gallbladder): adjuvant capecitabine vs observation.",
    outcomes:
      "Median OS 51.1 vs 36.4 months (ITT HR 0.81, P=0.097; adjusted HR 0.71). Capecitabine became adjuvant standard.",
    url: doi("10.1016/S1470-2045(18)30915-X"),
  },
  prodige12: {
    name: "PRODIGE 12",
    year: 2019,
    journal: "J Clin Oncol",
    n: "196",
    population: "Resected biliary tract cancer: adjuvant GEMOX vs surveillance.",
    outcomes: "No RFS (30.4 vs 18.5 months, HR 0.88) or OS benefit; more toxicity.",
    url: doi("10.1200/JCO.18.00050"),
  },
  s0809: {
    name: "SWOG S0809",
    year: 2015,
    journal: "J Clin Oncol",
    n: "79",
    population:
      "Resected extrahepatic cholangiocarcinoma or gallbladder cancer (pT2–4, N+ or R1): gemcitabine/capecitabine → capecitabine-RT (phase II).",
    outcomes: "2-yr OS 65% (67% R0, 60% R1); median OS 35 months. Supports adjuvant CRT for R1/N+.",
    url: doi("10.1200/JCO.2014.60.2219"),
  },
  abc02: {
    name: "ABC-02",
    year: 2010,
    journal: "N Engl J Med",
    n: "410",
    population: "Advanced biliary tract cancer: gemcitabine + cisplatin vs gemcitabine.",
    outcomes: "Median OS 11.7 vs 8.1 months (HR 0.64).",
    url: doi("10.1056/NEJMoa0908721"),
  },
  topaz1: {
    name: "TOPAZ-1",
    year: 2022,
    journal: "NEJM Evid",
    n: "685",
    population: "Advanced biliary tract cancer: gemcitabine/cisplatin ± durvalumab.",
    outcomes: "OS HR 0.80; 24-month OS 24.9% vs 10.4%.",
    url: doi("10.1056/EVIDoa2200015"),
  },
  mayo: {
    name: "Mayo transplant protocol (Rea)",
    year: 2005,
    journal: "Ann Surg",
    n: "125 (71 transplant protocol, 54 explored for resection)",
    population:
      "Hilar cholangiocarcinoma: neoadjuvant chemoradiation + liver transplant vs resection.",
    outcomes:
      "5-yr survival 82% after transplant vs 21% after resection; fewer recurrences (13% vs 27%).",
    url: doi("10.1097/01.sla.0000179678.13285.fa"),
  },

  // ---------- Thyroid nodules & low-risk thyroid cancer ----------
  bethesda2023: {
    name: "Bethesda System, 3rd ed.",
    year: 2023,
    journal: "Thyroid",
    n: "Consensus reporting system",
    population: "Thyroid FNA cytology reporting (adult and pediatric).",
    outcomes:
      "Six categories with one name each (nondiagnostic, benign, AUS, follicular neoplasm, suspicious, malignant), each with an average and expected range of malignancy risk; AUS simplified to 2 subgroups; new chapter on molecular testing.",
    url: doi("10.1089/thy.2023.0141"),
  },
  afirmagec: {
    name: "Afirma GEC validation (Alexander)",
    year: 2012,
    journal: "N Engl J Med",
    n: "3,789 patients; 265 indeterminate nodules analysed",
    population:
      "Cytologically indeterminate thyroid nodules ≥1 cm: 167-gene expression classifier vs blinded surgical histopathology.",
    outcomes:
      "Sensitivity 92%, specificity 52%; NPV 95% (AUS/FLUS), 94% (FN/SFN), 85% (suspicious).",
    url: doi("10.1056/NEJMoa1203208"),
  },
  afirmagsc: {
    name: "Afirma GSC validation (Patel)",
    year: 2018,
    journal: "JAMA Surg",
    n: "183 patients (191 Bethesda III–IV samples)",
    population:
      "Bethesda III–IV nodules: RNA-sequencing genomic sequencing classifier vs blinded histopathology.",
    outcomes:
      "Sensitivity 91%, specificity 68%; NPV 96%, PPV 47% at 24% cancer prevalence; 36% higher specificity than the GEC.",
    url: doi("10.1001/jamasurg.2018.1153"),
  },
  thyroseq3: {
    name: "ThyroSeq v3 validation (Steward)",
    year: 2019,
    journal: "JAMA Oncol",
    n: "782 patients enrolled; 286 indeterminate nodules",
    population:
      "Prospective blinded multicenter study of Bethesda III–V nodules tested with ThyroSeq v3.",
    outcomes:
      "Bethesda III–IV: sensitivity 94%, specificity 82%, NPV 97%, PPV 66%; could avoid diagnostic surgery in up to 61% of indeterminate nodules.",
    url: doi("10.1001/jamaoncol.2018.4616"),
  },
  bilimoria: {
    name: "NCDB extent of surgery (Bilimoria)",
    year: 2007,
    journal: "Ann Surg",
    n: "52,173",
    population: "Papillary thyroid cancer 1985–1998 (NCDB): total thyroidectomy vs lobectomy.",
    outcomes:
      "No difference for PTC <1 cm; for ≥1 cm, lobectomy had higher recurrence and death. Basis for the 2009 ATA total-thyroidectomy recommendation.",
    url: doi("10.1097/SLA.0b013e31814697d9"),
  },
  adam: {
    name: "NCDB extent of surgery (Adam)",
    year: 2014,
    journal: "Ann Surg",
    n: "61,775",
    population:
      "PTC 1–4 cm, 1998–2006 (NCDB), adjusted for extrathyroidal extension, multifocality and margins.",
    outcomes:
      "No survival difference, total thyroidectomy vs lobectomy (HR 0.96); same for 1–2 cm and 2.1–4 cm. Led the 2015 ATA guideline to accept lobectomy for low-risk DTC.",
    url: doi("10.1097/SLA.0000000000000925"),
  },
  ito2003: {
    name: "Kuma active surveillance (Ito)",
    year: 2003,
    journal: "Thyroid",
    n: "732 (162 observed)",
    population:
      "Papillary microcarcinoma ≤10 mm: observation vs immediate surgery (patient choice).",
    outcomes:
      ">70% of observed tumors stable or smaller; 10.2% enlarged and 1.2% developed lateral nodes.",
    url: doi("10.1089/105072503321669875"),
  },
  ito2010: {
    name: "Kuma active surveillance update (Ito)",
    year: 2010,
    journal: "World J Surg",
    n: "1,395 (340 observed)",
    population:
      "Papillary microcarcinoma without unfavorable features: observation vs immediate surgery.",
    outcomes:
      "Growth ≥3 mm in 6.4% at 5 yrs and 15.9% at 10 yrs; new nodal disease 1.4% and 3.4%; no recurrence after delayed surgery.",
    url: doi("10.1007/s00268-009-0303-0"),
  },

  // ---------- Adrenal ----------
  ese2023: {
    name: "ESE/ENSAT adrenal incidentaloma guideline",
    year: 2023,
    journal: "Eur J Endocrinol",
    n: "GRADE guideline with systematic reviews",
    population: "Adults with an incidentally found adrenal mass.",
    outcomes:
      "Homogeneous lesion ≤10 HU on non-contrast CT is benign, no further imaging; surgery usual only for >4 cm inhomogeneous or >20 HU lesions; full hormonal work-up for every patient.",
    url: doi("10.1093/ejendo/lvad066"),
  },

  // ---------- IPMN ----------
  fukuoka2017: {
    name: "Fukuoka guidelines (revised)",
    year: 2017,
    journal: "Pancreatology",
    n: "International consensus",
    population: "Branch-duct and main-duct IPMN.",
    outcomes:
      "Minor revision of the 2012 guidelines: high-risk stigmata and worrisome features for invasive cancer/high-grade dysplasia, surveillance intervals and postoperative follow-up.",
    url: doi("10.1016/j.pan.2017.07.007"),
  },
  kyoto2024: {
    name: "Kyoto guidelines",
    year: 2024,
    journal: "Pancreatology",
    n: "Evidence-based international guideline",
    population: "IPMN of the pancreas.",
    outcomes:
      "Revised high-risk stigmata/worrisome features (adds EUS and cytology), new management algorithm; small unchanged BD-IPMN after 5 years: stop surveillance or continue for concomitant PDAC.",
    url: doi("10.1016/j.pan.2023.12.009"),
  },

  // ---------- Thyroid ----------
  hilo: {
    name: "HiLo",
    year: 2012,
    journal: "N Engl J Med",
    n: "438",
    population:
      "Low-risk differentiated thyroid cancer after total thyroidectomy: low (1.1 GBq) vs high (3.7 GBq) RAI, thyrotropin alfa vs withdrawal.",
    outcomes:
      "Ablation success ~85–89% in all arms (noninferior); fewer adverse events and admissions with low dose.",
    url: doi("10.1056/NEJMoa1109589"),
  },
  estimabl: {
    name: "ESTIMABL",
    year: 2012,
    journal: "N Engl J Med",
    n: "752",
    population: "Low-risk thyroid cancer: low vs high RAI dose, thyrotropin alfa vs withdrawal.",
    outcomes: "Complete ablation 92%, equivalent across doses and preparation methods.",
    url: doi("10.1056/NEJMoa1108586"),
  },
  estimabl2: {
    name: "ESTIMABL2",
    year: 2022,
    journal: "N Engl J Med",
    n: "776 (730 evaluable at 3 years)",
    population:
      "Low-risk differentiated thyroid cancer after total thyroidectomy: RAI ablation vs no RAI.",
    outcomes:
      "3-yr event-free 95.6% (no RAI) vs 95.9% (RAI), noninferior. RAI can be omitted in low-risk disease.",
    url: doi("10.1056/NEJMoa2111953"),
  },
};

type Group = { label: string; ids: string[] };
type Topic = { key: string; match: RegExp; exclude?: RegExp; groups: Group[] };

/** Condition title/tags → trials. First matching topics win; a condition can match more than one. */
export const TOPICS: Topic[] = [
  {
    key: "dcis",
    match: /\bDCIS\b|ductal carcinoma in situ/i,
    groups: [{ label: "DCIS", ids: ["b17b24", "rtog9804"] }],
  },
  {
    key: "breast-cancer",
    match:
      /breast (cancer|carcinoma|malignan)|invasive (ductal|lobular)|\bIDC\b|\bILC\b|triple.negative|\bTNBC\b|\bHER2\b/i,
    groups: [
      { label: "Breast surgery", ids: ["b04", "b06", "milan1"] },
      {
        label: "Axilla",
        ids: ["b32", "z0011", "ibcsg2301", "amaros", "z1071", "sentina", "sound", "insema"],
      },
      { label: "Radiation", ids: ["calgb9343", "prime2", "ma20", "fastforward"] },
      { label: "Neoadjuvant & systemic", ids: ["b18", "createx", "katherine", "kn522"] },
      { label: "Genomic assays", ids: ["tailorx", "rxponder", "mindact"] },
    ],
  },
  {
    key: "melanoma",
    match: /melanoma/i,
    groups: [
      { label: "Margins", ids: ["who", "intergroup", "ukmsg"] },
      { label: "Lymph nodes", ids: ["mslt1", "mslt2", "decog"] },
      { label: "Neoadjuvant", ids: ["s1801", "nadina"] },
      { label: "Adjuvant", ids: ["cm238", "kn054", "combiad"] },
    ],
  },
  {
    key: "rps",
    match: /retroperitoneal sarcoma|\bRPS\b|liposarcoma|^sarcoma\b/i,
    groups: [{ label: "Retroperitoneal", ids: ["strass"] }],
  },
  {
    key: "extremity-sarcoma",
    match: /sarcoma/i,
    exclude: /retroperitoneal|\bRPS\b|kaposi/i,
    groups: [{ label: "Extremity / trunk", ids: ["rosenberg", "yang", "sr2"] }],
  },
  {
    key: "gist",
    match: /\bGIST\b|gastrointestinal stromal/i,
    groups: [{ label: "Adjuvant imatinib", ids: ["z9001", "ssg18"] }],
  },
  {
    key: "colon",
    match: /\bcolon\b|colonic|colorectal (cancer|adeno|carcinoma)/i,
    exclude: /metast|polyp|volvulus|diverticul|colitis/i,
    groups: [
      { label: "Adjuvant & neoadjuvant", ids: ["int0035", "mosaic", "idea", "foxtrot"] },
      { label: "Minimally invasive", ids: ["cost", "color", "clasicc"] },
    ],
  },
  {
    key: "rectal",
    match: /rect(al|um)/i,
    exclude: /prolapse|metast/i,
    groups: [
      {
        label: "Radiation & TNT",
        ids: ["dutchtme", "cao", "cr07", "rapido", "prodige23", "prospect", "opra"],
      },
      { label: "Lateral nodes", ids: ["jcog0212"] },
      { label: "Minimally invasive", ids: ["color2", "z6051", "alacart", "rolarr"] },
    ],
  },
  {
    key: "crlm",
    match:
      /\bCRLM\b|(colorectal|colon|rectal|CRC).*(liver|hepatic) metast|liver metast.*(colorectal|colon|rectal)/i,
    groups: [
      {
        label: "Perioperative therapy",
        ids: ["eortc40983", "newepoc", "jcog0603", "portier", "kemeny"],
      },
    ],
  },
  {
    key: "peritoneal",
    match: /(?<!retro)peritone|HIPEC|carcinomatosis|pseudomyxoma|\bPMP\b/i,
    groups: [
      { label: "Colorectal", ids: ["verwaal", "prodige7", "colopec", "prophylochip"] },
      { label: "Gastric", ids: ["yanggastric"] },
    ],
  },
  {
    key: "gastric",
    match:
      /gastric (cancer|adeno|carcinoma|malignan)|stomach cancer|\bGEJ\b|gastro.?esophageal junction/i,
    groups: [
      { label: "Perioperative therapy", ids: ["int0116", "magic", "flot4", "critics"] },
      { label: "Surgery", ids: ["d1d2", "class01", "klass01"] },
    ],
  },
  {
    key: "esophageal",
    match:
      /(esophag|oesophag)\w*\s*(cancer|carcinoma|adeno|squamous|malignan)|\bGEJ\b|gastro.?esophageal junction/i,
    groups: [
      { label: "Neoadjuvant & adjuvant", ids: ["cross", "neocrtec", "esopec", "cm577"] },
      { label: "Surgery", ids: ["time"] },
    ],
  },
  {
    key: "pdac",
    match:
      /pancrea\w*\s*(ductal|adeno|cancer|carcinoma|head mass|mass)|\bPDAC\b|periampullary|ampullary/i,
    exclude: /neuroendocrine|\bNET\b|IPMN|cyst/i,
    groups: [
      { label: "Adjuvant", ids: ["espac1", "conko001", "espac4", "prodige24"] },
      { label: "Neoadjuvant", ids: ["preopanc", "a021501", "s1505", "norpact1"] },
      { label: "Surgery", ids: ["yeo", "leopard", "diploma"] },
    ],
  },
  {
    key: "pnet",
    match:
      /pancrea\w*\s*neuroendocrine|\bp(an)?NETs?\b|insulinoma|gastrinoma|glucagonoma|\bNETs?\b.*\bpancrea/i,
    groups: [{ label: "Systemic therapy", ids: ["clarinet", "radiant3", "sunitinib", "e2211"] }],
  },
  {
    key: "midgut-net",
    match: /neuroendocrine|carcinoid|\bSB-?NETs?\b|\bNETs?\b/i,
    exclude: /pancrea|\bp(an)?NET/i,
    groups: [{ label: "Systemic therapy", ids: ["promid", "clarinet", "netter1"] }],
  },
  {
    key: "hcc",
    match: /hepatocellular|\bHCC\b/i,
    groups: [
      { label: "Transplant & resection", ids: ["milanhcc", "chenrfa"] },
      { label: "Adjuvant", ids: ["storm", "imbrave050"] },
    ],
  },
  {
    key: "biliary",
    match:
      /cholangio|biliary (tract )?(cancer|carcinoma|malignan)|bile duct (cancer|carcinoma)|klatskin|gall ?bladder (cancer|carcinoma|adeno|malignan)/i,
    groups: [
      { label: "Adjuvant", ids: ["bilcap", "prodige12", "s0809"] },
      { label: "Advanced disease", ids: ["abc02", "topaz1"] },
    ],
  },
  {
    key: "hilar",
    match: /hilar|klatskin|perihilar/i,
    groups: [{ label: "Transplant", ids: ["mayo"] }],
  },
  {
    key: "thyroid-cancer",
    match:
      /thyroid (cancer|carcinoma|malignan)|papillary (thyroid )?(cancer|carcinoma)|follicular (thyroid )?(cancer|carcinoma)|\bDTC\b|\bPTC\b/i,
    exclude: /medullary|anaplastic/i,
    groups: [
      { label: "Extent of surgery", ids: ["bilimoria", "adam"] },
      { label: "Active surveillance", ids: ["ito2003", "ito2010"] },
      { label: "Radioactive iodine", ids: ["hilo", "estimabl", "estimabl2"] },
    ],
  },
  {
    key: "thyroid-nodule",
    match: /thyroid nodule|indeterminate (thyroid|cytology)|bethesda/i,
    groups: [
      {
        label: "Cytology & molecular testing",
        ids: ["bethesda2023", "afirmagec", "afirmagsc", "thyroseq3"],
      },
    ],
  },
  {
    key: "adrenal-incidentaloma",
    match: /adrenal (nodule|incidentaloma|mass|adenoma)|incidentaloma/i,
    groups: [{ label: "Guidelines", ids: ["ese2023"] }],
  },
  {
    key: "ipmn",
    match: /\bIPMN\b|intraductal papillary mucinous|pancreatic cyst/i,
    groups: [{ label: "Guidelines", ids: ["fukuoka2017", "kyoto2024"] }],
  },
];

/** Landmark trials for a condition, grouped and de-duplicated, sorted by year within each group. */
export function landmarksFor(
  title: string,
  tags: string[] = [],
  subdivision?: string,
): { label: string; trials: (Landmark & { id: string })[] }[] {
  // Subdivision name adds context, e.g. a condition titled "NET" under Pancreas.
  const text = [title, ...tags, subdivision ?? ""].join(" ");
  const seen = new Set<string>();
  const out: { label: string; trials: (Landmark & { id: string })[] }[] = [];
  for (const t of TOPICS) {
    if (!t.match.test(text) || t.exclude?.test(text)) continue;
    for (const g of t.groups) {
      const trials: (Landmark & { id: string })[] = [];
      for (const id of g.ids) {
        const l = LANDMARKS[id];
        if (!l || seen.has(id)) continue;
        seen.add(id);
        trials.push({ id, ...l });
      }
      trials.sort((a, b) => a.year - b.year);
      if (trials.length) out.push({ label: g.label, trials });
    }
  }
  return out;
}
