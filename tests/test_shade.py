"""
SAVE AS: test_shade.py   LOCATION: C:/MarvelApps/scotthub/tests/test_shade.py
v57 BRIGHT OR DARK (Scott 12/25: "All apps must have light and dark mode ability"). The new look was already bright from sunrise to sunset and
dark after; now the Weather sheet has four choices: Match my phone (the default, Scott 12/26 "Yes, both"), Sunrise to sunset (as v19-v56),
Always bright, Always dark. Checks: a phone that never picked follows the phone (light phone bright, dark phone dark, at noon or night); each
pick at noon and at night; Match my phone both ways and when the phone
changes, without a reload; the pick stays after a reload; the top-bar color follows; the search bar finds it ("dark mode"); the Classic look
says it is always dark; no page errors. Made-up data only, nothing leaves this PC.
RUN: python tests/test_shade.py   Exit 0 = all passed.
"""
import functools, http.server, json, socketserver, sys, threading
from pathlib import Path
from playwright.sync_api import sync_playwright
ROOT = Path(__file__).resolve().parent.parent
sys.stdout.reconfigure(encoding="utf-8", errors="replace")
OK = FAIL = 0
def check(name, cond, extra=""):
    global OK, FAIL
    OK, FAIL = (OK + 1, FAIL) if cond else (OK, FAIL + 1)
    print(("  PASS  " if cond else "  FAIL  ") + name + (f"  ({str(extra)[:300]})" if extra and not cond else ""), flush=True)
class Q(http.server.SimpleHTTPRequestHandler):
    def log_message(self, *a): pass
Q.extensions_map = {**http.server.SimpleHTTPRequestHandler.extensions_map, ".js": "text/javascript"}
httpd = socketserver.ThreadingTCPServer(("127.0.0.1", 0), functools.partial(Q, directory=str(ROOT))); httpd.daemon_threads = True
threading.Thread(target=httpd.serve_forever, daemon=True).start()
APP = f"http://127.0.0.1:{httpd.server_address[1]}/index.html"
NOON, NIGHT = "2026-12-28T12:00:00-06:00", "2026-12-28T22:00:00-06:00"

def page_for(b, at, shade=None, look="tiles"):
    ctx = b.new_context(viewport={"width": 390, "height": 844}, is_mobile=True, has_touch=True, timezone_id="America/Chicago")
    ctx.add_init_script(f"localStorage.setItem('scotthub.k', 'test-pass'); localStorage.setItem('scotthub.look', '{look}');"
                        + (f"if (!sessionStorage.getItem('t')) {{ sessionStorage.setItem('t', '1'); localStorage.setItem('scotthub.shade', '{shade}'); }}" if shade is not None else ""))
    ctx.route("https://script.google.com/**", lambda r: r.fulfill(status=200, content_type="application/json", body=json.dumps({"ok": True, "parts": {}, "calendar": {"ok": True, "events": []}, "decisions": []})))
    ctx.route("**/*", lambda r: r.continue_() if r.request.url.startswith("http://127.0.0.1") else r.fulfill(status=200, content_type="application/json", body="{}"))
    pg = ctx.new_page(); errs = []; pg.on("pageerror", lambda e: errs.append(str(e)))
    pg.clock.install(time=at); pg.goto(APP); pg.wait_for_timeout(1500)
    return ctx, pg, errs

look = lambda pg: pg.evaluate("document.body.classList.contains('tl-day') ? 'bright' : document.body.classList.contains('tl-night') ? 'dark' : 'none'")
bar = lambda pg: pg.get_attribute('meta[name="theme-color"]', "content")
def weather(pg): pg.evaluate("openSheet('weather')"); pg.wait_for_timeout(250)
def tap(pg, k): weather(pg); pg.click(f'#sheetBody [data-act="shade"][data-shade="{k}"]'); pg.wait_for_timeout(250)

