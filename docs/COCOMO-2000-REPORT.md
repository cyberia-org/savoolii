# COCOMO II.2000 & COCOMO 81 Engineering Report — `savoolii` (`@savoolii`)

- **Repository:** https://github.com/cyberia-org/savoolii
- **Web Report (GitHub Pages):** https://cyberia-org.github.io/savoolii/cocomo.html
- **Reference:** [YouTube `@savoolii`](https://youtube.com/@savoolii?si=s37j_c0xAWDcTLxB)
- **Model:** COCOMO II.2000 Post-Architecture (Nominal, Classical Calibrated, AI-Tools Calibrated) & Basic COCOMO 81
- **Exchange Rate:** `85 INR = 1 USD` (loaded annual rate `$11,257.20/PM`, `152 hrs/PM`)
- **Excluded From SLOC:** `.git/`, `target/`, `pkg/`, `Cargo.lock`, `docs/COCOMO-2000-REPORT.md`, `web/cocomo.html`, binary assets (`web/assets/avatar.jpg`)

---

## 1. Source Lines of Code (SLOC) Breakdown

| Component / Language | Files | Total Lines | Blank | Comments | SLOC |
| :--- | ---: | ---: | ---: | ---: | ---: |
| Web Frontend (`web/`) | 3 | 888 | 108 | 1 | **779** |
| Rust (`crates/*`) | 4 | 317 | 29 | 8 | **280** |
| Manifests, CI & Scripts | 3 | 66 | 6 | 0 | **60** |
| Markdown Docs (`README.md`) | 1 | 24 | 7 | 0 | **17** |
| Other Config (`.gitignore`, `LICENSE`) | 2 | 23 | 4 | 0 | **19** |
| **Code, Configs & Build Subtotal** | **10** | — | — | — | **1,119** |
| **All Tracked Text Total** | **13** | — | — | — | **1,155** |

---

## 2. COCOMO II.2000 & COCOMO 81 Estimates (USD & INR)

### A. Code, Configs & Build Only ($K = 1.119$)

| Model | $K$ | Effort $E$ (PM) | Hours (@152h) | Schedule $T$ (mo) | Team $P$ | Est. Cost (USD) | Est. Cost (INR) |
| :--- | ---: | ---: | ---: | ---: | ---: | ---: | ---: |
| Basic COCOMO 81 — Organic | 1.119 | 2.70 | 410.5 | 3.65 | 0.74 | **$30,403** | **25,84,236** |
| Basic COCOMO 81 — Semi-Detached | 1.119 | 3.40 | 517.2 | 3.84 | 0.89 | **$38,304** | **32,55,819** |
| COCOMO II.2000 — Nominal | 1.119 | 3.33 | 505.7 | 5.38 | 0.62 | **$37,452** | **31,83,428** |
| COCOMO II.2000 — Classical Calibrated | 1.119 | 1.53 | 232.7 | 4.18 | 0.37 | **$17,237** | **14,65,155** |
| COCOMO II.2000 — AI-Tools Calibrated | 1.119 | 0.67 | 102.3 | 3.27 | 0.21 | **$7,580** | **6,44,293** |

### B. All Tracked Text ($K = 1.155$)

| Model | $K$ | Effort $E$ (PM) | Hours (@152h) | Schedule $T$ (mo) | Team $P$ | Est. Cost (USD) | Est. Cost (INR) |
| :--- | ---: | ---: | ---: | ---: | ---: | ---: | ---: |
| Basic COCOMO 81 — Organic | 1.155 | 2.79 | 424.4 | 3.69 | 0.76 | **$31,431** | **26,71,601** |
| Basic COCOMO 81 — Semi-Detached | 1.155 | 3.53 | 535.9 | 3.89 | 0.91 | **$39,687** | **33,73,358** |
| COCOMO II.2000 — Nominal | 1.155 | 3.44 | 523.6 | 5.44 | 0.63 | **$38,779** | **32,96,234** |
| COCOMO II.2000 — Classical Calibrated | 1.155 | 1.58 | 240.4 | 4.22 | 0.38 | **$17,806** | **15,13,518** |
| COCOMO II.2000 — AI-Tools Calibrated | 1.155 | 0.69 | 105.5 | 3.30 | 0.21 | **$7,814** | **6,64,226** |

---

## 3. Executive Summary

| Key Metric | Code & Configs Only | All Tracked Text |
| :--- | ---: | ---: |
| **Codebase Size** | **1,119 SLOC** (`10` files) | **1,155 SLOC** (`13` files) |
| **COCOMO II.2000 — Nominal** | **3.33 PM** · 5.38 mo · **$37,452** (`31,83,428 INR`) | 3.44 PM · 5.44 mo · **$38,779** (`32,96,234 INR`) |
| **COCOMO II.2000 — Classical Calibrated** | **1.53 PM** · 4.18 mo · **$17,237** (`14,65,155 INR`) | 1.58 PM · 4.22 mo · **$17,806** (`15,13,518 INR`) |
| **COCOMO II.2000 — AI-Tools Calibrated** | **0.67 PM** · 3.27 mo · **$7,580** (`6,44,293 INR`) | 0.69 PM · 3.30 mo · **$7,814** (`6,64,226 INR`) |

---

## 4. Methodology & Calibration Equations

Post-Architecture equations (Boehm et al., 2000): `E = 2.94 · K^E_exp · EAF`, `T = 3.67 · E^F`, `P = E / T`, `Cost_USD = E · $11,257.20`, `Cost_INR = Cost_USD × 85`.

- **Nominal:** `ΣSF = 18.97`, `E_exp = 1.0997`, `F = 0.31794`, `EAF = 1.000000`
- **Classical Calibrated:** `ΣSF = 11.56`, `E_exp = 1.0256`, `F = 0.30312`, `EAF = 0.464095`
- **AI-Tools Calibrated:** `ΣSF = 5.22`, `E_exp = 0.9622`, `F = 0.29044`, `EAF = 0.205543` (`TOOL = Very High`)

---

## 5. AI Tools (Pro LLM) & 2-Laptop Depreciation Cost Analysis (USD & INR)

| Cost Scenario | LLM Share (USD / INR) | HW Depr. (USD / INR) | Total Direct (USD) | Total Direct (INR) | vs. Classical | vs. AI-Tools | Direct Savings |
| :--- | ---: | ---: | ---: | ---: | ---: | ---: | ---: |
| 1-Month Actual Sprint (3.8% pro-rata HW) | $13 / 1,131 | $1 / 84 | **$14** | **1,214** | **1,207x** | **531x** | 99.81% |
| COCOMO II.2000 AI-Tools (3.27 mo, full 2 laptops) | $13 / 1,131 | $85 / 7,267 | **$99** | **8,398** | **174x** | **77x** | 98.70% |
| COCOMO II.2000 Classical (4.18 mo, full 2 laptops) | $13 / 1,131 | $109 / 9,289 | **$123** | **10,420** | **141x** | **62x** | 98.38% |
| Full 100% CapEx Upper Bound (3.8% of $941 / 80,000 INR) | $13 / 1,131 | $35 / 3,015 | **$49** | **4,146** | **353x** | **155x** | 99.36% |

<!-- BEGIN_BRAIN_DATA_ADDENDUM -->

---

## Antigravity Brain Data & AI Session Telemetry (`COCOMO II.2000 AI-Tools Calibrated Addendum`)

> Measured from `/home/userland/.gemini/antigravity-cli/brain` across **2** attributed AI session(s) and enriched via `gh` for `cyberia-org/savoolii`.

| Metric | Value |
| :--- | ---: |
| **GitHub Repository (`gh`)** | [`cyberia-org/savoolii`](https://github.com/cyberia-org/savoolii) (Public, `159 KB` on GitHub) |
| **Primary Language (`gh`)** | `HTML` |
| **Attributed AI Sessions** | **2** |
| **Deduplicated Brain Data** | **1.84 MB** (`1,881.1 KB`) |
| **Raw Brain On-Disk Footprint** | 2.37 MB (`2,424.3 KB`) |
| **Estimated AI Tokens (`chars / 4`)** | **32,300** tokens |
| **Recorded Tool Calls** | 0 |
| **Brain Density (`KB / Code SLOC`)** | `1.65 KB/SLOC` (`28.4 tokens/SLOC`) |
| **Brain-to-GitHub Repo Size Ratio** | `11.83x` |
| **COCOMO II.2000 AI-Tools Calibrated Cost** | **$7,704** (`6,54,816 INR`, `0.68 PM`) |
| **Brain-Weighted Pro LLM Allocation (2.16% share)** | **$8** (`648 INR`) |

### Brain Data Category Breakdown (Deduplicated)

| Brain Category | Size (KB) | Size (MB) | Share |
| :--- | ---: | ---: | ---: |
| Transcripts (`transcript_full.jsonl`) | 276.2 KB | 0.27 MB | 14.7% |
| Steps, Tasks & Messages | 128.5 KB | 0.13 MB | 6.8% |
| Scratch Scripts (`scratch/`) | 218.7 KB | 0.21 MB | 11.6% |
| Artifacts & Media (`.md`, `.png`, `.jpg`) | 1,257.7 KB | 1.23 MB | 66.9% |

<!-- END_BRAIN_DATA_ADDENDUM -->
