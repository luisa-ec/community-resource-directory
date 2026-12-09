# Waypoint Week 4 — Change log

## Data integration and failure handling
- Corrected the data-source mismatch: the directory now fetches `data/resources.json` directly.
- Removed the duplicate `resources-data.js` data source.
- Added asynchronous JSON loading with HTTP response checks and JSON parsing.
- Added validation for the top-level resources array, stable IDs, duplicate IDs, names and supported categories.
- Added safe defaults for optional fields so incomplete records do not crash rendering.
- Kept resource text rendering through DOM `textContent`.
- Added a loading status and a separate empty-dataset message.
- Kept the existing error message and connected Retry to a fresh JSON request.
- Added missing/broken image fallback handling.
- Updated resource profile fields to tolerate missing optional values.
- Added `DATA-SCHEMA.md`, `ASSET-CREDITS.md` and `WEEK4-TEST-RECORD.md`.

## Image-quality finding
The existing 50 images are AI-generated illustrative JPGs, each 720 × 480 pixels. Their paths are present, but their visual style does not meet the desired authentic-photography direction. Replacing them with licensed real photographs remains an outstanding task and must be documented honestly.

## Verification status
Static file checks can confirm JSON validity, record counts, unique IDs, image paths and JavaScript syntax. Browser tests must be run manually using Live Server and recorded in `WEEK4-TEST-RECORD.md`. Do not mark browser tests as passed before running them.
