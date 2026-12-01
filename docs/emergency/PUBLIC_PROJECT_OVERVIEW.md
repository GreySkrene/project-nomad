# GreySkrene Project NOMAD emergency-family fork

Last reconciled: 2026-11-30 (America/Denver)

This public fork documents one storage-bounded attempt to turn Project NOMAD into
a dependable family emergency reference for a Lenovo Legion laptop. It is based on
the upstream [Crosstalk Solutions Project NOMAD](https://github.com/Crosstalk-Solutions/project-nomad)
and remains licensed under Apache-2.0.

The project is deliberately more than a large download list. Every retained source
must be usable without internet, discoverable under pressure, honest about its age
and limitations, and traceable to an original document. A successful download is not
treated as proof that its contents are complete or useful.

## What is in this repository

The repository contains the parts that are useful and lawful to share:

- all application and interface changes;
- the Windows launcher source and its custom NOMAD icon;
- resumable installers for the curated Kiwix library, medical replacement PDFs,
  and Utah/Idaho routing graph;
- exact source URLs, versions or snapshot dates, measured sizes, checksums where
  available, licensing/offline-use notes, and the reason each resource was selected;
- content-level audit results, failed experiments, acceptance tests, and raw evidence;
- locally authored equipment and emergency quick references whose source trail is
  recorded in each file; and
- screenshots of the resulting interface and important audit findings.

The complete machine-readable records are:

| Record | Purpose |
|---|---|
| [`collections/emergency-family-library.json`](../../collections/emergency-family-library.json) | Exact reproducible Kiwix selection, URLs, expected sizes, and hashes |
| [`RESOURCE_MANIFEST.csv`](RESOURCE_MANIFEST.csv) | Source, date, size, status, integration, and offline-use basis |
| [`CONTENT_INVENTORY.csv`](CONTENT_INVENTORY.csv) | Item-by-item usefulness/completeness inventory |
| [`INSTALLED_ARCHIVE_HASHES.csv`](INSTALLED_ARCHIVE_HASHES.csv) | Measured archive hashes |
| [`MEDICAL_REPLACEMENT_FILES.csv`](MEDICAL_REPLACEMENT_FILES.csv) | Per-file medical replacement URL, publisher, bytes, hash, role, and terms |
| [`resources/official/SHA256SUMS.txt`](../../resources/official/SHA256SUMS.txt) | Integrity ledger for locally retained official files |
| [`CONTENT_AUDIT.md`](CONTENT_AUDIT.md) | Human-readable findings and accept/reject decisions |
| [`NOMAD_SETUP_REPORT.md`](NOMAD_SETUP_REPORT.md) | Installed services, measured state, test results, and limitations |

## What was downloaded and why

The latest measured logical storage is about **80.4 GiB**, under the requested
100 GiB ceiling. The payload itself is not stored in Git.

| Installed class | Measured size/state | Original source | Emergency role |
|---|---:|---|---|
| 18 Kiwix archives | 39,637,891,458 bytes (36.92 GiB) | Kiwix/openZIM catalog and the named publishers below | Offline encyclopedias, medicine, preparedness, repair, cooking, and supplemental troubleshooting |
| USA/Canada/Mexico vector map | 33,788,916,131 bytes | OpenStreetMap-derived Protomaps extract | Detailed road/terrain viewing through zoom 15; not satellite or live data |
| British Columbia repair overlay | 2,617,262,221 bytes | OpenStreetMap-derived Protomaps extract | Restores confirmed Vancouver/Burnaby detail missing from the continental extract |
| Utah/Idaho route graph | about 1.4 GiB, 997 tiles | Geofabrik OpenStreetMap extracts + Valhalla 3.9.1 | Offline coordinate/pin routing, alternatives, preferences, directions, GPX, and printing |
| Kolibri channels | about 6.3 GiB | Learning Equality catalog | PhET, Blockly Games, School of Thought, Khan Academy, and Sikana learning material |
| Official/source documents | about 0.9 GiB | US and state agencies, counties, WHO, Hesperian, manufacturers, and other named primary publishers | Medical, water, power, radio, equipment, and regional hazard originals |
| Local FDA drug-label database | 262,904 rows in the verified runtime | FDA label data packaged by NOMAD | Offline label lookup; not prescribing advice or a live recall feed |

### Exact retained Kiwix library

| Archive | Publisher/source | Role and decision |
|---|---|---|
| `wikipedia_en_all_mini_2026-06.zim` | Wikimedia/openZIM | Complete compact English encyclopedia; breadth, intentionally almost image-free |
| `wikipedia_en_top_maxi_2026-06.zim` | Wikimedia/openZIM | Illustrated high-detail subset that complements the complete mini edition |
| `wikipedia_en_medicine_maxi_2026-10.zim` | WikiMed/MDWiki/openZIM | Core medical encyclopedia; original articles still outrank generated advice |
| `medlineplus.gov_en_all_2025-01.zim` | U.S. National Library of Medicine | Core consumer medical reference |
| `nhs.uk_en_medicines_2025-12.zim` | UK National Health Service | Core medication supplement |
| `wwwnc.cdc.gov_en_all_2024-11.zim` | U.S. CDC | Travel/infectious-disease supplement |
| `www.ready.gov_en_2024-12.zim` | FEMA/DHS Ready.gov | Core civilian preparedness and hazard actions |
| `wikibooks_en_all_maxi_2026-10.zim` | Wikimedia/openZIM | Illustrated first aid, wilderness, survival, and general books; variable authority |
| `ifixit_en_all_2025-12.zim` | iFixit/openZIM | Broad illustrated repair reference |
| `gardenology.org_en_all_2026-09.zim` | Gardenology/openZIM | Searchable 44,083-article plant encyclopedia; supplement with current local extension guidance |
| `foss.cooking_en_all_2026-11.zim` | FOSS Cooking/openZIM | Coherent offline recipes, including shelf-stable staples |
| `diy.stackexchange.com_en_all_2026-10.zim` | Stack Exchange/openZIM | Supplemental home-repair troubleshooting |
| `mechanics.stackexchange.com_en_all_2026-10.zim` | Stack Exchange/openZIM | Supplemental vehicle troubleshooting |
| `cooking.stackexchange.com_en_all_2026-10.zim` | Stack Exchange/openZIM | Supplemental cooking troubleshooting, not a food-safety authority |
| `gardening.stackexchange.com_en_all_2026-10.zim` | Stack Exchange/openZIM | Supplemental Q&A; a documented removal candidate, not the main gardening guide |
| `woodworking.stackexchange.com_en_all_2026-10.zim` | Stack Exchange/openZIM | Low-priority supplemental Q&A and documented removal candidate |
| `librepathology_en_all_maxi_2026-09.zim` | Libre Pathology/openZIM | Low-priority pathology education, not first aid |
| `irp.fas.org_en_military-medicine_2026-10.zim` | FAS/openZIM historical manuals | Historical/austere supplement only; not current civilian clinical guidance |

### Official and equipment source groups

The installed original-document set includes material from FEMA/Ready.gov, CDC,
EPA, WHO, USGS, NOAA/NWS, FDA, Utah and Idaho state agencies, relevant Utah/Idaho
counties and cities, Hesperian Health Guides, Oregon State/OpenStax, Lenovo, Jackery,
and Midland. Major retained groups include:

- **Medicine:** WHO *Basic Emergency Care* and quick cards; Hesperian *Where There
  Is No Doctor*, *Where There Is No Dentist*, and *A Book for Midwives*; complete
  2,070-page Oregon State *Anatomy & Physiology 2e*; CPR/choking, pregnancy,
  infection-control, and medication references.
- **Water and sanitation:** current CDC/EPA originals for emergency disinfection,
  boil-water situations, storage, sanitation, and contamination boundaries.
- **Power and equipment:** Jackery Explorer 600 v2 JE-600A manual and verified quick
  reference; Lenovo Legion Go manual/power notes; generator, carbon-monoxide,
  battery, portable-fuel, and outage guidance.
- **Communications:** Midland ER10/ER10VP materials, NOAA Weather Radio brochure,
  FCC FRS rules, FEMA family communications plan, and a locally authored family
  radio quick reference.
- **Regional hazards:** Utah, Salt Lake Valley/West Jordan/Riverton, Davis/Weber,
  Marysvale/Piute, Rexburg/Madison, Yellowstone, earthquake, liquefaction, flood,
  wildfire, landslide, volcano, and mitigation-planning sources.

The exact individual titles, publication dates, URLs, sizes, and decisions are in
the CSV ledgers above. This summary intentionally does not imply that every stored
snapshot is current.

## What we tried, rejected, or deliberately limited

The failed paths are preserved because they prevent other builders from repeating
the same mistakes.

| Attempt | Evidence-backed result | Final decision |
|---|---|---|
| Tiny “Top 100” Wikipedia | Too narrow for ordinary lookup and duplicated better coverage | Removed from the reproducible profile; use complete mini + illustrated Best of Wikipedia |
| Original article title search | `cloud` and a misspelled `culumbonimbus` produced unusable results; `splint` favored irrelevant names | Replaced with title-first, spelling-aware, all-library search and emergency-source ranking |
| LibreTexts Medicine ZIM | 23,160 of 23,171 reader pages were redirect/JavaScript stubs; sampled chapters were title-only or incomplete | Removed after the complete Oregon State/OpenStax replacement passed page and UI checks |
| `zimgit-medicine` bundle | Normal reader stayed blank; mixed dated and unverified books | Removed after WHO/Hesperian/Oregon State replacements passed validation |
| Military Medicine as a core source | Landing set was dominated by 1957–2007 manuals | Retained only as clearly labelled historical/austere supplemental material |
| Gardening Stack Exchange as gardening coverage | Healthy Q&A, but not a plant encyclopedia or structured growing guide | Demoted to supplemental; Gardenology installed; Utah extension material remains desirable |
| Continental map alone | Exact tile tests found a reproducible Vancouver/Burnaby high-zoom hole | Country-geometry generation fixed and a bounded British Columbia overlay installed |
| Repeated nationwide map repair | Source CDN reset large range requests at different progress points | Avoided another huge retry; targeted the measured missing region instead |
| Satellite imagery | Current NOMAD map interface has no offline satellite layer; suitable regional imagery would consume substantial storage | Not claimed or bundled; vector maps remain the dependable base |
| Offline address search with Photon | No bounded Utah/Idaho database; smallest applicable dump was the 10.6 GB compressed USA database and safe updates need overlapping databases | Not downloaded; a measured Utah-only Nominatim pilot is documented but not implemented |
| Small local models for safety-critical answers | Fixed acceptance questions showed altered medical and water-treatment instructions despite prompting | AI made optional and paused; source search, citations, and original documents are the emergency workflow |
| One universal search | Kiwix, saved documents, Kolibri, and maps expose different data/search systems | UI states the boundary; Kiwix and saved-document search are both strong but remain separate |

Raw examples include the [working smart-search screen](evidence/kiwix-smart-search-live.png),
the [blank zimgit medical reader after 30 seconds](evidence/zimgit-medical-library-30s.png),
and the [LibreTexts chapter captures](evidence/libretexts-cellular-15s.png).

## Helpful software and UI work in this fork

### Emergency-first interface

- Night Operations dashboard and Field Manual documentation themes.
- Emergency actions and model-free references are prioritized ahead of optional AI.
- Mobile and keyboard/accessibility fixes across the application.
- A repeatable 31-surface local UI audit at a true 390 × 844 viewport, including
  overflow, duplicate-ID, accessible-name, state-persistence, and PDF checks.

### Search, browse, and original-source reading

- Browse Library organized by practical need, with summaries, format limitations,
  common searches, recent items, and saved references.
- All-archive Kiwix title search with spelling help and emergency-aware ranking.
- Deterministic local passage search over saved PDF/Markdown originals; no LLM,
  LM Studio, embedding call, or internet query is required at search time.
- Persistent NOMAD shell around Kiwix articles so search and source context do not
  disappear when an article opens.
- Bundled offline PDF.js reader with page navigation, zoom, full-document search,
  page-deep links, and copyable page citations.
- A ten-topic release gate covering CPR, choking, bleeding, burns, splints/fractures,
  shock, wound care, water purification, carbon monoxide, and emergency heat.

### Maps and routes

- Sparse PMTiles extraction fixes and regression tests for multi-country coastal
  geometry and interrupted extraction progress.
- Saved pins, coordinate/map-click endpoints, up to three waypoints, route modes,
  avoidance preferences, alternatives, readable turn directions, GPX export,
  persistence, and a print view.
- Private local Valhalla integration with bounded requests and truthful Utah/Idaho
  coverage, snapshot-date, and no-live-conditions warnings.

### Household continuity

- System Readiness report that checks libraries, documents, maps, routing, drug
  data, education, unfinished downloads, and optional AI independently.
- Local-only household food, water, medication, expiration, outage-food, ration,
  and 640 Wh portable-power planning.
- Allowlisted JSON backup/restore of browser-local readiness, references, map view,
  and route plans.
- Concise printable/PDF emergency summary.

### Windows operation and reliability

- A small Windows launcher with Start, Open, status, and Stop Everything actions,
  plus a real NOMAD `.ico` instead of the generic pinned-page icon.
- Resume-safe content installers, duplicate-download checks, integrity ledgers,
  bounded storage checks, and explicit rollback Compose files.
- Guest-first Kolibri entry while preserving the administrator account for content
  maintenance.
- Fixed nullable optional-model catalog metadata without starting or contacting LM
  Studio.

## Screenshots

### Night Operations command center

![Night Operations emergency dashboard](images/ui-upgrade-live-final.png)

### Field Manual documentation

![Field Manual documentation](images/ui-upgrade-docs-final.png)

### Offline article search

![Cross-library search above an offline WikiMed article](images/library-reader-advanced-search-splint.png)

The live reader keeps ranked search, the current source, snapshot warning, original
view, and save controls visible above the archived article. The screenshot searches
all installed article libraries for `splint` and shows WikiMed, MedlinePlus, and
complete-Wikipedia results without replacing the open source page.

### Standalone Kiwix landing search

![Offline title-first Kiwix search](evidence/kiwix-smart-search-live.png)

The launcher icon source and preview are in [`launcher/`](../../launcher/).

## Verification state

As of the last deployment record:

- production TypeScript and Docker builds passed;
- the focused household/readiness suite passed 22/22;
- the repeatable search gate passed 10/10 across 18 Kiwix libraries and the trusted
  saved originals;
- the local readiness harness passed 10/10 in a connected baseline, including a real
  route and an exact WHO splint page;
- the 31-surface mobile/UI/PDF audit passed and parsed a populated 76 KiB summary PDF;
- 18 ZIMs, 158 saved-document records, two map archives, the Utah/Idaho route graph,
  Kolibri guest access, and 262,904 FDA rows were visible in the verified runtime; and
- LM Studio was not started or contacted.

These checks do **not** replace the outstanding release gate: reboot Windows, physically
disconnect networking, start the launcher, and repeat the core NOMAD/Kiwix/Kolibri/map/
route/document/print workflow. The connected test is intentionally not described as a
completed offline test.

## Reproducing the profile

1. Install Project NOMAD using the upstream-supported process.
2. Review [`EMERGENCY_LIBRARY_PROFILE.md`](../../EMERGENCY_LIBRARY_PROFILE.md) and
   the exact JSON/CSV manifests; snapshots and URLs age.
3. Preview the bounded Kiwix queue:

   ```bash
   python3 install/install_emergency_library.py --dry-run
   ```

4. Queue only missing archives through NOMAD:

   ```bash
   python3 install/install_emergency_library.py --wait
   ```

5. On Windows, fetch and verify the audited medical replacements:

   ```powershell
   powershell.exe -NoProfile -ExecutionPolicy Bypass -File .\install\download_medical_replacements.ps1 -Action Start
   ```

6. If Utah/Idaho coordinate routing is wanted, review the disk/memory gates in
   [`ROUTING_PREFLIGHT.md`](ROUTING_PREFLIGHT.md), then run the pinned installer.
7. Rerun the search, content, UI, and physically disconnected acceptance checks.

Do not blindly reproduce this 2026 snapshot years later. Obtain the current original
from each primary publisher, recheck its date and terms, update its hash and manifest
row, and rerun the safety/discoverability tests.

## What is intentionally not on GitHub

The following stay on the owner’s laptop and are excluded by `.gitignore`:

- downloaded library `.zim`, `.pmtiles`, PDF, ZIP, map, and Kolibri payloads (the
  two roughly 4.5 MB bootstrap ZIM fixtures and empty Calibre metadata database
  already tracked by upstream remain installer/test assets, not this installed library);
- Docker volumes, built images, generated launcher executables, and local build output;
- Compose files containing generated passwords or application keys;
- `.env` files, credentials, keys, personal household inventories, saved map pins,
  routes, browser profiles, logs, and local AI models; and
- temporary audit captures other than the small evidence files deliberately selected
  for public documentation.

GitHub is the versioned recipe and evidence trail, not the disaster-library mirror.
This keeps the fork reviewable, avoids redistributing source material under mixed
terms, and makes stale safety guidance less likely to masquerade as a maintained
release.

## Known remaining work

The authoritative resumable list is [`NOMAD_COMPLETION_PLAN.md`](NOMAD_COMPLETION_PLAN.md).
The highest-value open items are the physical reboot/disconnection test, measured
library-only power use, a bounded Utah offline-geocoder pilot, optional western-state
routing expansion, and removal of the two low-value Q&A archives after explicit path
approval. Satellite imagery and unauthenticated iPhone/LAN exposure remain optional
projects, not current capabilities.
