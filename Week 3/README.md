# Waypoint — Community Resource Directory

## Project overview
Waypoint is a responsive community resource directory prototype created for the Ishvexa Hub Web Development Internship. It helps visitors explore fictional education, health, employment, housing and youth-support resources across Southern Africa.

**Demonstration notice:** all resource organisations, addresses and phone numbers are fictional. The directory does not send real applications or enquiries. The 50 resource images are AI-generated illustrative images and do not depict verified organisations or facilities.

## Week 3 feature
The main workflow is:
1. Open the Resources page.
2. Type part of a resource name, location, category or keyword.
3. Review up to six autocomplete suggestions.
4. Select a suggestion or continue typing.
5. Apply a category filter, if needed.
6. Open View profile to see the resource's details and image.
7. Close the profile, or reset the filters to restore all 50 resources.

Autocomplete supports partial matches, Arrow Up/Down, Enter and Escape. Search and category filtering are combined. A no-results message appears when nothing matches.

## Data source: static local JSON (not a backend)
Resource data is stored in `data/resources.json` and loaded by `script.js` using the browser Fetch API. This is a local static JSON data file. It is **not** a database, server-side backend, or live API. The data is separated from the display logic so the resource list can be edited without rewriting the card-rendering code.

The data file includes stable numeric IDs, name, category, description, country, city, fictional address, opening hours, fictional phone, tags, image path, alt text and a demonstration source label.

## Run locally
1. Extract the project folder.
2. Open the `main` folder in Visual Studio Code.
3. Install/open the **Live Server** extension if it is not already available.
4. Right-click `index.html` and choose **Open with Live Server**.
5. Navigate to Resources and test the directory.

Do not open the HTML file directly using `file://` for this version. Fetching a local JSON file is expected to run through a local web server such as Live Server.

## Project structure
- `index.html` — homepage and featured resources
- `resource.html` — resource directory, filters and profile dialog
- `about.html` — project information
- `styles.css` — shared design tokens and responsive styles
- `script.js` — navigation, JSON loading, rendering, search, filters and profile interaction
- `data/resources.json` — 50 fictional resource records
- `images/resources/` — 50 individual generated image files, organised by category

## Images and credits
Images were generated specifically as illustrative assets for this educational prototype. They are not real photographs of the named resources and should not be used to identify actual service locations. They are included locally in the repository so the project does not depend on an external image URL at runtime.

## Validation performed while preparing this package
The following checks were run on the project files: JSON parses successfully; exactly 50 records exist; there are 10 records in each of the five categories; all 50 IDs are unique; all 50 image paths exist and are unique; and `node --check script.js` passed.

The browser automation runner in the preparation environment was blocked from opening local pages, so the interactive browser tests below are intentionally marked **Not run yet**. Please run them with Live Server on your laptop and update Actual result and Status before submission.

## Week 3 manual test record
**Important:** fill in Actual result and Status after running the test in a browser. Do not mark a test passed before checking it.

| # | Test | Expected result | Actual result | Status |
|---|---|---|---|
| 1 | Open Resources using Live Server | Resource data loads and 50 cards are available | Not run yet | Pending |
| 2 | Search a partial name, e.g. `Bright` | Matching suggestions appear | Not run yet | Pending |
| 3 | Search partial text with multiple matches | Suggestion list is limited to six | Not run yet | Pending |
| 4 | Search a no-match term | No suggestions and no-results feedback appear | Not run yet | Pending |
| 5 | Select a suggestion with mouse/touch | Search is applied and matching resource is shown | Not run yet | Pending |
| 6 | Use Arrow Down/Up and Enter | Suggestions can be navigated and selected by keyboard | Not run yet | Pending |
| 7 | Press Escape while suggestions are open | Suggestions close and search remains usable | Not run yet | Pending |
| 8 | Apply category and keyword together | Only records matching both are displayed | Not run yet | Pending |
| 9 | Reset search and category | All 50 resources return | Not run yet | Pending |
| 10 | Open and close a profile | Correct name, image and details appear; focus returns to trigger | Not run yet | Pending |
| 11 | Test at 360px, 768px and 1440px | Layout remains readable with no horizontal overflow | Not run yet | Pending |
| 12 | Temporarily rename `resources.json` and retry | Error message and Retry control are shown | Not run yet | Pending |

## Known limitations
- Data is local and fictional; no database or live backend is connected.
- Search suggestions are generated from the loaded local records.
- No real service application, booking or enquiry is submitted.
- Verify all tests in the browser before submitting the completed test record.

## Week 3 revision log
| Issue or improvement | Change made | Status |
|---|---|---|
| Directory contained 12 records | Expanded fictional dataset to 50 records | Implemented in files; browser test pending |
| Resource data was embedded in JavaScript | Moved records into `data/resources.json` | Implemented in files; browser test pending |
| Cards lacked images | Added one unique generated image file per resource | Implemented in files; image loading test pending |
| Autocomplete needed partial/no-match and keyboard testing | Added accessible suggestion list with keyboard selection | Implemented in files; browser test pending |
| Resource loading needed feedback | Added loading and error/retry handling for JSON fetch | Implemented in files; browser test pending |
| Profile needed visual information | Added the resource image to the profile dialog | Implemented in files; browser test pending |

## Progress posts
- Wednesday post link: add after publishing
- Friday post link: add after publishing

## Tools and AI assistance
HTML, CSS and JavaScript were adapted from the user's existing Waypoint project. AI assistance was used to help plan and implement the JSON data structure, resource records, image assets, search interactions and documentation. The developer should review, understand, test and explain the code before submission.
