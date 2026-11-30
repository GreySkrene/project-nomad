# Emergency Profile Documentation

This directory contains the measured reports and test evidence behind the
[Family Emergency Library Profile](../../EMERGENCY_LIBRARY_PROFILE.md).

- [Public project overview](PUBLIC_PROJECT_OVERVIEW.md) — a visitor-friendly account
  of what was downloaded, where it came from, what was tried or rejected, every major
  software/UI improvement, the publish boundary, screenshots, and reproduction steps.
- [Setup report](NOMAD_SETUP_REPORT.md) — installed services, storage, content,
  verified limitations, and remaining offline tests.
- [Completion plan](NOMAD_COMPLETION_PLAN.md) — resumable checklist and current
  project state.
- [Resource manifest](RESOURCE_MANIFEST.csv) — what was selected, why, source
  or publisher, date, storage estimate, and integration status.
- [Master content audit](CONTENT_AUDIT.md) and
  [74-item inventory](CONTENT_INVENTORY.csv) — actual completeness, usefulness,
  defects, and evidence-backed status for every installed content class.
- [Installed PDF audit](PDF_CONTENT_AUDIT.md) — all 37 PDFs, 6,068 pages,
  source dates, emergency roles, and confirmed gaps.
- [AI/RAG acceptance report](NOMAD_ACCEPTANCE_TEST_REPORT.md) — evidence for
  keeping source search ahead of generated safety instructions.
- [UI audit](NOMAD_UI_AUDIT.md) — design investigation that led to the Night
  Operations + Field Manual interface.
- [Emergency prompt](NOMAD_EMERGENCY_SYSTEM_PROMPT.md) and
  [safety prompt](NOMAD_SAFETY_PROMPT.md) — retained for reproducibility; prompt
  rules alone did not make the tested small models safe enough.
- [`evidence/`](evidence/) — raw search/model results plus PDF, PMTiles, Kolibri,
  and Qdrant audit reports.
- [`images/`](images/) — final interface screenshots used by public docs.

Downloaded PDFs, ZIMs, maps, Kolibri channels, database files, and credentials
are intentionally excluded from Git.
