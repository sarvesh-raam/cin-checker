# CIN and LLPIN format: research notes

Research for the CIN / LLPIN checker, done on 24 December 2026. This file has no code. It is the input for writing the validation rules.

**Terms used below**

- **MCA**: Ministry of Corporate Affairs, the government body that registers companies and LLPs.
- **ROC**: Registrar of Companies, MCA's regional offices. The ROC issues the CIN.
- **NIC**: National Industrial Classification, India's list of industry codes.
- **LLP**: limited liability partnership.

## How to read this

Every claim has one of these tags:

- **[confirmed]**: two or more independent sources agree, or real CINs show it.
- **[conflict]**: sources disagree. Both sides are shown.
- **[unverified]**: only one source, or my own inference from examples. Don't build a hard rule on it without checking first.

About the sources:

- **MCA does not publish a page explaining the CIN format, as far as I could find.** MCA forms use CIN, LLPIN and FLLPIN as identifiers without defining their structure (for example the [INC-6 instruction kit][mca-inc6] and the [LLP Form 8 kit][mca-llp8]). Also, mca.gov.in and pib.gov.in refuse automated page fetches (HTTP 403). Every MCA document cited here is marked "read" or "seen in search results only".
- So the format details come from two places: secondary guides (FalconEbiz, IndiaFilings, Razorpay and others), and **real CINs** found on company-data sites (Zauba Corp, Tofler, Credhive and others) and in listed-company filings. Real CINs are the strongest evidence that a code is actually issued, but data sites can show outdated records.

---

## 1. CIN structure

A CIN is 21 characters in six parts, with no separators. [confirmed] ([Wikipedia][wiki], [FalconEbiz][fe], [IndiaFilings][indiafilings])

| Positions | Length | Part | What is allowed | In `L17110MH1973PLC019786` |
|---|---|---|---|---|
| 1 | 1 | Listing status | `L` or `U` | `L` = listed |
| 2–6 | 5 | Industry code (NIC) | 5 digits | `17110` |
| 7–8 | 2 | State / ROC code | 2 letters from the list in section 2 | `MH` = Maharashtra |
| 9–12 | 4 | Year of incorporation | 4 digits | `1973` |
| 13–15 | 3 | Company type | 3 letters from the list in section 4 | `PLC` = public limited company |
| 16–21 | 6 | Registration number | 6 digits | `019786` |

The example is Reliance Industries' CIN, as printed in its [2025-26 annual report][ril].

None of the sources mention a check digit, and the six parts use up all 21 characters. So there is nothing like a checksum to verify. [unverified: based on the lack of any mention]

### 1.1 Listing status (position 1)

- `L` means listed on a stock exchange in India. `U` means unlisted. [confirmed] (every source)
- The letter changes when a company lists. Zomato's CIN was `U93030DL2010PLC198141` in its 2021 IPO prospectus ([RHP][zomato-rhp]) and is `L93030DL2010PLC198141` now ([InstaFinancials][eternal]). [confirmed]
- FalconEbiz and IndiaFilings say it changes back to `U` on delisting. I found no real example. [unverified]
- The letter seems to follow listed **shares**, not listed debt. Vivriti Capital had listed debentures while it was still a private company, and its CIN was `U65929TN2017PTC117196` ([2022 compliance filing][vivriti-2022], search snippet). After converting to public it became `U65929TN2017PLC117196`, still with a U ([BSE key information document][vivriti-bse], search snippet). So `L` with a private type code is genuinely unusual. [unverified: one example] The conversion also kept the registration number, like Zomato's.
- The letter shows MCA's record at the time the CIN was issued. A CIN copied from an old document can show an old status.

### 1.2 Industry code (positions 2–6)

- 5 digits taken from the National Industrial Classification (NIC) for the company's main business. [confirmed]
- **The NIC version depends on when the code was set**, and the versions differ:
  - Indian Oil's old CIN used `23201`, which its 2026 filing calls "erstwhile NIC 1998" ([InvestyWise][ioc]).
  - IndiaFilings lists older-style codes such as `72211` (software) and `85110` (hospitals) ([IndiaFilings][indiafilings]).
  - CINs issued from about 2023 show NIC 2008 codes such as `62013`, `62099` and `86100` (see the examples in section 2). [unverified: my inference from examples] One CA blog says MCA's current portal accepts only NIC 2008 codes in the MGT-7 annual return from FY 2024-25 ([CA Sahuja][casahuja], search snippet only).
  - FalconEbiz says a code stays in whatever NIC version was in use when it was set. It isn't updated when a new NIC version comes out ([FalconEbiz NIC article][fe-nic], search snippet only). [unverified]
- The same digits can mean different things in different versions. Division 72 was computer services in NIC 2004 but is scientific research in NIC 2008 ([FalconEbiz NIC article][fe-nic]). [unverified: single source] **So the code can't be reliably turned into an industry name without knowing its version.**
- `99999` appears in real CINs, for example Bombay Burmah's `L99999MH1863PLC000002` ([Tofler][bbtc]). It doesn't look like a real NIC class and probably means "not classified". [unverified]
- The code can be decades old. Reliance still has `17110` (textile spinning) from 1973.
- The code can change. See section 6.

### 1.3 State / ROC code (positions 7–8)

This is the code for the state, or in a few cases the ROC office, where the registered office was when the CIN was issued. The full list is in section 2.

### 1.4 Year of incorporation (positions 9–12)

- The 4-digit year the company was first incorporated. [confirmed]
- It stays the same when the company moves to another state: Shiva Cement kept `1985` ([Whalesbook][shiva]). It also stayed the same through Zomato's conversion and listing. **None of the examples I found had a changed year.**
- Oldest years seen: `1863` (Bombay Burmah, [Tofler][bbtc]) and `1874` (`U17119MH1874PLC000021`, [CorpIntel 1874 list][cis-1874], search snippet only). I didn't find anything earlier, but I didn't search exhaustively.
- **Earliest possible year: 1850.** India's first company law was the Joint Stock Companies Act 1850, which provided for registering joint-stock companies. It was modelled on the English act of 1844 and didn't yet allow limited liability ([ICSI][icsi-history], [iPleaders][ipleaders-history], [TaxGuru][taxguru-history]; all search snippets). [confirmed] One snippet mentioned an 1851 act replacing it, but no other source supports that.
- Odd values appear in the wild. Zauba Corp lists records like `U99999MH9999PLC000648` with year `9999` ([Zauba][zauba-9999]). This looks like a placeholder in MCA's data, not a real year. [unverified]
- The year can't be later than the current year, taken from today's date when the check runs (never a fixed year). This is common sense, not a sourced rule.

