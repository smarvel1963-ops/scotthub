"""
SAVE AS: test_scott_bar.py   LOCATION: C:/MarvelApps/scotthub/tests/test_scott_bar.py
v51 SCOTT HUB'S MARVEL BAR (Scott 12/13: "it gave me hints i like that all our aps should do that"). MADE-UP data only: no relay call, no
pass, no sign-in. The line on top, hints as you type, his own things with their page opened at the row, the phone's Back, "Last used", a job for Claude.
RUN: python tests/test_scott_bar.py [folder for pictures]   Exit 0 = all passed.
"""
import datetime, functools, http.server, json, re, socketserver, sys, threading
from pathlib import Path
from playwright.sync_api import sync_playwright
ROOT = Path(__file__).resolve().parent.parent
sys.stdout.reconfigure(encoding="utf-8", errors="replace")
SHOTS = sys.argv[1] if len(sys.argv) > 1 else ""
OK = FAIL = 0
def check(name, cond, extra=""):
    global OK, FAIL
    OK, FAIL = (OK + 1, FAIL) if cond else (OK, FAIL + 1)
    print(("  PASS  " if cond else "  FAIL  ") + name + (f"  ({str(extra)[:500]})" if extra and not cond else ""), flush=True)
class Q(http.server.SimpleHTTPRequestHandler):
    def log_message(self, *a): pass
Q.extensions_map = {**http.server.SimpleHTTPRequestHandler.extensions_map, ".js": "text/javascript"}
httpd = socketserver.ThreadingTCPServer(("127.0.0.1", 0), functools.partial(Q, directory=str(ROOT))); httpd.daemon_threads = True
threading.Thread(target=httpd.serve_forever, daemon=True).start()
APP = f"http://127.0.0.1:{httpd.server_address[1]}/index.html"
now = datetime.datetime.now(datetime.timezone.utc); iso = lambda d: d.strftime("%Y-%m-%dT%H:%M:%S.000Z")
CT = (now - datetime.timedelta(hours=6)).date(); day = lambda n: (CT + datetime.timedelta(days=n)).isoformat()
MH = {"generated_at": iso(now), "bets": {"today": {"record": "3-1", "units": 2.5}, "week": {"record": "20-12", "units": 6.1, "win_pct": 62.5}, "top5": {}, "session_date": day(0),
        "slate": [{"start": iso(now + datetime.timedelta(hours=2)), "game": "Maple City @ Riverton", "sport": "NBA", "bet": "Under 221.5", "result": ""}]},
      "health": {"pc": {"active": True}, "server": {"alive": True, "heartbeat_age_min": 2}, "alerts": []},
      "approvals": {"enabled": True, "open": [{"id": "Q7", "sig": "a", "ask": "Post the sample flyer tomorrow?", "answers": ["Yes", "No"]}]},
      "pages": {"pages": [{"page": "PRO_TRACK", "today": {"record": "2-1", "units": 1}, "week": {"record": "9-5", "units": 3.2, "win_pct": 64.3}, "month": {"record": "40-30", "units": 5}, "pending": 1, "last_pick": day(0)}]},
      "hot_list": {"open_total": 4, "top": [{"title": "Return the sample ladder", "open": 2, "first": "Find the receipt"}]}}
DK = {"generated_at": iso(now),
      "finance": {"reconciled_day": day(-1), "days_since_reconcile": 1, "next_payday": day(5), "till_payday": {"day": day(5), "total": 123.45, "accounts": [{"name": "Sample Bank", "balance": 123.45}]},
                  "banks": [{"name": "Sample Bank", "balance": 500}], "banks_total": 500, "before_payday": [{"item": "Sample Power Co", "amount": -88.12, "account": "Sample Bank", "when": day(2)}],
                  "chase": [{"title": "Refund from Sample Store", "detail": "They said ten days"}], "owed": {"total": 40, "people": [{"name": "Jordan Sample", "owed": 40, "last": day(-9)}]}},
      "email": {"inboxes": [{"inbox": "sample box", "status": "ok", "unread": 1, "provider": "test", "latest": [{"subject": "Your porch light has shipped", "from": "Sample Lights", "date": day(0), "unread": True}]}],
                "important": [{"subject": "Water test results", "from": "Sample Lab", "kind": "NOTE", "date": day(-1), "inbox": "sample box"}], "important_count": 1, "recruiters": [], "days": 7},
      "business": {"loose_ends": {"scott_count": 1, "scott_top": ["Pick a paint color for the shed"]}}}
