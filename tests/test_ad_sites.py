"""
SAVE AS: test_ad_sites.py   LOCATION: C:/MarvelApps/scotthub/tests/test_ad_sites.py
v59 ADS PER SITE (Scott 12/27: "scott hub should show total ads perday per site completed"). FAKE relay data only (no relay call, no pass):
the Ads posted tile = every site's posts today + "on N sites"; the Ads sheet opens with "Posted today, by site": "2 / 3" where the poster gives
a cap, no cap when one source has none (never "2 / 1"), the split per source, failed posts in red, a full site in green, the posters not counted
yet today; yesterday's numbers say OLD and the tile falls back to Metricool's; an error is a note; an older PC (no sites) looks as before.
RUN: python tests/test_ad_sites.py   Exit 0 = all passed.
"""
import copy, datetime, functools, http.server, json, socketserver, sys, threading
from pathlib import Path
from playwright.sync_api import sync_playwright

ROOT = Path(__file__).resolve().parent.parent
SHOTS = ROOT / "tests" / "shots"
SHOTS.mkdir(exist_ok=True)
try:
    sys.stdout.reconfigure(encoding="utf-8", errors="replace")
except Exception:
    pass
OK = FAIL = 0


def check(name, cond, extra=""):
    global OK, FAIL
    OK, FAIL = (OK + 1, FAIL) if cond else (OK, FAIL + 1)
    print(("  PASS  " if cond else "  FAIL  ") + name + (f"  ({extra})" if extra else ""), flush=True)


class Q(http.server.SimpleHTTPRequestHandler):
    def log_message(self, *a):
        pass


Q.extensions_map = {**http.server.SimpleHTTPRequestHandler.extensions_map, ".js": "text/javascript"}
httpd = socketserver.ThreadingTCPServer(("127.0.0.1", 0), functools.partial(Q, directory=str(ROOT)))
httpd.daemon_threads = True
threading.Thread(target=httpd.serve_forever, daemon=True).start()
APP = f"http://127.0.0.1:{httpd.server_address[1]}/index.html"

now = datetime.datetime.now(datetime.timezone.utc)
iso = lambda d: d.strftime("%Y-%m-%dT%H:%M:%S.000Z")
try:
    from zoneinfo import ZoneInfo
    today = now.astimezone(ZoneInfo("America/Chicago")).date()
except Exception:
    today = (now - datetime.timedelta(hours=6)).date()
ymd = lambda d: d.strftime("%Y-%m-%d")
SITES = {"day": ymd(today), "missing": ["UseMart daily posts"], "rows": [
    {"site": "marvel8084_ig", "name": "Instagram @marvel8084", "posted": 2, "cap": None,
     "from": [{"src": "Metricool", "posted": 1}, {"src": "CMMG server poster", "posted": 1, "cap": 2, "kinds": {"reel": 1}}]},
    {"site": "pinterest", "name": "Pinterest", "posted": 1, "cap": None, "from": [{"src": "Metricool", "posted": 1, "failed": 1}]},
    {"site": "usemart_fb", "name": "UseMart Facebook", "posted": 4, "cap": 4, "from": [{"src": "CMMG server poster", "posted": 4, "cap": 4, "kinds": {"product": 2, "reel": 1, "other": 1}}]},
    {"site": "x_corp", "name": "X @scottmarve26079", "posted": 2, "cap": 3, "from": [{"src": "CMMG server poster", "posted": 2, "cap": 3, "old": True}]}]}
AC = {"total": {"today": 3, "week": 19, "month": 35}, "by_business": {"usemart": {"today": 2, "week": 9, "month": 20}},
      "ahead": 5, "bad_rows": 0, "read": ymd(today), "numbers_read": "2026-10-28"}
BASE = {"generated_at": iso(now), "bets": {"today": {"record": "1-0", "units": 1}, "week": {}, "top5": {}, "slate": []},
        "health": {"pc": {"active": True, "heartbeat_age_min": 1}, "server": {"alive": True, "heartbeat_age_min": 2, "bots": {"athena_bot": True}}, "alerts": []}}
DK = {"generated_at": iso(now), "email": {"important_count": 0, "inboxes": []}}


def mh(sites="full", total=True):
    m = copy.deepcopy(BASE)
    ac = copy.deepcopy(AC) if total else {}
    if sites == "full":
        ac["sites"] = copy.deepcopy(SITES)
    elif sites == "old":
        s = copy.deepcopy(SITES)
        s["day"] = ymd(today - datetime.timedelta(days=1))
        ac["sites"] = s
    elif sites == "error":
        ac["sites"] = {"error": "ValueError: boom"}
    m["ad_counts"] = ac
    return m


