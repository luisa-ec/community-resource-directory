# Waypoint data schema — Week 4

## Data file
`data/resources.json`

The project loads this local JSON file with the browser Fetch API. It is static project data, not a database, backend or public API.

## Top-level structure
- `project` (string): project name.
- `notice` (string): fictional-content notice.
- `resourceCount` (number): intended record count.
- `categories` (array of strings): supported categories.
- `resources` (array): resource records.

## Resource fields
| Field | Required | Type | Notes |
|---|---|---|---|
| `id` | Yes | string or number | Stable and unique identifier |
| `name` | Yes | string | Non-empty display name |
| `category` | Yes | string | Education, Health, Employment, Housing or Youth Support |
| `description` | No | string | Falls back to “No description available.” |
| `location` | No | string | Preferred display location |
| `city` | No | string | Optional location detail |
| `country` | No | string | Optional location detail |
| `hours` | No | string | Falls back to “Hours not provided.” |
| `phone` | No | string | Fictional contact only; fallback if absent |
| `tags` | No | array of strings | Invalid non-string tags are ignored |
| `image` | No | string | Relative local image path; broken/missing images show a fallback |
| `imageAlt` | No | string | Descriptive alternative text |
| `address` | No | string | Fictional demonstration address |
| `dataSource` | Yes for provenance | string | Current records use “Fictional demonstration record” |

## Validation and rendering rules
1. The top-level `resources` property must be an array.
2. Records without an ID, non-empty name or recognised category are skipped with a console warning.
3. Duplicate IDs are skipped.
4. Missing optional fields are normalised to safe fallback values.
5. Resource text is inserted with DOM `textContent`, not interpreted as HTML.
6. An empty array displays an empty-data message.
7. A failed HTTP request or invalid JSON displays an error and retry action.

## Record source
All 50 resource organisations, descriptions, addresses, locations and contact details are fictional sample content created for the Waypoint educational prototype. They do not represent verified service providers.