### 1.5 Company type (positions 13–15)

See section 4.

### 1.6 Registration number (positions 16–21)

- 6 digits, padded with leading zeros (`000002`, `019786`). [confirmed]
- **Whether it's a running number per ROC or restarts each year:** [conflict]
  - Running number: Telangana numbers go from about 170,000 (2023) to 194,000–206,000 (2025) to 212,000–217,000 (2026), using the examples in section 2. Bombay Burmah (1863) is `000002` and Reliance (1973) is `019786`. This side has the real data.
  - Restarts each year: one search-result snippet described it as the number "within the ROC's register for the state and year of incorporation". I couldn't tell which guide that wording came from.
- The new 2026 ROC codes seem to continue the parent ROC's numbering instead of starting at `000001`. [unverified: inferred from a handful of examples]
  - `MR` and `ME` numbers fall between 473,000 and 479,000, the same range as Mumbai's `MH`. Shiva Cement got `MH…470630` in April 2026.
  - `WR` numbers (292,000–294,000) follow on from `WB` (286,000–287,000 in January 2026).
  - `DC` 471,938 follows on from `DL` 464,980.
- It changes when a company moves to another state (Shiva Cement went from `001557` to `470630`). FalconEbiz says it never changes. [conflict] Details in section 6.

---

## 2. State and ROC codes

Read these notes before the table:

- **These are MCA's own codes, not ISO or vehicle-registration codes.** In November 2023, ISO 3166-2 changed Chhattisgarh to `CG`, Telangana to `TS` and Uttarakhand to `UK` ([Wikipedia ISO 3166-2:IN][iso], search snippet). MCA uses `CT` for Chhattisgarh and `UR` or `UT` for Uttarakhand. Don't copy an ISO list.
- **Some codes stand for an ROC office, not a whole state:** `PN` (Pune), `TZ` (Coimbatore), and the five new 2026 codes.
- **When MCA changes a state's code, companies that already exist mostly keep the old one**, so both codes stay in use. The exceptions are the bulk re-codings in Telangana (section 2.1).

