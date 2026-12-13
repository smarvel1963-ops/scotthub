"""
SAVE AS: test_app_report.py   LOCATION: C:/MarvelApps/scotthub/tests/test_app_report.py
v50 HOW THE APPS ARE DOING (Scott 12/13: "i also would like scott hub to continue to evolve like the following", with his App Intelligence
Center). MADE-UP numbers only (no relay call, no pass). The tile, the four questions, a line per app, one app's page; blanks say "not counted".
RUN: python tests/test_app_report.py [folder for pictures]   Exit 0 = all passed.
"""
import datetime, functools, http.server, json, socketserver, sys, threading
from pathlib import Path
from playwright.sync_api import sync_playwright
ROOT = Path(__file__).resolve().parent.parent
sys.stdout.reconfigure(encoding="utf-8", errors="replace")
SHOTS = sys.argv[1] if len(sys.argv) > 1 else ""
OK = FAIL = 0
def check(name, cond, extra=""):
    global OK, FAIL
    OK, FAIL = (OK + 1, FAIL) if cond else (OK, FAIL + 1)
    print(("  PASS  " if cond else "  FAIL  ") + name + (f"  ({str(extra)[:400]})" if extra and not cond else ""), flush=True)
class Q(http.server.SimpleHTTPRequestHandler):
    def log_message(self, *a): pass
Q.extensions_map = {**http.server.SimpleHTTPRequestHandler.extensions_map, ".js": "text/javascript"}
httpd = socketserver.ThreadingTCPServer(("127.0.0.1", 0), functools.partial(Q, directory=str(ROOT))); httpd.daemon_threads = True
threading.Thread(target=httpd.serve_forever, daemon=True).start()
APP = f"http://127.0.0.1:{httpd.server_address[1]}/index.html"
DAY = datetime.date(2026, 12, 28); back = lambda n: (DAY - datetime.timedelta(days=n)).isoformat()
now = datetime.datetime.now(datetime.timezone.utc); iso = lambda d: d.strftime("%Y-%m-%dT%H:%M:%S.000Z")
MH = {"generated_at": iso(now), "bets": {"today": {"record": "1-0", "units": 1}, "week": {}, "top5": {}, "slate": []}, "health": {"pc": {"active": True}, "server": {"alive": True, "heartbeat_age_min": 2}, "alerts": []}}
def feed(down=()):
    S = lambda k, t, y: {"site": k, "today": {"views": t, "uniques": t}, "yesterday": {"views": y, "uniques": y}, "live_now": 0, "up": k not in down, "days": [{"day": back(i), "views": (i * 3) % 7} for i in range(6, -1, -1)]}
    sites = [S("usemart.net", 4, 3), S("dayhub", 2, 2), S("pethub", 0, 0), S("cmmgsports.com", 0, 1), S("hubuniverse", 0, 0)]
    return {"on": True, "counting": True, "day": DAY.isoformat(), "item_views": {"today": 7, "yesterday": 984, "days7": 3899, "all_time": 11397}, "my_items": {"usemart": 295, "sites": [], "on_other_sites": 0, "sold_today": 2, "sold_7d": 5},
            "totals": {"today": {"views": 6, "uniques": 6}, "yesterday": {"views": 6, "uniques": 6}, "live_now": 0, "days": [{"day": back(i), "views": i} for i in range(6, -1, -1)], "sites_down": list(down)}, "sites": sites}
days = lambda n, v=3: [{"d": back(i), "u": {"dayhub": 1}, "v": {"usemart.net": 2, "dayhub": v if i <= 7 else 1}} for i in range(n, 0, -1)]
def page_for(b, fd, rep, look="tiles", w=390):
    ctx = b.new_context(viewport={"width": w, "height": 844}, device_scale_factor=2 if SHOTS else 1, is_mobile=True, has_touch=True)
    ctx.add_init_script(f"localStorage.setItem('scotthub.k', 'test-pass'); localStorage.setItem('scotthub.look', '{look}');")
    parts = {"masterhub": {"data": MH}, "desktop": {"data": {"generated_at": iso(now)}}, "usemart": {"data": {}}, "watch": {"state": "up"}}
    if rep is not None: parts["report"] = rep
    ctx.route("https://script.google.com/**", lambda r: r.fulfill(status=200, content_type="application/json", body=json.dumps({"ok": True, "parts": parts, "calendar": {"ok": True, "events": []}, "decisions": []})))
    ctx.route("https://usemart.net/**", lambda r: r.fulfill(status=200, content_type="application/json", body=json.dumps(fd)) if fd and "/api/traffic" in r.request.url else r.fulfill(status=200, content_type="application/json", body="{}"))
    pg = ctx.new_page(); errs = []; pg.on("pageerror", lambda e: errs.append(str(e))); pg.goto(APP); pg.wait_for_timeout(1800); return ctx, pg, errs
