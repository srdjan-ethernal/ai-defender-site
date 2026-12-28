# AI Defender website
The public page at https://aidefender.dev/. GitHub Pages serves the `main` branch as it is; there is no build step.

- `index.html`: the landing page with the teaser and the list of all features
- `break-in/`: the traps, the damage and the plan, with the demo film
- `agents/`: orders hidden in a letter, the gateway and the trial
- `marked-data/`: marked copies of a table
- `meeting-places/`, `probing/`, `limits/`, `invented-company/`, `questions/`, `relay/`, `invented-names/`, `vault/`, `almost-right/`, `only-a-test/`, `empty-office/`: one defence each, with a short film. They, the menu of every page and the list on the landing page are written by a script in the private repository (`docs/site/pages.py`), so change them there
  - On 28 December 2026 the titles, the menu link “See all strategies” and the footer line with the date (no company name) were changed here by hand. Copy them to the script before it runs again
- `assets/site.css`: the common styles; `assets/film.css`: the pages with a short film; `assets/menu.css` and `assets/menu.js`: the menu of every page
- `simulation/`: AI against AI, with the film
- `sleeper/`: a lie that agents remember; the data of one simulated run is inside the page
- `signature/`: the person who approves, with thirty payments to try; nothing is sent anywhere
- `quiet-deal/`: hidden messages between agents; the hiding and reading is a copy of `Quiet.cs` in JavaScript
- `autoimmune/`: when the defence stops the company; the game is a simplified copy of the rules
- `waiting-tool/`: a tool that lies at the right moment; the tests are a simplified version, on purpose: the real choice of questions stays private
- `world/`: new attacks and the level of defence; the answers follow `Answers.cs` and `Level.cs`, without exact limits
- `prices/`, `compare/`: the plans, and what other products’ pages said on 24 December 2026; check them again now and then
- `robots.txt`, `sitemap.xml`: for search engines. The sitemap lists every page except `six-weeks/`, which only redirects; add new pages to it
- `files/`: public PDFs of the offer and the two presentations
- `assets/teaser.mp4`, `assets/teaser.vtt`: the teaser and its subtitles; the phases in it are the plan, the list at its end works today
- `assets/demo.mp4`, `assets/demo.vtt`: the demo and its subtitles
- `assets/*.webp`: screenshots from the prototype. The company, people and attacks in them are invented.
