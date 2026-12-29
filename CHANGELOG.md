# Changelog

## 2.1 (29 December 2026)

Shelfie 2.1: calmer colours, clearer cards

### Added
- "Only Fridge" style button that shows the active place filter and clears it with one tap
- Number of products next to each group

### Changed
- The yellow is gone: white cards on a pale page, with light blue as the main colour, in light and dark theme
- New app icon background to match
- To buy and expiring soon are now two cards at the top
- Expiry and "buy again" are shown as labels: red for expired or run out, orange for the next 3 days

## 2.0 (29 December 2026)

Shelfie 2.0: new look, Italian and English

### Added
- English and Italian, switchable in Settings; product names, units and amounts are understood in both
- "Use soon" strip on the home screen with what expires within 3 days
- Category icons for every product
- Backup reminder when there is no backup or the last one is older than 30 days
- README in Italian and English, and this changelog

### Changed
- New app icon, new icon set and new colours: green for actions, red only for what needs attention
- Stock tiles now stand on a shelf, one colour each; they still fill up according to your stock
- The food chart is a single bar that opens on tap, so products are closer to the top
- The add button moved into the bottom bar and no longer covers the list
- The shopping list follows the order of categories
- Settings save by themselves, with language and backup first
- Rows stay in place while you change amounts
- Search ignores accents
- With a very slow connection the saved copy opens after 2.5 seconds
- Leftover code from the version that ran inside Claude is gone
- The font is now part of the app: it works offline and no longer comes from Google

### Fixed
- Saving a recipe no longer closes its card
- If saved data cannot be read, a copy is set aside instead of being overwritten
- Unexpected values in a backup no longer break the app
- "Rice vinegar" is no longer counted as rice in Count a dish

## 1.2 (21 December 2026)

### Added
- Set an expiry date right after checking off an item or while adding a list

### Changed
- Expiry field shown by default only for pantry items and yogurt; optional button for other food
- Recipe settings (servings and time) are now remembered

### Fixed
- Wording of recipe requests for one person

## 1.1 (21 December 2026)

### Added
- Change a product's category; similar products follow
- Manage your category choices in Settings
- New categories: condiments, sweets and snacks, drinks

### Changed
- Storage tiles show product counts instead of "all good"
- Better automatic category recognition

### Fixed
- Gemini 503 errors: falls back to other free models and retries
- New single items no longer go straight to the shopping list

## 1.0 (21 December 2026)

- First version
