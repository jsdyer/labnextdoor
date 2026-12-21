from functools import partial
from http.server import SimpleHTTPRequestHandler, ThreadingHTTPServer
from pathlib import Path
import threading
from playwright.sync_api import sync_playwright

root = Path(__file__).resolve().parents[1]


class Quiet(SimpleHTTPRequestHandler):
    def log_message(self, *args):
        pass


def exercise(page):
    assert "Ottawa" in page.text_content("#home")
    page.click("#keep")
    page.locator("#value").press("Home")
    assert "50 km/h" in page.inner_text("#difference")
    assert "-694.44 N" in page.inner_text("#difference")
    page.click("#clear")
    assert page.is_hidden("#difference")
    assert page.inner_text("#answer") == "0 N of drag"
    page.click("[data-id=plate]")
    page.locator("#value").press("End")
    assert "6400 of 6400" in page.inner_text("#answer").replace(",", "")
    assert "Cornell" in page.inner_text("#finding")
    page.click("[data-id=glider]")
    assert "possible" in page.inner_text("#caption")
    page.locator("#value").press("End")
    assert "outside" in page.inner_text("#caption")
    page.click("[data-id=muon]")
    assert "0.24" in page.inner_text("#answer")
    page.click("#share")
    page.reload()
    page.wait_for_selector("#work")
    assert "TRIUMF" in page.text_content("#home")


def main():
    with ThreadingHTTPServer(
        ("127.0.0.1", 0), partial(Quiet, directory=root / "dist")
    ) as server, sync_playwright() as p:
        threading.Thread(target=server.serve_forever, daemon=True).start()
        browser = p.chromium.launch()
        for width in [1280, 360]:
            page = browser.new_page(viewport={"width": width, "height": 900})
            errors = []
            foreign = []
            page.on("pageerror", lambda e: errors.append(str(e)))

            def route(req):
                if req.request.url.startswith("http://127.0.0.1:"):
                    req.continue_()
                else:
                    foreign.append(req.request.url)
                    req.abort()

            page.route("**/*", route)
            page.goto(f"http://127.0.0.1:{server.server_port}/")
            page.wait_for_selector("#work", timeout=10000)
            assert page.locator("#sources a").count() > 0
            page.screenshot(path=root / f"browser-checks/{width}.png", full_page=True)
            exercise(page)
            assert page.evaluate("document.documentElement.scrollWidth <= innerWidth")
            assert not errors and not foreign, (errors, foreign)
            page.close()
        browser.close()
        server.shutdown()


if __name__ == "__main__":
    main()