def page_for(b, m):
    ctx = b.new_context(viewport={"width": 412, "height": 915}, is_mobile=True, has_touch=True, device_scale_factor=2)
    ctx.add_init_script("localStorage.setItem('scotthub.k', 'test-pass'); localStorage.setItem('scotthub.d', 'test-dec'); localStorage.setItem('scotthub.look', 'tiles');")
    body = json.dumps({"ok": True, "parts": {"masterhub": {"data": m}, "desktop": {"data": DK}}, "calendar": {"ok": True, "events": []}, "decisions": []})
    ctx.route("https://script.google.com/**", lambda r: r.fulfill(status=200, content_type="application/json", body=body))
    ctx.route("https://usemart.net/**", lambda r: r.fulfill(status=200, content_type="application/json", body="{}"))
    pg = ctx.new_page()
    errs = []
    pg.on("pageerror", lambda e: errs.append(str(e)))
    pg.goto(APP)
    pg.wait_for_timeout(2000)
    return ctx, pg, errs


TILE = """() => { const t = [...document.querySelectorAll('[data-open="ads"]')].find(e => e.textContent.includes('Ads posted'));
  return t ? t.textContent.replace(/\\s+/g, ' ') : ''; }"""


def sheet(pg):
    pg.evaluate("openSheet('ads')")
    pg.wait_for_timeout(500)
    return pg.inner_text("#sheet") if pg.locator("#sheet").count() else ""


with sync_playwright() as p:
    b = p.chromium.launch()

    ctx, pg, errs = page_for(b, mh())
    t = pg.evaluate(TILE)
    check("tile: today = every site's posts (9)", " 9 " in f" {t} " or t.split("Ads posted")[-1].strip().startswith("9"), t)
    check("tile: on 4 sites", "on 4 sites" in t, t)
    sh = sheet(pg)
    lines = [x.strip() for x in sh.split("\n") if x.strip()]
    sl = sh.lower()
    check("the sheet opens with Posted today, by site", "posted today, by site" in sl and -1 < sl.find("posted today, by site") < sl.find("ads posted ·"), sh[:120].replace("\n", " | "))
    check("X shows 2 / 3", "2 / 3" in sh)
    check("a full site shows 4 / 4", "4 / 4" in sh)
    check("no cap when one source has none (never 2 / 2 for Instagram)", "Metricool 1 · CMMG server poster 1 of 2 (1 reel)" in sh, sh.replace("\n", " | ")[:400])
    check("the failed post is shown", "1 failed" in sh)
    check("an old count says so", "not updated lately" in sh)
    check("what kind went out: 2 products, 1 reel, 1 other", "(2 products, 1 reel, 1 other)" in sh)
    check("posters not counted yet are named", "Not counted yet today: UseMart daily posts." in sh)
    full = pg.evaluate("() => [...document.querySelectorAll('#sheet .row')].filter(r => r.textContent.includes('UseMart Facebook')).map(r => r.querySelector('.r').className).join()")
    check("a full site is green", "pos" in full, full)
    bad = pg.evaluate("() => [...document.querySelectorAll('#sheet .row')].filter(r => r.textContent.includes('Pinterest')).map(r => r.querySelector('.r').className).join()")
    check("a site with a failed post is red", "neg" in bad, bad)
    check("the Metricool counts are still there", "ads posted ·" in sl and "this week" in sh)
    pg.screenshot(path=str(SHOTS / "v59_ads_per_site.png"))
    check("no page errors (full)", not errs, "; ".join(errs)[:200])
    ctx.close()

    ctx, pg, errs = page_for(b, mh("old"))
    t = pg.evaluate(TILE)
    check("yesterday's sites: tile falls back to Metricool's 3", t.split("Ads posted")[-1].strip().startswith("3") and "sites" not in t, t)
    sh = sheet(pg)
    sl = sh.lower()
    check("yesterday's sites: the section says OLD", "posted today, by site" in sl and "· old" in sl.split("ads posted ·")[0], sh[:160].replace("\n", " | "))
    check("no page errors (old)", not errs, "; ".join(errs)[:200])
    ctx.close()

    ctx, pg, errs = page_for(b, mh("error"))
    sh = sheet(pg)
    check("an error is a note", "count per site couldn't be read" in sh and "posted today, by site" not in sh.lower())
    check("no page errors (error)", not errs, "; ".join(errs)[:200])
    ctx.close()

    ctx, pg, errs = page_for(b, mh(None))
    t = pg.evaluate(TILE)
    sh = sheet(pg)
    check("older PC (no sites): tile as before (3, no 'sites')", t.split("Ads posted")[-1].strip().startswith("3") and "sites" not in t, t)
    check("older PC (no sites): no per-site section", "posted today, by site" not in sh.lower() and "ads posted ·" in sh.lower())
    check("no page errors (no sites)", not errs, "; ".join(errs)[:200])
    ctx.close()

    ctx, pg, errs = page_for(b, mh("full", total=False))
    t = pg.evaluate(TILE)
    check("Metricool list missing but sites there: tile still shows 9", t.split("Ads posted")[-1].strip().startswith("9"), t)
    check("no Metricool list: no OLD and no 0 this week on the tile", "OLD" not in t and "this week" not in t, t)
    check("no page errors (no Metricool total)", not errs, "; ".join(errs)[:200])
    ctx.close()
    b.close()

print(f"\n{OK} passed, {FAIL} failed")
sys.exit(1 if FAIL else 0)
