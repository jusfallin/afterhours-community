# AfterHours Community — Scene Planner

A dependency-free extraction of the AfterHours v2 scene director for short-form video planning. It generates dialogue beats, shot suggestions, cutaways, hook templates, quality checks and JSON scene plans. It does not render video or synthesize audio. Hook templates are not fact-checked claims.

## Quick start
Clone this repository and run `python3 -m http.server 8000 --directory public`, then visit http://localhost:8000. Enter dialogue (one line per beat), choose a planning preset, select Direct scenes and save the JSON plan. No API keys required.

## Tests
Run `npm test` using Node.js 22 or newer.

## Contributing
Report reproducible issues with sample dialogue and expected results. Pull requests should include tests for changed behavior.

## License and scope
MIT. Private artwork, audio, publishing integrations and channel configuration are excluded. This is an initial release; no adoption metrics are claimed.
