"""
SAVE AS: test_grants.py   LOCATION: C:/MarvelApps/scotthub/tests/test_grants.py
v60 GRANTS (Scott 12/27, relayed by Desktop: "we also need to contantly search grants update hub and submit for our company").
FAKE relay data only (no relay call, no pass). Checks: the Grants tile (open count, NEEDS YOU / CLOSING / SEARCH DUE / SEARCHED), the
Grants button, the sheet (needs you first, daily search line, counts with "--" for a number Desktop doesn't have, still needed to apply,
grants closing soonest first with ⏰ inside 14 days, rolling last, Open link only for https - never http or javascript:), the daily box
"grants" opens the sheet, no grants from Desktop = no tile + a plain note; no page errors.
RUN: python tests/test_grants.py   Exit 0 = all passed.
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
GR = {"last_search": ymd(today - datetime.timedelta(days=16)), "searched_today": False, "search_due": True,
      "counts": {"open": 8, "watch": 5, "submitted": 3, "won": None, "missed": 1}, "won_amount": None,
      "needs_you": ["NASE Growth Grant: say yes to the $120 membership"], "gaps": ["Business bank account (last 4 only)"],
      "page": "GRANTS (Marvel Desktop, FINANCE)",
      "grants": [
          {"id": "g003", "name": "NSF SBIR Phase I", "status": "OPEN", "amount": "Up to $305,000", "deadline": ymd(today + datetime.timedelta(days=67)),
           "deadline_note": "x", "days_left": 67, "fit": "MAYBE", "business": "Marvel Corp - Hub apps (AI)", "url": "https://www.nsf.gov/x", "costs_money": False},
          {"id": "g018", "name": "AWS Activate Founders", "status": "OPEN", "amount": "$1,000 credits", "deadline": None, "deadline_note": "rolling",
           "days_left": None, "fit": "MAYBE", "business": "Marvel Corp", "url": "http://aws.example/plain-http", "costs_money": False},
          {"id": "g001", "name": "NASE Growth Grant", "status": "DRAFTING", "amount": "Up to $4,000", "deadline": ymd(today + datetime.timedelta(days=10)),
           "deadline_note": "quarterly", "days_left": 10, "fit": "YES", "business": "Marvel Corp", "url": "https://nase.org/grants", "costs_money": True},
          {"id": "g099", "name": "Bad link grant", "status": "WATCH", "amount": "", "deadline": None, "deadline_note": "", "days_left": None,
           "fit": "", "business": "", "url": "javascript:alert(1)", "costs_money": False}]}
BOXES = [{"key": "grants", "title": "Grants: daily search + what needs you", "state": "AMBER", "at": "10:30", "line": "1 grant waits on your yes"}]
MH = {"generated_at": iso(now), "bets": {"today": {"record": "1-0", "units": 1}, "week": {}, "top5": {}, "slate": []},
      "health": {"pc": {"active": True, "heartbeat_age_min": 1}, "server": {"alive": True, "heartbeat_age_min": 2, "bots": {"athena_bot": True}}, "alerts": []}}


def dk(grants="full"):
    d = {"generated_at": iso(now), "email": {"important_count": 0, "inboxes": []},
         "daily_checks": {"day": ymd(today), "built_at": "11:20", "boxes": BOXES}}
    if grants == "full":
        d["grants"] = copy.deepcopy(GR)
    elif grants == "searched":
        g = copy.deepcopy(GR)
        g.update(searched_today=True, search_due=False, needs_you=[], last_search=ymd(today))
        g["grants"] = [x for x in g["grants"] if x["days_left"] != 10]
        d["grants"] = g
    return d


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


TILE = """() => { const t = [...document.querySelectorAll('[data-open="grants"]')].find(e => e.textContent.includes('Grants') && e.tagName !== 'BUTTON' && !e.classList.contains('dc-b'));
  return t ? t.textContent.replace(/\\s+/g, ' ') : ''; }"""

with sync_playwright() as p:
    b = p.chromium.launch()

    ctx, pg, errs = page_for(b, dk())
    t = pg.evaluate(TILE)
    check("tile: 8 open", "8" in t and "open" in t, t)
    check("tile: NEEDS YOU first", "NEEDS YOU" in t, t)
    check("tile: watching / sent in / won", "5 watching · 3 sent in · -- won" in t, t)
    check("a Grants button", pg.locator('button[data-open="grants"]').count() == 1)
    pg.click('#dcBand .dc-b[data-open="grants"]')
    pg.wait_for_timeout(600)
    sh = pg.inner_text("#sheet") if pg.locator("#sheet").count() else ""
    sl = sh.lower()
    check("the daily box opens the Grants sheet", "💰 Grants" in sh, sh[:60].replace("\n", " | "))
    check("needs you first", -1 < sl.find("needs you") < sl.find("daily search"))
    check("the search isn't done today", "today's search isn't done yet" in sh)
    check("won unknown = --, never 0", any(l.strip() == "--" for l in sh.split("\n")[sh.split("\n").index("Won") + 1:][:1]) if "Won" in sh.split("\n") else False, sh.replace("\n", " | ")[:500])
    check("missed shows", "Missed" in sh and "closed before we applied" in sh)
    check("still needed to apply", "still needed to apply" in sl and "Business bank account (last 4 only)" in sh)
    names = [n for n in ("NASE Growth Grant", "NSF SBIR Phase I", "AWS Activate Founders", "Bad link grant") if n in sh]
    order = sorted(names, key=lambda n: sh.rfind(n))
    check("closing soonest first, rolling last", order[:2] == ["NASE Growth Grant", "NSF SBIR Phase I"], str(order))
    check("⏰ on the one closing within 14 days only", "⏰ NASE Growth Grant" in sh and "⏰ NSF" not in sh)
    check("its days and date", "closes in 10 days" in sh and "closes in 67 days" in sh and "rolling, no deadline" in sh)
    check("costs money said", "costs money to apply" in sh)
    links = pg.evaluate("() => [...document.querySelectorAll('#sheet a.chip')].map(a => a.getAttribute('href'))")
    check("Open links: https only (no http, no javascript:)", sorted(links) == ["https://nase.org/grants", "https://www.nsf.gov/x"], str(links))
    check("says nothing is sent without his yes", "Nothing is sent in until you say yes" in sh)
    pg.screenshot(path=str(SHOTS / "v60_grants.png"))
    check("no page errors (full)", not errs, "; ".join(errs)[:200])
    ctx.close()

    ctx, pg, errs = page_for(b, dk("searched"))
    t = pg.evaluate(TILE)
    check("searched today, nothing waiting: SEARCHED", "SEARCHED" in t and "NEEDS YOU" not in t and "CLOSING" not in t, t)
    check("no page errors (searched)", not errs, "; ".join(errs)[:200])
    ctx.close()

    g = dk()
    g["grants"]["needs_you"] = []
    ctx, pg, errs = page_for(b, g)
    t = pg.evaluate(TILE)
    check("nothing waiting but one closes soon: 1 CLOSING", "1 CLOSING" in t, t)
    ctx.close()

    ctx, pg, errs = page_for(b, dk(None))
    t = pg.evaluate(TILE)
    check("no grants from Desktop: no tile", t == "", t)
    pg.evaluate("openSheet('grants')")
    pg.wait_for_timeout(500)
    sh = pg.inner_text("#sheet") if pg.locator("#sheet").count() else ""
    check("no grants from Desktop: a plain note", "No grants from Desktop yet" in sh)
    check("no page errors (none)", not errs, "; ".join(errs)[:200])
    ctx.close()
    b.close()

print(f"\n{OK} passed, {FAIL} failed")
sys.exit(1 if FAIL else 0)