body = lambda pg: pg.inner_text("#sheetBody")
bad = lambda t: [x for x in ("undefined", "null", "NaN", "[object") if x in t]
wide = "[...document.querySelectorAll('#sheetBody *')].filter(e => e.offsetParent && e.getBoundingClientRect().right > innerWidth + 1).length"
def shot(pg, n):
    if SHOTS: pg.screenshot(path=f"{SHOTS}/{n}.png")
with sync_playwright() as p:
    b = p.chromium.launch()
    ctx, pg, errs = page_for(b, feed(), {"days": days(14), "mailed_at": iso(now), "note": None})
    t = pg.locator("#tiles .tl-t[data-open=report]"); check("a tile: App report, with yesterday's visitors", t.count() == 1 and "6" in t.first.inner_text() and "visitors yesterday" in t.first.inner_text(), t.first.inner_text() if t.count() else "no tile")
    t.first.scroll_into_view_if_needed(); shot(pg, "tile"); t.first.click(); pg.wait_for_timeout(300); x = body(pg); shot(pg, "report")
    check("the four questions, answered from real counts", all(q in x for q in ("Is anything broken?", "No. Every page answers.", "Are we growing?", "Are we making money?", "Are people coming back?")), x)
    check("two full weeks: this week next to the week before", "35 pages opened in 7 days, 14 more than the week before." in x, x)
    check("what isn't counted says so", "App sales aren't connected yet." in x and "Not counted yet." in x and "$0" not in x)
    check("every app has a line, Photo Hub's says it isn't counted", pg.locator("#sheetBody .rp-app").count() == 18 and "visitors aren't counted here yet" in pg.locator("[data-open='rep:photohub']").inner_text())
    check("no stray words, fits the phone", not bad(x) and pg.evaluate(wide) == 0, (bad(x), pg.evaluate(wide)))
    pg.locator("[data-open='rep:dayhub']").click(); pg.wait_for_timeout(300); x = body(pg); shot(pg, "dayhub")
    check("one app: its own numbers", pg.inner_text("#sheetTitle") == "Day Hub" and "Visitors today" in x and "21" in x and "the week before 7" in x and "Google Play" in x, x)
    check("...and the way back", not bad(x)); pg.locator("#sheetBody .shback").click(); pg.wait_for_timeout(200); check("‹ All apps goes back", "How the apps are doing" in pg.inner_text("#sheetTitle"))
    pg.evaluate("openSheet('rep:usemart.net')"); x = body(pg); check("UseMart: item pages, live, sold", "3899" in x and "295" in x and "Sold, 7 days" in x, x)
    pg.evaluate("openSheet('rep:nope')"); check("a made-up app opens nothing new", "UseMart" in pg.inner_text("#sheetTitle")); check("no page errors", not errs, errs); ctx.close()
    ctx, pg, errs = page_for(b, feed(("dayhub",)), {"days": days(5), "mailed_at": None, "note": None})
    check("a page is down: the tile says it", "1 DOWN" in pg.locator("#tiles .tl-t[data-open=report]").first.inner_text()); pg.evaluate("openSheet('report')"); x = body(pg); shot(pg, "down")
    check("...first line red, with its name", pg.locator(".rp-q.bad").count() == 1 and "Day Hub isn't answering." in x, x); check("5 days: no growth claim", "needs a full week" in x and "The first one comes the next morning." in x, x); check("no page errors", not errs, errs); ctx.close()
    ctx, pg, errs = page_for(b, None, None); pg.evaluate("openSheet('report')"); x = body(pg)
    check("no counter, old relay: says so, guesses nothing", "isn't answering yet" in x and "Can't tell yet." in x and "Not switched on yet." in x and not bad(x), x); check("no page errors", not errs, errs); ctx.close()
    ctx, pg, errs = page_for(b, feed(), {"days": days(14), "mailed_at": iso(now), "note": None}, w=320); pg.evaluate("openSheet('report')"); pg.wait_for_timeout(200); check("small phone: fits", pg.evaluate(wide) == 0, pg.evaluate(wide)); shot(pg, "small")
    pg.evaluate("openSheet('apps')"); check("the Apps list still opens", "QR code" in body(pg)); check("no page errors", not errs, errs); ctx.close()
    ctx, pg, errs = page_for(b, feed(), {"days": days(14), "mailed_at": iso(now), "note": None}, look="classic"); pg.evaluate("openSheet('report')"); check("classic look: it opens too", "Are we growing?" in body(pg)); check("no page errors", not errs, errs); ctx.close()
    b.close()
print(f"\n{OK} passed, {FAIL} failed"); sys.exit(1 if FAIL else 0)
