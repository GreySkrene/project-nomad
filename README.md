<div align="center">
<img src="admin/public/nomad-primary.svg" width="200" alt="Project NOMAD"/>

# Project NOMAD
### Knowledge That Never Goes Offline

[![Website](https://img.shields.io/badge/Website-projectnomad.us-blue)](https://www.projectnomad.us)
[![Emergency profile](https://img.shields.io/badge/Profile-family_emergency-D05A16)](EMERGENCY_LIBRARY_PROFILE.md)
[![Offline first](https://img.shields.io/badge/Use-offline_first-2F855A)](docs/emergency/PUBLIC_PROJECT_OVERVIEW.md)
[![License](https://img.shields.io/badge/License-Apache--2.0-blue)](LICENSE)

</div>

---

Project NOMAD is an open-source, self-hosted knowledge and education server that keeps useful information on hardware you control. Its browser-based Command Center brings together offline Kiwix libraries, Kolibri courses, maps, saved documents, local tools, and optional AI, so reference material can remain available when internet or cellular service is unavailable.

## What this fork adds

This GreySkrene fork adapts NOMAD into a source-first family emergency workstation. It adds a calmer Night Operations interface, audited emergency and equipment resources, spelling-aware search across every installed Kiwix library, page-level search and citations for saved manuals, persistent source readers, detailed regional maps and offline Utah/Idaho routing, household-readiness tools, local backup and printable summaries, and a Windows launcher. AI remains optional: tested small local models changed safety-critical instructions, so the emergency workflow leads with trusted search results and original documents instead of generated answers.

<p align="center">
  <img src="docs/emergency/images/ui-upgrade-live-final.png" width="100%" alt="Project NOMAD Night Operations command center"/>
  <br/>
  <em>Night Operations command center: emergency references and local tools before optional compute-heavy features.</em>
</p>

### Improvements at a glance

| Area | What was improved |
|---|---|
| **Find the right source** | One title-first search across all 18 installed Kiwix archives, offline spelling help, literal/medical intent ranking, source diversity, and a separate full-text action. Queries such as `splint` now prioritize WikiMed and MedlinePlus instead of unrelated names. |
| **Search saved manuals without AI** | Deterministic passage search across 127 of 128 stored originals, one best passage per source, exact normalized words, controlled plurals, and page-deep PDF results. No LM Studio, Ollama, embedding call, or internet query is needed at search time. |
| **Keep context while reading** | Kiwix articles open inside a persistent NOMAD shell. PDF.js provides offline page navigation, zoom, document search, page links, and copyable citations; Markdown receives a Field Manual presentation. Recent and saved references remain device-local. |
| **Audit the actual content** | Every content class is recorded as core, practical, background, supplemental, defective, replaced, or pending. Incomplete LibreTexts and zimgit medical bundles were removed only after validated WHO, Hesperian, and Oregon State replacements were installed. |
| **Navigate offline** | A detailed USA/Canada/Mexico vector map, repaired British Columbia coverage, pins, and a private Utah/Idaho Valhalla graph provide route alternatives, preferences, turn lists, GPX/text export, recovery, and printing. Routes never claim live closures or conditions. |
| **Operate a household** | System Readiness, food/water/medication and 640 Wh power planning, an outage-food timer, ration arithmetic, selective local JSON backup, and a printable emergency summary all work without AI. |
| **Run it on Windows** | A small launcher can start, open, inspect, and stop the stack and includes a real NOMAD taskbar icon. Guest-first Kolibri access removes the normal login stop while preserving administration. |
| **Make failures visible** | Loading, empty, partial, failed, stale-snapshot, title-only, optional-AI, and unavailable-routing states are distinct. A repeatable mobile/accessibility audit covers 31 user-facing surfaces at 390 × 844. |

### Advanced search stays above the source

<p align="center">
  <img src="docs/emergency/images/library-reader-advanced-search-splint.png" width="100%" alt="Cross-library ranked search above the offline WikiMed splint article"/>
  <br/>
  <em>A real offline query across every installed article library. Medical and task-oriented results stay above the original WikiMed article, with its source identity, snapshot warning, full-text fallback, and save controls intact.</em>
</p>

The same interface provides spelling assistance and can narrow the scope to one archive. Saved PDF and Markdown originals use a separate passage index so results can link to the matching page. The evidence behind those claims is in the [setup report](docs/emergency/NOMAD_SETUP_REPORT.md) and [content audit](docs/emergency/CONTENT_AUDIT.md).

### Search results open on the original page

<p align="center">
  <img src="docs/emergency/images/page-cited-who-pdf-reader.png" width="100%" alt="Project NOMAD opening WHO Basic Emergency Care directly to the fracture immobilization guidance on page 191"/>
  <br/>
  <em>The saved-document search deep-links to page 191 of the locally stored WHO Basic Emergency Care workbook. The offline reader keeps page navigation, full-document search, zoom, citation copying, and the original download together.</em>
</p>

This source-first path is the intended safety-critical workflow: find a relevant passage, inspect the issuing organization and publication date, then read and cite the original page instead of relying on a generated summary.

### Offline routes render on the detailed map

<p align="center">
  <img src="docs/emergency/images/offline-route-planner.png" width="100%" alt="Project NOMAD displaying a fully offline West Jordan to Marysvale route on the detailed Utah map"/>
  <br/>
  <em>A live local West Jordan-to-Marysvale calculation rendered the selected 181.3-mile route over the installed vector map. The private Utah/Idaho graph, route preferences, directions, and map overlay work without an AI model.</em>
</p>

Routes are snapshot-based. They do not include live closures, evacuation orders, traffic, fires, weather, or road damage, so the interface keeps that warning next to both the map and directions.

<details>
<summary><strong>See the model-free household readiness planner</strong></summary>

![Project NOMAD household water, food, medication, and readiness planner](docs/emergency/images/household-readiness-planner.png)

The illustrative two-person profile shows transparent seven-day water and calorie arithmetic, medication reserve, prioritized gaps, backup/export controls, and a printable summary. The planner remains browser-local and requires neither internet access nor an AI model.

</details>

<details>
<summary><strong>See the Field Manual documentation style</strong></summary>

![Project NOMAD Field Manual documentation theme](docs/emergency/images/ui-upgrade-docs-final.png)

</details>

## Verified emergency profile

The current installation stays below the requested 100 GiB content ceiling. The latest measured logical storage under NOMAD is approximately **80.4 GiB**:

| Content | Measured size/state | Role |
|---|---:|---|
| Kiwix libraries | 18 archives; 36.92 GiB | Wikipedia, WikiMed, MedlinePlus, NHS medicines, Ready.gov, repair, cooking, gardening, and clearly labelled supplements |
| Offline maps | About 34 GiB | USA, Canada, and Mexico vector detail through zoom 15, including the British Columbia repair overlay |
| Kolibri education | About 6.3 GiB | Selected PhET, Blockly Games, School of Thought, Khan Academy, and Sikana material |
| Original documents | About 0.9 GiB | Official emergency guidance, manuals, quick references, and validated medical replacements |
| Utah/Idaho routing | About 1.40 GiB | Offline coordinate, pin, and map-click routes using a private local graph |

Downloaded maps, ZIM archives, PDFs, credentials, personal plans, and runtime databases are intentionally **not** committed. GitHub contains the source code, manifests, hashes, audit evidence, and resumable installers needed to understand or reproduce the profile.

### Evidence, not just feature claims

- The fixed emergency search gate passed **10/10** across all 18 Kiwix archives and trusted saved originals.
- The document index provided passage search for **127 of 128** stored originals; the graphical Idaho highway map remains honestly title-only.
- The focused household/readiness suite passed **22/22**.
- The consolidated **31-surface** mobile, accessibility, persistence, and PDF audit passed.
- The connected readiness baseline passed **10/10**, including a real West Jordan-to-Marysvale route and the exact WHO splint page.
- The remaining release gate is a Windows reboot followed by a **physical network disconnection**. A connected baseline is not presented as proof of offline operation.

> [!IMPORTANT]
> Stored maps, weather material, road information, medical documents, drug labels, and hazard guidance are snapshots. They do not contain current closures, alerts, evacuation orders, recalls, fires, contamination notices, or patient-specific medical advice. NOMAD has no built-in authentication and should not be exposed directly to the public internet.

### Project records

| Start here | What it contains |
|---|---|
| [Public project overview](docs/emergency/PUBLIC_PROJECT_OVERVIEW.md) | What was downloaded, where it came from, improvements, failed experiments, screenshots, and publish boundaries |
| [Family Emergency Library Profile](EMERGENCY_LIBRARY_PROFILE.md) | Reproducible content selection and operating assumptions |
| [Resource manifest](docs/emergency/RESOURCE_MANIFEST.csv) | Publisher, date, size, status, integration, and offline-use basis |
| [Content audit](docs/emergency/CONTENT_AUDIT.md) | Usefulness and completeness decisions for installed content |
| [Setup report](docs/emergency/NOMAD_SETUP_REPORT.md) | Measured installation state, tests, known limitations, and update procedure |
| [Completion plan](docs/emergency/NOMAD_COMPLETION_PLAN.md) | Finished work and the resumable remaining queue |

<details>
<summary><strong>Reproduce the curated emergency content</strong></summary>

The commands below expect a running NOMAD installation. Review the manifests before downloading: snapshots age, URLs move, and another household may need a different selection.

Preview and then queue only missing Kiwix archives through NOMAD's supported API:

```bash
python3 install/install_emergency_library.py --dry-run
python3 install/install_emergency_library.py --wait
```

Download and verify the audited medical replacement set on Windows:

```powershell
powershell.exe -NoProfile -ExecutionPolicy Bypass -File .\install\download_medical_replacements.ps1 -Action Start
```

`-Action Manifest` regenerates the per-file URL, byte count, SHA-256, role, and license ledger at [`MEDICAL_REPLACEMENT_FILES.csv`](docs/emergency/MEDICAL_REPLACEMENT_FILES.csv). The rejected LibreTexts and zimgit medical archives are intentionally absent.

Install the bounded Utah/Idaho routing graph only after reviewing the [routing preflight](docs/emergency/ROUTING_PREFLIGHT.md):

```bash
sudo bash install/install_offline_routing.sh
```

After rebooting and physically disconnecting networking, run the model-free local acceptance harness:

```powershell
powershell.exe -NoProfile -ExecutionPolicy Bypass -File .\install\test_offline_readiness.ps1
```

The harness checks NOMAD, unfinished downloads, Kiwix, Kolibri guest access, both maps, routing, a real route, saved-document search, and an exact original-source page. It proves offline operation only when the network is actually disconnected first.

</details>

## Installation

Project NOMAD's standard installer targets Debian-based systems; Ubuntu 26.04 LTS is recommended upstream, with Ubuntu 24.04 LTS and Debian 12 also supported. Windows uses the community-supported WSL2 route.

```bash
sudo apt-get update && \
sudo apt-get install -y curl && \
curl -fsSL https://raw.githubusercontent.com/Crosstalk-Solutions/project-nomad/refs/heads/main/install/install_nomad.sh \
  -o install_nomad.sh && \
sudo bash install_nomad.sh
```

Open `http://localhost:8080` or `http://DEVICE_IP:8080`. The command above installs the supported upstream base; this fork's custom source must be built/deployed separately before its added UI and workflows appear. See the upstream [Installation Guide](https://www.projectnomad.us/install) and [WSL2 guide](https://www.projectnomad.us/install/wsl2).

<details>
<summary><strong>Advanced installation and architecture</strong></summary>

NOMAD is a management UI and API that orchestrates containerized local services through Docker. The standard stack can include Kiwix, Kolibri, Qdrant, Ollama, maps, notes, data tools, a drug reference, and optional applications.

For a manual installation, copy the upstream [`management_compose.yaml`](https://raw.githubusercontent.com/Crosstalk-Solutions/project-nomad/refs/heads/main/install/management_compose.yaml), replace every placeholder, and run `docker compose up -d`. This path assumes familiarity with Docker, volumes, networking, backups, and updates.

The emergency fork adds application routes and services for:

- `/library-search`, `/library/read`, and `/library/document`;
- `/readiness`, `/emergency-planner`, `/emergency-summary`, and `/local-backup`;
- private offline route calculation through the maps API; and
- deterministic local document indexing and release-gate audits.

The local production image is intentionally pinned in the measured deployment. Review and rebuild these changes when rebasing onto a newer upstream NOMAD release.

</details>

<details>
<summary><strong>Device requirements and optional AI</strong></summary>

NOMAD itself is comparatively light; downloaded content and AI models determine most storage and memory needs.

**Minimum base installation**

- 2 GHz dual-core processor or better
- 4 GB RAM
- 5 GB free storage, with 10 GB recommended for installation headroom
- Debian-based OS
- Internet access during initial installation and content updates

**Typical AI-capable installation**

- Modern Ryzen 7/Core i7-class processor
- 32 GB RAM
- Discrete GPU with useful VRAM
- 250 GB or more SSD storage

See the upstream [Hardware Guide](https://www.projectnomad.us/hardware) for current examples. Ollama may run locally or NOMAD can use an OpenAI-compatible endpoint such as LM Studio. A remote model host must be available during use; that is a weak dependency during a power outage.

This emergency profile deliberately works without a running model. Search, Kiwix, maps, routes, Kolibri, manuals, planning, backup, and printing remain available in the low-power model-free path.

</details>

<details>
<summary><strong>Privacy, networking, and security</strong></summary>

NOMAD has no built-in telemetry and is intended to operate after initial installation without internet access. It performs a configurable internet-status check, but that status is not proof that every resource is locally complete.

NOMAD currently has no built-in authentication. Keep it on a trusted device or controlled local network, restrict exposed ports, and do not publish it directly to the internet. Kolibri's guest learning route does not remove its separate administrator account.

The household planner, recent/saved references, map view, and route drafts live in browser storage. The selective JSON backup is unencrypted and is not a full-system backup. Do not store sensitive household information until the privacy and encryption tradeoffs are acceptable for your use.

See [`SECURITY.md`](SECURITY.md) and the [feature/UI audit](docs/emergency/NOMAD_FEATURE_UI_AUDIT_2026-11-25.md).

</details>

<details>
<summary><strong>Development, testing, and maintenance commands</strong></summary>

Run focused emergency search verification from `admin/` while NOMAD is available:

```bash
npm run audit:emergency-search
```

Run the broad local UI audit from `admin/`:

```bash
node scripts/audit_local_ui.mjs
```

The auto-update decision pipeline has a non-mutating dry-run mode:

```bash
node ace auto-update:dry-run --scenarios
node ace auto-update:dry-run --current=1.32.0 --force-enabled
```

Installed helper scripts normally live under `/opt/project-nomad`:

```bash
sudo bash /opt/project-nomad/start_nomad.sh
sudo bash /opt/project-nomad/stop_nomad.sh
sudo bash /opt/project-nomad/update_nomad.sh
```

The update helper updates the Command Center stack, not every optional application. Review release notes, preserve local manifests and rollback files, and retest custom behavior before replacing the pinned fork image.

Contributions are welcome; see [`CONTRIBUTING.md`](CONTRIBUTING.md).

</details>

## Community and upstream resources

- [Project NOMAD website](https://www.projectnomad.us)
- [Installation guide](https://www.projectnomad.us/install)
- [Hardware guide](https://www.projectnomad.us/hardware)
- [FAQ](FAQ.md)
- [Community add-ons](admin/docs/community-add-ons.md)
- [Discord community](https://discord.com/invite/crosstalksolutions)
- [Benchmark leaderboard](https://benchmark.projectnomad.us)
- [Upstream repository](https://github.com/Crosstalk-Solutions/project-nomad)

## License

Project NOMAD and this fork are licensed under the [Apache License 2.0](LICENSE).
