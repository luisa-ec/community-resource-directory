# Waypoint Week 3 — Issue and Revision Log

| Issue or improvement | Change made | Status |
|---|---|---|
| Resource directory contained 12 fictional records | Expanded the dataset from 12 to 50 fictional resource records | Implemented; browser verification pending |
| Resource data was embedded in `script.js` | Moved records into `data/resources.json` and load them using `fetch()` | Implemented; browser verification pending |
| Five categories needed balanced coverage | Added 10 resources each for Education, Health, Employment, Housing and Youth Support | Data validation passed |
| Directory needed broader regional examples | Added fictional resources across nine Southern African countries | Implemented; content review recommended |
| Resource cards did not include images | Added one unique AI-generated photographic-style image file per resource (50 total) | 50 files and paths verified |
| Search needed partial-match suggestions | Added an autocomplete list with up to six matches | Implemented; manual browser test pending |
| Autocomplete needed keyboard access | Added Arrow Up/Down, Enter and Escape behaviour | Implemented; manual browser test pending |
| Search and category filtering needed to work together | Preserved combined keyword/category filtering and reset behaviour | Implemented; manual browser test pending |
| Data loading needed visible feedback | Added loading text, error message and retry button on the directory and homepage featured section | Implemented; failure test pending |
| Resource profile needed visual information | Added the matching resource image to the profile dialog | Implemented; manual browser test pending |
| Review feedback asked whether data was static or backend-based | Documented local JSON data loaded through `fetch()`; no database or backend is connected | Documented in README |

## Verification note
Static checks completed: JSON parse, 50 records, 10 per category, 50 unique IDs, 50 unique image paths with no missing files, and JavaScript syntax check. Browser interaction tests still need to be run with VS Code Live Server and recorded in the README.
