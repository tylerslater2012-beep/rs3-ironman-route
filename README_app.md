# RS3 Ironman / HCIM route app (export, 15 Dec 2026)

Files
- rs3_hcim_route.html : the whole app (single file, no build step). Open it in a browser, or host it on GitHub Pages.
- rs3_hcim_route.json : the same data the page embeds (routes, quests, gear, codexes, timegates, levelling).
- proxy_worker.js : Cloudflare Worker that forwards Player Data API calls and adds CORS headers (needed for live username sync).
- rs3_skill_guide_export.html : static review copy of the skill levelling guide.

Tabs: four main tabs: Master guide (the merged wiki route, RS Guy notes, Adventure Guide checkpoints and Area Tasks), Choose your path, D&D planner and Area tasks. Everything else sits under one Tools and reference button: Gear tree, Rotation sim, Outdated flags, Timegates, Necromancy, Combat (RS Guide), Havenhythe, Skill levelling, Skills & gear, Combat builds, Ironman gear, Ability codexes, Combat setup and Cross-check. The separate wiki route, RS Guy and Adventure Guide tabs were removed on 15 Dec 2026; their steps live in the Master guide.

Shared ticks: manual ticks are stored per row id, synced quest completion ticks the matching Master guide steps.

Live sync: paste your display name and the Worker URL (or leave blank to try the direct call, which browsers usually block) and press Sync now. The page polls every 60 s when auto is on, backs off after failures (up to 10 min) and guards against overlapping requests.

Data licence: route text derived from the RuneScape Wiki (CC BY-NC-SA 3.0). Keep attribution, non-commercial use, and share-alike.
Not affiliated with Jagex.
