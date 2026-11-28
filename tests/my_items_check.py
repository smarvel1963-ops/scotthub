# my_items_check.py - C:\MarvelApps\scotthub\tests\my_items_check.py
# Scott Hub v49 (Scott 11/28 to the UseMart session: "also total items on all site will need to be on scott hub"). Serves Scott Hub on this
# PC with a made-up relay answer and a made-up usemart.net/api/traffic carrying my_items (UseMart build 28f), and checks: the "my items"
# row under UseMart item views (live on UseMart, on other sites, sold today / 7 days), the Traffic sheet's per-site list (most first, names
# from the feed), and NO row when my_items is missing (a server before 28f) or null (the server couldn't count) - never a made-up 0.
#   Run:  python tests\my_items_check.py
import datetime, functools, http.server, json, socketserver, sys, threading
from pathlib import Path
from playwright.sync_api import sync_playwright

ROOT = Path(__file__).resolve().parent.parent
ok, bad = [], []
try:
    sys.stdout.reconfigure(encoding="utf-8", errors="replace")
except Exception:
    pass


def check(name, cond, extra=""):
    (ok if cond else bad).append(name)
    print(("PASS " if cond else "FAIL ") + name + (f"  ({extra})" if extra and not cond else ""), flush=True)


class Q(http.server.SimpleHTTPRequestHandler):
    def log_message(self, *a):
        pass


Q.extensions_map = {**http.server.SimpleHTTPRequestHandler.extensions_map, ".js": "text/javascript"}
httpd = socketserver.ThreadingTCPServer(("127.0.0.1", 0), functools.partial(Q, directory=str(ROOT)))
httpd.daemon_threads = True
threading.Thread(target=httpd.serve_forever, daemon=True).start()
APP = f"http://127.0.0.1:{httpd.server_address[1]}/index.html"
BASE = {"on": True, "totals": {"today": {"uniques": 41, "views": 90}, "yesterday": {"uniques": 37}, "live_now": 2, "days": [{"views": 5}] * 7},
        "item_views": {"today": 12, "yesterday": 9, "days7": 60, "all_time": 900}, "sites": []}
MI = {"usemart": 214, "sites": [{"site": "mercari", "name": "Mercari", "items": 48}, {"site": "ebay", "name": "eBay", "items": 61},
      {"site": "fb_marketplace", "name": "FB Marketplace", "items": 30}, {"site": "etsy", "name": "Etsy", "items": 0}],
      "on_other_sites": 139, "sold_today": 3, "sold_7d": 17}


def page_for(b, traffic):
    ctx = b.new_context(viewport={"width": 412, "height": 915}, is_mobile=True, has_touch=True)
    ctx.add_init_script("localStorage.setItem('scotthub.k', 'test-pass'); localStorage.setItem('scotthub.look', 'classic');")
    body = json.dumps({"ok": True, "parts": {"desktop": {"data": {}, "at": datetime.datetime.now().isoformat()}, "masterhub": {"data": {}}}})
    ctx.route("https://script.google.com/**", lambda r: r.fulfill(status=200, content_type="application/json", body=body))
    ctx.route("https://usemart.net/api/traffic*", lambda r: r.fulfill(status=200, content_type="application/json", body=json.dumps(traffic)))
    ctx.route("https://usemart.net/api/visits*", lambda r: r.fulfill(status=200, content_type="application/json", body="{}"))
    pg = ctx.new_page()
    errs = []
    pg.on("pageerror", lambda e: errs.append(str(e)))
    pg.goto(APP)
    pg.wait_for_timeout(2500)
    return ctx, pg, errs


with sync_playwright() as p:
    b = p.chromium.launch()
    ctx, pg, errs = page_for(b, {**BASE, "my_items": MI})
    row = pg.locator("#trBand .mi-row").inner_text() if pg.locator("#trBand .mi-row").count() else ""
    check("the my-items row is under UseMart item views", pg.evaluate("(() => { const a = document.querySelector('#trBand .iv-row:not(.mi-row)'), b = document.querySelector('#trBand .mi-row'); return !!a && !!b && !!(a.compareDocumentPosition(b) & 4); })()"))
    check("it shows: 214 live on UseMart, 139 on 3 other sites, 3 sold today, 17 in 7 days",
          all(x in row for x in ("214", "my items live on UseMart", "139", "on 3 other sites", "sold today", "17", "sold 7 days")), row)
    pg.locator("#trBand .mi-row").click()
    pg.wait_for_timeout(600)
    sh = pg.locator("#sheet").inner_text()
    check("the Traffic sheet lists every site with items, most first (a site with 0 left out)",
          "my items on every site" in sh.lower() and sh.find("eBay") < sh.find("Mercari") < sh.find("FB Marketplace") and "Etsy" not in sh, sh[:600])
    check("...with UseMart's own count, the total on other sites and what sold", "Live on UseMart" in sh and "214" in sh and "139" in sh and "3 today" in sh and "17 in the last 7 days" in sh)
    check("no page errors", not errs, str(errs[:2]))
    ctx.close()
    for label, tr in (("missing (a server before 28f)", BASE), ("null (the server couldn't count)", {**BASE, "my_items": None})):
        ctx, pg, errs = page_for(b, tr)
        check(f"my_items {label}: no row, no made-up 0", pg.locator("#trBand .mi-row").count() == 0 and pg.locator("#trBand .iv-row").count() == 1)
        pg.locator("#trBand .iv-row").click(); pg.wait_for_timeout(500)
        check(f"...and no my-items part in the sheet", "my items on every site" not in pg.locator("#sheet").inner_text().lower() and not errs)
        ctx.close()
    b.close()
httpd.shutdown()
print(f"\n{len(ok)} passed, {len(bad)} failed")
sys.exit(1 if bad else 0)