with sync_playwright() as p:
    b = p.chromium.launch(); allerr = []
    ctx, pg, errs = page_for(b, NOON); allerr += errs
    pg.emulate_media(color_scheme="light"); pg.wait_for_timeout(200)
    check("never picked, light phone: bright", look(pg) == "bright", look(pg))
    check("never picked, light phone: the top bar is the bright blue", bar(pg) == "#1d4ed8", bar(pg))
    pg.emulate_media(color_scheme="dark"); pg.wait_for_timeout(200)
    check("never picked, the phone turns dark at noon: dark, no reload", look(pg) == "dark", look(pg))
    pg.emulate_media(color_scheme="light"); pg.wait_for_timeout(200)
    weather(pg)
    btns = pg.eval_on_selector_all('#sheetBody [data-act="shade"]', "bs => bs.map(b => [b.dataset.shade, b.innerText.trim(), b.getAttribute('aria-pressed')])")
    check("Weather sheet: Bright or dark, four choices", [x[0] for x in btns] == ["auto", "sun", "bright", "dark"], btns)
    check("the four say Match my phone / Sunrise to sunset / Always bright / Always dark", [x[1].split(" ", 1)[1] for x in btns] == ["Match my phone", "Sunrise to sunset", "Always bright", "Always dark"], btns)
    check("Match my phone is picked on a phone that never chose", btns[0][2] == "true" and all(x[2] == "false" for x in btns[1:]), btns)
    tap(pg, "dark")
    check("Always dark at noon: dark", look(pg) == "dark", look(pg))
    check("Always dark: the top bar is dark", bar(pg) == "#0b1020", bar(pg))
    check("Always dark: stored on this phone", pg.evaluate("localStorage.getItem('scotthub.shade')") == "dark")
    check("Always dark: marked", pg.get_attribute('#sheetBody [data-shade="dark"]', "aria-pressed") == "true")
    pg.reload(); pg.wait_for_timeout(1500)
    check("Always dark stays after a reload", look(pg) == "dark", look(pg))
    tap(pg, "auto"); pg.emulate_media(color_scheme="light"); pg.wait_for_timeout(200)
    check("Match my phone, phone light: bright", look(pg) == "bright", look(pg))
    pg.emulate_media(color_scheme="dark"); pg.wait_for_timeout(200)
    check("Match my phone: the phone turns dark -> dark, no reload", look(pg) == "dark", look(pg))
    check("Match my phone: the page tells the phone it is dark", pg.evaluate("document.documentElement.style.colorScheme") == "dark")
    tap(pg, "sun")
    check("Sunrise to sunset on a dark phone: noon is bright", look(pg) == "bright", look(pg))
    check("Sunrise to sunset: stored", pg.evaluate("localStorage.getItem('scotthub.shade')") == "sun")
    lst = pg.evaluate("typeof sbGo === 'function' ? sbGo().filter(x => x.id === 'shade').map(x => x.t + ' | ' + x.y) : []")
    check("the search bar has Bright or dark, found by 'dark mode'", len(lst) == 1 and "dark mode" in lst[0], lst)
    allerr += errs; ctx.close()

    ctx, pg, errs = page_for(b, NIGHT, shade="sun"); allerr += errs
    check("Sunrise to sunset, 10 PM: dark (as v19-v56)", look(pg) == "dark", look(pg))
    tap(pg, "bright")
    check("Always bright at 10 PM: bright", look(pg) == "bright", look(pg))
    check("Always bright: the top bar is the bright blue", bar(pg) == "#1d4ed8", bar(pg))
    allerr += errs; ctx.close()

    ctx, pg, errs = page_for(b, NOON, look="classic"); allerr += errs
    weather(pg)
    note = pg.inner_text("#sheetBody")
    check("Classic look: the sheet says Classic is always dark", "Classic look is always dark" in note, note[-300:])
    allerr += errs; ctx.close()
    b.close()
check("no page errors", not allerr, allerr[:3])
print(f"\n{OK} passed, {FAIL} failed")
httpd.shutdown()
sys.exit(1 if FAIL else 0)