In the Evidence column, "real CIN" means I saw at least one real CIN with that code. "FalconEbiz only" means the code is in [FalconEbiz's table][fe] (which says it was checked against CINs issued up to November 2026), but I didn't see a real CIN myself.

| Code | State / UT (ROC) | Status | Evidence |
|---|---|---|---|
| AN | Andaman & Nicobar Islands | current | FalconEbiz only |
| AP | Andhra Pradesh | current. Before 2014 it also covered companies in what is now Telangana. MCA moved those to `TG` in 2014 ([TaxGuru][taxguru-tg2014]) | named in guides |
| AR | Arunachal Pradesh | current | FalconEbiz only |
| AS | Assam | current | FalconEbiz only |
| BR | Bihar | current | real CIN: [`U64202BR2013PTC020873`][c-br] |
| CH | Chandigarh | current | FalconEbiz only |
| CT | Chhattisgarh | current. **`CG` is not used** | real CIN: [`U90009CT2012PTC000237`][c-ct2012], [`U10612CT2023PTC015272`][c-ct2023] |
| DD | Daman & Diu | listed by FalconEbiz | FalconEbiz only. I found no real CIN |
| DN | Dadra & Nagar Haveli | current | real CIN: [`U36900DN2020PTC005613`][c-dn2020] |
| DL | Delhi (ROC Delhi, now Delhi-I) | current, still issued in 2026 | real CIN: Zomato; [`U63119DL2026PTC464980`][c-dl2026] |
| **DC** | Delhi, **ROC Delhi-II** | **new from 16 Feb 2026** | real CIN: [`U73100DC2026PTC471938`][c-dc2026] |
| GA | Goa | current | real CIN: [`U85410GA2025PTC017194`][c-ga] |
| GJ | Gujarat | current | real CIN: [`U85300GJ2020NPL113006`][c-gj] |
| HR | Haryana | current | real CIN: [`U74999HR2017PTC066943`][c-hr] |
| HP | Himachal Pradesh | current | FalconEbiz only |
| JK | Jammu & Kashmir | current. Also seen on Ladakh companies | real CIN: [`U47739JK2026PTC019275`][c-jk2026] (address in Leh, Ladakh) |
| JH | Jharkhand | current | FalconEbiz only |
| KA | Karnataka | current | real CIN: `L01631KA2010PTC096843` ([Wikipedia][wiki] example) |
| KL | Kerala | current | FalconEbiz only |
| LH | Ladakh | seen 2020–2022. A 2026 Leh company has `JK` instead. [unverified which is current] | real CIN: [`U15490LH2022PTC011306`][c-lh2022] |
| LD | Lakshadweep | current | FalconEbiz only |
| MP | Madhya Pradesh | current | real CIN: [`U35105MP2026PTC083634`][c-mp] |
| MH | Maharashtra (ROC Mumbai, now Mumbai-I) | current | real CIN: Reliance |
| PN | Maharashtra, ROC Pune | current | real CIN: [`U72900PN2012FTC145395`][c-pn] |
| **MR** | Maharashtra, **ROC Mumbai-II** (Navi Mumbai) | **new from 16 Feb 2026** | real CIN: [`U55101MR2026PTC474700`][c-mr2026] |
| **ME** | Maharashtra, **ROC Nagpur** | **new from 16 Feb 2026** | real CIN: [`U63119ME2026PTC473429`][c-me2026b] (18 Feb 2026), [`U62099ME2026PTC474086`][c-me2026] |
| MN | Manipur | current | FalconEbiz only |
| ML | Meghalaya | current | FalconEbiz only |
| MZ | Mizoram | current | FalconEbiz only |
| NL | Nagaland | current | FalconEbiz only |
| OR | Odisha (**old code**) | issued until about 2022. Older companies still have it | real CIN: [`U45202OR2022PTC039800`][c-or2022]; Shiva Cement's pre-2026 CIN |
| OD | Odisha (**new code**) | issued from about 2023 | real CIN: [`U62013OD2023PTC043881`][c-od2023], [`U46695OD2024PTC044868`][c-od2024] |
| PY | Puducherry | current | FalconEbiz only |
| PB | Punjab | current | real CIN: [`U86201PB2025PTC064502`][c-pb] |
| RJ | Rajasthan | current | FalconEbiz only |
| SK | Sikkim | current. FalconEbiz says some Sikkim companies have `WB` instead | FalconEbiz only |
| TN | Tamil Nadu (ROC Chennai) | current | named in guides ([IndiaFilings][indiafilings]) |
| TZ | Tamil Nadu, ROC Coimbatore | current | real CIN: [`U91990TZ2016NPL028000`][c-tz] |
| TG | Telangana | see section 2.1 | real CIN: [`U40300TG2014PTC094049`][c-tg2014], [`U15490TG2023PTC170500`][c-tg2023] |
| TS | Telangana | see section 2.1 | real CIN: [`U87200TS2023PTC174498`][c-ts2023], [`U68100TS2025PTC205867`][c-ts2025], [`U73100TS2026PTC212896`][c-ts2026] |
| TR | Tripura | current | FalconEbiz only |
| UP | Uttar Pradesh (ROC Kanpur, now UP-I) | current | real CIN: [`U01409UP2018PTC109911`][c-up] |
| **UW** | Uttar Pradesh, **ROC UP-II** (Noida) | **new from 16 Feb 2026** | real CIN: [`U47910UW2026PTC251349`][c-uw2026] (only one example found) |
| UR | Uttarakhand (**old code**) | issued until at least 2019 | real CIN: [`U43122UR2019PTC010059`][c-ur2019] |
| UT | Uttarakhand (**new code**) | issued in 2024 and 2026 | real CIN: [`U74909UT2024PTC017434`][c-ut2024], [`U49220UT2026PTC021569`][c-ut2026] |
| WB | West Bengal (ROC Kolkata, now Kolkata-I) | current | real CIN: [`U64200WB2026PTC286195`][c-wb2026] (16 Jan 2026) |
| **WR** | West Bengal, **ROC Kolkata-II** | **new from 16 Feb 2026** | real CIN: [`U01460WR2026PTC292181`][c-wr2026b] (17 Feb 2026), [`U55101WR2026PTC292277`][c-wr2026] |

That's 47 codes in all. FalconEbiz's table and the real CINs I found agree on every code they both cover. FalconEbiz describes these as "state/ROC" codes.

### 2.1 Telangana: TG or TS? [conflict]

1. **Before 2014**, companies in what is now Telangana had `AP`.
2. **2014**: MCA changed the state code in the CIN of companies located in Telangana from `AP` to `TG`, and told them to use the new CIN for all filings. TaxGuru reproduced the MCA notice on 5 June 2014 ([TaxGuru][taxguru-tg2014]). The notice links to an MCA list of the affected companies ([AP_to_TG.pdf][mca-ap-tg], seen in search results only). [confirmed]
3. **2023**: new incorporations switched from `TG` to `TS`. The 2023 CINs I found have `TG` up to registration number ~170,500 and `TS` from ~170,800 onwards. [unverified: based on data-site records]
4. **May 2024**: [Taxscan][taxscan-tg] (25 May 2024) and [TaxConcept][taxconcept-tg] (19 May 2024) report that the Telangana government ordered all "TS" references changed to "TG", and that **the CINs of all companies in Telangana were updated from TS to TG** on the MCA portal. Neither quotes an MCA notice.
5. **However**, companies incorporated in 2025 and 2026 show `TS` on data sites. Examples: [`U68100TS2025PTC205867`][c-ts2025] (November 2025) and [`U62011TS2026PTC217095`][c-ts2026b] (May 2026). I found no `TG2025` or `TG2026` CINs. FalconEbiz (November 2026) says "TS for newer companies, TG for older ones" ([FalconEbiz][fe]).

So the 2024 update either didn't happen as reported, was reversed, or only covered companies that existed at the time. The public sources don't say which. **In practice, both TG and TS are in circulation.**

### 2.2 Odisha and Uttarakhand

- `OR` changed to `OD`, and `UR` changed to `UT`, **for new incorporations only**. FalconEbiz agrees on the direction: "Odisha now uses OD (earlier OR)", "Uttarakhand UT (earlier UR)" ([FalconEbiz][fe]).
- The timing is approximate. `OR` was last seen in 2022 and `OD` first in 2023. `UR` was last seen in 2019 and `UT` from 2024 onwards. I didn't find 2020–2023 Uttarakhand examples.
- Existing companies kept the old code. Shiva Cement still had `OR` until it moved state in 2026.
- **Watch out for old years with new codes.** `U51909UT2010PTC017857` ([Zauba][c-ut2010]) has year 2010 with `UT` and a registration number from the 2024 range. That fits a company that moved into Uttarakhand later: it got the new state code and a new number but kept its original year. `U29248MH2010PTC335448` ([Zauba][c-mh2010]) shows the same pattern in Maharashtra. [unverified: my inference]

---

## 3. What changed in 2026

- **New ROC offices.** MCA notification S.O. 4850(E) of 23 October 2025, under Section 396 of the Companies Act 2013, set up ten ROCs ([TaxGuru][so4850-taxguru], [IBC Laws][so4850-ibclaw], both reproduce the text):

  | ROC | Seat | Covers |
  |---|---|---|
  | Delhi-I | South Delhi | South, Southwest, New Delhi, Southeast and East Delhi districts |
  | Delhi-II | Central Delhi | Central, West, North, Northwest, Northeast Delhi and Shahdara |
  | Haryana | Chandigarh | State of Haryana |
  | Uttar Pradesh-I | Kanpur | about 70 districts, including Lucknow, Varanasi and Kanpur |
  | Uttar Pradesh-II | Noida | 17 western districts, including Gautam Buddha Nagar, Ghaziabad, Meerut and Agra |
  | Mumbai-I | Mumbai | Mumbai and Mumbai Suburban |
  | Mumbai-II | Navi Mumbai | Thane, Palghar, Raigad, Nashik, Dhule, Jalgaon, Nandurbar, Aurangabad |
  | Nagpur | Nagpur | 18 Vidarbha and Marathwada districts |
  | Kolkata-I | Kolkata | Kolkata district |
  | Kolkata-II | Kolkata | rest of West Bengal |

- **Start date.** The notification says 1 January 2026. A later notification dated 30 December 2025 moved the start to **16 February 2026** ([Google Groups thread][defer-groups], search snippet; TaxGuru headline "[MCA Defers New Registrar of Companies Jurisdictions to 16th February 2026][defer-taxguru]", not read; FalconEbiz also gives 16 February). Real CINs match this date: the last `WB` example I found is from 16 January, and the first `WR`, `ME` and `MR` examples are from 17, 18 and 23 February. [confirmed]
- **New CIN codes: `DC`, `MR`, `ME`, `WR`, `UW`.** The notification itself says nothing about CIN codes. The codes are in FalconEbiz's table and appear in real CINs issued after 16 February 2026. [confirmed]
- **Haryana (ROC at Chandigarh):** I found no new code. `HR` probably continues. [unverified]
- **Do existing companies get the new codes?** [conflict]
  - incorpx.io says companies are mapped to the new ROCs and that "the state code in the CIN changes while the registration number stays the same" ([incorpx blog][incorpx-bif], [incorpx guide][incorpx-guide]). I only saw search snippets; the pages refused to load. incorpx also cites a notification S.O. 602(E) of 11 February 2026 that no other source mentions.
  - Against that: I found no real CIN of an older company with a new code (for example `MR2015…`). FalconEbiz lists the new codes as additional codes and doesn't say existing CINs changed. Data-site records can lag, though, so this isn't conclusive.
- **Other 2026 events.** I found no other new state code in 2026. Several listed companies' CINs changed in 2026 because their industry code was updated (Indian Oil, Bannari Amman; see section 6). That isn't a format change. FalconEbiz's NIC article mentions an NIC 2025 release ([search snippet][fe-nic]). If MCA adopts it, new industry codes could start appearing. [unverified]

---

## 4. Company type codes (positions 13–15)

| Code | Meaning | Status | Sources and real examples |
|---|---|---|---|
| PLC | Public limited company | [confirmed] | every guide; Reliance |
| PTC | Private limited company | [confirmed] | every guide. Producer companies also use it: [`U01409UP2018PTC109911`][c-up] is a "… Farmer Producer Company Limited" (no "Private" in the name) |
| OPC | One Person Company | [confirmed] | [FalconEbiz][fe], [Bajaj Finserv][bajaj]; [`U72900OR2016OPC025547`][c-opc] |
| NPL | Not-for-profit company licensed under Section 8 | [confirmed] | [FalconEbiz][fe], [IndiaFilings][indiafilings] ("Not For Profit License Company"), [Digit][digit]; [`U91990OR2021NPL036045`][c-npl]. Guarantee companies use it too: [`U85300GJ2020NPL113006`][c-gj] is "Company Limited by Guarantee" |
| GOI | Company owned by the Central Government | [confirmed] | [FalconEbiz][fe], [IndiaFilings][indiafilings]; Indian Oil `L19201MH1959GOI011388` ([InvestyWise][ioc]). Ownership threshold varies by source: Bajaj says 51% or more, others just say "owned" |
| SGC | Company owned by a State Government | [confirmed] | [FalconEbiz][fe], [Tata Capital][tata]; [`U13209OR2016SGC025960`][c-sgc-or], [`U40108TG2014SGC095183`][c-sgc-tg] |
| FTC | Private company that is a subsidiary of a foreign company | [confirmed] | [FalconEbiz][fe], [IndiaFilings][indiafilings], [Tata Capital][tata]; [`U72900PN2012FTC145395`][c-pn] (Zauba: "subsidiary of a company incorporated outside India") |
| FLC | **Either** a public company that is a subsidiary of a foreign company ([FalconEbiz][fe], [CorpIntel][corpintel]) **or** "Financial Lease Company (as Public Limited)" ([IndiaFilings][indiafilings], [Bajaj Finserv][bajaj]) | [conflict] | no real example found |
| GAP | **Either** a public company limited by guarantee ([FalconEbiz][fe]) **or** "General Association Public" ([IndiaFilings][indiafilings], [corpbiz][corpbiz], [Bajaj Finserv][bajaj]) | [conflict] | no real example found. MCA's company records have a sub-category called "Guarantee and Association company" ([example listing][c-gj]), which fits FalconEbiz's reading. But that company itself has `NPL`, not `GAP` |
| GAT | Same two readings as GAP, for a private company | [conflict] | no real example found |
| ULL | Public company with unlimited liability | [unverified] | [FalconEbiz][fe], [IndiaFilings][indiafilings], [Bajaj Finserv][bajaj] agree, but I found no real example |
| ULT | Private company with unlimited liability | [unverified] | same as ULL |

`PVT`, `LTD` and `LLP` are not in any of the code lists.

---

## 5. LLPIN (LLP Identification Number)

### Format

- MCA issues an LLPIN once, when an LLP is incorporated under the LLP Act 2008. [confirmed] ([Razorpay][razorpay-llpin], [Kanakkupillai][kanakkupillai])
- **Format: 3 capital letters, a hyphen, 4 digits**, for example `AAA-1234`. That is 7 characters plus the hyphen. [confirmed]
  - [CorpIntel][corpintel] and [Kanakkupillai][kanakkupillai] say "7-character". [Razorpay][razorpay-llpin] and Kanakkupillai give `AAB-1234` as the example.
  - MCA's 2012 list of LLPs has a column headed "LLPIN/FLLPIN" with entries like `AAA-7497` ([MCA PDF][mca-llp-2012], seen in search results only).
  - Real LLPINs: [`AAZ-4872`][l-aaz], [`ABB-8119`][l-abb], [`ACP-2287`][l-acp] (incorporated 18 June 2025), [`ACV-3197`][l-acv] (12 February 2026), [`ACX-6806`][l-acx].
- [conflict] [paperli.ai][paperli] says an LLPIN is 10 characters with a check letter and a `/LLP` or `/FLC` suffix (its pattern is `^[A-Z]{3}-[0-9]{4}[A-Z]/(LLP|FLC)$`). Its own example, `AAA-1234`, doesn't fit that pattern, and no other source and no real LLPIN has a suffix. I'd treat this claim as wrong.
- No check digit is mentioned anywhere except paperli.
- The letters move forward over time (`AAA` in 2012, `ACP` to `ACX` in 2025–26). So the prefix hints at roughly when an LLP was registered, but no source says it officially encodes anything. [unverified: my observation]

### FLLPIN (foreign LLPs)

- Foreign LLPs registered in India get an FLLPIN instead. MCA forms ask for a "valid and approved FLLPIN" ([LLP Form 28 kit][mca-llp28], [LLP Form 8 kit][mca-llp8]; search snippets). [confirmed that it exists]
- **Format: not found.** MCA's 2012 list puts LLPIN and FLLPIN in the same column, which hints that they look alike, but I found no actual FLLPIN. [unverified]

### What an LLPIN can't tell you, compared with a CIN

| A CIN tells you | An LLPIN tells you |
|---|---|
| Listed or unlisted | Nothing. (LLPs have no shares to list. This is my reasoning, not a sourced statement.) |
| Industry | Nothing |
| State / ROC | Nothing ([CorpIntel][corpintel], [Kanakkupillai][kanakkupillai]) |
| Year of incorporation | Nothing ([Kanakkupillai][kanakkupillai]). The prefix only gives an unofficial rough era |
| Type: public/private, government, foreign subsidiary, Section 8 | Nothing |
| | That it is an LLP, and a key to look it up on MCA |

So for an LLPIN, the checker can only say "valid LLPIN format, this is an LLP". Anything more needs an MCA lookup.

### When an LLPIN changes

- It doesn't change when the LLP changes its name, partners or registered office ([Razorpay][razorpay-llpin]). [confirmed] ([paperli][paperli] and [Kanakkupillai][kanakkupillai] agree on name changes)
- If an LLP converts into a company, the company gets a new CIN. The LLPIN stays on record against the old LLP ([Kanakkupillai][kanakkupillai], [paperli][paperli]).

---

## 6. What can change in a CIN, and what stays the same

| Event | What changes | Example / source | Status |
|---|---|---|---|
| Company lists on a stock exchange | position 1: `U` → `L` | Zomato, 2021 ([RHP][zomato-rhp] shows `U…PLC198141`; [now][eternal] `L…PLC198141`) | [confirmed] |
| Company delists | position 1: `L` → `U` | [FalconEbiz][fe] and [IndiaFilings][indiafilings] say so | [unverified]: no example |
| Conversion (private → public, etc.) | positions 13–15 (type) | Zomato was incorporated as a private company and converted to public in April 2021 ([Entrackr][zomato-entrackr]). Its registration number `198141` stayed the same. I didn't see its earlier PTC CIN directly | [confirmed] |
| Change of main business (object clause amended, MGT-14 filed) | positions 2–6 (industry code) | Indian Oil, 2026: `L23201MH1959GOI011388` → `L19201MH1959GOI011388` ([InvestyWise][ioc]). Similar changes reported for [RCF][rcf], [HEG Advanced Materials][heg], [ATC Energies][atc] and Bannari Amman. [Kanakkupillai][nic-change]: the CIN is updated when MCA registers the filing; you can't ask for a CIN change directly | [confirmed] |
| Registered office moves to another state | positions 7–8 (state) **and** 16–21 (registration number) | Shiva Cement, Odisha → Maharashtra, April 2026: `L26942OR1985PLC001557` → `L26942MH1985PLC470630` ([Whalesbook][shiva]; the article notes some of its content may be AI-generated). Consistent with the old-year/new-number CINs in section 2.2 | [conflict]: [FalconEbiz][fe] says the registration number never changes |
| Registered office moves to another ROC in the same state (e.g. Mumbai → Pune) | probably positions 7–8 (ROC code) | [IndiaFilings][indiafilings] lists "Registrar of Companies change" as a trigger. No example found | [unverified] |
| MCA re-codes a whole state | positions 7–8 | 2014: `AP` → `TG` (MCA notice); 2024: `TS` → `TG` (reported, see section 2.1) | [confirmed] / [conflict] |
| New 2026 ROCs | positions 7–8? | incorpx claim, see section 3 | [unverified] |
| Name change | nothing | Zomato renamed to Eternal Limited and kept the same CIN ([InstaFinancials][eternal]). FalconEbiz agrees | [confirmed] |
| Change in government shareholding (GOI / SGC) | probably positions 13–15 | not researched | [unverified] |

**What stayed the same:** the year of incorporation, in every example. The registration number stayed the same in every change except a move to another state.

**What this means for the checker:** a CIN can pass every format rule and still be an old CIN that MCA has since replaced. A static checker can't detect that. Only an MCA lookup can.

---

## 7. Other identifiers people may paste

- **FCRN** (a foreign company with a place of business in India): `F` followed by 5 digits, for example `F03773` (Ezaki Glico, [Zauba][c-fcrn]). [CorpIntel][corpintel] only says it has "a distinct format". [paperli][paperli] says "21 chars", which doesn't match the real ones. [unverified]
- **FLLPIN**: see section 5.
- **GSTIN** (GST registration number): 15 characters. A 2-digit GST state code, then the business's 10-character PAN, then 1 entity character (1–9 or A–Z), the letter `Z` by default, and a check character ([Razorpay][razorpay-gstin], [python-stdnum][stdnum-gstin]; search snippets). [confirmed] Note that GST state codes are numbers (Maharashtra is 27), unlike CIN state codes.
- **PAN** (income-tax number): 10 characters: 5 letters, 4 digits, 1 letter. The 4th letter shows the type of holder: `C` company, `P` individual, `F` firm, `H` HUF, `A` association of persons, `T` trust, among others. The last letter is a check character ([Income Tax Department][itd-pan], search snippet). [confirmed] One commercial site says LLPs also use `F`. [unverified]
- Not researched: the old registration numbers used before CINs existed.

---

## 8. Tricky inputs to expect

All of these come from the research above:

- **Old and new codes for the same state:** `…OR2022…` / `…OD2023…`, `…TG…` / `…TS…`, `…UR…` / `…UT…`.
- **ISO-style codes that MCA doesn't use:** `CG` (Chhattisgarh) and `UK` (Uttarakhand). `TS` is a valid MCA code.
- **ROC codes that aren't state codes:** `PN`, `TZ`, `DC`, `MR`, `ME`, `WR`, `UW`.
- **A new state code with an old year**, because the company moved later: `U51909UT2010PTC017857`. A 2026 ROC code with an older year is possible for the same reason, though I haven't seen one.
- **Year `9999`** placeholders: `U99999MH9999PLC000648`.
- **Very old years:** `1863`.
- **Industry code `99999`.**
- **Producer company with `PTC`:** a "Limited" company, not "Private Limited", with a PTC code.
- **Letter O vs zero, letter I vs one.** One article prints Indian Oil's CIN with `GO1` in place of `GOI` ([InvestyWise][ioc]).
- **Formatting noise:** lowercase letters, spaces, hyphens inside a CIN.
- **LLPIN variants:** no hyphen (`AAA1234`), or paperli's suffix form (`AAA-1234X/LLP`).
- **Codes that aren't CINs or LLPINs:** an FCRN such as `F03773`.

---

## 9. Summary

### What I'm sure about

- A CIN is 21 characters: `L`/`U` + 5-digit industry code + 2-letter state/ROC code + 4-digit year + 3-letter type + 6-digit registration number.
- The type codes PLC, PTC, OPC, NPL, GOI, SGC and FTC, and what they mean.
- Real CINs use old/new pairs for some states (`OR`/`OD`, `UR`/`UT`, `TG`/`TS`). Chhattisgarh is `CT`, not `CG`. `PN` and `TZ` are ROC codes. Five new ROC codes have been issued since 16 February 2026: `DC`, `MR`, `ME`, `WR`, `UW`.
- An LLPIN is `AAA-1234`. It doesn't encode state, year, industry or type.
- A CIN can change: the listing letter, the type, the industry code and the state code. The registration number changes on a move to another state. No example had a changed year. A name change doesn't change the CIN.

### What's conflicting

1. Telangana: is `TS` current, or was everything moved back to `TG` in 2024? Real 2025–26 CINs say `TS`; 2024 news says `TG`.
2. `FLC`: subsidiary of a foreign company, or financial lease company?
3. `GAP` / `GAT`: company limited by guarantee, or "general association"?
4. Registration number on a state move: changes (Shiva Cement) or never changes (FalconEbiz)?
5. Did existing companies get the new 2026 ROC codes? (incorpx says yes; I found no example.)
6. Registration number: running number per ROC (what the data shows) or per year (one snippet)?
7. LLPIN: 7 characters (everyone else) or 10 with a suffix (paperli)?
8. Ladakh: `LH` or `JK`?

### Decisions (24 December 2026)

All the open questions are now decided. The full rules, with numbers, are in [test-cases.md](test-cases.md#rules). In short:

1. **Input cleanup:** capitals, spaces, hyphens, dots, invisible and full-width characters are cleaned, and the user is told what changed. Text around a single CIN or LLPIN (for example "CIN:" copied from a letterhead) is ignored and reported. A run of 22 letters and digits is never cut down to a CIN.
2. **Old and alternate state codes** (`AP`, `TG`, `TS`, `OR`, `UR`, `LH`, `JK` and the rest) are all valid. They're shown as the plain state name, with no "older code" label. ROC codes are shown as "Maharashtra (ROC Pune)".
3. **Telangana:** `TG` and `TS` are both valid and both shown as "Telangana".
4. **Disputed type codes:** `FLC`, `GAP` and `GAT` are accepted, shown with both meanings and a "sources differ" note. They never trigger a warning. `ULL` and `ULT` are shown with their one meaning.
5. **Year range:** 1850 (the Joint Stock Companies Act) up to the current year, taken from today's date in India time when the check runs. `9999` is invalid, with a "looks like a placeholder" message.
6. **Checks across parts:** no warning when the state code and year don't seem to match.
7. **Industry code:** checked as 5 digits and shown as digits only, with no industry name.
8. **Registration number `000000`:** valid, with a warning.
9. **Listed / unlisted:** shown plainly as "Listed". One line under the results explains that details come from the CIN itself and may be out of date.
10. **GSTIN, PAN, FCRN:** recognised and named. For a PAN, the holder type comes from its 4th letter. FLLPINs aren't told apart from LLPINs.
11. **Problems per line:** every problem is listed, with position, what was found and what was expected. A wrong length gets one problem plus a guess at what the input is.

---

## Sources

Access notes: "read" means I read the page in full. "Snippet" means I only saw search-result excerpts. "Refused" means the site blocked automated fetching.

**Official (MCA / government)**

- [MCA notice on Telangana CINs, AP → TG (via TaxGuru, 5 Jun 2014)][taxguru-tg2014] (read) · [MCA list AP_to_TG.pdf][mca-ap-tg] (not opened)
- [MCA List of LLPs 2012][mca-llp-2012] (snippet; refused)
- [MCA LLP Form 8 instruction kit][mca-llp8] (snippet) · [MCA LLP Form 28 instruction kit][mca-llp28] (snippet) · [MCA INC-6 instruction kit][mca-inc6] (snippet)
- S.O. 4850(E), 23 Oct 2025, text reproduced by [TaxGuru][so4850-taxguru] and [IBC Laws][so4850-ibclaw] (read)
- PIB release "Corporate Identity Number", cited by Wikipedia: <https://pib.gov.in/newsite/PrintRelease.aspx?relid=73930> (refused)

**Guides and articles**

- [FalconEbiz: CIN meaning, format and state codes][fe] (read; updated 22 Nov 2026) · [FalconEbiz: NIC code in CIN][fe-nic] (snippet)
- [IndiaFilings: CIN number meaning][indiafilings] (read)
- [Wikipedia: Corporate Identification Number][wiki] (read; a short stub)
- [Bajaj Finserv][bajaj] (snippet) · [Tata Capital][tata] (snippet) · [Digit][digit] (snippet) · [corpbiz][corpbiz] (snippet)
- [CorpIntel: LLPIN vs CIN vs FCRN][corpintel] (read) · [Razorpay: LLPIN][razorpay-llpin] (read) · [paperli.ai: LLPIN][paperli] (read) · [Kanakkupillai: LLPIN][kanakkupillai] (read)
- [Taxscan, 25 May 2024][taxscan-tg] (read) · [TaxConcept, 19 May 2024][taxconcept-tg] (read)
- [TaxGuru: deferral to 16 Feb 2026][defer-taxguru] (headline only) · [csmysore Google Group][defer-groups] (snippet)
- [incorpx blog][incorpx-bif] (snippet; refused) · [incorpx guide][incorpx-guide] (snippet)
- [Whalesbook: Shiva Cement new CIN][shiva] (read)
- [InvestyWise: Indian Oil CIN change][ioc] (read) · [PSU Connect: RCF][rcf] (snippet) · [InvestyWise: HEG][heg] (snippet) · [ScanX: ATC Energies][atc] (snippet) · [Kanakkupillai: changing NIC code][nic-change] (snippet)
- [Entrackr: Zomato becomes public company][zomato-entrackr] (snippet) · [Zomato RHP][zomato-rhp] (snippet)
- [CA Sahuja: NIC codes for MGT-7][casahuja] (snippet)
- [Wikipedia: ISO 3166-2:IN][iso] (snippet)
- History of company law: [ICSI][icsi-history] · [iPleaders][ipleaders-history] · [TaxGuru][taxguru-history] (snippets)
- Vivriti Capital: [2022 compliance filing][vivriti-2022] · [BSE key information document][vivriti-bse] (snippets)
- GSTIN: [Razorpay][razorpay-gstin] · [python-stdnum][stdnum-gstin] (snippets). PAN: [Income Tax Department][itd-pan] (snippet)

**Real CINs and LLPINs** (company-data sites; snippet level, not checked against MCA): linked inline in the tables above.

<!-- Reference links -->
[mca-inc6]: https://www.mca.gov.in/content/dam/mca-aem-forms/instructionkits/Instruction%20Kit_INC-6.pdf
[mca-llp8]: https://www.mca.gov.in/content/dam/mca-aem-forms/instructionkits/Instruction%20Kit_LLP%20Form%20No.%208.pdf
[mca-llp28]: https://www.mca.gov.in/content/dam/mca-aem-forms/instructionkits/Instruction%20Kit_LLP%20Form%20No.%2028.pdf
[mca-llp-2012]: https://www.mca.gov.in/Ministry/pdf/List%20of%20LLPs-2012.pdf
[mca-ap-tg]: http://mca.gov.in/Ministry/pdf/AP_to_TG.pdf
[taxguru-tg2014]: https://taxguru.in/company-law/mca-cin-companies-located-telangana-state.html
[taxscan-tg]: https://taxscan.in/mca-portal-update-telangana-govt-orders-update-of-corporate-identification-numbers-from-ts-to-tg-uploaded/403048
[taxconcept-tg]: https://taxconcept.net/mca-roc/mca-update-orders-update-of-corporate-identification-numbers-from-ts-to-tg/
[so4850-taxguru]: https://taxguru.in/company-law/mca-establishes-rocs-companies-act-2013.html
[so4850-ibclaw]: https://ibclaw.in/establishment-of-rocs-under-companies-act-2013-mca-notification-no-so-4850e-dated-23-10-2025/
[defer-taxguru]: https://taxguru.in/company-law/mca-defers-registrar-companies-jurisdictions-16th-february-2026.html
[defer-groups]: https://groups.google.com/g/csmysore/c/1BPQla-KpH0
[incorpx-bif]: https://www.incorpx.io/blog/new-roc-offices-2026-bifurcation-impact
[incorpx-guide]: https://www.incorpx.io/guide/new-roc-jurisdictions-2026-company-llp-mapping
[fe]: https://www.falconebiz.com/blogs/cin-number-meaning-format-and-state-codes-explained.html
[fe-nic]: https://www.falconebiz.com/blogs/nic-code-in-cin-how-to-read-a-company-s-industry-code.html
[indiafilings]: https://www.indiafilings.com/learn/cin-number-meaning
[wiki]: https://en.wikipedia.org/wiki/Corporate_Identification_Number
[bajaj]: https://www.bajajfinserv.in/what-is-cin
[tata]: https://www.tatacapital.com/blog/loan-for-business/what-is-cin-number/
[digit]: https://godigit.com/business-insurance/company-registration/corporate-identification-number.amp.html
[corpbiz]: https://corpbiz.io/cin-corporate-identification-number
[corpintel]: https://corpintel.io/blog/llpin-cin-fcrn-identifier-differences
[razorpay-llpin]: https://razorpay.com/rize/blogs/what-is-llpin-meaning-importance
[paperli]: https://paperli.ai/what-is-llpin
[kanakkupillai]: https://www.kanakkupillai.com/learn/llpin-full-form-and-how-to-find-it/
[shiva]: https://www.whalesbook.com/corporate-news/English/industrial-goodsservices/Shiva-Cement-Completes-Maharashtra-Registered-Office-Shift-Gets-New-CIN/69e76252bca97ee10699f6d0
[ioc]: https://www.investywise.com/indian-oil-corporation-limited-cin-change-notification/
[rcf]: https://www.psuconnect.in/psu-news/rcf-changes-its-corporate-identification-number-after-object-clause-alteration/69672
[heg]: https://www.investywise.com/heg-advanced-materials-corporate-identification-number-change/
[atc]: https://scanx.trade/stock-market-news/companies/atc-energies-system-limited-updates-corporate-identification-number-following-nic-code-revision/38642672
[nic-change]: https://www.kanakkupillai.com/learn/nic-code/change-nic-code/
[zomato-entrackr]: https://entrackr.com/2021/04/ahead-of-ipo-zomato-becomes-limited-company-and-finalises-bankers/
[zomato-rhp]: https://business.bofa.com/content/dam/flagship/in/en/investment-banking/Zomato-Limited-RHP.pdf
[eternal]: https://www.instafinancials.com/company/eternal-limited/L93030DL2010PLC198141
[casahuja]: https://www.casahuja.com/2025/12/mca-business-activity-codes-for-mgt-7.html
[iso]: https://en.wikipedia.org/wiki/ISO_3166-2:IN
[icsi-history]: https://www.icsi.edu/ccgrt/research/bare-acts/corporate-laws/
[ipleaders-history]: https://blog.ipleaders.in/history-of-the-company-legislations/
[taxguru-history]: https://taxguru.in/company-law/historical-regime-company-legislation-india.html
[vivriti-2022]: https://www.vivriticapital.com/assets/files/lodr-dislosure/periodic-submission/fy%2022-23/QCR/31%20mar%202022/Catalyst/Quarterly%20Compliance%20report_31%20Mar%202022.pdf
[vivriti-bse]: https://bond.bseindia.com/PPMFiles/2024/JUN/KID/224/8179.pdf
[razorpay-gstin]: https://razorpay.com/learn/what-is-gstin-all-you-know-about-your-15-digits-gstin
[stdnum-gstin]: https://sources.debian.org/src/python-stdnum/2.2-1/stdnum/in_/gstin.py
[itd-pan]: https://www.incometaxindia.gov.in/w/how-pan-is-formed-and-how-it-gets-its-unique-identity-
[ril]: https://www.ril.com/ar2025-26/pdf/05_RIL%20IR%202025-26_BR_270526.pdf
[bbtc]: https://www.tofler.in/bombay-burmah-trading-corporation-limited/company/L99999MH1863PLC000002
[cis-1874]: https://www.corpintel.io/incorporated-in/1874
[zauba-9999]: https://www.zaubacorp.com/-U99999MH9999PLC000648
[c-br]: https://www.zaubacorp.com/GTPL-DCPL-PRIVATE-LIMITED-U64202BR2013PTC020873
[c-ct2012]: https://www.zaubacorp.com/company/U90009CT2012PTC000237
[c-ct2023]: https://www.credhive.in/ind/corporate/U10612CT2023PTC015272/RSP%20EXPOSHORE%20PRIVATE%20LIMITED/overview
[c-dn2020]: https://www.zaubacorp.com/LEAF-SPRAYTECH-PRIVATE-LIMITED-U36900DN2020PTC005613
[c-dl2026]: https://tracxn.com/d/legal-entities/india/mirror-in-private-limited/__K3mHn9eCI4G8MzgQ8bv-u4uzD5fb6gtFA1dDr_rZGdY
[c-dc2026]: https://www.zaubacorp.com/M-R-MANAGEMENT-PRIVATE-LIMITED-U73100DC2026PTC471938
[c-ga]: https://www.zaubacorp.com/EXHAP-PRIVATE-LIMITED-U85410GA2025PTC017194
[c-gj]: https://www.registrationwala.com/company/gujarat-ports-association/U85300GJ2020NPL113006
[c-hr]: https://www.zaubacorp.com/GAP-LOGIX-INDIA-PRIVATE-LIMITED-U74999HR2017PTC066943
[c-jk2026]: https://www.zaubacorp.com/MYSTICALLAND-PRIVATE-LIMITED-U47739JK2026PTC019275
[c-lh2022]: https://companies-india.onrender.com/company/ladakh-bites-private-limited-U15490LH2022PTC011306
[c-mp]: https://www.zaubacorp.com/company/U35105MP2026PTC083634
[c-pn]: https://www.zaubacorp.com/SOLERA-NETWORKS-INDIA-PRIVATE-LIMITED-U72900PN2012FTC145395
[c-mr2026]: https://www.indiafilings.com/search/utdc-private-limited-cin-U55101MR2026PTC474700
[c-me2026]: https://companies-india.onrender.com/company/auctware-technologies-private-limited-U62099ME2026PTC474086
[c-me2026b]: https://qorpiq.com/company/arbitex-private-limited/U63119ME2026PTC473429
[c-or2022]: https://www.zaubacorp.com/company/U45202OR2022PTC039800
[c-od2023]: https://www.zaubacorp.com/company/U62013OD2023PTC043881
[c-od2024]: https://paperli.ai/company/odisha-textile-manufacturing-private-limited-U46695OD2024PTC044868
[c-pb]: https://www.zaubacorp.com/LEHAL-ENTERPRISES-PRIVATE-LIMITED-U86201PB2025PTC064502
[c-tz]: https://www.zaubacorp.com/UNIVERSAL-BUSINESS-CHAMBER-OF-COMMERCE-U91990TZ2016NPL028000
[c-tg2014]: https://www.zaubacorp.com/NATEMS-RENEWABLE-ENERGY-PRIVATE-LIMITED-U40300TG2014PTC094049
[c-tg2023]: https://www.credhive.in/ind/corporate/U15490TG2023PTC170500/PLRA%20INDUSTRIES%20PRIVATE%20LIMITED/overview
[c-ts2023]: https://www.zaubacorp.com/company/U87200TS2023PTC174498
[c-ts2025]: https://www.zaubacorp.com/COLOSSAL-PRIVATE-LIMITED-U68100TS2025PTC205867
[c-ts2026]: https://www.zaubacorp.com/company/U73100TS2026PTC212896
[c-ts2026b]: https://www.registerkaro.in/company/zeliftt-technologies-private-limited-U62011TS2026PTC217095
[c-up]: https://www.zaubacorp.com/company/U01409UP2018PTC109911
[c-uw2026]: https://companies-india.onrender.com/company/prosperiq-india-private-limited-U47910UW2026PTC251349
[c-ur2019]: https://www.credhive.in/ind/corporate/U43122UR2019PTC010059/ELSTELLAR%20INTERNATIONAL%20PRIVATE%20LIMITED/overview
[c-ut2024]: https://qorpiq.com/company/jgauravi-private-limited/U74909UT2024PTC017434
[c-ut2026]: https://www.registerkaro.in/company/tehrimobility-private-limited-U49220UT2026PTC021569
[c-ut2010]: https://www.zaubacorp.com/company/U51909UT2010PTC017857
[c-mh2010]: https://www.zaubacorp.com/LEVIAT-INDIA-PRIVATE-LIMITED-U29248MH2010PTC335448
[c-wb2026]: https://qorpiq.com/company/serviiion-forte-holding-private-limited/U64200WB2026PTC286195
[c-wr2026]: https://www.zaubacorp.com/company/U55101WR2026PTC292277
[c-wr2026b]: https://qorpiq.com/company/novatech-poultries-india-private-limited/U01460WR2026PTC292181
[c-opc]: https://www.zaubacorp.com/company/U72900OR2016OPC025547
[c-npl]: https://www.zaubacorp.com/STARTUP-ODISHA-U91990OR2021NPL036045
[c-sgc-or]: https://www.zaubacorp.com/company/U13209OR2016SGC025960
[c-sgc-tg]: https://www.zaubacorp.com/company/U40108TG2014SGC095183
[c-fcrn]: https://www.zaubacorp.com/EZAKI-GLICO-CO-LTD-F03773
[l-aaz]: https://www.zaubacorp.com/LEH-DOWNTOWN-LLP-AAZ-4872
[l-abb]: https://www.zaubacorp.com/FTPLART1-LLP-ABB-8119
[l-acp]: https://www.zaubacorp.com/FLIP-STORE-LLP-ACP-2287
[l-acv]: https://www.infyner.com/company/prakrit-llp/ACV-3197
[l-acx]: https://www.zaubacorp.com/ULTO-LLP-ACX-6806
