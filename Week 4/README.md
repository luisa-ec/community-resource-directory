# Waypoint — Community Resource Directory

## Project overview
Waypoint is a responsive community resource directory prototype created for the Ishvexa Hub Web Development Internship. It helps visitors explore fictional education, health, employment, housing and youth-support resources across Southern Africa.

**Demonstration notice:** all resource organisations, addresses and phone numbers are fictional. The directory does not send real applications or enquiries. The current 50 resource images are AI-generated illustrative assets; they do not depict verified organisations or facilities.

## Main workflow
1. Open the Resources page.
2. Type part of a resource name, location, category or keyword.
3. Review up to six autocomplete suggestions.
4. Select a suggestion or continue typing.
5. Apply a category filter, if needed.
6. Open View profile to see resource details and its image.
7. Close the profile, or reset filters to restore the full directory.

Autocomplete supports partial matches, Arrow Up/Down, Enter and Escape. Search and category filtering work together.

## Data source
Resource data is stored in `data/resources.json` and loaded asynchronously by `script.js` using the browser Fetch API. This is a local static JSON file, not a database, server-side backend or live API. The JSON file is the single source of truth; the duplicate `resources-data.js` file has been removed.

The dataset contains 50 fictional records: 10 each for Education, Health, Employment, Housing and Youth Support.

See `DATA-SCHEMA.md` for fields, validation rules and fallback behaviour.

## Data states and recovery
- Loading: a status message appears while the JSON file is requested.
- Success: valid records are rendered.
- Empty: an empty-data message appears if `resources` is an empty array.
- Failure: a useful error is displayed if the request fails or JSON cannot be parsed.
- Retry: the visitor can request the JSON file again.
- Incomplete records: records without a stable ID, non-empty name or recognised category are skipped; missing optional fields use safe fallback text.
- Broken images: an image fallback is shown rather than leaving a broken image icon.

Resource text is inserted using DOM text properties such as `textContent`; external or data-file text is not treated as executable HTML.

## Run locally
1. Extract the project folder.
2. Open the `main` folder in Visual Studio Code.
3. Install/open the **Live Server** extension if it is not already available.
4. Right-click `index.html` and choose **Open with Live Server**.
5. Navigate to Resources and test the directory.

Do not open the HTML file directly using `file://`. Fetching the local JSON file requires a local web server such as Live Server.

## Project structure
- `index.html` — homepage and featured resources
- `resource.html` — resource directory, filters and profile dialog
- `about.html` — project information
- `styles.css` — shared design tokens, responsive layouts and component styles
- `script.js` — navigation, JSON loading, validation, rendering, search, filters and profile interaction
- `data/resources.json` — 50 fictional resource records
- `images/resources/` — 50 illustrative image files organised by category
- `DATA-SCHEMA.md` — data structure and validation notes
- `ASSET-CREDITS.md` — image provenance and replacement log
- `WEEK4-TEST-RECORD.md` — four data-state tests and regression checklist
- `CHANGELOG_WEEK4.md` — Week 4 change record

## Data and asset sources
All resource records are fictional sample content created for the Waypoint educational prototype. They do not represent verified service providers.

The current 50 image files are AI-generated illustrative assets created for this prototype. Their paths and files are present, but the generated visual style is being reviewed. Week 4 image-quality work should replace them with appropriately licensed real photographs and complete the attribution table in `ASSET-CREDITS.md`. Do not imply that stock photographs depict the fictional organisations.

## Validation and testing
Static checks can verify JSON syntax, record count, category distribution, unique IDs, image file paths and JavaScript syntax. Browser interaction tests must be run manually using Live Server and recorded in `WEEK4-TEST-RECORD.md`.

The test record deliberately starts as **Not run yet / Pending**. Update actual results only after performing each test. Include your browser and version, operating system, date tested and screen widths.

## Known limitations
- Data is local and fictional; no database or live backend is connected.
- Resource details and contact numbers are demonstration content only.
- No real service application, booking or enquiry is submitted.
- Current images are AI-generated illustrative assets; replacing them with licensed real photography remains outstanding.
- The website requires JavaScript and a local web server to load JSON.

## Progress posts
- Wednesday post link: add after publishing
- Friday post link: add after publishing

## Tools and AI assistance
HTML, CSS and JavaScript are based on the existing Waypoint project. AI assistance was used for guidance, code review, troubleshooting, data validation and documentation. The developer must review, understand, test and explain all submitted code and disclose AI assistance in the internship submission.
