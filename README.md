# Beyond the Badge
Yannan (Mike) Zhu — interactive exhibition website.

## Run or upload
This is a static HTML, CSS and JavaScript site. No build, installation or API key is needed. Open `dist/index.html` directly or serve `dist` with a local web server. The GitHub ZIP contains the contents of `dist` at its root: upload those files to the repository root, then choose Settings > Pages > Deploy from a branch > main > / (root).

## This update
- USD seating screenshot and three directly displayed prices; full-size image viewer.
- Official Summoner’s Rift maps, base/tower tabs and lane-fight video.
- All ten clickable rank emblems, optional guess and interactive rank distribution.
- Automatic top-1% close-up for Grandmaster and Challenger.
- Weekly play calculator and seven-day match visualization, plus total-games mode.
- Correctly proportioned ending emblem; short source dialog; complete visitor reset.

## Editing
`dist/index.html` contains copy and layout. `dist/style.css` controls design and responsive layouts. `dist/app.js` contains interactions and the small data tables. CSVs are companion snapshots; if data changes, update both the CSV and the matching JavaScript table. Images and footage are in `dist/assets`; asset provenance is in `assets/CREDITS.txt`.

## Data notes
The League of Graphs tables were read on 2 December 2026. Rank shares cover North American Soloqueue ranked accounts, not unique people. Rounded percentages sum to 100.847%. Bar labels preserve source values; dot counts normalize by that sum and use largest-remainder allocation. The default grid totals 1,000 accounts. The close-up allocates 100,000 accounts, then shows the highest-ranked 1,000 with a labeled context strip. This makes very small rank shares visible without inflating their proportion. Challenger is about 17 of 100,000; Grandmaster or above is about 57 of 100,000.

Match durations are North American Ranked Solo/Duo means, patch 16.23, from the source’s two-day window. Weekly time = games per day × days per week × mean match duration. The user controls the schedule; it is not a measured average daily routine. Queueing, champion selection and breaks are outside match duration. The surrender checkbox selects the corresponding source mean.

TicketData supplies historical daily US-dollar entry-price observations for November 6–14, 2026: per-ticket asking prices for the cheapest available pair, including fees, with short-lived outliers excluded. They are not completed sales or official face-value prices. The separate creator-supplied screenshot explicitly displays USD. Three selected seat prices were transcribed from that screenshot; its capture date and original post URL are unknown. The website does not equate that screenshot with the dates in the line chart.

Riot’s FAQ provides the broad worldwide daily-player context. No reliable NYC-specific player count or average daily playtime was established, so neither is presented. Reflection and guesses stay in the current browser session; there is no cross-device vote collection.

## Exhibition
The current Sites review copy preserves its existing access settings. Before printing a QR code, confirm that the chosen exhibition URL opens on a signed-out phone. The GitHub Pages copy can be used for the visitor-facing URL. Keep an offline copy as a backup.

## Sources
- https://www.barclayscenter.com/events/detail/league-of-legends-2026
- https://www.ticketdata.com/events/138507375
- https://www.leagueofgraphs.com/rankings/rank-distribution/na
- https://www.leagueofgraphs.com/stats/game-durations/na
- https://www.riotgames.com/en/faq
- https://www.leagueoflegends.com/en-us/how-to-play/
- https://developer.riotgames.com/docs/lol#ranked-info
- https://www.riotgames.com/en/press