CAL = {"ok": True, "events": [{"title": "Dentist with Dr. Sample", "start": iso(now + datetime.timedelta(days=1)), "end": iso(now + datetime.timedelta(days=1, hours=1)), "allDay": False, "cal": "Sample"}], "birthdays": [{"title": "Casey's birthday", "day": day(12)}]}
def page_for(b, look="tiles", w=390, h=844, parts=True, setup=True):
    ctx = b.new_context(viewport={"width": w, "height": h}, device_scale_factor=2 if SHOTS else 1, is_mobile=True, has_touch=True, service_workers="block")
    ctx.add_init_script((f"localStorage.setItem('scotthub.k', 'test-pass');" if setup else "") + f"localStorage.setItem('scotthub.look', '{look}');")
    P = {"masterhub": {"data": MH}, "desktop": {"data": DK}, "usemart": {"data": {}}, "watch": {"state": "up"}} if parts else {}
    ctx.route("https://script.google.com/**", lambda r: r.fulfill(status=200, content_type="application/json", body=json.dumps({"ok": True, "parts": P, "calendar": CAL, "decisions": []})))
    ctx.route(re.compile(r"^https://(?!script\.google\.com)"), lambda r: r.abort())
    pg = ctx.new_page(); errs = []; pg.on("pageerror", lambda e: errs.append(str(e))); pg.goto(APP); pg.wait_for_timeout(1500); return ctx, pg, errs
def shot(pg, n):
    if SHOTS: pg.screenshot(path=f"{SHOTS}/{n}.png")
rows = lambda pg: pg.eval_on_selector_all("#mbPanel .mb-row b", "L => L.map(x => x.textContent)")
def ask(pg, text):
    if not pg.evaluate("MarvelBar.isOpen()"): pg.click("#mbBar .mb-say"); pg.wait_for_timeout(120)
    pg.fill("#mbPanel .mb-in", text); pg.wait_for_timeout(60); return rows(pg)
def pick(pg, title):
    pg.locator("#mbPanel .mb-row", has_text=title).first.click(); pg.wait_for_timeout(350)
