"""
SAVE AS: test_on_time.py   LOCATION: C:/MarvelApps/scotthub/tests/test_on_time.py
v56 ON TIME (Scott 12/25 via Desktop: "top of scott hub at x percent of our check are completed on time"). FAKE relay data only (no relay
call, no pass): the band is the first thing in <main>; today's % big, "26 of 29 on time · 3 missed", last 7 days with 7 bars; pct null = "--"
+ "nothing due yet today" (never 0%); yesterday's numbers = "--" + "today's not counted yet"; no on_time = no band; a tap opens Daily checks
with Desktop's rule in plain time (1:15 PM); the new Weekly check box (GREY) shows as "not due"; no page errors. Saves a picture to tests/shots.
RUN: python tests/test_on_time.py   Exit 0 = all passed.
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
today = (now - datetime.timedelta(hours=6)).date()
ymd = lambda d: d.strftime("%Y-%m-%d")
DAYS = {ymd(today - datetime.timedelta(days=i)): {"due": 29, "on_time": 26 - (i % 2), "late": 0, "missed": 3 + (i % 2), "pct": 90 - 3 * (i % 2)}
        for i in range(7)}
ON_TIME = {"today": {"due": 29, "on_time": 26, "late": 0, "missed": 3, "pct": 90},
           "week": {"due": 205, "on_time": 187, "late": 0, "missed": 18, "pct": 91},
           "days": DAYS,
           "line": "90% of today's checks done on time (26 of 29, 3 missed) · last 7 days 91%",
           "rule": "robots: within 60 min of their time; Claude's: by 13:15 (the 11:15 round); Scott's own chores not counted"}
BOXES = [{"key": "important", "title": "Important mail", "state": "GREEN", "at": "08:00", "line": "read"},
         {"key": "complaints", "title": "Customer complaints (handle first)", "state": "AMBER", "at": "13:15", "line": "today's eBay look not done yet"},
         {"key": "weekly_check", "title": "Weekly check: all apps + stores", "state": "GREY", "at": "10:00", "line": "first one Sat 12/26"}]
MH = {"generated_at": iso(now), "bets": {"today": {"record": "1-0", "units": 1}, "week": {}, "top5": {}, "slate": []},
      "health": {"pc": {"active": True, "heartbeat_age_min": 1}, "server": {"alive": True, "heartbeat_age_min": 2, "bots": {"athena_bot": True}}, "alerts": []}}


def dk(on_time="full", day=None):
    c = {"day": day or ymd(today), "built_at": "16:40", "boxes": BOXES}
    if on_time == "full":
        c["on_time"] = copy.deepcopy(ON_TIME)
    elif on_time == "none_due":
        o = copy.deepcopy(ON_TIME)
        o["today"] = {"due": 0, "on_time": 0, "late": 0, "missed": 0, "pct": None}
        c["on_time"] = o
    return {"generated_at": iso(now), "email": {"important_count": 0, "inboxes": []}, "daily_checks": c}


def page_for(b, dkd):
    ctx = b.new_context(viewport={"width": 412, "height": 915}, is_mobile=True, has_touch=True, device_scale_factor=2)
    ctx.add_init_script("localStorage.setItem('scotthub.k', 'test-pass'); localStorage.setItem('scotthub.d', 'test-dec'); localStorage.setItem('scotthub.look', 'tiles');")
    body = json.dumps({"ok": True, "parts": {"masterhub": {"data": MH}, "desktop": {"data": dkd}}, "calendar": {"ok": True, "events": []}, "decisions": []})
    ctx.route("https://script.google.com/**", lambda r: r.fulfill(status=200, content_type="application/json", body=body))
    ctx.route("https://usemart.net/**", lambda r: r.fulfill(status=200, content_type="application/json", body="{}"))
    pg = ctx.new_page()
    errs = []
    pg.on("pageerror", lambda e: errs.append(str(e)))
    pg.goto(APP)
    pg.wait_for_timeout(2000)
    return ctx, pg, errs


with sync_playwright() as p:
    b = p.chromium.launch()

    ctx, pg, errs = page_for(b, dk())
    first = pg.evaluate("() => { const m = document.querySelector('main'); const s = m && m.querySelector('section'); return s ? s.id : ''; }")
    check("the on-time band is the first thing in the page's main part", first == "otBand", first)
    t = pg.inner_text("#otBand")
    check("today's % is big at the top", pg.inner_text("#otBand .ot-n").strip() == "90%", pg.inner_text("#otBand .ot-n"))
    check("says what it counts", "of today's checks done on time" in t)
    check("26 of 29 on time and 3 missed", "26 of 29 on time" in t and "3 missed" in t, t.replace("\n", " | "))
    check("no '0 late' when nothing was late", "late" not in t)
    check("last 7 days 91% (187 of 205)", "Last 7 days 91%" in t.replace("\n", " ") and "187 of 205" in t)
    check("7 day bars", pg.locator("#otBand .ot-bars i").count() == 7, str(pg.locator("#otBand .ot-bars i").count()))
    pg.screenshot(path=str(SHOTS / "v56_on_time_top.png"))
    pg.click("#otBand .ot")
    pg.wait_for_timeout(600)
    sh = pg.inner_text("#sheet") if pg.locator("#sheet").count() else ""
    check("a tap opens Daily checks", "Daily checks" in sh, sh[:80].replace("\n", " "))
    check("the on-time rule in plain time (1:15 PM, not 13:15)", "On time:" in sh and "1:15 PM" in sh and "13:15" not in sh)
    check("the Weekly check box is there and not due yet", "Weekly check: all apps + stores" in sh and "not due" in sh)
    check("the sheet lists Customer complaints first", sh.find("Customer complaints") != -1 and sh.find("Customer complaints") < sh.find("Important mail"))
    pg.screenshot(path=str(SHOTS / "v56_checks_sheet.png"))
    check("no page errors (full)", not errs, "; ".join(errs)[:200])
    ctx.close()

    ctx, pg, errs = page_for(b, dk())
    grid = pg.inner_text("#dcBand")
    check("Weekly check box drawn with the others", "Weekly check: all apps + stores" in grid)
    firstbox = pg.evaluate("() => { const b = document.querySelector('#dcBand .dc-b'); return b ? [b.textContent, b.classList.contains('dc-first'), b.getBoundingClientRect().width, document.querySelector('#dcBand .dc-grid').getBoundingClientRect().width] : null; }")
    check("Customer complaints box is first", bool(firstbox) and "Customer complaints" in firstbox[0], str(firstbox)[:120])
    check("Customer complaints box takes the whole row", bool(firstbox) and firstbox[1] and firstbox[2] > firstbox[3] * 0.9, str(firstbox)[:120])
    pg.screenshot(path=str(SHOTS / "v56_complaints_first.png"), full_page=False)
    ctx.close()

    ctx, pg, errs = page_for(b, dk("none_due"))
    t = pg.inner_text("#otBand")
    check("nothing due yet: -- (never 0%)", pg.inner_text("#otBand .ot-n").strip() == "--" and "0%" not in t, t.replace("\n", " | "))
    check("nothing due yet: says so", "nothing due yet today" in t)
    check("nothing due yet: last 7 days still shown", "Last 7 days 91%" in t.replace("\n", " "))
    check("no page errors (none due)", not errs, "; ".join(errs)[:200])
    ctx.close()

    ctx, pg, errs = page_for(b, dk(day=ymd(today - datetime.timedelta(days=1))))
    t = pg.inner_text("#otBand")
    check("yesterday's numbers: today shows --", pg.inner_text("#otBand .ot-n").strip() == "--", t.replace("\n", " | "))
    check("yesterday's numbers: says today's isn't counted yet", "today's not counted yet" in t)
    check("no page errors (stale)", not errs, "; ".join(errs)[:200])
    ctx.close()

    ctx, pg, errs = page_for(b, dk(on_time=None))
    check("no on_time from Desktop: no band", pg.inner_text("#otBand").strip() == "" and not pg.is_visible("#otBand .ot"))
    check("no page errors (no data)", not errs, "; ".join(errs)[:200])
    ctx.close()
    b.close()

print(f"\n{OK} passed, {FAIL} failed")
sys.exit(1 if FAIL else 0)
