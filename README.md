![Shipwrecks: a historical atlas of shipwrecks with period filters, narratives and routes. Independent educational map. Coordinates are illustrative, not survey data.](assets/shipwrecks-banner.svg)

# Shipwrecks — historical atlas

An independent educational map by Tiago Fitas, with period filters, historical narratives, routes and multilingual controls.

## Run
Serve this directory with a static HTTP server and open index.html. Leaflet, map tiles, fonts and other existing libraries require internet access.

## Evidence status
The inherited dataset contains 323 records without record-level citations. Do not treat it as an authoritative wreck inventory. Discovery labels, narrative details, coordinates and historical valuations require review. Coordinates shown are illustrative, not navigation or archaeological survey data.

The current pass attaches a Historic England source to Rooswijk and corrects its loss year to 1740. Source scope is shown in the detail panel. Sourcing selected facts does not certify the entire record.

## Improvements
Readable detail text, keyboard-accessible results list, explicit evidence labels, focus styling, reduced-motion CSS and removal of unsupported aggregate treasure totals. Original map and routes retained.

## Data contribution
Provide the vessel name, exact source URL, supported fields and uncertainty. Prefer heritage agencies, museums and archival catalogues. No unsourced treasure estimates.

Existing copyright terms retained. This review does not establish redistribution rights for third-party data.

## Expedition experience

The opening screen adds an original Three.js galleon, animated shader water, moving sails, dusk/night lighting and a reduced-motion option. A still illustration appears if WebGL or Three.js is unavailable. The atlas, filters, timeline, routes, translations and wreck details remain accessible through **World atlas**.

**Stories & legends** contains six short, individually sourced accounts: Blackbeard, Batavia, the 1715 fleet, Rooswijk, the Flying Dutchman and the kraken. Historical accounts and folklore are labelled separately. These curated stories do not certify the inherited atlas dataset.

**Play** includes:
- The Captain’s Trial: eight questions sampled from a twelve-question bank, answer locking, explanations, source links, results and replay.
- The Sunken Fortune: a fictional six-by-six search chart with three randomly placed caches, twelve searches, Manhattan-distance sonar clues, win/loss states and replay. No real treasure locations or monetary rewards.

A browser-local logbook stores the best quiz score, rounds completed, stories opened and hunts won under `shipwrecks-expedition-v1`. Storage failure falls back to in-memory progress. There is no account, server leaderboard or cross-device synchronisation. New expedition content is in English; existing atlas language controls are retained. Ambient atlas sound starts muted.

Serve the repository root with any static HTTP server. No build step is required. New files are `assets/expedition.css`, `assets/expedition.js` and `assets/ocean-scene.js`. The existing pinned Three.js dependency is reused.
