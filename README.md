# [Lab Next Door](https://coolcode.ca/labnextdoor/)

Explore four Canadian research instruments. Try a measurement, meet the facility behind it and follow a real study or a visitor programme.

<!-- coolcode:guide -->
Pick a truck, photograph, tagged animal or cold material. Change the illustrated experiment, then read the actual finding and check public tours or research access with the Canadian facility.
<!-- /coolcode:guide -->

Choose **Keep this reading**, change the slider and compare the new result with the retained one. Each experiment keeps its own reference setting in memory for this tab. The change uses the unrounded model outputs before display rounding. **Copy view link** includes only the current experiment, its setting and its optional reference value. Older links with just a case and value still work.

## Evidence and interpretation

web/data/labs.json links each case to facility pages, studies or mission reports. The drawings and visitor settings are original schematic illustrations. The truck force is an idealized estimate. The portrait is fictional. The listening radius is hypothetical. The two muon counters assume equal efficiency. Keep these models distinct from published results. The CLS and Cornell contributions, field mission, NRC fuel assumptions and TRIUMF study are described individually. Study links with DOIs also prepare a Research Ledger lookup. Follow source links for actual visit availability. No affiliation or booking is implied.

## Expand or customize

Edit the opening id, review date, case descriptions, access links, verified DOI and slider range in web/data/labs.json. For another experiment give it a unique id, implement its numbered result and question in web/model.mjs and its original diagram in web/art.mjs. Add the plain-language caption to web/app.mjs, tests for its limits and a source-backed result. Check the host, facility and study location separately. Review tours and user programmes manually. Preserve earlier sources when adding a later case. No live collection or API key is required.

## Build, test and publish

Use Python 3.12 and Node 24. The ordinary build requires no network. Install browser test support once with `python3 -m pip install -r tests/browser-requirements.txt` and `python3 -m playwright install chromium`.

```sh
node --test tests/*.test.mjs
python3 -m unittest discover -s tests -v
python3 scripts/build.py
python3 tests/browser_smoke.py
python3 -m http.server 8000 --directory dist
```

Commit the reviewed inputs, source, tests, tool.json and this guide. Push main with GitHub Pages set to GitHub Actions. Verify the published link and source dates. In the CoolCode hub follow docs/tool-lifecycle.md, import the guide with `python3 scripts/sync_guides.py --with-manifests --tool labnextdoor`, regenerate README and check the catalogue, Worker and watchdog registrations. Assets stay project-relative. The final build adds the shared search navigation.

## Privacy

The browser downloads the same records for every search. The shared counter receives aggregate tool events. Following a link opens its destination. Review the selections in any link you choose to share.
