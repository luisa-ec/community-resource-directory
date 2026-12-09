# Waypoint Week 4 — Data-state and regression test record

**Important:** These are test instructions and expected outcomes. Enter actual outcomes and mark Pass/Fail only after running each test in a browser using VS Code Live Server.

## Four required data-state tests

| ID | Test setup/action | Expected result | Actual result | Status |
|---|---|---|---|---|
| D1 | Open `resource.html` with the normal `data/resources.json` file | Loading feedback appears, then 50 valid resources render | Not run yet | Pending |
| D2 | Back up the JSON file, temporarily set `"resources": []`, reload | Empty-data message appears; page does not crash | Not run yet | Pending |
| D3 | Back up JSON, remove the `description` from one record, reload | Record still renders and uses the description fallback | Not run yet | Pending |
| D4 | Temporarily rename `data/resources.json`, reload, then restore it and press Retry | Failure message appears; Retry fetches the restored JSON and resources return | Not run yet | Pending |

### How to run D2–D4 safely
1. Make a backup copy of `data/resources.json` outside the project folder.
2. Change only the test data needed for the test.
3. Reload the page using Live Server.
4. Record what actually happened.
5. Restore the original JSON immediately after each test.
6. Confirm all 50 resources load again before continuing.

For D3, `description` is optional and should fall back gracefully. Also test a missing image path to confirm the image fallback appears.

## Week 3 workflow regression checks

| ID | Check | Expected result | Actual result | Status |
|---|---|---|---|---|
| R1 | Homepage and featured resources | Homepage loads; featured resources appear | Not run yet | Pending |
| R2 | Resources page | Directory loads all 50 valid records | Not run yet | Pending |
| R3 | About page | Page loads and navigation remains usable | Not run yet | Pending |
| R4 | Logo and navigation links | Correct pages open | Not run yet | Pending |
| R5 | Active-page indicator | Current page is indicated | Not run yet | Pending |
| R6 | Mobile menu open/close | Menu toggles and expanded state updates | Not run yet | Pending |
| R7 | Mobile menu Escape | Menu closes and focus returns to menu button | Not run yet | Pending |
| R8 | Search by partial name | Matching resources/suggestions appear | Not run yet | Pending |
| R9 | Search by location | Matching resources appear | Not run yet | Pending |
| R10 | No-match search | No-results feedback appears | Not run yet | Pending |
| R11 | Category filter and search together | Both filters apply together | Not run yet | Pending |
| R12 | Reset filters | Search clears and all 50 resources return | Not run yet | Pending |
| R13 | Autocomplete keyboard controls | Arrow keys, Enter and Escape work | Not run yet | Pending |
| R14 | View Profile | Correct resource details and image appear | Not run yet | Pending |
| R15 | Close profile and Escape | Dialog closes and focus returns appropriately | Not run yet | Pending |
| R16 | Broken image | A readable fallback appears without breaking the card | Not run yet | Pending |
| R17 | Responsive width 360px | No horizontal overflow; content remains usable | Not run yet | Pending |
| R18 | Responsive width 768px | Layout remains readable | Not run yet | Pending |
| R19 | Responsive width 1440px | Desktop layout remains readable | Not run yet | Pending |
| R20 | Console and Network review | No unexpected errors; JSON request succeeds | Not run yet | Pending |
| R21 | Internal links | No broken local navigation links | Not run yet | Pending |

## Browser and environment
- Operating system: record your device/OS
- Browser and version: record actual browser/version
- Local server: VS Code Live Server
- Screen widths: 360px, 768px and 1440px
- Date tested: fill in after testing
- Tester: project developer

## Outstanding image-quality review
The supplied project contains 50 AI-generated illustrative JPG files at 720 × 480 pixels. The files are present and their paths are valid, but their generated appearance does not meet the intended authentic-photography direction. Replace them with appropriately licensed real photographs, update the asset credits, and recheck crop, alt text, image loading and mobile presentation. Do not describe this replacement as completed until it has been done.
