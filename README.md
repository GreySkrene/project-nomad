<div align="center">
<img src="admin/public/nomad-primary.svg" width="200" alt="Project NOMAD"/>

# Project NOMAD
### Knowledge That Never Goes Offline

[![Website](https://img.shields.io/badge/Website-projectnomad.us-blue)](https://www.projectnomad.us)
[![Discord](https://img.shields.io/badge/Discord-Join%20Community-5865F2)](https://discord.com/invite/crosstalksolutions)
[![Benchmark](https://img.shields.io/badge/Benchmark-Leaderboard-green)](https://benchmark.projectnomad.us)

</div>

---

Project NOMAD is a self-contained, offline-first knowledge and education server packed with critical tools, knowledge, and AI to keep you informed and empowered — anytime, anywhere.

> [!NOTE]
> **About this fork:** this repository also contains a tested, storage-bounded
> family emergency profile for Project NOMAD. It adds a Night Operations + Field
> Manual interface, a Windows launcher, fixes for large multi-country map
> extraction, a source-first emergency workflow, and a reproducible curated
> library. Downloaded maps, ZIM archives, PDFs, credentials, and other personal
> runtime data are not included. Start with the
> [public project overview](docs/emergency/PUBLIC_PROJECT_OVERVIEW.md), the
> [Family Emergency Library Profile](EMERGENCY_LIBRARY_PROFILE.md), the
> [measured setup report](docs/emergency/NOMAD_SETUP_REPORT.md), and the
> [machine-readable library list](collections/emergency-family-library.json).
> The [content audit](docs/emergency/CONTENT_AUDIT.md) records what is genuinely
> useful, supplemental, incomplete, replaced, or defective; downloaded does not
> automatically mean accepted. Rejected resources stay out of the public profile.
> The model-independent Browse Library groups the installed sources by practical
> need, shows summaries and honest format limitations, and opens original Kiwix
> articles inside a persistent NOMAD reader. The [reader presentation audit](docs/emergency/READER_PRESENTATION_AUDIT.md)
> records the live entry-page check for every installed Kiwix archive.

![Night Operations emergency dashboard](docs/emergency/images/ui-upgrade-live-final.png)

### Emergency-profile quick start

After installing and starting NOMAD, preview or queue the curated Kiwix
selection through NOMAD's supported API:

```bash
python3 install/install_emergency_library.py --dry-run
python3 install/install_emergency_library.py --wait
```

The rejected LibreTexts/zimgit medical archives are intentionally absent. To fetch
the audited Hesperian and WHO replacement set on Windows, use the resumable downloader:

```powershell
powershell.exe -NoProfile -ExecutionPolicy Bypass -File .\install\download_medical_replacements.ps1 -Action Start
```

`-Action Manifest` regenerates the per-file URL, byte, SHA-256, role, and license
ledger at `docs/emergency/MEDICAL_REPLACEMENT_FILES.csv`. Downloaded PDFs are excluded
from Git; the script and reproducibility metadata are public.

The installed content target is approximately 79 GiB, including a detailed
USA/Canada/Mexico vector map. A 2026-11-19 audit found missing high-zoom tiles
around Vancouver/Burnaby in the original extract. A verified 2,617,262,221-byte
British Columbia zoom-15 overlay from the 2026-11-18 source build now supplies those
tiles while preserving the original continental map.

The family profile also includes an optional, CPU-only Valhalla 3.9.1 routing
overlay for Utah and Idaho. It calculates driving, walking, and cycling routes from
saved pins or coordinates without internet access, including turn-by-turn directions,
route preferences, last-route recovery, readable direction export, and GPX export.
The verified graph occupies about 1.4 GB and is private to
NOMAD's Docker network. It does **not** provide address search, live traffic, closures,
fires, weather, evacuation orders, or road-damage awareness. Reproduction details,
hashes, and corridor tests are in the
[routing installation evidence](docs/emergency/evidence/routing-utah-idaho-20261123.json).
After this fork's NOMAD image is installed, reproduce the bounded graph with:

```bash
sudo bash install/install_offline_routing.sh
```

The installer resumes the two official downloads, checks publisher MD5 and local
SHA-256 values, enforces an 8 GiB build ceiling, pins the routing image, waits for
health, and leaves the service private to NOMAD. Review its output before replacing
an existing graph; route snapshots are not live road-condition data.
Safety-critical answers
prioritize original official sources; local AI is optional and is not treated
as an authority.

The Information Lookup page now searches article titles across every installed
Kiwix archive by default, labels the source, favors literal and medical matches,
and limits one archive from crowding out the rest. The regression query `splint`
is covered by automated tests and a deployed browser test against WikiMed and
MedlinePlus. Basic splint guidance was present offline; the defect was that the old
single-archive search made it practically undiscoverable.

Article cards, ranked results, and Kiwix full-text results now open inside NOMAD's
Night Operations reader instead of replacing the entire interface. The shell keeps
the source title, offline-snapshot warning, original-view link, and ranked/spelling-
aware library search available while the original archived article remains intact.
The persistent shell covers installed Kiwix archives and saved source documents:
Markdown gets a Field Manual view, while PDFs use NOMAD's bundled offline PDF.js
reader with page navigation, zoom, full-document text search, page-deep links, and
copyable page citations. The original download remains available. Kolibri remains
separate, and no claim is made that maps, course content, Kiwix, and documents share
one universal index.

The Library Search tab searches passages in both the local knowledge index and a
bounded, page-aware index of saved PDF/Markdown originals that remain in Manual
ingest state. This is deterministic lexical matching: it does not call an LLM, LM
Studio, or an embedding model at query time, and building the disk index does not
change a document's ingest/license decision. It returns one best passage per
original document, keeps the source link beside the excerpt, and deep-links PDFs to
the matching page. Matching uses normalized words and controlled plural forms, so
`splint` can match `splints` without treating `splinter` as medical guidance. Files
without extractable text remain findable by title. Rebuild or resume the local index
inside the deployed admin container with:

```bash
docker exec nomad_admin node /app/scripts/build_document_lexical_index.js
```

Kiwix article full-text search remains a separate, clearly labelled action.
Run `npm run audit:emergency-search` from `admin/` while NOMAD is running to verify
that ten core emergency topics still surface both an accepted Kiwix article and a
trusted saved original; the audit fails if either search surface is missing or the
document index is partial.

After a reboot, physically disconnect networking and run the local-only acceptance
harness from PowerShell. It does not invoke AI or contact an external host:

```powershell
powershell.exe -NoProfile -ExecutionPolicy Bypass -File .\install\test_offline_readiness.ps1
```

The script validates the local interface, article and document search, exact-page
original access, Kiwix, Kolibri guest access, installed maps, private routing, and
unfinished-download state. Its success is offline evidence only when networking was
physically disconnected before it ran.

Opened articles and manuals are recorded in a device-local Recent list, and either
reader can save a reference for one-click return from the Library Browse screen.
These lists live in browser storage, contain only internal NOMAD reader links, and
remain available offline without an account or AI service. Because Kiwix article
content is cross-origin, following an internal article link pauses Save reference
until the tracked article is restored; this prevents NOMAD from silently bookmarking
the prior article under the wrong title. Library inventory waits and failures are
shown separately from a genuinely empty library, with local retry controls. The
Command Center readiness label is based on the running local Kiwix service rather
than an unconditional offline-ready claim.

## Installation & Quickstart
Project NOMAD can be installed on any Debian-based operating system (we recommend Ubuntu 26.04 LTS; 24.04 LTS and Debian 12 are also supported). Installation is completely terminal-based, and all tools and resources are designed to be accessed through the browser, so there's no need for a desktop environment if you'd rather setup NOMAD as a "server" and access it through other clients.

**Before you start:** NOMAD itself needs about **5 GB of disk and under 1 GB of RAM**. The offline content you add afterwards is what actually fills a drive, and the AI Assistant is what drives the memory requirement up. See [Device Requirements](#device-requirements) for both, and the [FAQ](https://www.projectnomad.us/docs/faq) for individual content sizes.

*Note: sudo/root privileges are required to run the install script*

### Quick Install (Debian-based OS Only)
```bash
sudo apt-get update && \
sudo apt-get install -y curl && \
curl -fsSL https://raw.githubusercontent.com/Crosstalk-Solutions/project-nomad/refs/heads/main/install/install_nomad.sh \
  -o install_nomad.sh && \
sudo bash install_nomad.sh
```

Project NOMAD is now installed on your device! Open a browser and navigate to `http://localhost:8080` (or `http://DEVICE_IP:8080`) to start exploring!

For a complete step-by-step walkthrough (including Ubuntu installation), see the [Installation Guide](https://www.projectnomad.us/install). For Windows users, see the [WSL2 install guide](https://www.projectnomad.us/install/wsl2) — community-supported path covering native Docker and Docker Desktop install routes.

### Advanced Installation
For more control over the installation process, copy and paste the [Docker Compose template](https://raw.githubusercontent.com/Crosstalk-Solutions/project-nomad/refs/heads/main/install/management_compose.yaml) into a `docker-compose.yml` file and customize it to your liking (be sure to replace any placeholders with your actual values). Then, run `docker compose up -d` to start the Command Center and its dependencies. Note: this method is recommended for advanced users only, as it requires familiarity with Docker and manual configuration before starting.

## How It Works
NOMAD is a management UI ("Command Center") and API that orchestrates a collection of containerized tools and resources via [Docker](https://www.docker.com/). It handles installation, configuration, and updates for everything — so you don't have to.

**Built-in capabilities include:**
- **AI Chat with Knowledge Base** — local AI chat powered by [Ollama](https://ollama.com/) or you can use OpenAI API compatible software such as LM Studio or llama.cpp, with document upload and semantic search (RAG via [Qdrant](https://qdrant.tech/))
- **Information Library** — offline Wikipedia, medical references, ebooks, and more via [Kiwix](https://kiwix.org/)
- **Education Platform** — Khan Academy courses with progress tracking via [Kolibri](https://learningequality.org/kolibri/)
- **Household Readiness** — browser-local food, water, medication, expiration, outage-food, and portable-power planning with JSON backup; no AI or internet required
- **System Readiness** — one-page checks for local libraries, saved documents, maps, routing, FDA label data, education, downloads, and optional AI state
- **Offline Backup** — export and selectively restore browser-local household, saved-reference, map-view, and route-plan data without a cloud service
- **Offline Maps** — downloadable regional maps via [ProtoMaps](https://protomaps.com) for pan/zoom viewing; this fork can optionally add private Utah/Idaho coordinate-and-pin routing, but not address search or live closures
- **Data Tools** — encryption, encoding, and analysis via [CyberChef](https://gchq.github.io/CyberChef/)
- **Notes** — local note-taking via [FlatNotes](https://github.com/dullage/flatnotes)
- **System Benchmark** — hardware scoring with a [community leaderboard](https://benchmark.projectnomad.us)
- **Apps & Services** — a one-click app catalog (PDF tools, file browser, e-book library, password manager, and more) plus the ability to run your own custom Docker containers
- **Automatic Updates** — opt-in, hands-off updates for the core software, installed apps, and offline content, on a schedule you control
- **Easy Setup Wizard** — guided first-time configuration with curated content collections

NOMAD also includes built-in tools like a Wikipedia content selector, ZIM library manager, and content explorer.

## What's Included

| Capability | Powered By | What You Get |
|-----------|-----------|-------------|
| Information Library | Kiwix | Offline Wikipedia, medical references, survival guides, ebooks |
| AI Assistant | Ollama + Qdrant | Built-in chat with document upload and semantic search |
| Education Platform | Kolibri | Khan Academy courses, progress tracking, multi-user support |
| Offline Maps | ProtoMaps + optional Valhalla | Downloadable maps for offline pan/zoom and saved pins; this fork's verified Utah/Idaho graph adds coordinate-and-pin routes, but not address search or live conditions |
| Household Readiness | Built-in, browser-local | Transparent supply coverage, rotation reminders, outage food timer, and editable portable-power budget |
| System Readiness | Built-in | Partial-failure-safe local capability report with truthful offline limitations |
| Offline Backup | Built-in, browser-local | Allowlisted JSON export and selective restore for emergency workflow state; explicitly not a full disk backup or encrypted archive |
| Data Tools | CyberChef | Encryption, encoding, hashing, and data analysis |
| Notes | FlatNotes | Local note-taking with markdown support |
| System Benchmark | Built-in | Hardware scoring, Builder Tags, and community leaderboard |
| Apps & Services | Built-in | One-click app catalog + bring-your-own custom Docker containers |

## Device Requirements
While many similar offline survival computers are designed to be run on bare-minimum, lightweight hardware, Project NOMAD is quite the opposite. To install and run the
available AI tools, we highly encourage the use of a beefy, GPU-backed device to make the most of your install.

At its core, however, NOMAD is still very lightweight. For a barebones installation of the management application itself, the following minimal specs are required:

*Note: Project NOMAD is not sponsored by any hardware manufacturer and is designed to be as hardware-agnostic as possible. The hardware listed below is for example/comparison use only*

#### Minimum Specs
- Processor: 2 GHz dual-core processor or better
- RAM: 4GB system memory (the whole stack without AI runs in under 1 GB)
- Storage: At least 5 GB free disk space (plan for 10 GB to install comfortably)
- OS: Debian-based (Ubuntu 26.04 LTS recommended)
- Stable internet connection (required during install only)

Adding the AI Assistant brings the install to roughly **25 GB**, because Ollama and a general-purpose model are both large, and a model needs about its download size in memory while it answers. That memory comes from VRAM if you have a discrete GPU and from system RAM if you do not, which is the single biggest reason the figures below are so much higher.

To run LLMs and other included AI tools:

#### Optimal Specs
- Processor: AMD Ryzen 7 or Intel Core i7 or better
- RAM: 32 GB system memory
- Graphics: NVIDIA RTX 3060 or AMD equivalent or better (more VRAM = run larger models)
- Storage: At least 250 GB free disk space (preferably on SSD)
- OS: Debian-based (Ubuntu 26.04 LTS recommended)
- Stable internet connection (required during install only)

**For detailed build recommendations at three price points ($150–$1,000+), see the [Hardware Guide](https://www.projectnomad.us/hardware).**

Again, Project NOMAD itself is quite lightweight — it's the tools and resources you choose to install with NOMAD that will determine the specs required for your unique deployment

#### Running AI models on a different host
By default, NOMAD's installer will attempt to setup Ollama on the host when the AI Assistant is installed. However, if you would like to run the AI model on a different host, you can go to the settings of the AI assistant and input a URL for either an ollama or OpenAI-compatible API server (such as LM Studio).  
Note that if you use Ollama on a different host, you must start the server with this option: `OLLAMA_HOST=0.0.0.0`.  
Ollama is the preferred way to use the AI assistant, as it has features such as model download that OpenAI API does not support. So when using LM Studio, for example, you will have to use LM Studio to download models.
You are responsible for the setup of Ollama/OpenAI server on the other host.

## Frequently Asked Questions (FAQ)
For answers to common questions about Project NOMAD, please see our [FAQ](FAQ.md) page.

## About Internet Usage & Privacy
Project NOMAD is designed for offline usage. An internet connection is only required during the initial installation (to download dependencies) and if you (the user) decide to download additional tools and resources at a later time. Otherwise, NOMAD does not require an internet connection and has ZERO built-in telemetry.

To test internet connectivity, NOMAD first attempts to make a request to Cloudflare's utility endpoint, `https://1.1.1.1/cdn-cgi/trace`. If that endpoint is unreachable (for example, because your network blocks `1.1.1.1`), it falls back to other endpoints the application already contacts (the GitHub API and the Project NOMAD API) and considers the connection online if any of them respond.

You can override the endpoint used for this check in two ways. The connectivity test URL can be configured from the UI under **Settings → Advanced** (stored locally on your instance), or you can set the `INTERNET_STATUS_TEST_URL` environment variable. When set, the environment variable always takes precedence over the UI-configured value. If neither is set, the built-in defaults above are used.

## About Security
By design, Project NOMAD is intended to be open and available without hurdles — it includes no authentication. If you decide to connect your device to a local network after install (e.g. for allowing other devices to access its resources), you can block/open ports to control which services are exposed.

**Will authentication be added in the future?** Maybe. It's not currently a priority, but if there's enough demand for it, we may consider building in an optional authentication layer in a future release to support use cases where multiple users need access to the same instance but with different permission levels (e.g. family use with parental controls, classroom use with teacher/admin accounts, etc.). We have a suggestion for this on our public roadmap, so if this is something you'd like to see, please upvote it here: https://roadmap.projectnomad.us/posts/1/user-authentication-please-build-in-user-auth-with-admin-user-roles

For now, we recommend using network-level controls to manage access if you're planning to expose your NOMAD instance to other devices on a local network. NOMAD is not designed to be exposed directly to the internet, and we strongly advise against doing so unless you really know what you're doing, have taken appropriate security measures, and understand the risks involved.

## Contributing
Contributions are welcome and appreciated! Please see [CONTRIBUTING.md](CONTRIBUTING.md) for guidelines on how to contribute to the project.

### Testing Auto-Updates (Dry Run)

The Command Center can automatically install **minor/patch** updates of itself during a configurable window, after a cool-off period, and only when pre-flight checks pass (sufficient disk for the new image, no downloads or app installs in progress). Major versions always require a manual update.

Because exercising this logic with real version bumps is impractical, an Ace command runs the **entire decision pipeline without ever triggering an update**. Run it from the `admin/` directory:

```bash
# 1) Deterministic scenario suite — no network, DB, or Docker required.
#    Proves every branch (major-only, cool-off, prerelease/draft, window wrap, …)
#    and exits non-zero on failure, so it's safe to wire into CI.
node ace auto-update:dry-run --scenarios

# 2) Simulate "what would happen if I were running 1.32.0 right now?"
#    against the LIVE GitHub releases feed and real pre-flight checks:
node ace auto-update:dry-run --current=1.32.0 --force-enabled

# 3) Fully offline simulation with a canned release list and a fixed clock:
node ace auto-update:dry-run --current=1.32.0 --force-enabled \
  --releases-file=./fixtures/releases.json --now=2026-06-04T21:00:00Z \
  --window-start=20:00 --window-end=23:00 --cooloff=72 --skip-preflight
```

It prints the resolved decision — current version, whether the clock is inside the window, the eligible target (if any), and pre-flight blockers — ending in a clear verdict such as `WOULD UPDATE → v1.33.2` or `WOULD NOT UPDATE (outside-window): …`. **No real update is ever requested.**

| Flag | Description |
|------|-------------|
| `--scenarios` | Run the built-in deterministic scenario suite and exit |
| `--current=<version>` | Simulate this currently-running version (e.g. `1.32.0`) |
| `--force-enabled` | Treat auto-update as enabled, ignoring the saved setting |
| `--cooloff=<hours>` | Override the cool-off period |
| `--window-start=<HH:MM>` / `--window-end=<HH:MM>` | Override the update window |
| `--now=<ISO timestamp>` | Simulate the clock at a specific time |
| `--releases-file=<path>` | Use a local JSON releases array instead of fetching GitHub (offline) |
| `--skip-preflight` | Bypass the Docker/disk/queue pre-flight checks |

## Community & Resources

- **Website:** [www.projectnomad.us](https://www.projectnomad.us) - Learn more about the project
- **Discord:** [Join the Community](https://discord.com/invite/crosstalksolutions) - Get help, share your builds, and connect with other NOMAD users
- **Benchmark Leaderboard:** [benchmark.projectnomad.us](https://benchmark.projectnomad.us) - See how your hardware stacks up against other NOMAD builds
- **FAQ:** [FAQ.md](FAQ.md) - Find answers to frequently asked questions
- **Community Add-Ons:** [admin/docs/community-add-ons.md](admin/docs/community-add-ons.md) - Third-party content packs built by the community

## License

Project NOMAD is licensed under the [Apache License 2.0](LICENSE).

## Helper Scripts
Once installed, Project NOMAD has a few helper scripts should you ever need to troubleshoot issues or perform maintenance that can't be done through the Command Center. All of these scripts are found in Project NOMAD's install directory, `/opt/project-nomad`

###

###### Start Script - Starts all installed project containers
```bash
sudo bash /opt/project-nomad/start_nomad.sh
```
###

###### Stop Script - Stops all installed project containers
```bash
sudo bash /opt/project-nomad/stop_nomad.sh
```
###

###### Update Script - Attempts to pull the latest images for the Command Center and its dependencies (i.e. mysql) and recreate the containers. Note: this *only* updates the Command Center containers. It does not update the installable application containers - that should be done through the Command Center UI
```bash
sudo bash /opt/project-nomad/update_nomad.sh
```

###### Uninstall Script - Need to start fresh? Use the uninstall script to make your life easy. Note: this cannot be undone!
```bash
curl -fsSL https://raw.githubusercontent.com/Crosstalk-Solutions/project-nomad/refs/heads/main/install/uninstall_nomad.sh -o uninstall_nomad.sh && sudo bash uninstall_nomad.sh
```