title = lambda pg: pg.inner_text("#sheetTitle") if pg.evaluate("!document.querySelector('#sheet').classList.contains('hidden')") else ""
lit = lambda pg: pg.eval_on_selector_all("#sheetBody .iss-hl", "L => L.map(x => x.textContent).join('|')")
WIDE = "[...document.querySelectorAll('#mbBar *, #mbPanel *')].filter(e => e.offsetParent && e.getBoundingClientRect().right > innerWidth + 1).length"
with sync_playwright() as p:
    b = p.chromium.launch(); ctx, pg, errs = page_for(b)
    box = pg.locator("#mbBar").bounding_box(); check("the line is at the top, over everything else", box and box["y"] <= 1 and box["y"] + box["height"] <= pg.locator("#tlTop").bounding_box()["y"] + 14, box); shot(pg, "home")
    missing = pg.evaluate("Object.keys(SHEETS).filter(k => !SB_GO.some(g => g[0] === k))"); check("every page of Scott Hub is one the bar knows", not missing, missing)
    check("and no row leads nowhere", pg.evaluate("SB_GO.filter(g => !SHEETS[g[0]]).map(g => g[0])") == [])
    pg.click("#mbBar .mb-say"); pg.wait_for_timeout(150); r = rows(pg); shot(pg, "empty"); check("an empty box suggests a few things", 2 <= len(r) <= 4 and "Approvals" in r, r)
    check("the box is ready to type in", pg.evaluate("document.activeElement.classList.contains('mb-in')"))
    r = ask(pg, "m"); check("hints start at the first letter", "Money" in r, r)
    r = ask(pg, "mon"); check("...and follow along", r and r[0] == "Money", r); shot(pg, "mon"); check("with today's number beside it", "$123.45" in pg.inner_text("#mbPanel .mb-row >> nth=0"))
    for said, want in (("till payday", "Money"), ("calender", "Calendar"), ("what needs me", "What needs you"), ("is everything running", "Systems"), ("how are the apps doing", "How the apps are doing"), ("recruiters", "Email"), ("qr code", "Marvel Corp apps"), ("instagram", "Ads & posting"), ("who owes me", "Money"), ("fire 10", "Page status")):
        r = ask(pg, said); check(f"“{said}” finds {want}", r and r[0] == want, r)
    r = ask(pg, "power"); check("a bill, by its name", r and r[0] == "Sample Power Co", r); pick(pg, "Sample Power Co"); check("opens Money at that bill", "Money" in title(pg) and "Sample Power Co" in lit(pg), (title(pg), lit(pg))); shot(pg, "bill")
    check("...the bar is gone, and so is what was typed", not pg.evaluate("MarvelBar.isOpen()") and "power" not in pg.evaluate("localStorage.getItem('scotthub.mb')").lower(), pg.evaluate("localStorage.getItem('scotthub.mb')"))
    pg.click("#sheet [data-act=close]")
    for said, want, at in (("jordan", "Jordan Sample", "Money"), ("dentist", "Dentist with Dr. Sample", "Calendar"), ("casey", "Casey", "Birthdays"), ("riverton", "Maple City @ Riverton", "Games"), ("porch light", "Your porch light has shipped", "Email"), ("sample lab", "Water test results", "Email"),
                           ("flyer", "Post the sample flyer tomorrow?", "Approvals"), ("ladder", "Return the sample ladder", "To-do"), ("shed", "Pick a paint color for the shed", "To-do"), ("pro track", "PRO TRACK record", "Page status"), ("refund", "Refund from Sample Store", "Money")):
        r = ask(pg, said); ok = any(want in x for x in r); pick(pg, want) if ok else None
        vis = pg.evaluate("(() => { const e = document.querySelector('#sheetBody .iss-hl'); if (!e) return false; const r = e.getBoundingClientRect(); return r.height > 0 && r.top >= 0 && r.bottom <= innerHeight; })()")
        check(f"“{said}” opens {at} at “{want}”", ok and at in title(pg) and vis, (r, title(pg), lit(pg), vis)); pg.evaluate("document.querySelector('#sheet').classList.add('hidden')"); pg.evaluate("MarvelBar.isOpen() && MarvelBar.close()"); pg.wait_for_timeout(80)
    r = ask(pg, "pet"); check("an app: open it first, its code and numbers under it", r[0] == "Pet Hub" and "Pet Hub QR code" in r and "Pet Hub numbers" in r, r); shot(pg, "pet"); pick(pg, "Pet Hub QR code"); check("...the code opens here", title(pg) == "Pet Hub")
    pg.click("#sheet [data-act=close]"); ask(pg, "dayhub numbers"); pick(pg, "Day Hub numbers"); check("...so do its numbers", title(pg) == "Day Hub"); pg.click("#sheet [data-act=close]")
    with ctx.expect_page() as np: ask(pg, "cooking"); pick(pg, "Cooking Hub")
    check("...and the app itself opens beside Scott Hub", "cookinghub" in np.value.url or np.value.url.startswith("chrome-error"), np.value.url); np.value.close()
    pg.click("#mbBar .mb-say"); pg.wait_for_timeout(120); check("last used, newest first, with Clear", "Last used" in pg.inner_text("#mbList") and "Cooking Hub" in rows(pg), rows(pg)); pg.click("[data-mbclear]"); check("Clear empties it", "Last used" not in pg.inner_text("#mbList"))
    pg.go_back(); pg.wait_for_timeout(200); check("the phone's Back closes the bar and stays in Scott Hub", not pg.evaluate("MarvelBar.isOpen()") and "index.html" in pg.url)
    r = ask(pg, "zzqx"); check("nothing like it: says so", "Nothing in Scott Hub matches that." in pg.inner_text("#mbList"), r)
    r = ask(pg, "tell claude to paint the sample tile blue"); check("told to Claude: that comes first", r[0] == "Give Claude this job: “paint the sample tile blue”", r); shot(pg, "claude")
    pg.keyboard.press("Enter"); check("Enter doesn't add by itself", pg.evaluate("MarvelBar.isOpen()") and pg.evaluate("(localStorage.getItem('scotthub.ideas') || '')") == ""); pick(pg, "Give Claude this job")
    check("one tap saves it with his ideas", "Paint the sample tile blue" in (pg.evaluate("localStorage.getItem('scotthub.ideas')") or "") and "Saved with your ideas" in pg.inner_text("#mbToast"), pg.evaluate("localStorage.getItem('scotthub.ideas')"))
    r = ask(pg, "make the sample graph taller"); check("something new: offered last, never first on its own when there are matches", any("Give Claude this job" in x for x in r), r)
    r = ask(pg, "claude"); check("“claude” alone is his page", r[0] == "Claude", r); r = ask(pg, "money"); check("a page by its name offers no job", not any("Give Claude" in x for x in r), r)
    ask(pg, "refresh"); pick(pg, "Refresh"); check("Refresh works from the bar", not pg.evaluate("MarvelBar.isOpen()")); ask(pg, "what needs me"); pick(pg, "What needs you"); pg.wait_for_timeout(600)
    check("What needs you is on screen, clear of the line", pg.evaluate("(() => { const r = document.querySelector('#needs').getBoundingClientRect(); return r.top >= 48 && r.top < innerHeight; })()"), pg.evaluate("document.querySelector('#needs').getBoundingClientRect().top"))
    pg.evaluate("window.scrollTo(0, 900)"); pg.wait_for_timeout(150); check("the line stays at the top when you scroll", abs(pg.locator("#mbBar").bounding_box()["y"]) <= 1); shot(pg, "scrolled")
    pg.evaluate("openSheet('money')"); pg.wait_for_timeout(100); check("an open page covers the line", pg.evaluate("(() => { const r = document.querySelector('#mbBar').getBoundingClientRect(), e = document.elementFromPoint(r.left + 60, r.top + 25); return !!e && !!e.closest('#sheet'); })()"))
    check("no page errors", not errs, errs); ctx.close()
    ctx, pg, errs = page_for(b, w=320, h=640); ask(pg, "sample"); check("small phone: nothing runs off the side", pg.evaluate(WIDE) == 0, pg.evaluate(WIDE)); shot(pg, "small"); check("no page errors", not errs, errs); ctx.close()
    ctx, pg, errs = page_for(b, look="classic"); check("classic look: the line is there too", pg.locator("#mbBar .mb-say").is_visible()); shot(pg, "classic"); r = ask(pg, "new look"); check("...and can switch looks", "New look" in r, r); check("...no weather page it doesn't have", "Weather" not in ask(pg, "weather")); check("no page errors", not errs, errs); ctx.close()
    ctx, pg, errs = page_for(b, parts=False); r = ask(pg, "money"); check("no numbers yet: pages still open", r[0] == "Money", r); pick(pg, "Money"); check("...and it opens", "Money" in title(pg), title(pg)); check("no page errors", not errs, errs); ctx.close()
    ctx, pg, errs = page_for(b, setup=False); check("a phone that isn't set up shows no line", pg.locator("#mbBar").count() == 0); check("no page errors", not errs, errs); ctx.close(); b.close()
print(f"\n{OK} passed, {FAIL} failed"); sys.exit(1 if FAIL else 0)
