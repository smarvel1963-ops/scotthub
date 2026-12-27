/* SAVE AS: app.js · LOCATION: C:/MarvelApps/scotthub/app.js
 * SCOTT HUB - reads the two snapshot parts from Scott's private relay and lays them out
 * in the hub-family three bands (Scott 2026-10-06 layout rule). No data lives in this
 * file or this site: the read pass arrives ONCE through a setup link (#k=...), is kept in
 * this phone's storage, and the hash is wiped from the address bar straight away.
 * The last good answer is kept on the phone so the app still opens with no signal
 * (it says how old it is).
 * Snapshot writers: C:/MasterHub/scott_hub_snapshot.py + C:/MarvelDesktop/scott_hub_snapshot.py
 *
 * v11 APPROVALS (Scott 10/17: "approvals and changes through my scott hub app that should be
 * tied to my claude"): Yes / No on Claude's open questions (A-001 ...). Needs a SECOND pass,
 * the decide pass, from its own one-time link (#d=...) - the read pass can't decide. A tap
 * sends only the id, yes|no and the question's sig; two taps to confirm, and the first answer
 * stands. The PC (C:/MasterHub/scott_approvals.py) shows "received" back in its snapshot.
 * v12 FIX IT (Scott 10/17): each open fail on Health has a two-tap "Fix it" (sends the F- id + sig
 * only). Claude builds the fix switched OFF and offers it back as an A- question; its status
 * (requested / working / fix ready / needs you at the PC / cleared) comes from scott_repairs.py.
 * v13 SERVER REPORT (Scott 10/17: "what makes the server do all same stuff when pc is off?"): a third
 * part, "server", sent by the server itself (C:/MasterHub/scott_hub_server.py) every 5 min while the PC
 * is off - heartbeat, bots, ops runner, its alerts; never bets or money. When the PC's part is stale and
 * the server's is fresh, the top line reads "PC off - server report" and Health leads with it.
 * v14 USEMART SUPPORT (Scott 10/23: "It should come up in my scott hub so can respond from there fast"): a fourth part,
 * "usemart", sent every 5 min by the UseMart server (usemart api/src/scotthub.ts, switch SCOTT_HUB_SUPPORT) - support items
 * waiting on Scott, how many are past his 24-hour target, the newest 10 (ref, first name, topic, age). A UseMart card in
 * "What needs you" (red when any is over 24 h) and a UseMart sheet with a Reply button per item. The Reply link is BUILT
 * HERE from the item's id (checked to be a plain id) - never a link taken from the data.
 * v15 FINANCE (Scott 10/25: "desktop program tying into scott hub phone app along with finance pages"; "every other week
 * that get update"): the desktop part may carry "finance" - the bank reconcile Claude writes every other payday weekend
 * (banks matched to the bank, till next payday, what's due before it, out of the hole, business costs), who owes Scott
 * (MONEY SENT) and the "things to chase" list. Shown at the top of Money; the old statement balances move under it.
 * "What needs you" says when he's short before payday and when the bills haven't been run in 16+ days.
 * v16 TIDY (Scott 10/25: "tiddy up scott hub make it more useful"): the reconcile is the one money truth (due-now,
 * till-payday tile; the desktop bill list is labeled "not your plan"); past-due cards fold into one card; the stale
 * "cash goes negative" line is dropped while the reconcile is there; What needs you is sorted red-first, capped at 6
 * with "+N more"; a one-line brief sits above it.
 * v17 LEARNING ("self learning to benefit me the most"), kept on this phone: the bubbles reorder by what he opens;
 * each card has Not now (12 h) / Done (until its words change); a card set aside 3+ times goes quiet by itself
 * (never a red one); Money shows every bills run (is the gap shrinking?) and what was really spent vs the plan.
 * v18 LEARN SYNC (Scott 10/25 "8 yes"): those taps (Not now / Done / Bring back / open a card) and which screens he
 * opens also go to the relay (task "learn", relay v6, the decide pass - this phone only sends when it holds one), so
 * the PC (scott_hub_upload, switch "learn") keeps them for Claude to learn from. Queued here and resent until the
 * relay takes them (an older relay says no - they wait). Each bills run's row also shows everyday spending per week.
 * v19 TILES LOOK (Scott 11/01, after a tile dashboard he saw: "want our stuff to be more modern as we go" + "we can
 * experiment on scott hub and load that hub with things i need to know about every day about my life"): one screen at a
 * glance - a clock + weather tile, What needs you (top 3), then one tile per area with its key number; a tile opens the
 * same sheet its bubble does. Bright by day, dark after sunset. Weather + National Weather Service alerts for a town kept
 * on THIS phone (never in this public code). SWITCH: off by default until v21 - "✨ New look" turns it on for this phone,
 * "Classic" turns it off (scotthub.look); ?look=tiles|classic does the same from a link.
 * v20 GAMES + BIRTHDAYS (Scott 11/01 "Games + birthdays"), tiles look only: a Games tile from today's card (next start,
 * live count, "to grade", picks riding - NEVER a day W-L: the slate is every board's picks, the Today tile's record is the
 * one record) with a Games sheet (live / coming up / waiting on a grade / finished board picks, plus his teams' games from
 * sports calendars such as the Razorbacks ones), and a Birthdays tile: calendar events titled birthday / bday /
 * anniversary / 🎂 in the relay's 7 days plus (relay v7) 12 months of Contacts birthdays and his own yearly ones.
 * v21 UPDATE READY + NEW LOOK ON (Scott 11/03: "scott hub never got the down load for amazing new look we built" + "show on
 * front screen update ready"): an update now says so at the top of the front screen, and the tiles are the default.
 * v23 TALK TO CLAUDE + IDEA BOX (Scott 11/04: "i need to be able to communicate back and forth with you on scott hub" / "i have idea outside of
 * the office all the time" / "yes build both"): a tile that opens his Claude session (Claude Code's own Remote Control runs it on the PC; nothing here
 * can reach the PC), and a box for ideas. An idea is kept on this phone until the relay holds it, so no signal or a PC that's off loses nothing.
 * v46 ISSUE LIST (Scott 11/25: "So on Scott hub you hit a square there is issue on it opens list of the data in issue you should be able to
 * click that and go to where you can fix or see issue"), tiles look: a tile with a problem (red / amber edge, plus Ads with a failed post and
 * Email with an inbox off) opens "What's wrong" first - one row per problem from the data the tile already reads (each red alert, bot down,
 * failing server check, the money shortfall + things to chase, each game to grade, each approval, each UseMart item, a birthday today, each
 * failed ad, each inbox off). A row opens the sheet that holds it, scrolled to it and lit up (Fix it card, Yes / No, the row), or UseMart's
 * Reply link built from the checked id (issueRows / issueJump). "See everything" opens the old sheet; a tile with nothing wrong opens its sheet as before.
 * v47 GAMES AMBER (Scott 11/25: "make games amber whenever any waiting"): any game waiting on a grade turns the Games tile amber, so it opens What's wrong.
 * v48 USEMART.NET WATCH (Scott 11/26, after usemart.net was down 9:42 PM -> 10:30 AM unseen: "Yes, set it up" + "should be one of watchers on
 * Scott Hub"): relay v11 checks usemart.net + its database every 10 min and emails his Gmail when it's down 10+ min and when it's back.
 * Here: a "usemart.net alert" row on the Server sheet (on / site DOWN / can't check, last check), a red "usemart.net is DOWN" card, the UseMart
 * tile turns red SITE DOWN, and its What's wrong list leads to the alert row (umWatch / umDown read parts.watch.usemart).
 * v44 USEMART ITEM VIEWS (Scott 11/24): today / yesterday / 7 days / all time under the traffic graph at the top (ivHtml).
 * v43 CLAUDE'S LIST (Scott 11/24: "move my list to scott hub that app shouls communicate with ai all the time"): Scott's build list
 * for Claude moved here from Day Hub - aiprojects.js draws it at the top of the Claude sheet and keeps it current every 2 minutes.
 * v24 VIEWS (Scott 11/04: "need 3 squares to track view on my 3 sites"): UseMart, Sites by Marvel and the CMMG site, from UseMart's public visitor counter
 * (usemart.net/api/visits). The phone reads it directly, so it keeps working while the PC is off. Totals only: the counter keeps no addresses or cookies.
 * v25 AD COUNTS (Scott 11/04: "i like scott hub tracking amount of adds daily weekly monthly"): posts out today, this week and this month, in all and per business, from mh().ad_counts. "as of" shows
 * how fresh the list is, because Claude refreshes it off Metricool; older than 2 days says OLD rather than passing as today's count.
 * v26 ALL NEW MAIL (Scott 11/04: "all email go through that hub as well and you still screen and file like in desktop"): step 1, the newest mail per inbox, sender + subject, from Marvel Desktop's
 * scan, which still does the screening and filing. Look only: nothing here can touch mail yet.
 * v27 ARCHIVE / TRASH / UNDO on one email (shown while the PC sends mh().mail_actions_on = true). A tap waits on this phone until the relay holds it; before that Undo just cancels, after it Undo sends the mail back to the inbox.
 * The PC carries it out with the same moves as its cleanup. Nothing is ever deleted for good from here.
 * v29 USEMART SITE LOAD (Scott 11/12 "finish what you can"; UseMart N12): the usemart part's surge numbers (this server, last 5 min) on the
 * UseMart support screen, plus a red card on the home band when the site is under strain (same limits as the server's alert email).
 * v27 mail buttons ship here too: they show only when the PC says mail_actions_on, and need relay v9 deployed.
 * v39 SALES, OFFERS & BUYER QUESTIONS (Scott 11/20: "set notifications from ebay or other places to let me know on questions and sales"):
 * Email sheet section from Desktop's mail scan (email.market) + the Email tile says "N BUYERS WAITING" while any are unopened.
 * v38 DAILY CHECKS (Scott 11/20 in the Desktop session: "spam and scrap emails gone important noted and box goes green on scott hub / ads
 * all go out goes green / all daily checks turn green as task complete", "needs to be my info hub"; "Yes, build it"): a panel under the
 * top card in BOTH looks - "Daily checks N of 9 green" + 9 boxes coloured GREEN / AMBER / RED / GREY with the title and Desktop's one-line
 * reason. Desktop decides every colour (C:/MarvelDesktop/daily_checks_build.py -> the desktop part's daily_checks); this file only paints
 * them. Missing / error / not today's -> "--" with the reason, never boxes from nothing. Tap a box -> its tab (Email, Ads, Projects,
 * Money) or the full Daily checks sheet.
 * v37 eBAY (Scott 11/20: "also an ebay info box to my scott hub"): an eBay tile + sheet - the seller account (usemartstore, feedback;
 * public facts only, never the sign-in email), the Starter Store "UseMart Finds" (price, renewal), where the developer appeal stands, buttons to the
 * store, Seller Hub, active listings, a new listing and the subscription page. Typed by Claude into EBAY below (no eBay API - eBay denied
 * the developer account 11/20), so it changes only with a new version; no Desktop data needed.
 * v33 MARVEL CORP APPS (Scott 11/15 in the Desktop session: "Scott hub too" -> "yes thats what i meant"): an Apps tile opening every Marvel
 * Corp phone app + UseMart - logo + short note in a list; tap one for the big QR code, the price and the pitch, to show someone. The same
 * list as UseMart's Marvel Corp Phone Apps (SH_APPS = a copy of usemart api/src/apps.ts - change it there, copy it here). The QR is drawn
 * on the phone (qrcodejs, the same library Marvel Magic uses). Scott Hub itself is private and never in this list.
 * v32 SERVER CHECKS (Scott 11/15: "Scott Hub Server checks bots good watcher good server up drives staying synced and alert notification
 * if server is down"): a Server tile + sheet with four checks - server up, bots good, watcher good, drives synced - from the PC's check
 * (health.server: alive, bots incl. drive_watchdog, the watcher's status heartbeat that reaches the PC through Google Drive) or, with the
 * PC off, the server's own report (watcher, bots, drive.control_ok). Plus the relay v10 server watch (parts.watch): the relay looks every
 * 10 min and emails Scott once when the server goes quiet and once when it's back; the tile says ALERT ON when that watch is running.
 * v31 SALES SQUARES (Scott 11/15: "scott hub needs to keep up with winable sales and whop sales each heve own square"): a Winible tile
 * (new subscribers in 30 days, NEW chip for the last 2 days, last sale) and a Whop tile (active members, NEW chip, paid + this year's
 * revenue), each opening its own sheet. Same Marvel Desktop data as the Business tile: the sale emails (email.sales; Whop announcements
 * like "pay in their local currency" are left out), the Whop funnel (business.funnel) and the CMMG books (cmmg.bank.whop_revenue).
 * v30 WHERE WE STAND (Scott 11/13 in the Desktop session: "so we need to tie dectop into scott hub since it personal app just got me", then
 * "Yes, add them"): three parts of Marvel Desktop's snapshot - where_we_stand (programs + businesses, their latest summary and how fresh it
 * is), approvals_waiting (Desktop's outgoing posts / emails, NOT Claude's A- questions) and board (Next up / Building / Live). A "Where we
 * stand" sheet + tile, and a What needs you card when posts wait (red when any expire today). SEE ONLY: deciding stays on the PC's APPROVALS
 * page. A part may be {error} -> "--", or trimmed to counts when the desktop part runs long.
 * "Classic" still goes back and stays. RELEASE RULE: every push bumps VERSION here, version.json and the cache name in sw.js.
 * v22 NEW LOOKS TILE (Scott 11/03: "i still dont see updates on my apps", on 1.58.2): the Day Hub + Cruise Hub new looks are off for customers and
 * only opened from a preview link. All Hubs share this address, so this tile sets each one's look key for THIS phone, with no link to tap.
 */
"use strict";

const RELAY = "https://script.google.com/macros/s/AKfycbwe4-nvSlI5rVpIJhTprZks_xlv6uOSM5KUzxnXpWkp5rxXVWS3b0tMwzDQgW-X073l/exec";
const K_PASS = "scotthub.k", K_LAST = "scotthub.last", K_PAID = "scotthub.paid";
const K_DEC = "scotthub.d", K_TAPS = "scotthub.taps";
const CONFIRM_MS = 6000;       // second tap must come within 6 s
const STALE_MIN = 15;          // PC writes every 5 min; 3 misses = say so
const SERVER_STALE_MIN = 15;   // the server writes every 5 min while the PC is off
const UM_STALE_MIN = 20;       // v14: UseMart writes every 5 min while its switch is on
const UM_REPLY = "https://usemart.net/#admin-support/";
const REFRESH_MS = 120000;
const TZ = "America/Chicago";
// ops_sentinel reads data\server_ops_status.json, but the real file is in the Drive
// control folder (found 10/10) - these two alerts are false while the runner reports.
const FALSE_WHEN_RUNNER_FRESH = /Server ops runner failing|ops-runner heartbeat file is missing/i;

let DATA = null, CAL = null, FETCHED_AT = null, LAST_ERR = null, CAL_FILTER = "all", CAL_EARLY = false;
let RELAY_TAPS = [], ARMED = null, SENDING = false;

const $ = s => document.querySelector(s);
const esc = v => String(v == null ? "" : v).replace(/[&<>"']/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
const store = {
  get(k) { try { return localStorage.getItem(k); } catch (e) { return null; } },
  set(k, v) { try { localStorage.setItem(k, v); } catch (e) { /* private mode */ } },
};
const money = n => n == null ? "-" : (n < 0 ? "-$" : "$") + Math.abs(Number(n)).toLocaleString("en-US", { minimumFractionDigits: 2, maximumFractionDigits: 2 });
const units = n => n == null ? "-" : (n >= 0 ? "+" : "") + Number(n).toFixed(2) + "u";
const sign = n => n == null ? "" : (n >= 0 ? "pos" : "neg");
const ageMin = iso => iso ? (Date.now() - new Date(iso).getTime()) / 60000 : null;
const t12 = iso => new Date(iso).toLocaleTimeString("en-US", { timeZone: TZ, hour: "numeric", minute: "2-digit" });
const dayName = ymd => new Date(ymd + "T12:00:00").toLocaleDateString("en-US", { weekday: "short", month: "short", day: "numeric" });
function ago(min) {
  if (min == null) return "never";
  if (min < 1) return "just now";
  if (min < 60) return Math.round(min) + " min ago";
  if (min < 48 * 60) return Math.round(min / 60) + " h ago";
  return Math.round(min / 1440) + " days ago";
}
function todayCT() { return new Date().toLocaleDateString("en-CA", { timeZone: TZ }); }
function addDays(ymd, n) { const d = new Date(ymd + "T12:00:00"); d.setDate(d.getDate() + n); return d.toISOString().slice(0, 10); }

// ── setup: pass from #k= once ─────────────────────────────────
function takePassFromLink() {
  const m = location.hash.match(/[#&]k=([^&]+)/), d = location.hash.match(/[#&]d=([^&]+)/);
  if (m) store.set(K_PASS, decodeURIComponent(m[1]));
  if (d) store.set(K_DEC, decodeURIComponent(d[1]));
  if (m || d) history.replaceState(null, "", location.pathname + location.search);
}

// ── fetch ─────────────────────────────────────────────────────
async function load() {
  checkUpdate();                     // v21: open, resume, Refresh and the timer all look
  if (tilesOn()) loadWeather();      // v19: its own 30-min cache; never waits on the relay
  loadViews();                       // v24: its own 5-minute wait; reads the sites' counter, never the relay
  loadTraffic();                     // v41: the traffic graph at the top - its own 5-minute wait, straight from UseMart's /api/traffic
  const pass = store.get(K_PASS);
  if (!pass) { $("#setup").classList.remove("hidden"); return; }
  try {
    const r = await fetch(RELAY, { method: "POST", body: JSON.stringify({ task: "get", pass }) });
    const j = await r.json();
    if (!j.ok) throw new Error(j.error || "relay said no");
    DATA = j.parts; CAL = j.calendar || null; RELAY_TAPS = j.decisions || []; FETCHED_AT = new Date().toISOString(); LAST_ERR = null;
    flushLearn();             // v18: anything queued while offline / before relay v6
    flushIdeas();             // v23: ideas waiting on this phone
    flushMail();              // v27: mail taps waiting on this phone
    store.set(K_LAST, JSON.stringify({ parts: DATA, cal: CAL, taps: RELAY_TAPS, at: FETCHED_AT }));
  } catch (e) {
    LAST_ERR = String(e.message || e);
    if (!DATA) {
      const c = JSON.parse(store.get(K_LAST) || "null");
      if (c) { DATA = c.parts; CAL = c.cal || null; RELAY_TAPS = c.taps || []; FETCHED_AT = c.at; }
    }
  }
  render();
}

const mh = () => (DATA && DATA.masterhub && DATA.masterhub.data) || {};
const dk = () => (DATA && DATA.desktop && DATA.desktop.data) || {};
// v32 SERVER CHECKS: [name, ok (true / false / null = unknown), detail] x4, from the PC's check or (PC off) the server's own report
const SRV_FRESH_MIN = 10;        // the watcher rewrites its status every minute; Drive brings it to the PC within a few
function srvChecks() {
  const sv = obj(obj(mh().health).server), bots0 = b => { const n = Object.keys(b), d = n.filter(k => !b[k]); return [n.length ? !d.length : null, n.length ? (d.length ? "DOWN: " + d.join(", ") : n.length + "/" + n.length + " up") : "no bot list"]; };
  if (serverOn()) {
    const S = sv13(), w = obj(S.watcher), d = obj(S.drive), [bok, btx] = bots0(obj(S.bots));
    return { src: "the server's own report, " + ago(svAge()), list: [["Server up", true, "its report came " + ago(svAge())], ["Bots good", bok, btx],
      ["Watcher good", w.alive === true ? true : w.alive === false ? false : null, "heartbeat " + ago(w.heartbeat_age_min)],
      ["Drives synced", d.control_ok === true ? true : d.control_ok === false ? false : null, d.control_ok === false ? "Google Drive NOT mounted on the server" : "Google Drive mounted on the server"]] };
  }
  if (pcStale() || sv.error || sv.alive == null)
    return { src: pcStale() ? "no fresh word from the PC or the server" : "the PC can't read the server's status", list: [["Server up", null, "unknown"], ["Bots good", null, ""], ["Watcher good", null, ""], ["Drives synced", null, ""]] };
  const hb = sv.heartbeat_age_min, bots = obj(sv.bots), [bok, btx] = bots0(bots), fresh = hb != null && hb <= SRV_FRESH_MIN;
  return { src: "the PC's check, " + ago(ageMin(mh().generated_at)), list: [
    ["Server up", sv.alive === true, sv.alive ? "checking in" : "not checking in" + (hb != null ? " (last " + ago(hb) + ")" : "")], ["Bots good", bok, btx],
    ["Watcher good", hb == null ? null : fresh, "status written " + ago(hb)],
    ["Drives synced", bots.drive_watchdog === false ? false : hb == null ? null : fresh, (bots.drive_watchdog === true ? "Drive watchdog up · " : bots.drive_watchdog === false ? "Drive watchdog DOWN · " : "") + "server to PC through Drive " + ago(hb)]] };
}
const watchOn = () => { const W = obj(DATA && DATA.watch), a = ageMin(W.checked_at); return a != null && a <= 25 ? W : null; };   // relay v10
// v48: relay v11's usemart.net watch (parts.watch.usemart) - only while it checked in the last 25 min (an old relay sends none -> null)
const umWatch = () => { const W = obj(DATA && DATA.watch && DATA.watch.usemart), a = ageMin(W.checked_at); return a != null && a <= 25 ? W : null; };
const umDown = () => { const W = umWatch(); return !!W && W.state === "down"; };
// v31: a real sale email, per platform (Whop also mails announcements, e.g. "New subscribers can pay in their local currency")
const SALE_RE = /new subscriber|new member|new sale|made a sale|payment received|purchase|payout|renewed/i, NOT_SALE_RE = /can pay in|local currency|webinar|newsletter/i;
const salesOf = p => arr(obj(obj(dk().email).sales).rows).filter(r => r && r.platform === p && SALE_RE.test(r.subject || "") && !NOT_SALE_RE.test(r.subject || ""));
const salesSince = (L, days) => L.filter(r => isYmd(r.date) && r.date >= addDays(todayCT(), -days)).length;
// v13: the server's own report. Its numbers and words are shown escaped, never trusted as markup.
const arr = x => Array.isArray(x) ? x : [];
const obj = x => (x && typeof x === "object" && !Array.isArray(x)) ? x : {};
const sv13 = () => obj(DATA && DATA.server && DATA.server.data);
const svAlerts = S => arr(S.alerts).filter(x => x && typeof x === "object" && !Array.isArray(x));
// Age by the relay's clock (when it arrived), not the server's - a skewed server clock can't fake "fresh".
const svAge = () => ageMin((DATA && DATA.server && DATA.server.received_at) || sv13().generated_at);
const pcStale = () => { const a = ageMin(mh().generated_at); return a == null || a > STALE_MIN; };
// "PC off - server report": the PC's part is stale and the server's is fresh.
const serverOn = () => { const a = svAge(); return pcStale() && a != null && a <= SERVER_STALE_MIN; };

// v14: UseMart support. Words shown escaped; ids must be plain uuids before a Reply link is built from them.
const um = () => obj(DATA && DATA.usemart && DATA.usemart.data);
const umAge = () => ageMin(DATA && DATA.usemart && DATA.usemart.received_at);
const umItems = () => arr(um().newest).filter(x => x && typeof x === "object" && /^[0-9a-f-]{36}$/i.test(String(x.id || "")));
const umHave = () => !!(DATA && DATA.usemart && DATA.usemart.data);
// v29: site load from the UseMart server (coremode.ts SURGE: p95 over 2 s or 5xx over 5%, only once 50+ requests in the window)
const umSurge = () => { const g = um().surge; return g && typeof g === "object" && Number.isFinite(Number(g.requests)) ? g : null; };
const umStrain = g => { const why = []; if (!g || Number(g.requests) < 50) return why;
  if (Number(g.p95_ms) > 2000) why.push("slow: 95% of answers took up to " + (Number(g.p95_ms) / 1000).toFixed(1) + " s");
  if (Number(g.error_rate) > 0.05) why.push("errors: " + Number(g.errors_5xx) + " of " + Number(g.requests) + " answers failed");
  return why; };

// v15: finance from the desktop part (absent until the desktop switch FINANCE_ENABLED is on). Words shown escaped.
const fin = () => obj(dk().finance);
const finHave = () => !!fin().reconciled_day;
const isYmd = s => /^\d{4}-\d{2}-\d{2}$/.test(String(s || ""));
// v16: what's due now (overdue / processing) or by tomorrow, from the reconcile. The weekly everyday-spending
// line is a budget, not a bill, so it never shows as "due".
const finSoon = (t, tm) => arr(fin().before_payday).filter(x => x && Number(x.amount) < 0 && !/^Everyday spending/i.test(String(x.item || ""))
  && (x.when === t || x.when === tm || x.when === "overdue" || x.when === "processing"));
const CARD_RE = /card|concora|credit|over limit|past due/i;

// ── v17 LEARNING (Scott 10/25: "make it more useful and self learning") - all on this phone, nothing sent ──
// 1) Which screens he opens (last 30 days) -> the bubbles reorder to his most-used first (after 5+ opens).
// 2) "Not now" (12 h) and "Done" (until the card's words change) on each card. A card set aside 3+ times
//    goes quiet on its own - it moves under "+N more" - except red cards, which never hide themselves.
//    Opening a card resets that, because opening it says it matters.
const K_USE = "scotthub.use", K_HIDE = "scotthub.hide", K_LEARNQ = "scotthub.learnq";
const SNOOZE_MS = 12 * 3600000, QUIET_AFTER = 3, USE_DAYS = 30, LEARN_AFTER = 5;
let LAST_CARDS = {}, LEARN_SENDING = false;
const loadJ = (k, d) => { try { return JSON.parse(store.get(k) || "null") || d; } catch (e) { return d; } };
function recordUse(key) {
  const u = loadJ(K_USE, {}), now = Date.now(), cut = now - USE_DAYS * 86400000;
  u[key] = arr(u[key]).filter(t => t > cut).concat(now).slice(-60);
  store.set(K_USE, JSON.stringify(u));
  learnEvent("view", { key: "sheet|" + key, open: key });
}
// v18: queue what he did, send it to the relay for the PC (decide pass only; resent until taken).
const cutChars = (s, n) => Array.from(String(s || "")).slice(0, n).join("");   // whole characters, never half an emoji
function learnEvent(how, c) {
  const q = loadJ(K_LEARNQ, []);
  q.push({ id: Date.now().toString(36) + Math.random().toString(36).slice(2, 8), how, key: cutChars(c.key, 120),
           text: cutChars(c.text, 120), cls: c.cls || "", open: c.open || "", at: new Date().toISOString() });
  store.set(K_LEARNQ, JSON.stringify(q.slice(-200)));
  flushLearn();
}
function flushLearn() {
  const dp = store.get(K_DEC), q = loadJ(K_LEARNQ, []);
  if (!dp || !q.length || LEARN_SENDING) return;
  LEARN_SENDING = true;
  const batch = q.slice(0, 20);
  fetch(RELAY, { method: "POST", body: JSON.stringify({ task: "learn", dpass: dp, events: batch }) })
    .then(r => r.json())
    .then(j => {
      if (!j || !j.ok) return;                       // an older relay says no - they wait
      // remove exactly what the relay used up (by id), so a tap made while this was in flight is never lost
      const gone = new Set(Array.isArray(j.ids) ? j.ids : batch.slice(0, typeof j.taken === "number" ? j.taken : batch.length).map(e => e.id));
      store.set(K_LEARNQ, JSON.stringify(loadJ(K_LEARNQ, []).filter(e => !gone.has(e.id))));
    })
    .catch(() => {})
    .then(() => { LEARN_SENDING = false; });
}
// v23: the idea box. Kept here until the relay says it holds it; resent on every refresh. mh().ideas_taken = the ids the PC has filed.
const K_IDEAS = "scotthub.ideas", K_IDEADRAFT = "scotthub.ideadraft", IDEA_TEXT = 2000;
let IDEA_SENDING = false;
const ideaList = () => arr(loadJ(K_IDEAS, [])).filter(i => i && i.id);
const ideasUnsent = () => ideaList().filter(i => !i.sent);
function saveIdea(text) {
  const t = cutChars(String(text || "").trim(), IDEA_TEXT);
  if (!t) return false;
  const rows = ideaList();
  rows.push({ id: Date.now().toString(36) + Math.random().toString(36).slice(2, 8), text: t, at: new Date().toISOString(), sent: false });
  // the list keeps 30, but an idea not yet sent is never dropped
  while (rows.length > 30) { const k = rows.findIndex(i => i.sent); if (k < 0) break; rows.splice(k, 1); }
  store.set(K_IDEAS, JSON.stringify(rows));
  store.set(K_IDEADRAFT, "");
  flushIdeas();
  return true;
}
function flushIdeas() {
  const dp = store.get(K_DEC), batch = ideasUnsent().slice(0, 10);
  if (!dp || !batch.length || IDEA_SENDING) return;
  IDEA_SENDING = true;
  fetch(RELAY, { method: "POST", body: JSON.stringify({ task: "idea", dpass: dp, ideas: batch.map(i => ({ id: i.id, text: i.text, at: i.at })) }) })
    .then(r => r.json())
    .then(j => {
      if (!j || !j.ok || !Array.isArray(j.ids)) return;     // an older relay says no: they wait here
      const got = new Set(j.ids);
      store.set(K_IDEAS, JSON.stringify(ideaList().map(i => got.has(i.id) ? { ...i, sent: true } : i)));
    })
    .catch(() => {})
    .then(() => {
      IDEA_SENDING = false;
      const s = $("#sheet");
      if (s && s.dataset.key === "claude" && !s.classList.contains("hidden")) openSheet("claude");
      renderTiles();
    });
}
// v24: views on the three sites. Last good numbers are kept, so no signal shows the old count with its time, never a blank.
const K_VIEWS = "scotthub.views", VIEWS_EVERY = 5 * 60000, VIEW_URL = "https://usemart.net/api/visits?site=";
const VIEW_SITES = [["usemart.net", "UseMart", "🛒"], ["sitesbymarvel.com", "Sites by Marvel", "🌐"], ["cmmgsports.com", "CMMG site", "🏆"]];
let VIEWS_AT = 0;
const viewData = () => obj(loadJ(K_VIEWS, {}));
const nViews = v => Number(v || 0).toLocaleString("en-US");
async function loadViews() {
  if (Date.now() - VIEWS_AT < VIEWS_EVERY) return;
  VIEWS_AT = Date.now();
  const got = await Promise.all(VIEW_SITES.map(([s]) => fetch(VIEW_URL + encodeURIComponent(s)).then(r => r.ok ? r.json() : null).catch(() => null)));
  const v = viewData();
  got.forEach((j, i) => { if (j && j.on && j.today) v[VIEW_SITES[i][0]] = { today: j.today, month: j.month, total: j.total, at: new Date().toISOString() }; });
  store.set(K_VIEWS, JSON.stringify(v));
  renderTiles();
  const s = $("#sheet");
  if (s && s.dataset.key === "views" && !s.classList.contains("hidden")) openSheet("views");
}
const adCountOld = () => { const r = obj(mh().ad_counts).read; return !isYmd(r) || r < addDays(todayCT(), -2); };   // v25
// v59 (Scott 12/27: "scott hub should show total ads perday per site completed"): today's posts on each site, "2 / 3" where its
// poster has a daily cap. mh().ad_counts.sites from the PC (scott_hub_snapshot.ad_sites): Metricool + each poster's own count file.
const adSites = () => { const S = obj(obj(mh().ad_counts).sites); return isYmd(S.day) && !S.error ? S : null; };
function adSitesToday() {
  const S = adSites();
  if (!S || S.day !== todayCT() || !arr(S.rows).length) return null;
  const R = arr(S.rows);
  return { n: R.reduce((t, r) => t + (Number(r.posted) || 0), 0), sites: R.filter(r => Number(r.posted) > 0).length };
}
function adSitesHtml() {
  const err = obj(obj(mh().ad_counts).sites).error;
  if (err) return `<p class="note">⚠️ The count per site couldn't be read: ${esc(err)}</p>`;
  const S = adSites();
  if (!S) return "";
  const live = S.day === todayCT();
  let h = sec("Posted today, by site" + (live ? "" : " · " + dayName(S.day) + " · OLD"));
  h += arr(S.rows).map(r => {
    const F = arr(r.from), cap = Number.isInteger(r.cap) ? r.cap : null, n = Number(r.posted) || 0, bad = F.some(f => f.failed);
    const kinds = k => Object.entries(obj(k)).filter(([, v]) => Number(v) > 0).map(([w, v]) => v + " " + w + (w !== "other" && v > 1 ? "s" : "")).join(", ");
    const sub = F.map(f => (f.src || "?") + " " + (Number(f.posted) || 0) + (Number.isInteger(f.cap) ? " of " + f.cap : "") +
                (kinds(f.kinds) ? " (" + kinds(f.kinds) + ")" : "") + (f.failed ? " · " + f.failed + " failed" : "") + (f.old ? " · not updated lately" : "")).join(" · ");
    return row(r.name || r.site || "?", n + (cap != null ? " / " + cap : ""), sub, bad ? "neg" : cap != null && n >= cap ? "pos" : "");
  }).join("") || `<p class="note">Nothing posted yet today.</p>`;
  if (arr(S.missing).length) h += `<p class="note">Not counted yet today: ${esc(arr(S.missing).join(", "))}.</p>`;
  h += `<p class="note">"2 / 3" = 2 posted of the 3 a day that site allows. The PC sends these, so they stop moving while it's off.</p>`;
  return h;
}
// v27: Archive / Trash / Undo on one email
const K_MAILQ = "scotthub.mailq";
let MAIL_SENDING = false, MAIL_OPEN = {};
const mailQ = () => arr(loadJ(K_MAILQ, [])).filter(q => q && q.id);
const mailState = id => obj(obj(dk().email).mail_done)[id] || null;
function mailTap(act, key, undoes) {
  const q = mailQ();
  if (act === "undo") {
    const first = q.find(x => x.id === undoes);
    if (first && !first.tried) { store.set(K_MAILQ, JSON.stringify(q.filter(x => x.id !== undoes))); return; }   // never handed to the network: just cancel it. Once tried, the relay may hold it, so a real undo goes.
  }
  q.push({ id: Date.now().toString(36) + Math.random().toString(36).slice(2, 8), key, act, undoes: undoes || "", at: new Date().toISOString(), sent: false });
  store.set(K_MAILQ, JSON.stringify(q.slice(-60)));
  flushMail();
}
function flushMail() {
  const dp = store.get(K_DEC), batch = mailQ().filter(x => !x.sent).slice(0, 10);
  if (!dp || !batch.length || MAIL_SENDING) return;
  MAIL_SENDING = true;
  const trying = new Set(batch.map(x => x.id));
  store.set(K_MAILQ, JSON.stringify(mailQ().map(x => trying.has(x.id) ? { ...x, tried: true } : x)));
  fetch(RELAY, { method: "POST", body: JSON.stringify({ task: "mailact", dpass: dp, actions: batch.map(({ id, key, act, undoes, at }) => ({ id, key, act, undoes, at })) }) })
    .then(r => r.json())
    .then(j => {
      if (j && j.ok && Array.isArray(j.ids)) { const got = new Set(j.ids); store.set(K_MAILQ, JSON.stringify(mailQ().map(x => got.has(x.id) ? { ...x, sent: true } : x))); }
      else if (j) store.set(K_MAILQ, JSON.stringify(mailQ().map(x => trying.has(x.id) ? { ...x, tried: false } : x)));     // the relay answered no, so it holds nothing: Undo can just cancel
    })
    .catch(() => {})
    .then(() => { MAIL_SENDING = false; const s = $("#sheet"); if (s && s.dataset.key === "email" && !s.classList.contains("hidden")) mailRedraw(); });
}
function mailRedraw() {   // keep the inboxes he has open
  MAIL_OPEN = {}; document.querySelectorAll("details.mailbox").forEach((d, i) => { if (d.open) MAIL_OPEN[i] = true; });
  openSheet("email");
  document.querySelectorAll("details.mailbox").forEach((d, i) => { if (MAIL_OPEN[i]) d.open = true; });
}
const MAIL_WORD = { archive: "Archived", trash: "In Trash", undo: "Back in inbox" };
const mailWord = (act, s) => s === "done" ? MAIL_WORD[act] : s === "not_found" ? "Couldn't find it, it may have moved" : s === "too_old" ? "Too old, tap again" : s === "error" ? "Couldn't be sure it worked" : { archive: "Archive", trash: "Trash", undo: "Back to inbox" }[act] + ": waiting for the PC";
// mail he already acted on: a scan drops it from the newest 10, and Undo mustn't go with it
function mailRecent() {
  const done = obj(obj(dk().email).mail_done), undone = new Set(Object.values(done).map(r => r.undoes).filter(Boolean));
  const rows = Object.entries(done).reverse().filter(([id, r]) => r.act !== "undo" && r.subject).slice(0, 10);
  if (!rows.length) return "";
  return sec("Recently moved") + rows.map(([id, r]) => row(r.subject, "", (r.from || "") + " · " + (undone.has(id) ? "Undo sent" : mailWord(r.act, r.state))) +
    (!undone.has(id) && r.state !== "not_found" && r.state !== "too_old" ? `<div class="mailact"><span class="chip" role="button" tabindex="0" data-act="mailact" data-do="undo" data-key="${esc(r.key)}" data-undoes="${esc(id)}">Undo</span></div>` : "")).join("");
}
function mailBtns(x) {
  if (!mh().mail_actions_on || !x.key || !store.get(K_DEC)) return "";
  const q = mailQ().filter(y => y.key === x.key), last = q[q.length - 1];
  const st0 = last ? mailState(last.id) : null, s0 = st0 ? st0.state : "", old = last && !st0 && Date.now() - new Date(last.at).getTime() > 48 * 3600000;
  const retry = !last || old || s0 === "not_found" || s0 === "too_old" || (last.act === "undo" && s0 === "done");
  if (retry) return `${last && !(last.act === "undo" && s0 === "done") ? `<small class="mailnote">${esc(mailWord(last.act, old ? "too_old" : s0))}</small>` : ""}<div class="mailact"><span class="chip" role="button" tabindex="0" data-act="mailact" data-do="archive" data-key="${esc(x.key)}">Archive</span> <span class="chip" role="button" tabindex="0" data-act="mailact" data-do="trash" data-key="${esc(x.key)}">Trash</span></div>`;
  const s = s0, word = mailWord(last.act, s);
  const canUndo = last.act !== "undo";     // after an error the mail may have moved, so Undo stays
  return `<div class="mailact"><small>${esc(word)}</small>${canUndo ? ` <span class="chip" role="button" tabindex="0" data-act="mailact" data-do="undo" data-key="${esc(x.key)}" data-undoes="${esc(last.id)}">Undo</span>` : ""}</div>`;
}
const useCount = (u, key) => arr(u[key]).filter(t => t > Date.now() - USE_DAYS * 86400000).length;
function orderBubbles() {
  const nav = document.querySelector(".bubbles");
  if (!nav || !nav.querySelectorAll) return;
  const u = loadJ(K_USE, {}), btns = Array.from(nav.querySelectorAll("button[data-open]"));
  if (btns.reduce((s, b) => s + useCount(u, b.dataset.open), 0) < LEARN_AFTER) return;   // not enough to learn from yet
  const acts = Array.from(nav.querySelectorAll("button[data-act]"));     // Refresh (+ v19 New look) stay last, in order
  btns.map((b, i) => ({ b, i, n: useCount(u, b.dataset.open) })).sort((a, z) => z.n - a.n || a.i - z.i).forEach(x => nav.appendChild(x.b));
  acts.forEach(b => nav.appendChild(b));
}
const cardKey = n => (n.open || "-") + "|" + String(n.text || "").replace(/[0-9$,.:+\-]+/g, "#");
function cardState(n) {
  const h = loadJ(K_HIDE, {})[cardKey(n)] || {};
  if (h.done_text && h.done_text === n.text) return "done";
  if (h.until && h.until > Date.now()) return "not now";
  if ((h.snoozes || 0) >= QUIET_AFTER && n.cls !== "bad") return "quiet";
  return "";
}
function hideCard(key, how) {
  const all = loadJ(K_HIDE, {}), h = all[key] || {}, card = LAST_CARDS[key] || {};
  learnEvent(how, { key, text: card.text, cls: card.cls, open: card.open });
  if (how === "snooze") { h.until = Date.now() + SNOOZE_MS; h.snoozes = (h.snoozes || 0) + 1; }
  if (how === "done") h.done_text = card.text;
  if (how === "open" || how === "unhide") { h.snoozes = 0; delete h.until; delete h.done_text; }
  if (how === "unhide" || !Object.keys(h).length || (how === "open" && !h.snoozes)) delete all[key]; else all[key] = h;
  store.set(K_HIDE, JSON.stringify(all));
}
const cardName = x => String(x.title || "").split("  -  ")[0].replace(/\s*\.\.\.\d+\s*$/, "").replace(/\s*\|.*$/, "");

function healthAlerts() {
  const h = mh().health || {};
  const runnerFresh = h.server && h.server.ops_runner_age_min != null && h.server.ops_runner_age_min <= 45;
  const all = h.alerts || [];
  const shown = all.filter(a => !(runnerFresh && FALSE_WHEN_RUNNER_FRESH.test(a.title || "")));
  return { shown, hidden: all.length - shown.length };
}

// ── top: clock + freshness ────────────────────────────────────
function tickClock() {
  const now = new Date();
  $("#clock").textContent = now.toLocaleTimeString("en-US", { timeZone: TZ, hour: "numeric", minute: "2-digit" });
  $("#date").textContent = now.toLocaleDateString("en-US", { timeZone: TZ, weekday: "long", month: "long", day: "numeric" });
  const hr = Number(now.toLocaleString("en-US", { timeZone: TZ, hour: "numeric", hour12: false }));
  $("#hello").textContent = (hr < 12 ? "Good morning" : hr < 17 ? "Good afternoon" : "Good evening") + ", Scott";
  paintFresh();
  renderTlHero();          // v19: also flips bright/dark at sunrise and sunset
}

function paintFresh() {
  const f = $("#fresh");
  const gen = mh().generated_at;
  const a = ageMin(gen);
  if (!DATA) { f.className = "fresh down"; f.textContent = LAST_ERR ? "Can't reach the relay - " + LAST_ERR : "connecting…"; return; }
  const off = LAST_ERR ? " · offline copy" : "";
  if (serverOn()) { f.className = "fresh stale"; f.textContent = "PC off - server report " + ago(svAge()) + (a != null ? " · PC quiet since " + t12(gen) : "") + off; return; }
  if (a == null) { f.className = "fresh down"; f.textContent = "No report from the PC yet"; return; }
  if (a <= STALE_MIN) { f.className = "fresh ok"; f.textContent = "PC report " + ago(a) + off; }
  else { f.className = "fresh " + (a > 60 ? "down" : "stale"); f.textContent = "PC quiet since " + t12(gen) + " (" + ago(a) + ")" + off; }
}

// ── PAID (Scott 10/10: "needs button for when it paid to remove") ──
// Scott's tap is final. Kept on this phone; the key carries the due date, so next
// month's bill or a new alert for the same card shows up again on its own.
function paidMap() { try { return JSON.parse(store.get(K_PAID) || "{}"); } catch (e) { return {}; } }
function setPaid(key, on) {
  const m = paidMap();
  if (on) m[key] = new Date().toISOString(); else delete m[key];
  const cut = addDays(todayCT(), -60);                       // forget marks older than 60 days
  Object.keys(m).forEach(k => { if (m[k].slice(0, 10) < cut) delete m[k]; });
  store.set(K_PAID, JSON.stringify(m));
}
const billKey = x => "bill:" + x.date + "|" + x.name;
const alertKey = a => "alert:" + (a.id || a.title) + "|" + (a.when || "");
const isPaid = k => !!paidMap()[k];
const dueOpen = mo => (mo.due_7d || []).filter(x => !isPaid(billKey(x)));
const alertsOpen = mo => (mo.alerts || []).filter(a => !isPaid(alertKey(a)));

// ── calendar (read live by the relay from Scott's Google Calendar) ──
// Same title + same start on two calendars = one event. An all-day title that repeats on
// 3+ days (InDebted puts "Unsubscribe from payment reminders" on EVERY day) = one line.
function calEvents() {
  const raw = (CAL && CAL.ok && CAL.events) || [], seen = new Set(), out = [];
  const dayCount = {};
  raw.forEach(e => { if (e.allDay) dayCount[e.title] = (dayCount[e.title] || 0) + 1; });
  const shownRepeat = new Set();
  raw.forEach(e => {
    const k = e.title + "|" + e.start;
    if (seen.has(k)) return;
    seen.add(k);
    if (e.allDay && dayCount[e.title] >= 3) {
      if (shownRepeat.has(e.title)) return;
      shownRepeat.add(e.title);
      e = Object.assign({}, e, { repeats: dayCount[e.title] });
    }
    out.push(e);
  });
  return out;
}
const evDay = e => e.allDay ? e.start.slice(0, 10) : new Date(e.start).toLocaleDateString("en-CA", { timeZone: TZ });
const evTime = e => e.allDay ? "All day" : t12(e.start) + (e.end ? " - " + t12(e.end) : "");
function todayEvents() {
  const t = todayCT(), now = Date.now();
  return calEvents().filter(e => !e.repeats && evDay(e) === t && (e.allDay || new Date(e.end).getTime() > now));
}

// ── approvals (v11) ───────────────────────────────────────────
// What the relay or this phone already holds for THIS wording (id + sig) of a question.
const ap = () => mh().approvals || {};
const apOpen = () => ap().open || [];
const tapKey = q => q.id + "|" + q.sig;
function tapsMap() { try { return JSON.parse(store.get(K_TAPS) || "{}"); } catch (e) { return {}; } }
function setTap(k, v) {
  const m = tapsMap(), cut = Date.now() - 30 * 86400000;
  m[k] = v;
  Object.keys(m).forEach(x => { if (new Date(m[x].at).getTime() < cut) delete m[x]; });
  store.set(K_TAPS, JSON.stringify(m));
}
function tapFor(q) {
  const r = RELAY_TAPS.filter(d => d.id === q.id && d.sig === q.sig)[0];
  if (r) return { answer: r.answer, at: r.relay_at };
  const l = tapsMap()[tapKey(q)];
  return l && l.state === "sent" ? { answer: l.answer, at: l.at } : null;
}
const apWaiting = () => apOpen().filter(q => !tapFor(q));
const when = iso => iso ? new Date(iso).toLocaleDateString("en-US", { timeZone: TZ, month: "short", day: "numeric" }) + " " + t12(iso) : "";

// Yes / No sit on their own line as two big fixed-size buttons: arming changes the LABEL only,
// never the size or place, so the second tap lands where the first did (a growing button made
// the row re-wrap and the confirm tap miss - found in the 10/17 click test).
function apCard(q, can) {
  const t = tapFor(q), l = tapsMap()[tapKey(q)];
  let act;
  if (t) act = `<div class="ap-sent"><b class="${t.answer === "yes" ? "pos" : "neg"}">${esc(t.answer.toUpperCase())}</b> sent ${esc(t12(t.at))} · the PC picks it up within 5 min</div>`;
  else if (!can) act = `<div class="ap-sent">This phone can't answer.</div>`;
  else {
    const armed = a => ARMED && ARMED.k === tapKey(q) && ARMED.answer === a;
    const btn = a => `<button class="pay${a === "no" ? " undo" : ""}${armed(a) ? " armed" : ""}" data-ap="${esc(q.id)}" data-ans="${a}"${SENDING ? " disabled" : ""}>${armed(a) ? "Tap again: " + a.toUpperCase() : a === "yes" ? "Yes" : "No"}</button>`;
    act = `<div class="ap-btns">${btn("yes")}${btn("no")}</div>` + (l && l.state === "error" ? `<small class="neg">${esc(l.err)}</small>` : "");
  }
  return `<div class="ap-q"><div>${esc(q.id)} · ${esc(q.ask)}</div><small>Claude: ${esc(q.rec)}${q.why ? " · " + esc(q.why) : ""}</small>${q.does ? `<small>${esc(q.does)}</small>` : ""}${act}</div>`;
}

// Two taps: the first arms the button, the second (within CONFIRM_MS) sends. Only the id,
// yes|no and the sig leave the phone - never typed text.
async function sendTap(id, answer) {
  const q = apOpen().concat(fxList()).filter(x => x.id === id)[0];      // A- question or F- fail (Fix it)
  if (!q || SENDING) return;
  const k = tapKey(q), here = () => $("#sheet").dataset.key || "approvals";
  if (!ARMED || ARMED.k !== k || ARMED.answer !== answer || Date.now() - ARMED.at > CONFIRM_MS) {
    const mine = ARMED = { k, answer, at: Date.now() }, sheet = here();
    openSheet(sheet);
    setTimeout(() => { if (ARMED === mine) { ARMED = null; if (here() === sheet) openSheet(sheet); } }, CONFIRM_MS);
    return;
  }
  ARMED = null; SENDING = true; openSheet(here());
  try {
    const r = await fetch(RELAY, { method: "POST", body: JSON.stringify({ task: "decide", dpass: store.get(K_DEC), id: q.id, answer, sig: q.sig, tapped_at: new Date().toISOString() }) });
    const j = await r.json();
    if (!j.ok) throw new Error(j.error || "relay said no");
    const d = j.decision || {};       // "already": the earlier answer stands
    setTap(k, { state: "sent", answer: d.answer || answer, at: d.relay_at || new Date().toISOString() });
  } catch (e) {
    setTap(k, { state: "error", answer, at: new Date().toISOString(), err: "Not sent: " + String(e.message || e) });
  }
  SENDING = false;
  await load();
}

// ── Fix it (v12, Step 3): every open fail can be handed to Claude ──
// A tap sends only the F- id + its sig. Claude diagnoses and builds the fix switched OFF; it comes
// back as a Yes / No in Approvals, and nothing turns on without that Yes.
const fx = () => mh().repairs || {};
const fxList = () => fx().fixable || [];
const FX_STATUS = {
  requested: f => "🔧 Fix requested " + (f.at ? t12(f.at) : "") + " · Claude picks it up when the repairs routine runs",
  working: () => "🛠️ Claude is working on it",
  fix_ready: f => "✅ Fix ready - answer " + (f.offer || "it") + " in Approvals (nothing is on until your Yes)",
  needs_pc: f => "🖥️ Needs you at the PC" + (f.note ? ": " + f.note : ""),
  cleared: () => "✅ cleared",
};
function fixCard(f, can) {
  const t = tapFor(f);
  let act;
  if (f.status && f.status !== "open") act = `<div class="ap-sent">${esc((FX_STATUS[f.status] || (s => s.status))(f))}</div>`;
  else if (t) act = `<div class="ap-sent">🔧 Fix request sent ${esc(t12(t.at))} · the PC picks it up within 5 min</div>`;
  else if (!can) act = `<div class="ap-sent">This phone can't send fix requests.</div>`;
  else {
    const armed = ARMED && ARMED.k === tapKey(f);
    act = `<div class="ap-btns"><button class="pay${armed ? " armed" : ""}" data-ap="${esc(f.id)}" data-ans="yes"${SENDING ? " disabled" : ""}>${armed ? "Tap again: FIX IT" : "🔧 Fix it"}</button></div>`;
    const l = tapsMap()[tapKey(f)];
    if (l && l.state === "error") act += `<small class="neg">${esc(l.err)}</small>`;
  }
  return `<div class="ap-q"><div class="${f.severity === "FAIL" ? "neg" : "old"}">${esc(f.id)} · ${esc(f.title)}</div>${f.detail ? `<small>${esc(f.detail)}</small>` : ""}${act}</div>`;
}

// ── middle: what needs you ────────────────────────────────────
function needs() {
  const out = [], m = mh(), d = dk(), h = m.health || {}, b = m.bets || {}, mo = d.money || {};
  const add = (cls, text, sub, open) => out.push({ cls, text, sub, open });

  // v19: National Weather Service alerts for the town set on this phone (tiles look). A Warning is a red card on top;
  // a Watch is a yellow card added last; advisories stay on the clock tile's pill only.
  const wa = wxAlerts(), wWarn = wa.filter(x => /warning/i.test(x.event)), wWatch = wa.filter(x => /watch/i.test(x.event) && !/warning/i.test(x.event));
  const wxCard = (cls, l) => add(cls, "⚠️ " + l.slice(0, 2).map(x => x.event).join(" · ") + (l.length > 2 ? " +" + (l.length - 2) : ""), l[0].headline, "weather");
  if (wWarn.length) wxCard("bad", wWarn);

  const a = ageMin(m.generated_at), S = serverOn() ? sv13() : null;
  if (S) add("warn", "PC off - server report", (a != null ? "PC quiet since " + t12(m.generated_at) + ". " : "") + "The server checks in every 5 min - its health is under Health. Bets and money are the PC's from then.", "health");
  else if (a != null && a > STALE_MIN) {
    add(a > 60 ? "bad" : "warn", "PC hasn't reported since " + t12(m.generated_at), "Numbers below are from then. PC off, asleep, or the upload stopped.", "health");
    if (DATA.server && a > 30) add("warn", "No server report either - last one " + ago(svAge()), "The server sends one only while it sees the PC off.", "health");
  }
  if (S) {
    const sa = svAlerts(S), sf = sa.filter(x => x.severity === "FAIL"), sw = sa.length - sf.length, bots = Object.entries(obj(S.bots));
    if (sf.length) add("bad", sf.length + " red alert" + (sf.length > 1 ? "s" : "") + " on the server", sf.slice(0, 2).map(x => x.title).join(" · "), "health");
    else add(obj(S.runner).running_operation === true && !sw ? "good" : "warn", "Server up · " + bots.filter(([, up]) => up === true).length + "/" + bots.length + " bots running",
             (obj(S.runner).text || "") + (sw ? " · " + sw + " yellow alert" + (sw > 1 ? "s" : "") + " under Health" : ""), "health");
  }
  if (umHave()) {           // v14: UseMart support waiting on Scott
    const U = um(), n = Number(U.waiting) || 0, late = Number(U.over_24h) || 0, age = umAge();
    if (age != null && age > UM_STALE_MIN) add("warn", "UseMart support card is stale - last update " + ago(age), "The UseMart server sends it every 5 min while the switch is on.", "usemart");
    else if (n) add(late ? "bad" : "warn", "🛒 " + n + " UseMart support item" + (n > 1 ? "s" : "") + " waiting on you" + (late ? " · " + late + " over 24 h" : ""),
                    umItems().slice(0, 2).map(x => x.name + ": " + x.topic).join(" · ") + " · tap to reply", "usemart");
    const g = umSurge(), why = umStrain(g);   // v29
    if (!(age != null && age > UM_STALE_MIN) && why.length) add("bad", "🛒 UseMart is under strain", why.join(" · ") + (g.core_mode ? " · core mode is ON" : " · tap for numbers"), "usemart");
  }
  if (umDown()) { const U = umWatch();      // v48: relay v11 saw usemart.net down 10+ min
    add("bad", "🛒 usemart.net is DOWN" + (U.since ? " since " + t12(U.since) : ""), (U.why ? U.why + " · " : "") + "you got an email · tap for the alert", "server"); }
  const qs = ap().enabled ? apWaiting() : [];
  if (qs.length) add("warn", "🗳️ " + qs.length + " question" + (qs.length > 1 ? "s" : "") + " from Claude", qs.slice(0, 2).map(q => q.id + " " + q.ask).join(" · "), "approvals");
  const ready = fx().enabled ? fxList().filter(f => f.status === "fix_ready") : [];
  if (ready.length) add("good", "✅ " + ready.length + " fix" + (ready.length > 1 ? "es" : "") + " ready for your Yes", ready.slice(0, 2).map(f => f.title).join(" · "), "approvals");
  { const A = wsA(), n = Number(A.count) || 0, ex = Number(A.expire_today) || 0;     // v30: Desktop's outgoing posts / emails, see only
    if (!A.error && n) add(ex ? "bad" : "warn", "📨 " + n + " Desktop approval" + (n > 1 ? "s" : "") + " waiting" + (ex ? " · " + ex + " expire today" : ""),
                          arr(A.rows).slice(0, 2).map(r => r.title).filter(Boolean).concat("decide on the PC").join(" · "), "stand"); }
  if (h.pc && h.pc.active === false) add("warn", h.pc.handed_to_server ? "PC handed the operation to the server" : "MasterHub app isn't running on the PC", "Last PC heartbeat " + ago(h.pc.heartbeat_age_min), "health");
  const sv = h.server || {};
  if (!S) {             // the PC's view of the server - replaced by the server's own report while it's in use
    if (sv.alive === false) add("bad", "Server isn't checking in", "Last heartbeat " + ago(sv.heartbeat_age_min), "health");
    const down = Object.entries(sv.bots || {}).filter(([, up]) => !up).map(([k]) => k);
    if (down.length) add("bad", "Bot down: " + down.join(", "), "", "health");
  }
  const al = healthAlerts().shown, fails = al.filter(x => x.severity === "FAIL");
  if (fails.length) add("bad", fails.length + " red alert" + (fails.length > 1 ? "s" : "") + " on the PC", fails.slice(0, 2).map(x => x.title).join(" · ") + (fx().enabled ? " · tap to have Claude fix it" : ""), "health");

  const nowA = alertsOpen(mo).filter(x => x.severity === "NOW");
  const t = todayCT(), tm = addDays(t, 1);
  if (finHave()) {          // v15/v16: the bank reconcile is the ONE money truth here
    const F = fin(), tp = obj(F.till_payday), ds = Number(F.days_since_reconcile);
    if (tp.total != null && Number(tp.total) < 0) add("bad", "Short " + money(-Number(tp.total)) + " before payday" + (isYmd(F.next_payday) ? " " + dayName(F.next_payday) : ""),
                                                      arr(tp.accounts).map(a => a.name + " " + money(a.balance)).join(" · "), "money");
    const soonF = finSoon(t, tm);
    if (soonF.length) add("warn", soonF.length + " due now / tomorrow - " + money(-soonF.reduce((s, x) => s + Number(x.amount || 0), 0)),
                          soonF.slice(0, 3).map(x => x.item.split(":")[0]).join(" · "), "money");
    if (ds > 16) add("warn", "Bills not run since " + (isYmd(F.reconciled_day) ? dayName(F.reconciled_day) : "?"), "Payday weekend - tell Claude \"run bills\"", "money");
    // v16: the desktop's own money alerts, folded. Its "cash goes negative" works from statement balances weeks
    // old, so the reconcile replaces it; past-due / over-limit cards become ONE card; anything else stays.
    const cards = nowA.filter(x => CARD_RE.test(x.title)), staleCash = nowA.filter(x => /^Cash goes negative/i.test(x.title));
    if (cards.length) add("bad", "💳 " + cards.length + " card" + (cards.length > 1 ? "s" : "") + " past due or over limit",
                          cards.slice(0, 3).map(cardName).join(" · ") + " · check they're paid", "money");
    nowA.filter(x => !cards.includes(x) && !staleCash.includes(x)).forEach(x => add("warn", x.title.split("  -  ")[0], "", "money"));
  } else {
    if (nowA.length) add("bad", nowA.length + " money alert" + (nowA.length > 1 ? "s" : "") + " need you now", nowA.slice(0, 2).map(x => x.title.split("  -  ")[0]).join(" · "), "money");
    const soon = dueOpen(mo).filter(x => x.date === t || x.date === tm);
    if (soon.length) add("warn", soon.length + " bill" + (soon.length > 1 ? "s" : "") + " due today/tomorrow - " + money(soon.reduce((s, x) => s + Number(x.amount || 0), 0)), soon.map(x => x.name).slice(0, 3).join(" · "), "money");
    const fn = mo.cash && mo.cash.first_negative;
    if (fn && fn <= addDays(t, 7)) add("warn", "Cash forecast goes negative " + dayName(fn), "Balances are " + oldestBalance(mo) + " old - check before trusting it", "money");
  }

  const te = todayEvents(), timed = te.filter(e => !e.allDay);
  if (timed.length) {
    const nx = timed[0], soon = (new Date(nx.start).getTime() - Date.now()) / 60000;
    add(soon <= 60 ? "warn" : "", (soon <= 0 ? "Now: " : "Next: ") + t12(nx.start) + " " + nx.title,
        (nx.where ? nx.where + " · " : "") + te.length + " on your calendar today", "calendar");
  } else if (te.length) add("", te.length + " all-day item" + (te.length > 1 ? "s" : "") + " today", te.map(e => e.title).slice(0, 2).join(" · "), "calendar");

  const adFails = [].concat(...(((d.ads || {}).sections) || []).filter(s => /^ADS/i.test(s.title)).map(s => s.rows))
    .filter(r => r.state === "FAILED");
  if (adFails.length) add("warn", "📣 " + adFails.length + " ad channel" + (adFails.length > 1 ? "s" : "") + " failed yesterday",
      adFails.map(r => r.task.replace(/ - .*/, "")).join(" · "), "ads");
  const em = d.email || {};
  const newSale = salesOf("Winible").concat(salesOf("Whop")).filter(r => isYmd(r.date) && r.date >= addDays(todayCT(), -2));   // v31: real sale emails only
  if (newSale.length) add("good", "💰 " + newSale.length + " new sale" + (newSale.length > 1 ? "s" : "") + " (Winible/Whop)",
      newSale.slice(0, 2).map(r => r.platform + ": " + r.subject).join(" · "), "business");
  if (em.recruiter_count) add("warn", "💼 " + em.recruiter_count + " recruiter message" + (em.recruiter_count > 1 ? "s" : "") + " (last " + em.days + " days)",
      (em.recruiters || []).slice(0, 2).map(r => r.from + ": " + r.subject).join(" · ") + ((em.recruiters || []).some(r => r.archived) ? " - auto-archived, not in your inbox" : ""), "email");
  const deadBox = (em.inboxes || []).filter(i => i.status && i.status !== "ok");
  if (deadBox.length) add("warn", deadBox.length + " inbox" + (deadBox.length > 1 ? "es" : "") + " can't be read: " + deadBox.map(i => i.inbox).join(", "), "Login refused - mail there isn't being checked", "email");

  if (b.today && b.today.pending) add("", b.today.pending + " bet" + (b.today.pending > 1 ? "s" : "") + " still pending today", "Today so far " + b.today.record + " " + units(b.today.units), "bets");
  if (b.open_lives_count) add("", b.open_lives_count + " Lives bet" + (b.open_lives_count > 1 ? "s" : "") + " open", "", "bets");

  const oc = h.odds_credits || {}, act = oc[(oc.active_key || "primary") + "_credits"];
  if (typeof act === "number" && act >= 0 && act < 50000) add("warn", "Odds API key running low: " + act.toLocaleString() + " credits", "", "health");
  if (wWatch.length) wxCard("warn", wWatch);

  if (!out.length) add("good", "All quiet. Nothing needs you right now.", "", null);
  return out;
}

function oldestBalance(mo) {
  const ds = ((mo.cash || {}).accounts || []).map(a => a.days_old).filter(n => n != null && n < 400);
  return ds.length ? Math.max(...ds) + " days" : "unknown";
}

// v16: most urgent first (red, yellow, green, the rest - same order inside each), only NEEDS_MAX shown,
// "+N more" opens the rest.
const NEEDS_MAX = 6;
let NEEDS_ALL = false;
const needRank = c => c === "bad" ? 0 : c === "warn" ? 1 : c === "good" ? 2 : 3;
function renderNeeds() {
  const all = needs().filter(n => !(n.cls === "good" && !n.open && /^All quiet/.test(n.text)))
    .map((n, i) => Object.assign({ i, key: cardKey(n), st: cardState(n) }, n))
    .sort((a, b) => needRank(a.cls) - needRank(b.cls) || a.i - b.i);
  LAST_CARDS = {};
  all.forEach(n => { LAST_CARDS[n.key] = { text: n.text, cls: n.cls, open: n.open || "" }; });
  const live = all.filter(n => !n.st), tucked = all.filter(n => n.st);
  const btns = n => n.st ? `<span class="cbtns"><button class="cb" data-unhide="${esc(n.key)}">Bring back</button></span>`
    : `<span class="cbtns"><button class="cb" data-snooze="${esc(n.key)}">Not now</button><button class="cb" data-done="${esc(n.key)}">Done</button></span>`;
  const li = n => `<li class="${n.cls}${n.st ? " tucked" : ""}"${n.open ? ` data-open="${n.open}" data-key="${esc(n.key)}" role="button" tabindex="0"` : ""}>` +
    `${esc(n.text)}${n.st ? ` <em>· ${n.st === "quiet" ? "quiet - set aside " + QUIET_AFTER + "+ times" : n.st}</em>` : ""}${n.sub ? `<small>${esc(n.sub)}</small>` : ""}${btns(n)}</li>`;
  const cap = tilesOn() ? TL_NEEDS_MAX : NEEDS_MAX;      // v19: the tiles carry the rest at a glance
  const top = live.slice(0, cap), rest = live.slice(cap).concat(tucked);
  let h = top.map(li).join("");
  if (!live.length) h += `<li class="good">All quiet. Nothing needs you right now.</li>`;
  if (NEEDS_ALL) h += rest.map(li).join("");
  if (rest.length) h += `<li class="more" data-act="needs-more" role="button" tabindex="0">${NEEDS_ALL ? "Show less" : "+" + rest.length + " more" + (tucked.length ? " (" + tucked.length + " set aside)" : "")}</li>`;
  $("#needs").innerHTML = h;
}

function renderGlance() {
  const b = mh().bets || {}, mo = dk().money || {}, td = b.today || {}, wk = b.week || {}, t5 = b.top5 || {};
  const tile = (k, v, s, cls) => `<div class="tile"><div class="k">${esc(k)}</div><div class="v ${cls || ""}">${esc(v)}</div><div class="s">${esc(s || "")}</div></div>`;
  $("#glance").innerHTML = [
    tile("Today", td.record || "-", units(td.units) + (td.pending ? " · " + td.pending + " pending" : ""), sign(td.units)),
    tile("Last 7 days", wk.record || "-", units(wk.units) + (wk.win_pct != null ? " · " + wk.win_pct + "%" : ""), sign(wk.units)),
    tile("Top 5", t5.wins != null ? `${t5.wins}-${t5.losses}-${t5.pushes}` : "-", units(t5.units) + (t5.since ? " since " + dayName(t5.since) : ""), sign(t5.units)),
    finHave() ? finTile(tile)   // v16: the reconcile's till-payday number replaces the desktop bill list
              : tile("Bills next 7 days", money(dueOpen(mo).reduce((s, x) => s + Number(x.amount || 0), 0)), dueOpen(mo).length + " still to pay", ""),
  ].join("");
}

function finTile(tile) {
  const F = fin(), tp = obj(F.till_payday), n = arr(F.chase).length;
  return tile("Till payday", money(tp.total), (isYmd(F.next_payday) ? dayName(F.next_payday) : "") + (n ? " · " + n + " to chase" : ""), sign(tp.total));
}

// v16: one line under the clock - money, bets, next calendar item, things to chase.
function renderBrief() {
  const bits = [], F = fin(), td = (mh().bets || {}).today || {};
  if (finHave()) {
    const tp = obj(F.till_payday);
    if (tp.total != null) bits.push((Number(tp.total) < 0 ? "💵 Short " + money(-Number(tp.total)) : "💵 OK " + money(tp.total)) + " till " + (isYmd(F.next_payday) ? dayName(F.next_payday) : "payday"));
  }
  if (td.record) bits.push("🎯 " + td.record + " " + units(td.units) + " today");
  const nx = todayEvents().filter(e => !e.allDay && new Date(e.start).getTime() > Date.now())[0];
  if (nx) bits.push("📅 " + t12(nx.start) + " " + nx.title);
  if (finHave() && arr(F.chase).length) bits.push("🔎 " + arr(F.chase).length + " to chase");
  const b = $("#brief");
  if (b) { b.textContent = bits.join("  ·  "); b.classList.toggle("hidden", !bits.length); }
}

// ── sheets ────────────────────────────────────────────────────
const row = (l, r, sub, cls) => `<div class="row"><div class="l">${esc(l)}${sub ? `<small>${esc(sub)}</small>` : ""}</div><div class="r ${cls || ""}">${esc(r)}</div></div>`;
const sec = t => `<div class="sec">${esc(t)}</div>`;
const payRow = (l, r, sub, cls, key) => `<div class="row"><div class="l">${esc(l)}${sub ? `<small>${esc(sub)}</small>` : ""}</div><div class="r ${cls || ""}">${esc(r)}${key ? `<br><button class="pay" data-paid="${esc(key)}">Paid ✓</button>` : ""}</div></div>`;

// v13: the server's own report, as a Health section ("" when the server has never sent one).
function serverReport(on) {
  const S = sv13();
  if (!S.generated_at) return "";
  const w = obj(S.watcher), r = obj(S.runner), p = obj(S.pc), sa = obj(S.server_app), d = obj(S.drive), al = svAlerts(S);
  const okc = (good, bad) => good ? "pos" : bad ? "neg" : "";
  // Ages in the report were measured when the server built it: add how old the report is now.
  const agoS = m => m == null || isNaN(Number(m)) ? ago(null) : ago(Number(m) + (svAge() || 0));
  let h = sec(on ? "🖥️ PC off - the server's own report" : "Server's own report · as of " + ago(svAge()) + (S.reason === "startup check" ? " (a check at its last restart)" : " (sent while the PC was off)"));
  h += row("Server report", ago(svAge()), on ? "live from " + (S.host || "the server") + " · every " + (S.every_min || 5) + " min" : "it sends one only while it sees the PC off (and once at each restart)", on ? "pos" : "");
  h += row("Bot watcher", w.alive ? "up" : "not checking in", "heartbeat " + agoS(w.heartbeat_age_min) + (w.restart_pending ? " · restart pending" : ""), okc(w.alive, !w.alive));
  Object.entries(obj(S.bots)).forEach(([k, up]) => { h += row(k, up ? "up" : "DOWN", w.alive ? "" : "as of the watcher's last heartbeat", up ? "pos" : "neg"); });
  h += row("Ops runner", r.owner === "server" ? "running it" : r.owner === "pc" ? "standing by" : "?", (r.text || "") + " · last cycle " + agoS(r.cycle_age_min) + (r.error_count ? " · " + r.error_count + " error" + (r.error_count > 1 ? "s" : "") : "") + (arr(r.ran).length ? " · ran " + arr(r.ran).join(", ") : ""), r.error_count ? "old" : "");
  arr(r.errors).forEach(e => { h += row("Runner error", "", e, "neg"); });
  h += row("PC, as the server sees it", p.closed_for_server ? "closed" : p.readable === false ? "can't read" : "heartbeat " + agoS(p.heartbeat_age_min), p.closed_for_server ? "you closed it for the server" + (p.offline_at ? " " + when(p.offline_at) : "") : "");
  if (sa.heartbeat_age_min != null) h += row("Server app (standby)", sa.acting ? "acting" : "holding", "heartbeat " + agoS(sa.heartbeat_age_min));
  h += row("Google Drive on the server", d.control_ok ? "mounted" : "NOT mounted", "watchdog checked " + agoS(d.watchdog_age_min), okc(d.control_ok, d.control_ok === false));
  if (S.bots_data_age_min != null) h += row("Bots' data", agoS(S.bots_data_age_min), "how old the snapshot the bots answer from is");
  const c = obj(S.checks);
  h += sec("Server alerts · " + (S.alerts_total != null ? S.alerts_total : al.length) + (c.ok != null ? " · " + c.ok + " checks OK" : ""));
  h += al.length ? al.map(x => row(x.title, x.severity, x.detail, x.severity === "FAIL" ? "neg" : "old")).join("") : `<p class="note">No red or yellow alerts on the server.</p>`;
  if (S.alerts_total > al.length) h += `<p class="note">+${esc(S.alerts_total - al.length)} more on the server.</p>`;
  return h;
}

// v15: the Finance block at the top of Money.
function financeBlock() {
  const F = fin(), tp = obj(F.till_payday), me = obj(F.month_end), ow = obj(F.owed), bz = obj(F.business);
  const ds = Number(F.days_since_reconcile), when = s => isYmd(s) ? dayName(s) : String(s || "");
  let h = sec("🏦 Banks · matched to the bank " + when(F.reconciled_day) + (ds > 0 ? " · " + ds + " day" + (ds > 1 ? "s" : "") + " ago" : ""));
  arr(F.banks).forEach(b => { h += row(b.name, money(b.balance), b.note || "", sign(b.balance)); });
  if (F.banks_total != null) h += row("All three", money(F.banks_total), "", sign(F.banks_total));
  if (tp.total != null) {
    h += sec("⏳ Till payday " + when(F.next_payday) + " · " + money(tp.total));
    arr(tp.accounts).forEach(a => { h += row(a.name, money(a.balance), "on " + when(tp.day), sign(a.balance)); });
    const pin = arr(F.payday_in);
    if (pin.length) h += row("Payday brings", money(pin.reduce((s, x) => s + Number(x.amount || 0), 0)), pin.map(x => x.name + " " + money(x.amount)).join(" · "), "pos");
  }
  const oh = arr(F.out_of_hole);
  if (oh.length) h += sec("🧭 Out of the hole") + oh.map(t => `<p class="note">${esc(t)}</p>`).join("");
  const bp = arr(F.before_payday).filter(x => x && typeof x === "object");
  if (bp.length) h += sec("📋 Before payday · " + bp.length) + bp.map(x => row(x.item, money(x.amount), x.account + " · " + when(x.when), sign(x.amount))).join("");
  if (me.total != null) {
    h += sec("📅 Month end " + when(me.day) + " · " + money(me.total));
    arr(me.accounts).forEach(a => { h += row(a.name, money(a.balance), "", sign(a.balance)); });
  }
  // v17: every bills run is kept - is the gap before payday shrinking? and what was really spent.
  const hi = arr(F.history).filter(x => x && isYmd(x.day));
  if (hi.length) {
    h += sec("📈 Each bills run · is the gap shrinking?");
    hi.forEach((x, i) => {
      const p = hi[i - 1], d = p && x.till_payday_total != null && p.till_payday_total != null ? Number(x.till_payday_total) - Number(p.till_payday_total) : null;
      const ew = Number(x.spending_days) > 0 ? " · everyday " + money((Number(x.everyday || 0) + Number(x.believe_card || 0)) / Number(x.spending_days) * 7) + "/wk" : "";
      h += row(when(x.day), money(x.till_payday_total), "till payday" + (d == null ? " · first run kept" : " · " + (d >= 0 ? "better by " : "worse by ") + money(Math.abs(d))) + ew, sign(x.till_payday_total));
    });
  }
  const sp = obj(F.spending), sd = Number(sp.days) || 0;
  if (sd > 0) {
    const wk = v => money(Number(v || 0) / sd * 7) + "/wk";
    h += sec("🧠 What you really spent · " + when(sp.from) + " - " + when(sp.to));
    h += row("Everyday (cards)", wk(Number(sp.everyday || 0) + Number(sp.believe_card || 0)), "plan " + money(sp.plan_everyday_per_week) + "/wk" + (sp.everyday_items ? " · " + sp.everyday_items : ""));
    h += row("Afterpay", wk(sp.afterpay), "installments that cleared");
    h += row("Gas", wk(sp.gas), "");
    h += `<p class="note">${hi.length >= 2 ? "Claude compares these at each bills run and suggests a better weekly number. Nothing changes without your yes."
                                         : "One run so far. After the next bills run Claude can suggest a weekly number from what you really spend. Nothing changes without your yes."}</p>`;
  }
  const ch = arr(F.chase).filter(c => c && typeof c === "object");
  h += sec("🔎 Things to chase · " + ch.length) + (ch.length ? ch.map(c => row(c.title, "", c.detail)).join("") : `<p class="note">Nothing to chase.</p>`);
  if (ow.error) h += sec("🤝 Who owes you") + `<p class="note">${esc(ow.error)}</p>`;
  else if (ow.total != null) {
    h += sec("🤝 Who owes you · " + money(ow.total));
    arr(ow.people).filter(p => p && Number(p.owed) > 0).forEach(p => { h += row(p.name, money(p.owed), p.last ? "last " + when(p.last) : ""); });
  }
  if (bz.total != null) {
    h += sec("🏢 Business (CMMG) " + when(bz.from) + " - " + when(bz.to) + " · " + money(bz.total));
    arr(bz.items).forEach(i => { h += row(i.name, money(i.amount)); });
  }
  return h;
}

// v30: Marvel Desktop's where-we-stand parts. Each may be {error} (shown as "--", never a guess) or trimmed to counts.
const wsW = () => obj(dk().where_we_stand), wsA = () => obj(dk().approvals_waiting), wsB = () => obj(dk().board);
const wsHave = () => ["where_we_stand", "approvals_waiting", "board"].some(k => dk()[k] && typeof dk()[k] === "object");
const wsCounts = c => Object.entries(obj(c)).map(([k, v]) => k + " " + v).join(" · ");
const wsNote = x => x.error ? `<p class="note">-- ${esc(x.error)}</p>` : x.trimmed ? `<p class="note">Counts only right now: ${esc(x.trimmed)}</p>` : "";
const wsDay = s => { const d = String(s || "").slice(0, 10); return isYmd(d) ? dayName(d) : ""; };
const WS_TONE = { FRESH: "pos", STALE: "old", OLD: "neg", UNWRITTEN: "old" };
const HUB_LOOKS = [["dayhub", "Day Hub"], ["cruisehub", "Cruise Hub"]];     // v22: the Hubs with a new look so far
// v33 Marvel Corp apps (copied from usemart api/src/apps.ts 11/15; icons = each app's own)
const SH_APPS = [{"id": "usemart", "name": "UseMart", "line": "Buy and sell near you - local listings, bargains, stores and wanted posts, on your phone.", "url": "https://usemart.net/#getapp", "icon": "https://usemart.net/icon-192.png", "features": ["Shop local listings, bargains and stores near you - free", "Snap a photo and list what you're selling in a minute", "Wanted: say what you're looking for and get told when it shows up", "Post to your local Facebook buy-and-sell groups from one place"], "price": "Free to shop", "pro": {"label": "Seller plans", "price": "from $4.99/mo", "trial": "60 days free", "url": "https://usemart.net/#plans"}}, {"id": "day", "name": "Day Hub", "line": "Your whole day on one screen - schedule, weather, to-dos and bills together.", "url": "https://smarvel1963-ops.github.io/dayhub/", "icon": "https://smarvel1963-ops.github.io/dayhub/icon-192.png", "features": ["Schedule, weather, to-dos and bills together", "Brain dump: say it once, it sorts itself", "Morning brief and reminders"], "price": "Free", "pro": {"label": "Day Hub Pro", "price": "$4.99/mo or $29.99/yr", "trial": "30 days free", "url": "https://whop.com/commander-marvel-por-picks/day-hub-pro"}}, {"id": "money", "name": "Money Hub", "line": "What you have, what's coming, what you can afford.", "url": "https://smarvel1963-ops.github.io/moneyhub/", "icon": "https://smarvel1963-ops.github.io/moneyhub/icon-192.png", "features": ["Bank, cards, Cash App, Venmo and PayPal in one picture, read on your phone", "Can I afford it? Yes, tight or not yet, with the math", "Bills before payday, cash flow, a 60-day forecast and debt payoff", "Never asks for a bank password"], "price": "Free", "pro": {"label": "Money Hub Pro", "price": "$2.99/mo", "trial": "30 days free", "url": "https://whop.com/commander-marvel-por-picks/money-hub-pro"}}, {"id": "auto", "name": "Auto Hub", "line": "Every car you own, looked after - type the VIN and it fills itself in.", "url": "https://smarvel1963-ops.github.io/autohub/", "icon": "https://smarvel1963-ops.github.io/autohub/icon-192.png", "features": ["Type the VIN and your car fills itself in", "Oil, tires, brakes due by miles or months, plus fuel and MPG", "Free safety recall checks, insurance and registration reminders", "Extras garage, cost to own and a build sheet to share"], "price": "Free", "pro": {"label": "Auto Hub Pro", "price": "$2.99/mo", "trial": "30 days free", "url": "https://whop.com/commander-marvel-por-picks/auto-hub-pro"}}, {"id": "health", "name": "Health Hub", "line": "Meds, readings, steps, sleep and appointments in one place.", "url": "https://smarvel1963-ops.github.io/healthhub/", "icon": "https://smarvel1963-ops.github.io/healthhub/icon-192.png", "features": ["Meds with reminders, taken / skipped and refill countdowns", "Blood pressure, glucose, weight and more, as easy charts", "Steps, workouts, sleep and water as daily rings + a Health Score", "Appointments, a records vault and a one-tap emergency card"], "price": "Free", "pro": null}, {"id": "home", "name": "Home Hub", "line": "Know your home. Fix it. Improve it. Protect it.", "url": "https://smarvel1963-ops.github.io/homehub/", "icon": "https://smarvel1963-ops.github.io/homehub/icon-192.png", "features": ["Every room, yard and system in one place", "Items, maintenance tasks and notes per room", "Repeating reminders so nothing gets missed", "Hub Predicted Value: what your home is worth, from recent sales near you"], "price": "Free", "pro": null}, {"id": "trip", "name": "Trip Hub", "line": "Flights, hotels and road trips - sorted.", "url": "https://smarvel1963-ops.github.io/triphub/", "icon": "https://smarvel1963-ops.github.io/triphub/icon-192.png", "features": ["Paste a confirmation, get your bookings", "Leave-by times and Fix My Trip when plans change", "Split the cost with your group"], "price": "Free", "pro": {"label": "Trip Hub Pass", "price": "$9.99/yr", "trial": "30 days free", "url": "https://whop.com/commander-marvel-por-picks/trip-hub-pass"}}, {"id": "cruise", "name": "Cruise Hub", "line": "Every cruise, planned on your phone.", "url": "https://smarvel1963-ops.github.io/cruisehub/", "icon": "https://smarvel1963-ops.github.io/cruisehub/icon-192.png", "features": ["Countdown, payments and due dates", "Port days with all-aboard alarms", "Ship and port guides, packing by bag"], "price": "Free", "pro": {"label": "Cruise Hub Pass", "price": "$9.99/yr", "trial": "30 days free", "url": "https://whop.com/commander-marvel-por-picks/cruise-hub-pass"}}, {"id": "family", "name": "Family Hub", "line": "Your whole family in one place - calendar, chores, lists, messages and photos.", "url": "https://smarvel1963-ops.github.io/familyhub/", "icon": "https://smarvel1963-ops.github.io/familyhub/icon-192.png", "features": ["One family calendar and shared shopping lists", "Chores kids check off and you OK, with rewards", "Family messages, photos and a family tree", "Meal plans and recipes, shared across everyone's phones"], "price": "30 days free", "pro": {"label": "Family Hub", "price": "$25/yr", "trial": "30 days free", "url": "https://whop.com/commander-marvel-por-picks/family-hub-a5"}}, {"id": "pet", "name": "Pet Hub", "line": "Every pet's care and life story - birthdays, daily care, the vet, shots and memories.", "url": "https://smarvel1963-ops.github.io/pethub/", "icon": "https://smarvel1963-ops.github.io/pethub/icon-192.png", "features": ["Ages and birthday countdowns for every pet", "A daily care checklist, meds and shot reminders", "Vet visits, weight and a pet passport", "Memory Moments from the first day home"], "price": "Free", "pro": null}, {"id": "cooking", "name": "Cooking Hub", "line": "Tell it what you have and it finds dinner - recipes, cook along, meal plans and your family's cookbook.", "url": "https://smarvel1963-ops.github.io/cookinghub/", "icon": "https://smarvel1963-ops.github.io/cookinghub/icon-192.png", "features": ["Dinner Finder: tell it what's in your kitchen, it shows what you can make", "Cook Along: one step at a time, with timers and your phone reading each step", "This Week's Table plans dinners and builds the grocery list", "Write down Grandma's recipes with a photo of the card, and share them with other cooks if you want"], "price": "2 weeks free", "pro": {"label": "Cooking Hub", "price": "$2.99/mo or $19.99/yr", "trial": "2 weeks free", "url": "https://whop.com/commander-marvel-por-picks/cooking-hub-44"}}, {"id": "job", "name": "Job Hub", "line": "Your next job, found - today's openings matched to you, a resume studio and your applications in one place.", "url": "https://smarvel1963-ops.github.io/jobhub/", "icon": "https://smarvel1963-ops.github.io/jobhub/icon-192.png", "features": ["Today's openings from companies' own job boards, matched to you with the reasons shown", "Career Fit: which of the job's asks are on your resume, and which aren't", "Resume Studio and Tailor To a Job - it never invents experience", "Your pipeline from Saved to Offer, with interview and follow-up reminders"], "price": "30 days free", "pro": {"label": "Job Hub", "price": "$4.99/mo", "trial": "30 days free", "url": "https://whop.com/commander-marvel-por-picks/job-hub-marvel"}}, {"id": "collection", "name": "Collection Hub", "line": "Take a picture, see what it is and what it's worth, and keep track of your whole collection.", "url": "https://smarvel1963-ops.github.io/collectionhub/", "icon": "https://smarvel1963-ops.github.io/collectionhub/icon-192.png", "features": ["Take a picture and it looks the item up", "What it's asking and what it sold for", "A want list that checks itself off when you add one"], "price": "30 days free", "pro": null}, {"id": "magic", "name": "Marvel Magic", "line": "One guide for everything you watch - your streaming services, live TV, free channels and sports.", "url": "https://smarvel1963-ops.github.io/marvelmagic/", "icon": "https://smarvel1963-ops.github.io/marvelmagic/icon-192.png", "features": ["Live TV guide with your channels, 1,500+ free channels and every game on its channel", "What's on Netflix, Hulu, Peacock and more, picked for your taste", "Coming Soon premieres, Where's My Game, Top 50 lists and Watch Later", "Opens the real app to watch - never asks for a streaming password"], "price": "30 days free", "pro": {"label": "Marvel Magic", "price": "$4.99/mo", "trial": "30 days free", "url": "https://whop.com/commander-marvel-por-picks/marvel-magic"}}, {"id": "senior", "name": "Senior Hub", "line": "Big buttons, big words, one thing at a time - plans, people, bills, mail and a scam check.", "url": "https://smarvel1963-ops.github.io/seniorhub/", "icon": "https://smarvel1963-ops.github.io/seniorhub/icon-192.png", "features": ["Big buttons, big words, one thing at a time", "Every button has a number, so you can help over the phone", "Your plans, your people and your bills, each one touch away", "Is this a scam? A plain answer about a message or a call"], "price": "30 days free", "pro": {"label": "Senior Hub", "price": "$2.99/mo or $19.99/yr", "trial": "30 days free", "url": "https://whop.com/commander-marvel-por-picks/senior-hub"}}, {"id": "grant", "name": "Grant Hub", "line": "Federal grants for your small business - which rules you meet, every deadline, task and paper.", "url": "https://smarvel1963-ops.github.io/granthub/", "icon": "https://smarvel1963-ops.github.io/granthub/icon-192.png", "features": ["Federal grants from Grants.gov, matched to your business", "Every rule: confirmed, needs your answer, or not met", "Deadlines, tasks, budget and drafts for each application", "A scam check for grant messages"], "price": "30 days free", "pro": {"label": "Grant Hub", "price": "$4.99/mo", "trial": "30 days free", "url": "https://whop.com/commander-marvel-por-picks/grant-hub"}}, {"id": "legacy", "name": "Legacy Hub", "line": "Family tree, life story, records and final wishes, organized for the people you love.", "url": "https://smarvel1963-ops.github.io/legacyhub/", "icon": "https://smarvel1963-ops.github.io/legacyhub/icon-192.png", "features": ["Family tree, life story, photos and videos", "Assets, beneficiaries, documents and online accounts", "Final wishes, letters and a packet to print", "Kept on your phone; never a password"], "price": "30 days free", "pro": null}, {"id": "tool", "name": "Tool Hub", "line": "Every tool, every location: inventory, kits, service and lending.", "url": "https://smarvel1963-ops.github.io/toolhub/", "icon": "https://smarvel1963-ops.github.io/toolhub/icon-192.png", "features": ["Every tool and where it is kept", "Project kits that show what is ready", "Service dates, warranties and loans", "Kept on your phone; your own values"], "price": "30 days free", "pro": null}, {"id": "savings", "name": "Savings Hub", "line": "Compare what stores charge, keep coupons and bills in one place, and see what you really saved.", "url": "https://smarvel1963-ops.github.io/savingshub/", "icon": "https://smarvel1963-ops.github.io/savingshub/icon-192.png", "features": ["Compare prices per unit", "Coupons, lists and price targets", "Bills and subscriptions, with your own cancel notes", "A ledger of what you really saved"], "price": "30 days free", "pro": null}, {"id": "emergency", "name": "Emergency Hub", "line": "Your household's emergency plan in one place: checklist, contacts, meeting places and supplies.", "url": "https://smarvel1963-ops.github.io/emergencyhub/", "icon": "https://smarvel1963-ops.github.io/emergencyhub/icon-192.png", "features": ["A readiness checklist", "Who to reach and where to meet", "Supplies against your own targets", "An organizer, not an emergency service"], "price": "30 days free", "pro": null}, {"id": "repair", "name": "Repair Hub", "line": "Diagnose problems, organize repairs, and keep parts, manuals and maintenance in one place.", "url": "https://smarvel1963-ops.github.io/repairhub/", "icon": "https://smarvel1963-ops.github.io/repairhub/icon-192.png", "features": ["Diagnose a problem, safety first", "Repairs with photos, parts and costs", "Equipment, manuals, warranties and maintenance", "Kept on your phone"], "price": "30 days free", "pro": null}, {"id": "universe", "name": "Hub Universe", "line": "Every Hub app on your phone, in one place.", "url": "https://smarvel1963-ops.github.io/hubuniverse/", "icon": "https://smarvel1963-ops.github.io/hubuniverse/icon-192.png", "features": ["Your hubs orbit you, each with what's going on right now", "What needs you across all of them, most urgent first", "Today across everything in one timeline", "Reads your other Hub apps on your phone and never changes them"], "price": "Free", "pro": null}, {"id": "cmmg", "name": "CMMG Sports Edge", "line": "Picks, live scores, and a record that shows every win and every loss. 21+.", "url": "https://cmmgsports.com/app/", "icon": "https://cmmgsports.com/img/icon_192.png", "features": ["Free daily card: 1-2 model plays a day, plus daily market breakdowns", "VIP: 20+ model plays a day and the Top 10 highest-confidence picks", "Elite: live in-game drops the moment the model flags a line", "Every play graded, wins and losses - 21+ (18+ where allowed), bet only where legal. 1-800-GAMBLER"], "price": "Free", "pro": {"label": "VIP", "price": "$30/mo", "trial": "", "url": "https://whop.com/cmmg-corp-llc"}}, {"id": "photo", "name": "Photo Hub", "line": "Your photos and videos, organized - by day and by month. They stay on your phone.", "url": "https://smarvel1963-ops.github.io/hubs/photohub/", "icon": "https://smarvel1963-ops.github.io/hubs/photohub/icons/icon-192.png", "features": ["Pick photos and videos from your phone and see them by day, newest first", "Albums by month, with photo and video counts", "Smart Storage: see how much space your photos and videos take", "They stay on your phone - nothing is uploaded and nothing is changed"], "price": "Free to try", "pro": null}];
const shApp = id => SH_APPS.find(a => a.id === id);
const shPrice = a => a.price !== "Free" ? a.price : a.pro ? "Free · Pro" : "Free";
function shAppList() {
  return `<p class="note" style="margin-top:0">Tap one to show its QR code - point a phone's camera at it to open the app.</p>` + SH_APPS.map(a =>
    `<div class="row shapp" data-open="app:${esc(a.id)}" role="button" tabindex="0"><img src="${esc(a.icon)}" alt="" loading="lazy"><div class="l"><b>${esc(a.name)}</b><small>${esc(a.line)}</small></div><div class="r">${esc(shPrice(a))} ›</div></div>`).join("")
    + `<div data-appsend=""></div>`;   // v45 11/24 last row: send any app to anyone - its Whop page (/dayhub/appsend.js; Scott "forward app install to anyone but sending them to app on whop")
}
// v50 HOW THE APPS ARE DOING (Scott 12/13, with his "App Intelligence Center": "i also would like scott hub to continue to evolve like the
// following"). Four questions on top - broken, growing, money, coming back - then a line per app; a line opens that app's own page.
// Numbers: UseMart's public counts (trData) and the days the relay saved (parts.report, relay v13). What nobody counts yet says so and says what
// it takes - never a made-up 0. Plan: C:/MarvelApps/docs/SCOTT_HUB_APP_REPORT_PLAN_2026-12-13.md
const RP_APPS = [["usemart.net", "🛒"], ["dayhub", "🌅"], ["moneyhub", "💵"], ["autohub", "🚗"], ["homehub", "🏠"], ["triphub", "🧳"], ["cruisehub", "🚢"], ["familyhub", "👪"], ["pethub", "🐾"],
  ["cookinghub", "🍳"], ["collectionhub", "🏆"], ["photohub", "📷"], ["jobhub", "💼"], ["healthhub", "❤️"], ["marvelmagic", "🎬"], ["seniorhub", "🧓"], ["granthub", "🌿"], ["legacyhub", "🌳"], ["toolhub", "🔧"], ["savingshub", "🏷️"], ["emergencyhub", "🚨"], ["repairhub", "🔧"], ["hubuniverse", "🪐"], ["cmmgsports.com", "🎯"], ["sitesbymarvel.com", "🌐"]];
const rpDays = () => arr(obj(obj(DATA).report).days).filter(x => x && isYmd(x.d));
const rpBack = (day, n) => new Date(Date.parse(day + "T12:00:00Z") - n * 86400000).toISOString().slice(0, 10);
function rpSum(days, to, n, f) {      // null unless every day is there: a missing day never looks like a drop
  let t = 0; for (let i = 0; i < n; i++) { const x = days.find(y => y.d === rpBack(to, i)), v = x ? f(x) : null; if (v == null) return null; t += Number(v) || 0; } return t;
}
const rpPl = (n, w) => Number(n).toLocaleString("en-US") + " " + w + (Number(n) === 1 ? "" : "s"), rpAll = o => Object.values(obj(o)).reduce((a, b) => a + (Number(b) || 0), 0);
function rpView() {
  const t = trData(), D = rpDays(), sites = arr(obj(t).sites), at = k => sites.find(s => s && s.site === k) || null, to = isYmd(obj(t).day) ? rpBack(t.day, 1) : D.length ? D[D.length - 1].d : "";
  const opened = x => x.v ? rpAll(x.v) : null, stale = !t || !t.got_at || Date.now() - Date.parse(t.got_at) > 3600000;
  return { t, D, at, to, stale, week: to ? rpSum(D, to, 7, opened) : null, before: to ? rpSum(D, rpBack(to, 7), 7, opened) : null, down: sites.filter(s => s && s.up === false) };
}
const rpQ = (icon, q, a, tone, open) => `<div class="rp-q ${tone || ""}"${open ? ` data-open="${open}" role="button" tabindex="0"` : ""}><i>${icon}</i><div><b>${esc(q)}</b><p>${esc(a)}</p></div></div>`;
function rpSheet() {
  const V = rpView(), T = obj(obj(V.t).totals), mi = V.t ? miData(V.t) : null, w = obj(obj(DATA).watch), R = obj(obj(DATA).report);
  const bad = V.down.map(s => trSiteName(s.site)).concat(w.state === "down" ? ["The CMMG server"] : []);
  let h = V.stale ? `<p class="note">${V.t && V.t.got_at ? "These counts are from " + esc(new Date(V.t.got_at).toLocaleString("en-US", { weekday: "short", hour: "numeric", minute: "2-digit" })) + ". The counter isn't answering right now." : "The visitor counter isn't answering yet. Try again in a few minutes."}</p>` : "";
  h += `<div class="rp-qs">` +
    rpQ(bad.length ? "🔴" : V.t ? "🟢" : "⚪", "Is anything broken?", bad.length ? bad.join(", ") + (bad.length === 1 ? " isn't answering." : " aren't answering.") : V.t ? "No. Every page answers." : "Can't tell yet.", bad.length ? "bad" : V.t ? "good" : "", "traffic") +
    rpQ("📈", "Are we growing?", (V.t ? rpPl(obj(T.yesterday).uniques || 0, "visitor") + " yesterday, " + (obj(T.today).uniques || 0) + " so far today. " : "") +
      (V.week == null ? "The week-to-week answer needs a full week of counts first." : V.before == null ? rpPl(V.week, "page") + " opened in 7 days. Next to the week before: once there are two full weeks."
        : rpPl(V.week, "page") + " opened in 7 days, " + (V.week === V.before ? "the same as" : Math.abs(V.week - V.before) + (V.week > V.before ? " more than" : " fewer than")) + " the week before."), "", "traffic") +
    rpQ("💰", "Are we making money?", (mi ? "UseMart: " + rpPl(mi.sold_7d || 0, "item") + " sold in 7 days. " : "") + "App sales aren't connected yet.", "", "money") +
    rpQ("🔁", "Are people coming back?", "Not counted yet.") + `</div>`;
  h += sec("Each app · visitors to its web page");
  h += RP_APPS.map(([k, ic]) => { const s = V.at(k), y = s && obj(s.yesterday).uniques, d = s && obj(s.today).uniques;
    return `<div class="row rp-app" data-open="rep:${esc(k)}" role="button" tabindex="0"><i>${ic}</i><div class="l"><b>${esc(trSiteName(k))}</b><small>${s ? esc((d || 0) + " today · " + (y || 0) + " yesterday") : "visitors aren't counted here yet"}</small></div>` +
      `<div class="r ${s && s.up === false ? "neg" : ""}">${s ? trSpark(s.days, 70, 22) : ""}<small>${s ? (s.up === false ? "DOWN" : s.up === true ? "up" : "not checked") : ""} ›</small></div></div>`; }).join("");
  h += sec("The morning email") + `<p class="note">${R.days ? (R.mailed_at ? "Last one sent " + esc(new Date(R.mailed_at).toLocaleString("en-US", { weekday: "long", hour: "numeric", minute: "2-digit" })) + ". " : "The first one comes the next morning. ") + "It comes every day at 7 AM, even with your PC off." : "Not switched on yet."}${R.note ? " " + esc(R.note) : ""}</p>`;
  return h + `<p class="note">A visitor is someone who opened the web page, you included. People inside an installed app aren't counted.</p>`;
}
const RP_PLAY = new Set(["dayhub", "moneyhub", "autohub", "homehub", "triphub", "cruisehub", "familyhub", "pethub", "cookinghub", "collectionhub", "photohub"]);      // the ones in Google Play
function rpPage(k) {
  const V = rpView(), s = V.at(k), wk = V.to ? rpSum(V.D, V.to, 7, x => x.v && x.v[k] != null ? x.v[k] : null) : null, bf = V.to ? rpSum(V.D, rpBack(V.to, 7), 7, x => x.v && x.v[k] != null ? x.v[k] : null) : null;
  let h = `<button class="shback" data-open="report">‹ All apps</button>` + sec("Counted now");
  if (s) h += row("Its web page", s.up === false ? "DOWN" : s.up === true ? "up" : "not checked", "checked every 5 minutes", s.up === false ? "neg" : "pos") + row("Visitors today", String(obj(s.today).uniques || 0), "yesterday " + (obj(s.yesterday).uniques || 0)) +
    row("Pages opened, 7 days", wk == null ? "needs a full week" : String(wk), bf == null ? "" : "the week before " + bf) + `<div class="tr-big">${trSpark(s.days, 300, 70)}</div>`;
  else h += `<p class="note">Nothing yet. Its page isn't hooked up to our visitor counter.</p>`;
  if (k === "usemart.net" && V.t) { const iv = obj(V.t.item_views), mi = miData(V.t); h += row("Item pages looked at, 7 days", String(iv.days7 ?? 0), "yesterday " + (iv.yesterday ?? 0)) + (mi ? row("Your items live", String(mi.usemart || 0)) + row("Sold, 7 days", String(mi.sold_7d || 0)) : ""); }
  h += sec("Not counted yet");
  if (RP_PLAY.has(k)) h += row("Installs, ratings, crashes", "next", "comes from Google Play once it's connected");
  h += row("Sales and cost", "later", "needs the Marvel Corp sales key") + row("What people use inside it", "your call", "our apps promise no counting, so that promise would have to change first");
  return h;
}
function shAppPage(a) {
  return `<button class="shback" data-open="apps">‹ All apps</button>
    <div class="shhero"><img src="${esc(a.icon)}" alt=""><div><b>${esc(a.name)}</b><small>${esc(a.line)}</small></div></div>
    <div class="shqr" id="shQr" aria-label="QR code for ${esc(a.name)}"></div>
    <p class="note" style="text-align:center">📷 Scan with a phone camera to get ${esc(a.name)}</p>
    <div class="shprice"><b>${esc(a.price)}</b>${a.pro ? ` · ${esc(a.pro.label)} ${esc(a.pro.price)}${a.pro.trial ? ` (${esc(a.pro.trial)})` : ""}` : " - nothing to pay"}</div>
    <a class="shopen" href="${esc(a.url)}" target="_blank" rel="noopener">📱 Open ${esc(a.name)} ↗</a>
    ${sec("What it does")}<ul class="shfeat">${a.features.map(f => `<li>${esc(f)}</li>`).join("")}</ul>`;
}
// v38 DAILY CHECKS - Desktop owns the colours (daily_checks in the desktop part); this only draws them.
const DC_OPEN = { inboxes: "email", important: "email", posts: "ads", testing: "projects", money: "money", digital_products: "products", grants: "grants" };   // v55: digital_products; v60: grants
const DC_STATES = ["GREEN", "AMBER", "RED", "GREY"];
const DC_FIRST = "complaints";   // v56 Customer complaints first, the whole row (Scott 12/25: "customer cpmplaints highest priority" -> "Yes, add the box")
const DC_WORD = { GREEN: "done", AMBER: "gap", RED: "NOT DONE", GREY: "not due" };
const DC_TONE = { GREEN: "pos", AMBER: "old", RED: "neg", GREY: "" };
const hm12 = s => { const m = /(\d\d):(\d\d)/.exec(String(s || "")); if (!m) return ""; const h = +m[1]; return (h % 12 || 12) + ":" + m[2] + (h < 12 ? " AM" : " PM"); };
function dcData() {
  const c = dk().daily_checks;
  if (!c || typeof c !== "object") return { bad: "no daily checks from Desktop yet" };
  if (c.error) return { bad: "Desktop couldn't build them: " + String(c.error) };
  if (c.day !== todayCT()) return { bad: "last built " + (isYmd(c.day) ? dayName(c.day) : "?") + " - not today's yet" };
  const boxes = (Array.isArray(c.boxes) ? c.boxes : []).filter(b => b && typeof b === "object" && DC_STATES.includes(b.state))
    .slice().sort((a, z) => (z.key === DC_FIRST) - (a.key === DC_FIRST) || String(a.at || "99:99").localeCompare(String(z.at || "99:99")));
  return boxes.length ? { boxes, built: c.built_at } : { bad: "no boxes in today's daily checks" };
}
// v40 SCOREBOARD (Scott 11/21: "yes sir lets take what makes sense" - one number per team that shows it's helping). Desktop forwards
// dk().scoreboard: one team {team, headline:{label,value}, last_week:{...}, ...} or a list of them. This only draws what came; no key =
// no band. The UseMart + eBay team's number = items sold this week (PC eBay sync's scoreboard.json).
function renderScore() {
  const el = $("#sbBand"); if (!el) return;
  try {
    const raw = dk().scoreboard; const teams = (Array.isArray(raw) ? raw : raw ? [raw] : []).filter(t => t && typeof t === "object" && t.headline);
    if (!teams.length) { el.innerHTML = ""; return; }
    const sub = t => {
      const bits = [];
      if (t.last_week && t.last_week.sold != null && t.headline && /sold/i.test(String(t.headline.label))) bits.push("last week " + esc(t.last_week.sold));
      if (t.listed_this_week != null) bits.push(esc(t.listed_this_week) + " listed");
      if (t.live_on_ebay != null) bits.push(esc(t.live_on_ebay) + " live on eBay");
      if (t.to_ship) bits.push(esc(t.to_ship) + " to ship");
      if (t.too_high_waiting) bits.push(esc(t.too_high_waiting) + " price notes");
      if (t.line) bits.push(esc(t.line));
      return bits.join(" · ");
    };
    el.innerHTML = `<div class="dc-head"><b>This week</b><span>${esc(teams[0].week_of ? "since " + dayName(teams[0].week_of) : "")}</span></div>` +
      `<div class="sb-grid">` + teams.map(t => `<div class="sb-t"><b class="sb-n">${esc(t.headline.value ?? "-")}</b>` +
      `<span class="sb-l">${esc(t.headline.label || "")}</span><small>${esc(t.team || "")}${sub(t) ? " · " + sub(t) : ""}</small></div>`).join("") + `</div>`;
  } catch (e) { el.innerHTML = `<p class="dc-note">Scoreboard hit a snag: ${esc(e.message || e)}</p>`; }
}
function renderChecks() {
  const el = $("#dcBand"); if (!el) return;
  try {
    const D = dcData();
    if (D.bad) { el.innerHTML = `<div class="dc-head"><b>Daily checks</b><span>--</span></div><p class="dc-note">${esc(D.bad)}</p>`; return; }
    const g = D.boxes.filter(b => b.state === "GREEN").length, t = hm12(D.built);
    el.innerHTML = `<div class="dc-head" data-open="checks" role="button" tabindex="0"><b>Daily checks</b><span>${g} of ${D.boxes.length} green${t ? " · " + esc(t) : ""} ›</span></div>` +
      `<div class="dc-grid">` + D.boxes.map(b => `<div class="dc-b dc-${b.state.toLowerCase()}${b.key === DC_FIRST ? " dc-first" : ""}" data-open="${esc(DC_OPEN[b.key] || "checks")}" role="button" tabindex="0">` +
      `<b>${esc(b.title || b.key)}</b><small>${esc(b.line || "")}</small></div>`).join("") + `</div>`;
  } catch (e) { el.innerHTML = `<p class="dc-note">Daily checks hit a snag: ${esc(e.message || e)}</p>`; }
}
function dcSheet() {
  const D = dcData();
  if (D.bad) return `<p class="note">${esc(D.bad)}</p>`;
  return D.boxes.map(b => row(b.title || b.key, DC_WORD[b.state], (b.at ? "due " + hm12(b.at) + " · " : "") + (b.line || ""), DC_TONE[b.state])).join("") +
    `<p class="note">Desktop decides each colour; Scott Hub only shows it. Green = done in full today · amber = done with a gap · red = failed, or due and not done · grey = not due yet.${D.built ? " Built " + esc(hm12(D.built)) + "." : ""}</p>` +
    otRuleNote();
}
// v56 ON TIME (Scott 12/25 via Desktop: "top of scott hub at x percent of our check are completed on time"). Desktop works the % out:
// daily_checks.on_time = {today:{due,on_time,late,missed,pct}, week:{same, 7 days}, days:{ymd:{...}}, line, rule}. This only draws it, at the
// very top of the page. pct null = nothing due yet -> "--", never 0. Not today's numbers -> today shows "--".
const otPct = v => (v == null || v === "" || !isFinite(+v)) ? "--" : Math.round(+v) + "%";
function otData() {
  const c = dk().daily_checks;
  if (!c || typeof c !== "object" || !c.on_time || typeof c.on_time !== "object") return null;
  return { o: c.on_time, stale: c.day !== todayCT() };
}
function otRuleNote() {
  const D = otData();
  return D && D.o.rule ? `<p class="note">On time: ${esc(String(D.o.rule).replace(/\b(\d\d:\d\d)\b/g, m => hm12(m)))}.</p>` : "";
}
function renderOnTime() {
  const el = $("#otBand"); if (!el) return;
  try {
    const D = otData();
    if (!D) { el.innerHTML = ""; return; }
    const t = D.stale ? {} : (D.o.today && typeof D.o.today === "object" ? D.o.today : {});
    const w = D.o.week && typeof D.o.week === "object" ? D.o.week : {};
    const bits = [];
    if (t.due != null) bits.push(`${esc(t.on_time ?? "--")} of ${esc(t.due)} on time`);
    if (+t.late > 0) bits.push(`${esc(t.late)} late`);
    if (+t.missed > 0) bits.push(`${esc(t.missed)} missed`);
    const days = D.o.days && typeof D.o.days === "object" ? Object.keys(D.o.days).filter(isYmd).sort().slice(-7) : [];
    const bars = days.map(d => {
      const p = D.o.days[d] && D.o.days[d].pct, h = p == null || p === "" || !isFinite(+p) ? 0 : Math.max(3, Math.round(30 * Math.min(100, +p) / 100));
      const wd = new Date(d + "T12:00:00").toLocaleDateString("en-US", { weekday: "narrow" });
      return `<i title="${esc(dayName(d))}: ${esc(otPct(p))}"><s style="height:${h}px"></s><em>${esc(wd)}</em></i>`;
    }).join("");
    const sub = D.stale ? "today's not counted yet" : t.pct == null ? "nothing due yet today" : bits.join(" · ");
    el.innerHTML = `<div class="ot" data-open="checks" role="button" tabindex="0">` +
      `<b class="ot-n">${esc(D.stale ? "--" : otPct(t.pct))}</b>` +
      `<div class="ot-t"><b>of today's checks done on time</b><small>${sub}</small>` +
      `<small>Last 7 days <b>${esc(otPct(w.pct))}</b>${w.due != null ? ` (${esc(w.on_time ?? "--")} of ${esc(w.due)})` : ""}</small></div>` +
      (bars ? `<div class="ot-bars" aria-hidden="true">${bars}</div>` : "") + `</div>`;
  } catch (e) { el.innerHTML = `<p class="dc-note">On-time count hit a snag: ${esc(e.message || e)}</p>`; }
}

// v39 SALES, OFFERS & BUYER QUESTIONS (Scott 11/20: "set notifications from ebay or other places to let me know on questions and sales").
// Desktop's mail scan sends email.market = {days, inboxes:[{inbox, platforms, status}], ebay_inbox_ok, week:{SALE,OFFER,QUESTION},
// unread:{...}, rows:[...]}; this only shows it. Missing = nothing drawn; never a count Desktop didn't send.
// v55 DIGITAL PRODUCTS (Scott 12/22 via Desktop: "will hand you designs for these via email figure out how and where to sell tham and add
// trackers to scott hub"). Desktop's digital_products.compact() -> dk().digital_products. A number Desktop doesn't have shows "--", never 0.
const DP_ORDER = ["WAITING FOR DESIGN", "DESIGN IN", "MAKING", "READY FOR OK", "SELLING", "PAUSED"];
const dpN = v => v == null || v === "" ? "--" : String(v);
const dpM = v => v == null || v === "" ? "--" : money(v);
const dpWord = s => String(s || "").toLowerCase();
// v60 GRANTS (Scott 12/27, relayed by Desktop: "we also need to contantly search grants update hub and submit for our company").
// Desktop's grants_build.compact() -> dk().grants: searched daily (10:30), what needs him, each grant's deadline. See only:
// applying stays his yes + his own click. A number Desktop doesn't have shows "--", never 0.
const GR_SOON = 14;
const grSoon = g => Number.isInteger(g.days_left) && g.days_left >= 0 && g.days_left <= GR_SOON;
const grUrl = u => /^https:\/\/[^\s"'<>]+$/i.test(String(u || "")) ? String(u) : "";
function grSheet() {
  const G = dk().grants;
  if (!G || typeof G !== "object") return `<p class="note">No grants from Desktop yet. They show after its next snapshot.</p>`;
  const c = obj(G.counts), L = arr(G.grants), need = arr(G.needs_you), gaps = arr(G.gaps);
  let h = "";
  if (need.length) { h += sec("Needs you"); h += need.map(x => row(String(x), "", "", "old")).join(""); }
  h += sec("Daily search");
  h += row("Last search", G.searched_today ? "today" : isYmd(G.last_search) ? dayName(G.last_search) : "never",
           G.searched_today ? "" : G.search_due ? "today's search isn't done yet" : "", G.searched_today ? "pos" : G.search_due ? "old" : "");
  h += sec("Where they stand");
  h += row("Open to apply", dpN(c.open)) + row("Watching", dpN(c.watch)) + row("Sent in", dpN(c.submitted));
  h += row("Won", dpN(c.won), G.won_amount == null || G.won_amount === "" ? "" : "worth " + (typeof G.won_amount === "number" ? money(G.won_amount) : String(G.won_amount)),
           Number(c.won) > 0 ? "pos" : "");
  if (Number(c.missed) > 0) h += row("Missed", dpN(c.missed), "closed before we applied", "neg");
  if (gaps.length) { h += sec("Still needed to apply"); h += gaps.map(x => row(String(x), "", "")).join(""); }
  h += sec("Grants · closing soonest first");
  const order = g => Number.isInteger(g.days_left) ? g.days_left : 99999;
  h += L.slice().sort((a, b) => order(a) - order(b)).map(g => {
    const due = Number.isInteger(g.days_left) ? (g.days_left < 0 ? "closed" : g.days_left === 0 ? "closes today" : "closes in " + g.days_left + " day" + (g.days_left === 1 ? "" : "s") + (isYmd(g.deadline) ? " (" + dayName(g.deadline) + ")" : "")) : "rolling, no deadline";
    const sub = [dpWord(g.status), due, g.fit ? "fit: " + dpWord(g.fit) : "", g.business, g.amount ? String(g.amount).slice(0, 110) : "", g.costs_money ? "costs money to apply" : ""].filter(Boolean).join(" · ");
    const u = grUrl(g.url), soon = grSoon(g);
    return `<div class="row"><div class="l">${soon ? "⏰ " : ""}${esc(g.name || g.id || "(no name)")}<small>${esc(sub)}</small></div>` +
      `<div class="r ${soon ? "neg" : ""}">${u ? `<a class="chip" href="${esc(u)}" target="_blank" rel="noopener">Open ↗</a>` : ""}</div></div>`;
  }).join("") || `<p class="note">No grants on the list yet.</p>`;
  h += `<p class="note">⏰ = closes within ${GR_SOON} days. Claude searches every morning and fills in what it can. Nothing is sent in until you say yes and click submit yourself.</p>`;
  return h;
}
function dpSheet() {
  const d = dk().digital_products;
  if (!d || typeof d !== "object") return `<p class="note">No digital products from Desktop yet. They show after its next snapshot.</p>`;
  const t = obj(d.totals), c = obj(d.counts), P = arr(d.products), need = arr(d.needs_you);
  let h = "";
  if (need.length) { h += sec("Needs you"); h += need.map(x => row(String(x), "", "", "old")).join(""); }
  h += sec("Sales · " + (/^\d{4}-\d\d$/.test(String(d.month || "")) ? new Date(d.month + "-15T12:00:00").toLocaleString("en-US", { month: "long", year: "numeric" }) : "this month"));
  h += row("Sold this month", dpN(t.month_sales), "", Number(t.month_sales) > 0 ? "pos" : "");
  h += row("Money this month", dpM(t.month_money), "", Number(t.month_money) > 0 ? "pos" : "");
  h += row("Money all time", dpM(t.all_money));
  h += sec("Where they stand");
  h += row("Products", String(P.length), DP_ORDER.filter(s => Number(c[s]) > 0).map(s => c[s] + " " + dpWord(s)).join(" · ") || "none yet");
  h += row("Design emails in", dpN(d.designs_in));
  h += sec("Products");
  h += P.map(p => {
    const m = obj(p.month), a = obj(p.all_time), L = arr(p.listed);
    const sub = [p.hub, dpWord(p.status), p.price != null ? money(p.price) : "no price yet", L.length ? "on " + L.join(", ") : "not listed",
                 p.designs ? p.designs + " design" + (p.designs > 1 ? "s" : "") : "no design yet"].filter(Boolean).join(" · ") +
                (p.status === "SELLING" ? " | this month: " + dpN(m.views) + " views · " + dpN(m.downloads) + " downloads · " + dpN(m.sales) + " sold · all time " + dpM(a.money) : "");
    return row(p.title || p.id || "(no name)", p.status === "SELLING" ? dpM(m.money) : dpWord(p.status), sub, p.status === "SELLING" ? "pos" : p.status === "READY FOR OK" ? "old" : "");
  }).join("") || `<p class="note">No products yet.</p>`;
  const look = d.checked_at ? "Design emails checked " + ago(ageMin(d.checked_at)) + "." : "Design emails not checked yet.";
  h += `<p class="note">${esc(look)}${d.error ? " Last look failed: " + esc(d.error) + "." : ""} Nothing is listed for sale until you say yes.</p>`;
  return h;
}
const MKT_KIND = { SALE: "sold", OFFER: "offer", QUESTION: "question" };
const mktWaiting = m => { const u = obj(obj(m).unread); return (Number(u.SALE) || 0) + (Number(u.OFFER) || 0) + (Number(u.QUESTION) || 0); };
function mktSection(m) {
  if (!m || typeof m !== "object") return "";
  const w = obj(m.week), u = obj(m.unread), rows = arr(m.rows);
  let h = sec("🛒 Sales, offers & buyer questions · last " + (m.days ?? "?") + " days");
  h += row("This week", (w.SALE ?? "-") + " sold · " + (w.OFFER ?? "-") + " offers · " + (w.QUESTION ?? "-") + " questions",
           mktWaiting(m) ? mktWaiting(m) + " not opened yet" : "nothing waiting", mktWaiting(m) ? "pos" : "");
  h += rows.map(x => row(x.subject || x.title || "(no subject)", MKT_KIND[x.kind] || String(x.kind || "").toLowerCase(),
        [isYmd(String(x.date || "").slice(0, 10)) ? dayName(String(x.date).slice(0, 10)) : "", x.platform, x.inbox, x.unread ? "unread" : ""].filter(Boolean).join(" · "),
        x.kind === "SALE" ? "pos" : x.unread ? "old" : "")).join("") || `<p class="note">None in the last ${esc(m.days ?? "?")} days.</p>`;
  const off = arr(m.inboxes).filter(i => i.status && i.status !== "ok");
  if (off.length) h += `<p class="note">Not read yet: ${off.map(i => esc(i.inbox) + " (" + esc(String(i.status).replace(/_/g, " ")) + ")").join(", ")}.` +
    (m.ebay_inbox_ok === false ? " eBay's mail goes to usemart.net - its alerts start once that Gmail's app password is saved in Marvel Desktop Settings." : "") + `</p>`;
  return h + `<p class="note">For a sale: ship it from eBay Seller Hub (Orders). For a question or offer: answer it in that site's own app.</p>`;
}

// v37 eBay (Scott 11/20). Typed by Claude from eBay's own pages 11/20 - change it here (and bump VERSION) when the account changes.
const EBAY = {
  user: "usemartstore", feedback: 1013,      // public on eBay; NO sign-in email here - this file is on a public site
  store: "UseMart Finds", plan: "Starter Store", price: "$7.95/mo, monthly", started: "2026-11-20", renews: "2026-12-01",
  storeUrl: "https://www.ebay.com/str/usemartfinds",
  dev: "Appeal sent 11/20 - one-tap List on eBay waits on eBay's answer",
};
function ebaySheet() {
  const go = (label, url, sub) => `<div class="row"><div class="l">${esc(label)}${sub ? `<small>${esc(sub)}</small>` : ""}</div>` +
    `<div class="r"><a class="chip" href="${esc(url)}" target="_blank" rel="noopener">Open ↗</a></div></div>`;
  let h = `<a class="shopen" href="${esc(EBAY.storeUrl)}" target="_blank" rel="noopener">🏷️ Open my eBay store ↗</a>`;
  h += sec("Account");
  h += row("Seller", EBAY.user, "feedback score " + EBAY.feedback.toLocaleString());
  h += row("Store", EBAY.store, EBAY.plan + " · " + EBAY.price + " · since " + dayName(EBAY.started) + " · renews " + dayName(EBAY.renews));
  h += row("UseMart one-tap", "waiting", EBAY.dev);
  h += sec("Go to");
  h += go("Seller Hub", "https://www.ebay.com/sh/ovw", "orders, listings, money");
  h += go("Active listings", "https://www.ebay.com/sh/lst/active", "what's for sale right now");
  h += go("List an item", "https://www.ebay.com/sl/sell", "eBay's own sell page");
  h += go("Store subscription", "https://www.ebay.com/sub/manage", "change or cancel the Starter Store");
  return h + `<p class="note">Typed in by Claude from eBay's pages (no eBay connection yet), so these numbers change only when Claude updates Scott Hub.</p>`;
}
function shDrawQr(a) {
  const el = document.getElementById("shQr"); if (!el) return;
  try { if (window.QRCode) new QRCode(el, { text: a.url, width: 220, height: 220, colorDark: "#0b2b2e", colorLight: "#ffffff" }); else el.innerHTML = `<p class="note">QR code needs a connection - the Open button works.</p>`; }
  catch (e) { el.innerHTML = `<p class="note">Couldn't draw the QR code - the Open button works.</p>`; }
}
const SHEETS = {
  bets: ["🎯 Bets", () => {
    const b = mh().bets || {}, p = b.last_published || {};
    let h = sec("Record · session " + (b.session_date || "?"));
    [["Today", b.today], ["Last 7 days", b.week], ["Last 30 days", b.month]].forEach(([n, x]) => {
      if (x) h += row(n, units(x.units), x.record + " · " + x.win_pct + "%" + (x.pending ? " · " + x.pending + " pending" : ""), sign(x.units));
    });
    if (p.date) h += row("Last posted day (" + dayName(p.date) + ")", units(p.profit), `${p.wins}-${p.losses}${p.pushes ? "-" + p.pushes + "P" : ""} · ${p.published_via === "boss_report" ? "Boss report" : "results card"}`, sign(p.profit));
    const t5 = b.top5;
    if (t5) h += row("Top 5 running", units(t5.units), `${t5.wins}-${t5.losses}-${t5.pushes} · ${t5.win_pct}% since ${dayName(t5.since)}`, sign(t5.units));
    h += sec("Open Lives bets");
    h += (b.open_lives || []).length ? b.open_lives.map(x => row(x.pick, x.sport, x.game)).join("") : `<p class="note">None open.</p>`;
    if (b.error) h += `<p class="note">PC said: ${esc(b.error)}</p>`;
    return h;
  }],
  health: ["🩺 Health", () => {
    const hh = mh().health || {}, pc = hh.pc || {}, sv = hh.server || {}, oc = hh.odds_credits || {};
    const on = serverOn(), srv = serverReport(on);
    let h = on ? srv : "";
    h += sec(pcStale() && mh().generated_at ? "PC (its last report, " + ago(ageMin(mh().generated_at)) + ")" : "PC");
    h += row("MasterHub app", pc.active ? "running" : "not running", "heartbeat " + ago(pc.heartbeat_age_min), pc.active ? "pos" : "neg");
    h += row("Snapshot", ago(ageMin(mh().generated_at)), "MasterHub half");
    h += row("Snapshot", ago(ageMin(dk().generated_at)), "Marvel Desktop half");
    h += sec(pcStale() ? "Server (as the PC last saw it)" : "Server");
    h += row("Server", sv.alive ? "up" : "not checking in", "heartbeat " + ago(sv.heartbeat_age_min), sv.alive ? "pos" : "neg");
    Object.entries(sv.bots || {}).forEach(([k, up]) => { h += row(k, up ? "up" : "DOWN", "", up ? "pos" : "neg"); });
    h += row("Ops runner", ago(sv.ops_runner_age_min), "owner: " + (sv.ops_owner || "?") + (sv.ops_errors ? " · " + sv.ops_errors + " errors" : ""));
    if (fx().enabled) {
      const fl = fxList(), can = !!store.get(K_DEC);
      h += sec("🔧 Fix it · " + fl.length + " open");
      h += fl.length ? fl.map(f => fixCard(f, can)).join("") : `<p class="note">Nothing failing right now.</p>`;
      if (fx().fixable_total > fl.length) h += `<p class="note">+${fx().fixable_total - fl.length} more open.</p>`;
      (fx().recent || []).slice(0, 5).forEach(f => { h += row(f.id + " · " + f.title, "✅ cleared", f.at ? when(f.at) : ""); });
      h += `<p class="note">Fix it = Claude diagnoses it and builds the fix switched OFF; it comes back as a Yes / No in Approvals. A server fix comes back "needs you at the PC" (it needs a deploy).</p>`;
    }
    const { shown, hidden } = healthAlerts();
    h += sec("Alerts (checked " + (hh.alerts_checked_at ? t12(hh.alerts_checked_at) : "?") + ")");
    h += shown.length ? shown.map(a => row(a.title, a.severity, a.detail, a.severity === "FAIL" ? "neg" : "")).join("") : `<p class="note">No red or yellow alerts.</p>`;
    if (hidden) h += `<p class="note">${hidden} alert(s) hidden: "server ops runner missing" is a known false alarm while the runner is reporting.</p>`;
    h += sec("Background runners (last beat)");
    Object.entries(hh.runners_age_min || {}).forEach(([k, v]) => { h += row(k.replace(/_/g, " "), ago(v)); });
    h += sec("Odds API credits");
    ["primary", "backup", "key3", "key4"].forEach(k => { if (oc[k + "_credits"] != null) h += row(k + (oc.active_key === k ? " (active)" : ""), Number(oc[k + "_credits"]).toLocaleString()); });
    if (!on) h += srv;
    return h;
  }],
  money: ["💵 Money", () => {
    const mo = dk().money || {}, c = mo.cash || {};
    let h = finHave() ? financeBlock() + sec("From statements (older)") : sec("Cash");
    h += row("Starting balance", money(c.starting_balance), "built " + (c.built_at || "?"));
    (c.accounts || []).forEach(a => { h += row(a.name, money(a.balance), "as of " + a.as_of + (a.days_old > 7 ? " · " + a.days_old + " days old" : ""), a.days_old > 14 ? "old" : ""); });
    if (c.low_water != null) h += row("Lowest point ahead", money(c.low_water), c.low_water_date ? dayName(c.low_water_date) : "", sign(c.low_water));
    if (c.first_negative) h += `<p class="note">The forecast goes negative ${esc(dayName(c.first_negative))}, but it starts from balances up to ${esc(oldestBalance(mo))} old.</p>`;
    const due = dueOpen(mo);
    h += sec((finHave() ? "Desktop bill list (not your plan) · " : "Due in the next 7 days · ") + money(due.reduce((s, x) => s + Number(x.amount || 0), 0)));
    h += due.map(x => payRow(x.name, money(x.amount), dayName(x.date) + " · " + (x.kind === "CARD_DUE" ? "card payment" : x.kind.toLowerCase()) + (x.confirmed ? "" : " · not confirmed"), "", billKey(x))).join("") || `<p class="note">Nothing left to pay this week.</p>`;
    h += sec("Alerts");
    h += alertsOpen(mo).map(a => payRow(a.title, a.amount != null ? money(a.amount) : a.severity, a.severity + (a.when ? " · " + a.when : ""), a.severity === "NOW" ? "neg" : "", a.severity === "NOW" && a.amount > 0 ? alertKey(a) : null)).join("") || `<p class="note">No money alerts.</p>`;
    const done = (mo.due_7d || []).filter(x => isPaid(billKey(x))).map(x => [x.name + " · " + dayName(x.date), money(x.amount), billKey(x)])
      .concat((mo.alerts || []).filter(a => isPaid(alertKey(a))).map(a => [a.title.split("  -  ")[0], a.amount != null ? money(a.amount) : "", alertKey(a)]));
    if (done.length) {
      h += sec("Marked paid on this phone");
      h += done.map(([l, r, k]) => `<div class="row"><div class="l">${esc(l)}<small>${esc(r)}</small></div><div class="r"><button class="pay undo" data-unpaid="${esc(k)}">Undo</button></div></div>`).join("");
    }
    h += `<p class="note">Paid marks hide the item on this phone. Marvel Desktop still shows it until the payment is in your books.</p>`;
    return h;
  }],
  apps: ["📱 Marvel Corp Apps", shAppList, true],      // v33 (true = needs no Desktop data)
  report: ["📊 How the apps are doing", rpSheet, true],      // v50
  ebay: ["🏷️ eBay", ebaySheet, true],                  // v37
  checks: ["✅ Daily checks", dcSheet],                // v38 (needs Desktop data)
  sites: ["🌐 Sites & services", stSheet],             // v42 (needs Desktop data)
  server: ["🖥️ Server", () => {      // v32
    const C = srvChecks(), W = watchOn();
    let h = sec("Checks · " + C.src);
    C.list.forEach(([k, ok, d]) => { h += row(k, ok === true ? "✓ good" : ok === false ? "✗ problem" : "?", d, ok === true ? "pos" : ok === false ? "neg" : ""); });
    h += sec("Alert if the server goes down");
    h += W ? row("Email alert", W.state === "down" ? "server DOWN" : "on", (W.state === "down" && W.since ? "down since " + when(W.since) + " · " : "") + "checked " + ago(ageMin(W.checked_at)) + " · emails your Gmail", W.state === "down" ? "neg" : "pos")
           : row("Email alert", "not on yet", "the relay's server watch hasn't run yet");
    const U = umWatch();      // v48
    h += sec("Alert if usemart.net goes down");
    h += U ? row("usemart.net alert", U.state === "down" ? "site DOWN" : U.note ? "can't check" : "on",
                 (U.state === "down" ? (U.since ? "down since " + when(U.since) + " · " : "") + (U.why ? U.why + " · " : "") : U.note ? U.note + " · " : "") +
                 "checked " + ago(ageMin(U.checked_at)) + " · emails your Gmail", U.state === "down" ? "neg" : U.note ? "" : "pos")
           : row("usemart.net alert", "not on yet", "the relay's usemart.net watch hasn't run yet");
    return h + `<p class="note">The PC checks the server every 5 minutes; with the PC off, the server reports on itself. The relay looks every 10 minutes and emails you once when the server goes quiet, and again when it's back. It also checks usemart.net and its database every 10 minutes and emails you when the site has been down 10 minutes, and again when it's back. More detail: Systems.</p>`;
  }],
  winible: ["🎟️ Winible", () => {      // v31
    const W = salesOf("Winible");
    let h = sec("New subscribers");
    h += row("Last 7 days", String(salesSince(W, 7))) + row("Last 30 days", String(salesSince(W, 30)));
    h += sec("Sale emails");
    h += W.map(r => row(r.subject, dayName(r.date), (r.inbox || "") + (r.archived ? " · was archived" : ""))).join("") || `<p class="note">No Winible sale emails yet.</p>`;
    return h + `<p class="note">Counted from Winible's "You Have a New Subscriber!" emails (Winible has no API), read by Marvel Desktop.</p>`;
  }],
  whop: ["💜 Whop", () => {      // v31
    const fn = obj(obj(dk().business).funnel), c = obj(dk().cmmg), rev = obj(c.bank).whop_revenue, P = salesOf("Whop");
    let h = sec("Members" + (fn.as_of ? " · " + fn.as_of : ""));
    h += row("Active members", fn.whop_active ?? "-") + row("Paid", fn.whop_paid ?? "-", fn.whop_gross != null ? "gross " + money(fn.whop_gross) : "");
    if (rev != null) h += row("Whop revenue this year", money(rev), "CMMG books" + (c.built_at ? " · " + c.built_at : ""));
    h += sec("Sale emails");
    h += P.map(r => row(r.subject, dayName(r.date), (r.inbox || "") + (r.archived ? " · was archived" : ""))).join("") || `<p class="note">No Whop sale emails yet (Whop's announcements are left out).</p>`;
    return h + `<p class="note">Members from Marvel Desktop's sales funnel; sale emails from your inbox. Day Hub / Cruise Hub buyers (Marvel Corp's Whop) aren't connected yet.</p>`;
  }],
  business: ["📈 Business", () => {
    const bz = dk().business || {}, f = bz.followers || {}, fn = bz.funnel || {};
    const NAMES = { facebook: "Facebook", instagram: "Instagram", x: "X", tiktok: "TikTok", discord: "Discord", telegram: "Telegram" };
    let h = sec("Followers");
    Object.entries(f).forEach(([k, v]) => {
      if (!v || typeof v !== "object") return;
      const ch = v.change == null ? "" : (v.change >= 0 ? "+" : "") + v.change + " since " + v.since;
      h += row(NAMES[k] || k, v.count == null ? "-" : Number(v.count).toLocaleString(), [ch, v.as_of ? "as of " + v.as_of : "", v.how === "MANUAL" ? "counted by hand" : ""].filter(Boolean).join(" · "));
    });
    h += sec("Books");
    (bz.books || []).forEach(x => { h += row(x.name, x.rank ? "#" + Number(x.rank).toLocaleString() : "no rank", `${x.ratings || 0} ratings · $${x.price} · ${x.kdp_units_logged} sold logged · as of ${x.as_of}`); });
    h += sec("Sales funnel" + (fn.as_of ? " · " + fn.as_of : ""));
    if (fn.as_of) {
      h += row("Whop active members", fn.whop_active ?? "-");
      h += row("Whop paid", fn.whop_paid ?? "-", "gross " + money(fn.whop_gross));
      h += row("Telegram", fn.telegram ?? "-");
    }
    const S = (dk().email || {}).sales || {};
    h += sec("💰 Sales emails (Winible + Whop)");
    h += row("Last 30 days", "", Object.entries(S.last_30d || {}).map(([p, n]) => p + " " + n).join(" · "));
    h += (S.rows || []).map(r => row(r.platform + " · " + r.subject, dayName(r.date), r.inbox + (r.archived ? " · was archived" : ""))).join("") || `<p class="note">No sale emails found.</p>`;
    h += `<p class="note">Counted from the "new subscriber / sale / payout" emails Winible and Whop send - Winible has no API. Day Hub / Cruise Hub (Marvel Corp Whop) buyers aren't connected yet.</p>`;
    return h;
  }],
  products: ["🖨️ Digital products", dpSheet],          // v55 (needs Desktop data)
  grants: ["💰 Grants", grSheet],                       // v60 (needs Desktop data)
  cmmg: ["🏢 CMMG", () => {
    const b = mh().bets || {}, po = b.posted || {}, c = dk().cmmg || {};
    const rec = w => w ? `${w.wins}-${w.losses}${w.pushes ? "-" + w.pushes + "P" : ""} · ${Number(w.win_rate).toFixed(1)}%` : "-";
    let h = sec("Posted record (the Discord day cards)");
    if (po.through) {
      h += row("Last 7 days", units(po.week && po.week.profit), rec(po.week) + " · through " + dayName(po.through), sign(po.week && po.week.profit));
      h += row("Last 30 days", units(po.month && po.month.profit), rec(po.month), sign(po.month && po.month.profit));
    }
    const lp = b.last_published;
    if (lp && lp.date) h += row("Last posted day · " + dayName(lp.date), units(lp.profit), `${lp.wins}-${lp.losses}${lp.pushes ? "-" + lp.pushes + "P" : ""} · ${lp.win_rate}%`, sign(lp.profit));
    if (!c.company) return h + `<p class="note">No CMMG books yet.</p>`;
    h += sec(c.company + " books · built " + (c.built_at || "?"));
    h += row("Whop revenue (year to date)", money(c.bank.whop_revenue));
    h += row("Bank balance", money(c.bank.balance), "", sign(c.bank.balance));
    h += row("Owed to you", money(c.scott.owed), "spent " + money(c.scott.spent) + " · repaid " + money(c.scott.repaid));
    h += row("Owed to Mooriii", money(c.mooriii.owed), "spent " + money(c.mooriii.spent) + " · repaid " + money(c.mooriii.repaid));
    h += row("Distributable profit", money(c.distributable_profit), "", sign(c.distributable_profit));
    h += row("Your 50%", money(c.scott_share), c.dean_share ? "after Dean " + money(c.scott_after_dean) : "", sign(c.scott_share));
    h += sec("How the profit is worked out");
    (c.waterfall || []).forEach(w => { h += row(w.step, money(w.amount)); });
    const months = Object.keys(c.by_month || {}).sort().reverse();
    if (months.length) {
      h += sec("Revenue by month");
      months.forEach(m => { const v = c.by_month[m]; h += row(m, money(v.revenue), v.expense ? "expense " + money(v.expense) : ""); });
    }
    h += `<p class="note">Counted only with a bank match or a receipt${c.last_reconciled ? " · workbook last reconciled " + esc(c.last_reconciled) : ""}.</p>`;
    return h;
  }],
  pages: ["📊 Page status", () => {
    const P = (mh().pages || {});
    if (P.error) return `<p class="note">PC said: ${esc(P.error)}</p>`;
    const rows = P.pages || [];
    if (!rows.length) return `<p class="note">No page data yet.</p>`;
    const t = todayCT();
    let h = `<p class="note">Each page's own record - the number on its header. Busiest first (picks in the last 30 days).</p>`;
    h += sec("Today · last 7 days · last 30 days");
    rows.forEach(r => {
      const td = r.today || {}, wk = r.week || {}, mo = r.month || {};
      const idle = r.last_pick && r.last_pick < addDays(t, -2) ? " · no picks since " + dayName(r.last_pick) : "";
      h += row(r.page.replace(/_/g, " "), units(wk.units),
        `today ${td.record}${r.pending ? " (" + r.pending + " pending)" : ""} · week ${wk.record} ${wk.win_pct}% · month ${mo.record} ${units(mo.units)}${idle}`,
        sign(wk.units));
    });
    return h;
  }],
  // v28 PROJECTS (Scott 11/08: "man and run the instagram project with updates to scott hub same for app testing and all app projects"): filled by the daily project check on the PC
  projects: ["🚀 Projects", () => {
    const P = obj(mh().projects), G = arr(P.groups);
    if (!G.length) return `<p class="note">${P.error ? "⚠️ The project list couldn't be read." : "No project report yet."}</p>`;
    const old = isYmd(P.updated) && (Date.now() - new Date(P.updated + "T12:00:00").getTime()) > 3 * 864e5;
    return (P.updated ? `<p class="note">Checked ${isYmd(P.updated) ? esc(dayName(P.updated)) : "?"}${old ? " · OLD: the daily check hasn't run" : ""}</p>` : "")
      + G.map(g => sec(g.title || "") + arr(g.rows).map(r => row(r[0] || "", r[1] || "", r[2] || "")).join("") + (g.note ? `<p class="note">${esc(g.note)}</p>` : "")).join("");
  }],
  // v30 WHERE WE STAND: Marvel Desktop's programs + businesses, the approvals waiting on the PC (see only) and the board
  stand: ["🧭 Where we stand", () => {
    if (!wsHave()) return `<p class="note">Nothing from Marvel Desktop yet. It comes with the PC's next upload.</p>`;
    const W = wsW(), A = wsA(), B = wsB(), t = todayCT();
    let h = sec("Programs + businesses" + (W.error || !W.counts ? "" : " · " + wsCounts(W.counts))) + wsNote(W);
    if (!W.error) h += arr(W.rows).map(r => row((r.kind === "BUSINESS" ? "💼 " : "🖥️ ") + (r.name || "?"), r.status || "",
        [r.what, r.stand ? "Stand: " + r.stand : "no stand written yet", wsDay(r.stand_on), r.stand_state && r.stand_state !== "FRESH" ? r.stand_state : "",
         wsDay(r.last_note_on) ? "last note " + wsDay(r.last_note_on) : ""].filter(Boolean).join(" · "), WS_TONE[r.stand_state] || "")).join("");
    h += sec("Approvals waiting on the PC" + (A.error ? "" : " · " + (Number(A.count) || 0))) + wsNote(A);
    if (!A.error) {
      const ex = Number(A.expire_today) || 0, np = Number(A.approved_not_posted) || 0;
      if (ex || np) h += `<p class="note">${esc([ex ? ex + " expire today" : "", np ? np + " approved but not posted yet" : ""].filter(Boolean).join(" · "))}</p>`;
      h += arr(A.rows).map(r => { const gu = String(r.good_until || "").slice(0, 10), late = isYmd(gu) && gu <= t;
        return row(r.title || "?", isYmd(gu) ? (late ? "ends today" : "until " + dayName(gu)) : "",
                   [r.venture, r.kind, r.channel, wsDay(r.created_day) ? "made " + wsDay(r.created_day) : ""].filter(Boolean).join(" · "), late ? "neg" : ""); }).join("");
      h += `<p class="note">See only. Approve or turn them down on the PC's APPROVALS page.</p>`;
    }
    h += sec("Board" + (B.error || !B.counts ? "" : " · " + wsCounts(B.counts))) + wsNote(B);
    if (!B.error) [["Next up", B.next_up], ["Building", B.building], ["Live", B.live]].forEach(([n, l]) => {
      if (arr(l).length) h += sec(n) + arr(l).map(x => row(x.title || "?", "", x.business || "")).join("");
    });
    return h;
  }],
  ads: ["📣 Ads & posting", () => {
    const a = dk().ads || {}, ac = obj(mh().ad_counts), tot = obj(ac.total);
    let top = ac.error ? `<p class="note">⚠️ The ad count couldn't be read: ${esc(ac.error)}</p>` : "";
    if (ac.total) {
      const NAMES = { usemart: "UseMart", sbm: "Sites by Marvel", cmmg: "CMMG", hubs: "Hub apps", other: "Other" };
      top = sec("Ads posted · as of " + (isYmd(ac.read) ? dayName(ac.read) : "?") + (adCountOld() ? " · OLD" : ""));
      top += row("All", (tot.today || 0) + " today", (tot.week || 0) + " this week · " + (tot.month || 0) + " this month");
      top += Object.entries(obj(ac.by_business)).map(([k, r]) => row(NAMES[k] || k, (r.today || 0) + " today", (r.week || 0) + " this week · " + (r.month || 0) + " this month")).join("");
      if (ac.bad_rows) top += `<p class="note">⚠️ ${esc(ac.bad_rows)} post${ac.bad_rows === 1 ? "" : "s"} in the list couldn't be read, so the count may be low.</p>`;
      top += `<p class="note">${ac.ahead || 0} scheduled ahead. Week and month are the last 7 and 30 days. Metricool's posts only, not ones you post by hand or CMMG's Discord, Telegram and X.${isYmd(ac.numbers_read) ? " Posts not scheduled in Metricool, like CMMG's Instagram, only show up to " + dayName(ac.numbers_read) + ", so a low CMMG count here doesn't mean it stopped." : ""}</p>`;
    }
    top = adSitesHtml() + top;          // v59: per site first - what he asked for
    if (!a.sections || !a.sections.length) return top + `<p class="note">No ads report yet.</p>`;
    const ST = { OK: "✅", FAILED: "❌", LATE: "⚠️", UNKNOWN: "❔" };
    let h = top + `<p class="note">Marvel Desktop's morning report for ${esc(a.report_day ? dayName(a.report_day) : "?")} (built ${esc(a.built_at ? t12(a.built_at) : "?")}) - it grades yesterday's posting.</p>`;
    a.sections.forEach(s => {
      h += sec(s.title);
      h += s.rows.map(r => row((ST[r.state] || "") + " " + r.task, r.state === "OK" ? "" : r.state,
        [r.detail, r.fix ? "fix: " + r.fix : ""].filter(Boolean).join(" · "), r.state === "FAILED" ? "neg" : r.state === "LATE" ? "old" : "")).join("");
    });
    if ((a.untracked || []).length) h += `<p class="note">Not in the report at all: ${esc(a.untracked.join(", "))} - no posting is tracked there yet.</p>`;
    return h;
  }],
  email: ["📧 Email", () => {
    const em = dk().email || {};
    if (!em.inboxes) return `<p class="note">No email data yet.</p>`;
    let h = sec("New mail by inbox");
    h += (em.inboxes || []).filter(i => arr(i.latest).length).map(i => `<details class="mailbox"><summary>${esc(i.inbox)} <small>${esc(i.unread ?? 0)} unread</small></summary>` +
      arr(i.latest).map(x => row(x.subject || "(no subject)", x.unread ? "new" : "", (isYmd(x.date) ? dayName(x.date) + " · " : "") + (x.from || "") + (x.kind ? " · " + String(x.kind).toLowerCase() : "")) + mailBtns(x)).join("") + `</details>`).join("") || `<p class="note">Shows after the next mail scan.</p>`;
    if (mh().mail_actions_on && store.get(K_DEC)) h += mailRecent();
    h += `<p class="note">The newest 10 per inbox, from the PC's mail scan. To see an email in full, open that inbox. Claude still screens and files on the PC.</p>`;
    h += sec("💼 Recruiters & job offers · last " + em.days + " days");
    h += (em.recruiters || []).map(r => row(r.from, dayName(r.date), r.subject + " · " + r.inbox + (r.archived ? " · archived" : ""))).join("") || `<p class="note">None found.</p>`;
    h += `<p class="note">${em.job_alerts || 0} job-alert emails (LinkedIn/Indeed alerts) in the same window - counted, not listed. Archived mail is still in All Mail.</p>`;
    h += mktSection(em.market);      // v39: eBay / Marketplace / OfferUp / Craigslist sales, offers, buyer questions (Desktop's mail scan)
    h += sec("Important mail · " + (em.important_count || 0));
    h += (em.important || []).map(x => row(x.subject, x.kind.toLowerCase(), dayName(x.date) + " · " + x.from + " · " + x.inbox + (x.unread ? " · unread" : ""), x.kind === "DUE" ? "neg" : "")).join("") || `<p class="note">Nothing important.</p>`;
    const c = em.cleanup || {};
    h += sec("Spam & clutter cleanup");
    h += row("Last cleanup", c.at ? dayName(c.at.slice(0, 10)) + " " + t12(c.at) : "never", c.dry ? "dry run - nothing moved" : "");
    h += row("Spam to trash", c.spam_trashed ?? "-");
    h += row("Clutter archived", c.archived ?? "-");
    h += sec("Inboxes");
    h += (em.inboxes || []).map(i => row(i.inbox, i.status === "ok" ? (i.unread ?? 0) + " unread" : "NOT READ", i.provider + (i.error ? " · " + i.error : ""), i.status === "ok" ? "" : "neg")).join("");
    h += `<p class="note">Scanned ${esc(em.built_at ? dayName(em.built_at.slice(0, 10)) + " " + t12(em.built_at) : "?")} by Marvel Desktop.</p>`;
    return h;
  }],
  calendar: ["📅 Calendar", () => {
    // EVERYTHING WE DO (Scott 10/10): Google Calendar + today's card (games) + today's
    // jobs (Marvel Desktop chores) + bills due, merged by day and time.
    const items = [], t = todayCT();
    calEvents().forEach(e => items.push({ day: evDay(e), sort: e.allDay ? "00:00" : new Date(e.start).toLocaleTimeString("en-GB", { timeZone: TZ, hour: "2-digit", minute: "2-digit" }),
      icon: "📅", keep: e.allDay, title: e.title || "(no title)", right: e.repeats ? "every day" : evTime(e),
      sub: [e.repeats ? "repeats " + e.repeats + " days" : "", e.where, e.cal].filter(Boolean).join(" · ") }));
    const games = {};
    ((mh().bets || {}).slate || []).forEach(g => {
      const k = g.start + "|" + g.game;
      (games[k] = games[k] || { g, bets: [] }).bets.push(g.bet + (g.result ? " (" + g.result + ")" : ""));
    });
    Object.values(games).forEach(({ g, bets }) => items.push({ day: evDay({ start: g.start }), sort: new Date(g.start).toLocaleTimeString("en-GB", { timeZone: TZ, hour: "2-digit", minute: "2-digit" }),
      icon: "🎯", title: g.sport + " · " + g.game, right: t12(g.start), sub: bets.join(" · ") }));
    const jb = dk().jobs || {};
    (jb.rows || []).forEach(r => items.push({ day: jb.day || t, sort: r.at || "00:00", icon: r.state === "DONE" ? "✅" : r.state === "FAILED" ? "❌" : "⚙️",
      title: r.title, right: r.at ? t12(jb.day + "T" + r.at + ":00") : "", sub: [r.state.toLowerCase(), r.owner === "SCOTT" ? "yours" : r.owner ? r.owner.toLowerCase() : ""].filter(Boolean).join(" · "),
      cls: r.state === "FAILED" ? "neg" : "" }));
    dueOpen(dk().money || {}).forEach(x => items.push({ day: x.date, sort: "00:01", keep: true, icon: "💵", title: x.name, right: money(x.amount),
      sub: x.kind === "CARD_DUE" ? "card payment due" : "bill due" }));
    const show = CAL_FILTER === "all" ? items : items.filter(i => i.icon === CAL_FILTER || (CAL_FILTER === "⚙️" && (i.icon === "✅" || i.icon === "❌")));
    const chips = [["all", "All"], ["📅", "📅 Google"], ["🎯", "🎯 Games"], ["⚙️", "⚙️ Jobs"], ["💵", "💵 Bills"]]
      .map(([k, l]) => `<button class="chip${CAL_FILTER === k ? " on" : ""}" data-calf="${k}">${l}</button>`).join("");
    let h = `<div class="chips">${chips}</div>`;
    if (CAL && !CAL.ok) h += `<p class="note">Google Calendar can't be read: ${esc(CAL.error)}</p>`;
    if (!show.length) return h + `<p class="note">Nothing here for the next 7 days.</p>`;
    show.sort((a, b) => (a.day + a.sort).localeCompare(b.day + b.sort));
    // Today's items that started over an hour ago fold away (all-day rows and bills stay).
    const hrAgo = new Date(Date.now() - 3600000).toLocaleTimeString("en-GB", { timeZone: TZ, hour: "2-digit", minute: "2-digit" });
    const early = show.filter(i => i.day === t && !i.keep && i.sort < hrAgo);
    if (early.length && !CAL_EARLY) {
      const drop = new Set(early);
      for (let n = show.length - 1; n >= 0; n--) if (drop.has(show[n])) show.splice(n, 1);
      h += `<button class="chip" data-calearly="1">Show earlier today (${early.length})</button>`;
    }
    let last = "";
    show.forEach(i => {
      if (i.day !== last) { h += sec(i.day === t ? "Today" : i.day === addDays(t, 1) ? "Tomorrow" : dayName(i.day)); last = i.day; }
      h += row(i.icon + " " + i.title, i.right, i.sub, i.cls);
    });
    if (CAL && CAL.more) h += `<p class="note">+${CAL.more} more Google events not shown.</p>`;
    return h;
  }],
  approvals: ["🗳️ Approvals", () => {
    const a = ap();
    if (!a.enabled) return `<p class="note">Approvals are switched off on the PC.</p>`;
    if (a.error) return `<p class="note">PC said: ${esc(a.error)}</p>`;
    const can = !!store.get(K_DEC), open = apOpen();
    let h = `<p class="note">Claude's open questions - Yes or No only. Your first answer stands; to change it, tell Claude at the PC.</p>`;
    if (!can) h += `<p class="note">This phone can read but can't answer yet: open the approvals link from your email on this phone, once.</p>`;
    h += sec("Waiting on you · " + apWaiting().length);
    h += open.length ? open.map(q => apCard(q, can)).join("") : `<p class="note">No open questions.</p>`;
    if (a.open_total > open.length) h += `<p class="note">+${a.open_total - open.length} more waiting - they show here as these are answered.</p>`;
    const rc = a.received || [];
    h += sec("Received by the PC");
    // Step 2: what the PC did with it (done / needs you at the PC / declined / failed).
    const RES = { done: "✅ done", needs_pc: "🖥️ needs you at the PC", declined: "nothing done", failed: "❌ failed" };
    h += rc.length ? rc.map(d => row(d.id + (d.ask ? " · " + d.ask : ""), String(d.answer || "").toUpperCase() + (d.status === "accepted" ? " ✓" : ""),
      (d.status === "accepted" ? "received " : "not used - " + d.why + " · ") + when(d.received_at) +
        (d.result ? " · " + (RES[d.result] || d.result) + (d.result_detail ? ": " + d.result_detail : "") : ""),
      d.status !== "accepted" || d.result === "failed" ? "neg" : "pos")).join("")
      : `<p class="note">Nothing received yet.</p>`;
    return h;
  }],
  usemart: ["🛒 UseMart support", () => {
    const U = um(), items = umItems();
    let h = `<p class="note">Waiting on you: <b>${esc(Number(U.waiting) || 0)}</b>${Number(U.over_24h) ? ` · <span class="neg">${esc(U.over_24h)} over 24 h</span>` : ""} · updated ${esc(ago(umAge()))}. The page promises a reply within 2 business days; your target is 24 hours.</p>`;
    h += items.length ? items.map(x => `<div class="row"><div class="l">${esc(x.name)} · ${esc(x.topic)}<small>ref ${esc(x.ref)} · waiting ${esc(ago(Number(x.age_min)))}${x.over_24h ? " · over 24 h" : ""}</small></div>` +
      `<div class="r ${x.over_24h ? "neg" : ""}"><a class="umreply" href="${UM_REPLY + encodeURIComponent(String(x.id).toLowerCase())}" target="_blank" rel="noopener">Reply ↗</a></div></div>`).join("")
      : `<p class="note">Nothing waiting. 👍</p>`;
    h += `<p class="note">Reply opens the item in UseMart → Account → Owner controls → Support & reports (sign in as an admin on this phone once).</p>`;
    const g = umSurge();      // v29 site load
    h += sec("📈 Site load · last " + esc(Number(g && g.window_min) || 5) + " min");
    if (!g) h += `<p class="note">Shows once the UseMart server sends its next update.</p>`;
    else {
      const why = umStrain(g), n = Number(g.requests) || 0;
      h += row("Requests", esc(n), "") + row("Slowest 5% of answers", n ? esc((Number(g.p95_ms) / 1000).toFixed(1)) + " s" : "-", "limit 2.0 s", n >= 50 && Number(g.p95_ms) > 2000 ? "neg" : "") +
           row("Failed answers", esc(Number(g.errors_5xx) || 0) + (n ? " (" + esc((Number(g.error_rate) * 100).toFixed(1)) + "%)" : ""), "limit 5%", n >= 50 && Number(g.error_rate) > 0.05 ? "neg" : "") +
           row("Core marketplace mode", g.core_mode ? "ON" : "off", g.core_mode ? "extras paused" : "emergency switch", g.core_mode ? "neg" : "");
      h += `<p class="note">${why.length ? "<b>Under strain.</b> If the site is struggling: UseMart → Owner controls → turn ON Core marketplace mode (keeps buying, selling and messages; pauses AI and extras)." : n < 50 ? "Quiet: limits only count once 50+ requests come in." : "All within limits."} Updated ${esc(ago(umAge()))}. Steps: docs/SURGE_PLAYBOOK.md in UseMart.</p>`;
    }
    return h;
  }],
  games: ["🏟️ Games today", () => {          // v20
    const G = gamesToday(), t = todayCT(), sd = (mh().bets || {}).session_date;
    const betsLine = x => x.bets.map(b => b.bet + (b.result ? " (" + b.result + ")" : "")).join(" · ");
    const grp = (title, list, right, cls) => list.length ? sec(title + " · " + list.length) + list.map(x => row(x.sport + " · " + x.game, right(x), betsLine(x), cls(x))).join("") : "";
    let h = `<p class="note">Today's card${isYmd(sd) ? " (" + esc(dayName(sd)) + ")" : ""} - every game with a board pick on it, by start time. ` +
      `Your day's record is the Today tile.</p>`;
    if (!G.length) h += `<p class="note">No picks on today's card yet.</p>`;
    h += grp("🔴 Live now", G.filter(x => x.state === "live"), x => "since " + gameWhen(x), () => "");
    h += grp("⏭️ Coming up", G.filter(x => x.state === "next"), x => gameWhen(x), () => "");
    h += grp("⏳ Waiting on a grade", G.filter(x => x.state === "wait"), x => gameWhen(x), () => "old");
    h += grp("✅ Finished · board picks", G.filter(x => x.state === "done"), x => x.w + "-" + x.l, x => x.w > x.l ? "pos" : x.l > x.w ? "neg" : "");
    const mine = calEvents().filter(e => SPORT_CAL.test(String(e.cal || "")) && evDay(e) >= t);
    if (mine.length) h += sec("🏈 Your teams · next 7 days (Google Calendar)") + mine.slice(0, 10).map(e =>
      row(e.title || "(no title)", (evDay(e) === t ? "Today" : dayName(evDay(e))) + (e.allDay ? "" : " " + t12(e.start)), e.cal || "")).join("");
    if (CAL && CAL.more) h += `<p class="note">The calendar list was cut short (${esc(CAL.more)} later events) - a team game late in the week may be missing.</p>`;
    return h;
  }],
  dates: ["🎂 Birthdays & dates", () => {          // v20
    const D = dateEvents(), wk = D.filter(e => dateIn(e) <= 7), later = D.filter(e => dateIn(e) > 7);
    const line = e => row((/🎂/u.test(String(e.title)) ? "" : "🎂 ") + e.title, dateDay(e), (dateIn(e) > 1 ? "in " + dateIn(e) + " days · " : "") + (e.cal || ""), dateIn(e) === 0 ? "old" : "");
    let h = CAL && !CAL.ok ? `<p class="note neg">Google Calendar can't be read: ${esc(CAL.error)}</p>` : "";
    if (CAL && CAL.birthdays_error) h += `<p class="note neg">Birthdays calendar can't be read: ${esc(CAL.birthdays_error)}</p>`;
    if (CAL && CAL.birthdays_from && CAL.birthdays_from.contacts === false) h += `<p class="note neg">Google Contacts' Birthdays calendar wasn't found - only your own calendar's birthday events are listed.</p>`;
    if (CAL && CAL.more) h += `<p class="note">The calendar list was cut short (${esc(CAL.more)} later events) - a birthday on another calendar late in the week may be missing.</p>`;
    h += sec("This week · " + wk.length) + (wk.length ? wk.map(line).join("") : `<p class="note">None this week.</p>`);
    if (CAL && Array.isArray(CAL.birthdays)) h += sec("Coming up · next 12 months · " + later.length) + (later.length ? later.map(line).join("") : `<p class="note">Nothing else saved.</p>`);
    return h + `<p class="note">From Google Contacts (a contact's birthday) and any yearly event on your calendar titled "birthday", "bday", "anniversary" or 🎂. ` +
      `Tell Claude names and dates and it adds them for you.</p>`;
  }],
  weather: ["🌤️ Weather", () => {          // v19
    const P = loadJ(K_PLACE, null), edit = `<button class="pay undo" data-act="place-edit">${P ? "Change town" : "Set your town"}</button>`;
    if (!P) return `<p class="note">No town set on this phone yet.</p>` + edit + shadeHtml();
    let h = sec("📍 " + P.label + (WX && WX.at ? " · updated " + ago((Date.now() - WX.at) / 60000) : ""));
    if (wxMine()) {
      const fin2 = v => Number.isFinite(Number(v)), rn = Math.round(Number(WX.rain));
      h += row("Now", Math.round(WX.temp) + "°", "");
      if (fin2(WX.hi) && fin2(WX.lo)) h += row("Today", "High " + Math.round(WX.hi) + "° · Low " + Math.round(WX.lo) + "°", Number.isFinite(rn) ? "rain chance " + rn + "%" : "");
      if (fin2(WX.lo2)) h += row("Tonight", "Low " + Math.round(Math.min(Number(WX.lo2), WX.temp)) + "°", "");
      const s = arr(WX.sun)[0];
      if (s) h += row("Sunrise · sunset", t12(new Date(s[0]).toISOString()) + " · " + t12(new Date(s[1]).toISOString()), "the new look turns bright at sunrise and dark at sunset");
      const wa = wxAlerts(), age = wxAlertsAge();
      h += sec("Weather alerts · National Weather Service" + (isFinite(age) ? " · checked " + ago(age / 60000) : ""));
      h += wa.map(a => row(a.event, a.ends ? "until " + when(a.ends) : "", a.headline, /warning/i.test(a.event) ? "neg" : "old")).join("");
      if (WX.alertsErr) h += `<p class="note neg">Couldn't reach the Weather Service on the last try - retrying every 5 min. Not an all-clear.` +
        `${isFinite(age) ? " Last good check " + esc(ago(age / 60000)) + "." : ""}</p>`;
      else if (age > WX_CLEAR_MS) h += `<p class="note neg">${isFinite(age) ? "Last good check " + esc(ago(age / 60000)) : "Not checked yet"} - not current. Tap 🔄 or check a weather app.</p>`;
      else if (!wa.length) h += `<p class="note">No alerts. 👍</p>`;
    } else h += `<p class="note">Getting the forecast…</p>`;
    return h + `<p class="note">The town stays on this phone only. Forecast from Open-Meteo, alerts from weather.gov.</p>` + edit + shadeHtml();
  }, true],     // v57: opens before the first snapshot too - the town, the forecast and Bright or dark don't need it
  traffic: ["📈 Traffic", trafficSheet, true],   // v41
  views: ["👀 Site views", () => {
    const v = viewData();
    let h = "";
    VIEW_SITES.forEach(([s, name, icon]) => {
      const d = v[s];
      h += sec(icon + " " + name);
      if (!d) { h += `<p class="note">No count yet.</p>`; return; }
      h += row("Today", nViews(obj(d.today).views), nViews(obj(d.today).uniques) + " people");
      h += row("This month", nViews(obj(d.month).views), nViews(obj(d.month).uniques) + " people");
      h += row("All time", nViews(obj(d.total).views), nViews(obj(d.total).uniques) + " people");
    });
    return h + `<p class="note">The same person within 30 minutes counts as one view, and "people" counts each person once a day. Search robots aren't counted. Counting started when the counter was added.</p>`;
  }],
  claude: ["🤖 Claude", () => {
    const off = pcStale(), dp = !!store.get(K_DEC), taken = new Set(arr(mh().ideas_taken));
    let h = typeof aipSection === "function" ? aipSection() : "";     // v43: Claude's build list first (aiprojects.js), moved here from Day Hub
    h += sec("💬 Talk to Claude") + `<a class="pay claudego" href="https://claude.ai/code" target="_blank" rel="noopener">Talk to Claude</a>`;
    h += `<p class="note">${off ? "Your PC looks off or quiet" + (mh().generated_at ? " (last report " + esc(ago(ageMin(mh().generated_at))) + ")" : "") + ". Claude runs on the PC, so it can't answer until the PC is back. Save your idea below." : "Your PC is on. Your session shows in the list once /rc is running on the PC."}</p>`;
    h += sec("Save an idea");
    h += `<form data-ideaform class="ideaform"><textarea name="idea" rows="4" maxlength="${IDEA_TEXT}" placeholder="Type your idea" aria-label="Your idea">${esc(store.get(K_IDEADRAFT) || "")}</textarea><button type="submit" class="pay">Save idea</button></form>`;
    if (!dp) h += `<p class="note">This phone doesn't have your approvals link yet, so ideas stay here until it does.</p>`;
    const rows = ideaList().slice().reverse();
    if (rows.length) h += sec("Your ideas");
    h += rows.map(i => row(i.text, taken.has(i.id) ? "✓ On your PC" : i.sent ? "Saved online" : "Waiting to send", new Date(i.at).toLocaleDateString("en-US", { weekday: "short", month: "short", day: "numeric", timeZone: "America/Chicago" }))).join("");
    return h;
  }, true],     // v43: opens before the first snapshot too - the list and the idea box don't need it
  hublooks: ["✨ New looks", () => {
    let h = `<p class="note">Turns a Hub's new look on or off for this phone only. Customers still see the old look.</p>`;
    HUB_LOOKS.forEach(([id, name]) => {
      const on = store.get(id + ".look") === "tiles", here = !!store.get(id + ".v1");
      h += `<div class="row"><div class="l">${name}<small>${on ? "New look on" : "Old look"}${here ? "" : " · not seen on this phone's browser yet. If it's installed from another browser, this can't reach it"}</small></div>` +
        `<div class="r"><span class="chip${on ? " on" : ""}" role="button" tabindex="0" data-act="hublook" data-hub="${id}">${on ? "On" : "Off"}</span> <a class="chip" href="../${id}/" target="_blank" rel="noopener">Open</a></div></div>`;
    });
    return h + `<p class="note">Close and reopen a Hub if it's already open. Classic Look inside a Hub turns it back off too. Home, Auto, Trip and Money don't have a new look yet.</p>`;
  }],
  todo: ["✅ To-do", () => {
    const hl = mh().hot_list || {}, le = (dk().business || {}).loose_ends || {};
    let h = sec("HOT LIST · " + (hl.open_total ?? "?") + " open");
    h += (hl.top || []).map(s => row(s.title.replace(/^[🔴🟢🟠🔵🟡]\s*/u, ""), s.open + " open", s.first)).join("");
    h += sec("Marvel Desktop · " + (le.scott_count ?? "?") + " waiting on you");
    h += (le.scott_top || []).map(t => row(t, "")).join("");
    return h;
  }],
};

function openSheet(key) {
  if (/^issue:/.test(key)) {         // v46 What's wrong - a refresh with nothing left wrong drops back to the full sheet
    const k = key.slice(6), L = issueRows(k);
    if (!L.length) { $("#sheet").dataset.key = k; openSheet(k); return; }
    $("#sheetTitle").textContent = "⚠️ What's wrong · " + (ISS_NAME[k] || k);
    $("#sheetBody").innerHTML = issueSheet(k, L);
    $("#sheet").classList.remove("hidden");
    return;
  }
  const app = /^app:/.test(key) ? shApp(key.slice(4)) : null;      // v33 one Marvel Corp app
  const rep = /^rep:/.test(key) && RP_APPS.some(x => x[0] === key.slice(4)) ? key.slice(4) : "";      // v50 one app's report
  const s = app ? [app.name, () => shAppPage(app), true] : rep ? [trSiteName(rep), () => rpPage(rep), true] : SHEETS[key];
  if (!s) return;
  $("#sheetTitle").textContent = s[0];
  $("#sheetBody").innerHTML = DATA || s[2] ? s[1]() : `<p class="note">No data yet.</p>`;
  $("#sheet").classList.remove("hidden");
  if (app || rep || key === "apps" || key === "report") { if (app) shDrawQr(app); const sc = $("#sheetBody").closest(".sheet-body"); if (sc) sc.scrollTop = 0; }   // a new page starts at its top
}

// v41 TRAFFIC (Scott 11/21: "can we build i traffic monitoer ... for scott hub" -> "like that lil graph to be at top" + "by place").
// Reads UseMart's public, counts-only GET /api/traffic (build 21g+): every site's today / yesterday / live / 7 days / up-down, places,
// sources, devices. No answer (older server, offline) = the band stays hidden; a cached copy shows with its age.
const K_TRAFFIC = "scotthub.traffic", TR_URL = "https://usemart.net/api/traffic", TR_EVERY = 5 * 60000;
let TR_AT = 0;
const trData = () => { try { return JSON.parse(store.get(K_TRAFFIC) || "null"); } catch { return null; } };
async function loadTraffic() {
  if (Date.now() - TR_AT < TR_EVERY) return;
  TR_AT = Date.now();
  try {
    const r = await fetch(TR_URL, { cache: "no-store" }); if (!r.ok) return;
    const j = await r.json(); if (!j || !j.on || !j.totals) return;
    store.set(K_TRAFFIC, JSON.stringify({ ...j, got_at: new Date().toISOString() }));
    renderTraffic();
    renderGraphs();   // v42: the visitors-by-site card
    const s = $("#sheet"); if (s && (s.dataset.key === "traffic" || s.dataset.key === "report") && !s.classList.contains("hidden")) openSheet(s.dataset.key);
  } catch { /* offline - keep the last copy */ }
}
// a little line graph of a 7-day series (views); fixed size, scales to its own max
function trSpark(days, w, h) {
  const v = arr(days).map(d => Number(d && d.views) || 0); if (!v.length) return "";
  const max = Math.max(1, ...v), step = v.length > 1 ? (w - 4) / (v.length - 1) : 0;
  const pts = v.map((n, i) => `${(2 + i * step).toFixed(1)},${(h - 3 - (n / max) * (h - 6)).toFixed(1)}`).join(" ");
  const last = pts.split(" ").pop().split(",");
  return `<svg class="tr-spark" viewBox="0 0 ${w} ${h}" width="${w}" height="${h}" aria-hidden="true"><polyline points="${pts}" fill="none" stroke="currentColor" stroke-width="2" stroke-linejoin="round" stroke-linecap="round"/><circle cx="${last[0]}" cy="${last[1]}" r="2.6" fill="currentColor"/></svg>`;
}
const trSiteName = s => ({ "usemart.net": "UseMart", "sitesbymarvel.com": "Sites by Marvel", "cmmgsports.com": "CMMG", hubs: "Hubs page" })[s]
  || String(s || "").replace(/hub$/, " Hub").replace(/^./, c => c.toUpperCase()).replace("Hubuniverse", "Hub Universe").replace("Marvelmagic", "Marvel Magic");
function renderTraffic() {
  const el = $("#trBand"); if (!el) return;
  try {
    const t = trData(); if (!t || !t.totals) { el.innerHTML = ""; return; }
    const T = t.totals, today = obj(T.today), yest = obj(T.yesterday), down = arr(T.sites_down);
    const age = t.got_at ? Math.round((Date.now() - Date.parse(t.got_at)) / 60000) : null;
    el.innerHTML = `<div class="tr-row" data-open="traffic" role="button" tabindex="0">` +
      `<div class="tr-l"><b>Traffic</b><small>${esc(today.uniques ?? 0)} visitors today · ${esc(yest.uniques ?? 0)} yesterday${T.live_now ? ` · <i class="tr-live">● ${esc(T.live_now)} live</i>` : ""}</small>` +
      (down.length ? `<small class="tr-down">⚠ down: ${down.map(trSiteName).map(esc).join(", ")}</small>` : "") + `</div>` +
      `<div class="tr-g">${trSpark(T.days, 120, 34)}<small>7 days${age != null && age > 15 ? ` · ${age} min old` : ""}</small></div></div>` + ivHtml(t) + miHtml(t);
  } catch (e) { el.innerHTML = `<p class="dc-note">Traffic hit a snag: ${esc(e.message || e)}</p>`; }
}
// v44 USEMART ITEM VIEWS (Scott 11/24: "also want a count at top scott hub usemart item views"): views of UseMart item pages, from the same
// public counts feed (usemart.net/api/traffic item_views, build 24b: totals only, never which item). A server before 24b sends none -> no row.
function ivHtml(t) {
  const iv = t && t.item_views; if (!iv || typeof iv !== "object") return "";
  const n = v => Number(v || 0).toLocaleString("en-US");
  return `<div class="iv-row" data-open="traffic" role="button" tabindex="0"><span class="iv-ic">🛒</span><div class="iv-l"><b>${n(iv.today)}</b><small>UseMart item views today</small></div>` +
    `<div class="iv-r"><span><b>${n(iv.yesterday)}</b><small>yesterday</small></span><span><b>${n(iv.days7)}</b><small>7 days</small></span><span><b>${n(iv.all_time)}</b><small>all time</small></span></div></div>`;
}
// v49 MY ITEMS ON EVERY SITE (Scott 11/28 to the UseMart session: "also total items on all site will need to be on scott hub"): the same
// public counts feed's my_items (UseMart build 28f): his items live on UseMart, on each other selling site, and sold today / 7 days.
// Missing (a server before 28f) or null (the server couldn't count) = no row - never a made-up 0.
const MI_SITE = { fb_marketplace: "FB Marketplace", fb_groups: "FB Groups", craigslist: "Craigslist", ebay: "eBay", offerup: "OfferUp", nextdoor: "Nextdoor",
  mercari: "Mercari", poshmark: "Poshmark", vinted: "Vinted", etsy: "Etsy", shopify: "Shopify", pinterest: "Pinterest" };
const miData = t => { const m = t && t.my_items; return m && typeof m === "object" && Number.isFinite(Number(m.usemart)) ? m : null; };
const miSites = m => arr(m.sites).filter(x => x && Number(x.items) > 0).map(x => ({ name: String(x.name || MI_SITE[x.site] || x.site || "Other"), items: Number(x.items) || 0 }))
  .sort((a, b) => b.items - a.items);
function miHtml(t) {
  const m = miData(t); if (!m) return "";
  const n = v => Number(v || 0).toLocaleString("en-US"), S = miSites(m), other = Number(m.on_other_sites) || S.reduce((a, x) => a + x.items, 0);
  return `<div class="iv-row mi-row" data-open="traffic" role="button" tabindex="0"><span class="iv-ic">📦</span><div class="iv-l"><b>${n(m.usemart)}</b><small>my items live on UseMart</small></div>` +
    `<div class="iv-r"><span><b>${n(other)}</b><small>on ${S.length} other site${S.length === 1 ? "" : "s"}</small></span><span><b>${n(m.sold_today)}</b><small>sold today</small></span><span><b>${n(m.sold_7d)}</b><small>sold 7 days</small></span></div></div>`;
}
function trafficSheet() {
  const t = trData(); if (!t) return `<p class="note">No traffic numbers yet - UseMart's traffic monitor (build 21g) isn't answering.</p>`;
  const T = obj(t.totals);
  let h = sec("All sites · today");
  h += row("Visitors", String(obj(T.today).uniques ?? 0), "yesterday " + (obj(T.yesterday).uniques ?? 0) + " · views " + (obj(T.today).views ?? 0), "pos");
  h += row("Live right now", String(T.live_now ?? 0), "seen in the last 5 minutes");
  h += `<div class="tr-big">${trSpark(T.days, 300, 70)}</div>`;
  const iv = t.item_views; if (iv && typeof iv === "object") {
    h += sec("🛒 UseMart item views");
    h += row("Today", String(iv.today ?? 0), "yesterday " + (iv.yesterday ?? 0), "pos") + row("Last 7 days", String(iv.days7 ?? 0)) + row("All time", String(iv.all_time ?? 0), "every item page ever opened, the seller's own looks not counted");
  }
  const mi = miData(t); if (mi) {   // v49
    const S = miSites(mi);
    h += sec("📦 My items on every site");
    h += row("Live on UseMart", Number(mi.usemart || 0).toLocaleString("en-US"), "your own items, live now", "pos");
    h += S.map(x => row(x.name, x.items.toLocaleString("en-US"))).join("") || `<p class="note">Not posted on any other site yet.</p>`;
    h += row("On other sites, all together", Number(mi.on_other_sites || 0).toLocaleString("en-US"), "an item on 3 sites counts 3 times")
      + row("Sold", String(mi.sold_today ?? 0) + " today", (mi.sold_7d ?? 0) + " in the last 7 days");
  }
  h += sec("Each site");
  h += arr(t.sites).map(s => {
    const up = s.up === false ? "DOWN" : s.up === true ? "up" : "not checked";
    return `<div class="row tr-site"><div class="l">${esc(trSiteName(s.site))}<small>${esc(obj(s.today).uniques ?? 0)} today · ${esc(obj(s.yesterday).uniques ?? 0)} yesterday${s.live_now ? " · " + esc(s.live_now) + " live" : ""}${arr(s.top_pages).length ? " · top: " + esc(s.top_pages[0].path) : ""}</small></div>` +
      `<div class="r ${s.up === false ? "neg" : ""}">${trSpark(s.days, 70, 22)}<small>${esc(up)}</small></div></div>`;
  }).join("");
  const places = arr(t.places);
  if (places.length) {
    h += sec(t.place_detail === "country" ? "Where they are (country - city and state once Cloudflare's location setting is on)" : "Where they are");
    h += places.map(p => row([p.city && p.city !== "(other)" ? p.city : null, p.region, p.country].filter(Boolean).join(", ") || "Unknown",
      String(p.uniques ?? p.views ?? 0), p.city === "(other)" ? "smaller towns in that state" : "")).join("");
  }
  if (arr(t.sources).length) h += sec("Where they came from") + arr(t.sources).map(x => row(x.source, String(x.uniques ?? x.views ?? 0))).join("");
  if (arr(t.devices).length) h += sec("Phone or computer") + arr(t.devices).map(x => row(x.device, String(x.uniques ?? x.views ?? 0))).join("");
  h += `<p class="note">Counts only - no names, no addresses, no cookies. Updated every 5 minutes${t.got_at ? " · last " + esc(new Date(t.got_at).toLocaleTimeString("en-US", { hour: "numeric", minute: "2-digit" })) : ""}.</p>`;
  return h;
}

// v42 SITES & SERVICES + TOP GRAPHS (Scott 11/22 via Desktop: "we need to have scott hub also track up and down sites like we use data
// mart backblaze cloud flair all our apps and sites everything and the boxed that lite up status is awesoem" -> "Yes, build it i want a
// few more graphs at top and the square devided by improtance nd group they blong in").
// Desktop's site_watch.py checks every site + service every 30 min and sends dk().sites = {at, every_min, counts, importance,
// groups:[{key,title,boxes:[{k,n,i,s,l,u}]}], graphs:{t,up,warn,down,speed_ms:{usemart,scotthub,hubs}}}. Groups and boxes come already
// in Scott's order (importance first). Desktop decides every colour; Scott Hub only draws what came - no key = nothing drawn.
const ST_WORD = { GREEN: "up", AMBER: "slow / re-checking", RED: "DOWN", GREY: "can't tell" };
const ST_TONE = { GREEN: "pos", AMBER: "old", RED: "neg", GREY: "" };
const ST_IMP = { 1: "critical", 2: "important", 3: "good to know" };
const ST_SPEED = [["usemart", "UseMart", "gx-s1"], ["scotthub", "Scott Hub", "gx-s2"], ["hubs", "Hubs page", "gx-s3"]];
function stData() {
  const s = dk().sites;
  if (!s || typeof s !== "object" || !Array.isArray(s.groups)) return null;
  const groups = s.groups.filter(g => g && typeof g === "object" && Array.isArray(g.boxes))
    .map(g => ({ ...g, boxes: g.boxes.filter(b => b && typeof b === "object" && DC_STATES.includes(b.s)) })).filter(g => g.boxes.length);
  if (!groups.length) return null;
  const all = groups.flatMap(g => g.boxes);
  const t = Date.parse(s.at), age = isNaN(t) ? null : Math.round((Date.now() - t) / 60000);
  return { ...s, groups, all, age, stale: age != null && age > (Number(s.every_min) || 30) * 2.5 };
}
const stUp = b => b.u == null || b.u === "" ? "" : `${Math.round(Number(b.u) * 10) / 10}% up 24h`;
// problems over the last 24 h: a green line when every check passed, amber + red bars for slow and down (scaled to at least 3)
function gxProblems(g, w, h) {
  const n = Math.min(arr(g && g.t).length, arr(g && g.warn).length, arr(g && g.down).length); if (!n) return "";
  const warn = g.warn.slice(-n).map(x => Number(x) || 0), down = g.down.slice(-n).map(x => Number(x) || 0);
  const max = Math.max(3, ...warn.map((x, i) => x + down[i])), base = h - 4, room = h - 8, bw = (w - 4) / n;
  let s = `<line x1="2" y1="${base + 2}" x2="${w - 2}" y2="${base + 2}" stroke="#16a34a" stroke-width="3" stroke-linecap="round" vector-effect="non-scaling-stroke"/>`;
  for (let i = 0; i < n; i++) {
    const x = (2 + i * bw + bw * 0.18).toFixed(1), bwi = Math.max(1, bw * 0.64).toFixed(1), dh = down[i] / max * room, wh = warn[i] / max * room;
    if (dh) s += `<rect x="${x}" y="${(base - dh).toFixed(1)}" width="${bwi}" height="${dh.toFixed(1)}" rx="1" fill="#dc2626"/>`;
    if (wh) s += `<rect x="${x}" y="${(base - dh - wh).toFixed(1)}" width="${bwi}" height="${wh.toFixed(1)}" rx="1" fill="#f59e0b"/>`;
  }
  return `<svg class="gx-svg" viewBox="0 0 ${w} ${h}" preserveAspectRatio="none" aria-hidden="true">${s}</svg>`;
}
// page speed: one line per site (ms), all on the same scale
function gxSpeed(g, w, h) {
  const sp = obj(g && g.speed_ms), series = ST_SPEED.map(([k, , c]) => [arr(sp[k]).map(v => (v == null || v === "" ? null : Number(v))), c]).filter(([v]) => v.some(x => x != null));
  if (!series.length) return "";
  const max = Math.max(100, ...series.flatMap(([v]) => v.filter(x => x != null)));
  const lines = series.map(([v, c]) => {
    const step = v.length > 1 ? (w - 4) / (v.length - 1) : 0;
    const pts = v.map((x, i) => x == null ? null : `${(2 + i * step).toFixed(1)},${(h - 3 - (x / max) * (h - 6)).toFixed(1)}`).filter(Boolean).join(" ");
    return `<polyline class="${c}" points="${pts}" fill="none" stroke="currentColor" stroke-width="2" stroke-linejoin="round" stroke-linecap="round" vector-effect="non-scaling-stroke"/>`;
  }).join("");
  return `<svg class="gx-svg" viewBox="0 0 ${w} ${h}" preserveAspectRatio="none" aria-hidden="true">${lines}</svg>`;
}
const gxLast = v => { const a = arr(v).filter(x => x != null && x !== ""); return a.length ? Number(a[a.length - 1]) : null; };
function gxSpeedKey(g) {
  const sp = obj(g && g.speed_ms);
  return ST_SPEED.map(([k, label, c]) => { const l = gxLast(sp[k]); return l == null ? "" : `<i class="${c}">●</i> ${esc(label)} ${esc(Math.round(l))} ms`; }).filter(Boolean).join(" · ");
}
// today's visitors per site, as short bars (from the v41 traffic numbers)
function gxBySite(t, max = 5) {
  const rows = arr(t && t.sites).map(s => [trSiteName(s.site), Number(obj(s.today).uniques) || 0]).filter(([, n]) => n > 0).sort((a, z) => z[1] - a[1]).slice(0, max);
  if (!rows.length) return "";
  const top = Math.max(...rows.map(r => r[1]));
  return rows.map(([n, v]) => `<div class="gx-bar"><span>${esc(n)}</span><i style="width:${Math.max(4, Math.round(v / top * 100))}%"></i><b>${esc(v)}</b></div>`).join("");
}
function renderGraphs() {
  const el = $("#gxBand"); if (!el) return;
  try {
    const S = stData(), G = S ? obj(S.graphs) : null, T = trData();
    const cards = [];
    if (S) {
      const total = S.all.length, up = S.all.filter(b => b.s === "GREEN").length;
      const bad = S.all.filter(b => b.s === "RED"), slow = S.all.filter(b => b.s === "AMBER");
      cards.push(`<div class="gx-c gx-wide" data-open="sites" role="button" tabindex="0"><div class="gx-h"><b>Sites up</b><span class="${bad.length ? "neg" : slow.length ? "old" : "pos"}">${esc(up)} of ${esc(total)}</span></div>` +
        (G && G.t ? gxProblems(G, 300, 46) : "") +
        `<small>${bad.length ? "⚠ down: " + bad.map(b => esc(b.n)).join(", ") + " · " : ""}${slow.length ? esc(slow.length) + " slow or checking · " : ""}${G && arr(G.t).length ? "last 24 h" : "graph starts with the next checks"}${S.stale ? ` · ${esc(S.age)} min old` : ""}</small></div>`);
      if (G && G.speed_ms) {
        const sv = gxSpeed(G, 150, 46);
        if (sv) cards.push(`<div class="gx-c" data-open="sites" role="button" tabindex="0"><div class="gx-h"><b>Page speed</b><span>24 h</span></div>${sv}<small class="gx-key">${gxSpeedKey(G)}</small></div>`);
      }
    }
    const bs = gxBySite(T);
    if (bs) cards.push(`<div class="gx-c" data-open="traffic" role="button" tabindex="0"><div class="gx-h"><b>Visitors today</b><span>by site</span></div>${bs}</div>`);
    el.innerHTML = cards.length ? `<div class="gx-grid">${cards.join("")}</div>` : "";
  } catch (e) { el.innerHTML = `<p class="dc-note">Graphs hit a snag: ${esc(e.message || e)}</p>`; }
}
function stBox(b) {
  return `<div class="st-b dc-${b.s.toLowerCase()}" data-open="sites" role="button" tabindex="0" title="${esc((b.n || b.k) + " - " + (ST_WORD[b.s] || "") + (b.l ? " - " + b.l : ""))}">` +
    `<b>${b.i === 1 ? "★ " : ""}${esc(b.n || b.k)}</b>${b.i === 3 ? "" : `<small>${esc(b.l || ST_WORD[b.s] || "")}</small>`}` +
    (b.i === 1 && stUp(b) ? `<small class="st-u">${esc(stUp(b))}</small>` : "") + `</div>`;
}
function renderSites() {
  const el = $("#stBand"); if (!el) return;
  try {
    const S = stData();
    if (!S) { el.innerHTML = dk().sites ? `<div class="dc-head"><b>Sites &amp; services</b><span>--</span></div><p class="dc-note">No boxes in Desktop's site checks yet.</p>` : ""; return; }
    const up = S.all.filter(b => b.s === "GREEN").length, t = hm12(S.at);
    const trouble = S.all.filter(b => b.s === "RED" || b.s === "AMBER");
    let h = `<div class="dc-head" data-open="sites" role="button" tabindex="0"><b>Sites &amp; services</b><span>${esc(up)} of ${esc(S.all.length)} up${t ? " · " + esc(t) : ""} ›</span></div>`;
    if (S.stale) h += `<p class="dc-note st-stale">Last checked ${esc(S.age)} min ago - the PC that runs the checks may be off, so these colours are from then.</p>`;
    if (trouble.length) h += `<p class="st-trouble">${trouble.map(b => `<span class="${b.s === "RED" ? "neg" : "old"}">${b.s === "RED" ? "✗" : "!"} ${esc(b.n)}${b.l ? ": " + esc(b.l) : ""}</span>`).join("")}</p>`;
    h += S.groups.map(g => {
      const gu = g.boxes.filter(b => b.s === "GREEN").length;
      const tiers = [1, 2, 3].map(i => g.boxes.filter(b => (Number(b.i) || 3) === i)).map((bx, n) => bx.length ? `<div class="st-grid st-c${n + 1}">${bx.map(stBox).join("")}</div>` : "").join("");
      return `<div class="st-g"><div class="st-gt"><b>${esc(g.title || g.key)}</b><span class="${gu === g.boxes.length ? "pos" : "old"}">${esc(gu)} of ${esc(g.boxes.length)} up</span></div>${tiers}</div>`;
    }).join("");
    h += `<p class="dc-note st-legend">★ big = critical · medium = important · small = good to know. Green up · amber slow, re-checking or the company reports trouble · red down · grey can't tell.</p>`;
    el.innerHTML = h;
  } catch (e) { el.innerHTML = `<p class="dc-note">Sites hit a snag: ${esc(e.message || e)}</p>`; }
}
function stSheet() {
  const S = stData();
  if (!S) return `<p class="note">No site checks from Desktop yet.</p>`;
  const G = obj(S.graphs);
  let h = sec("Last 24 hours");
  if (arr(G.t).length) {
    h += `<div class="gx-big"><small>Problems per check (amber slow · red down; a flat green line = all up)</small>${gxProblems(G, 300, 70)}</div>`;
    const sv = gxSpeed(G, 300, 70);
    if (sv) h += `<div class="gx-big"><small>Page speed (time to answer)</small>${sv}<small class="gx-key">${gxSpeedKey(G)}</small></div>`;
    h += `<p class="note">${esc(arr(G.t)[0] ? hm12(arr(G.t)[0]) : "")} to ${esc(hm12(arr(G.t)[arr(G.t).length - 1]))} · ${esc(arr(G.t).length)} checks.</p>`;
  } else h += `<p class="note">The graphs fill in as the checks run (every ${esc(S.every_min || 30)} minutes).</p>`;
  h += S.groups.map(g => sec(g.title || g.key) + g.boxes.map(b => row((b.i === 1 ? "★ " : "") + (b.n || b.k), ST_WORD[b.s] || b.s,
    [b.l, stUp(b), ST_IMP[b.i]].filter(Boolean).join(" · "), ST_TONE[b.s])).join("")).join("");
  h += `<p class="note">Desktop checks every ${esc(S.every_min || 30)} minutes and decides each colour; Scott Hub only shows it. Checked ${esc(hm12(S.at) || "?")}${S.stale ? " (" + esc(S.age) + " min ago)" : ""}.</p>`;
  return h;
}

function render() {
  if (window.MarvelBar) MarvelBar.slot();     // v51
  paintFresh();
  renderTraffic();     // v41 - independent of the relay, so it shows even before Desktop's data loads
  renderGraphs();      // v42 - top graphs (sites up, page speed, visitors by site)
  renderTlHero();
  if (!DATA) { $("#needs").innerHTML = `<li class="bad">Can't load yet${LAST_ERR ? `<small>${esc(LAST_ERR)}</small>` : ""}</li>`; return; }
  $("#apBubble").classList.toggle("hidden", !ap().enabled);
  $("#umBubble").classList.toggle("hidden", !umHave());
  renderBrief();
  renderOnTime();      // v56
  renderChecks();      // v38
  renderSites();       // v42
  renderScore();       // v40
  renderNeeds();
  renderGlance();
  renderTiles();
  orderBubbles();
  const open = $("#sheet:not(.hidden)") && $("#sheet").dataset.key;
  if (open) openSheet(open);
}

// ── v21 UPDATE READY ──
// The worker fetches new files when the app is OPENED, but a phone resumes an app left open on its old code. version.json says
// what's published; a mismatch shows the button at the top of the front screen, in both looks.
const VERSION = "60";   // v60 12/27: Grants page, tile and button from Desktop's daily grant search (Scott 12/27: "we also need to contantly search grants update hub and submit for our company")   // v59 12/27: Ads posted today, per site, with each site's daily cap (Scott 12/27: "scott hub should show total ads perday per site completed")   // v58 12/26: the Marvel Corp update shield on the Update bar (Scott 12/26: "this is for any app when we update app")   // v57 12/26: Bright or dark on the Weather sheet (Scott 12/25 "All apps must have light and dark mode ability")   // v56 12/25: % of the checks done on time at the top (Scott via Desktop: "top of scott hub at x percent of our check are completed on time")   // v55 12/22: Legacy, Tool, Savings, Emergency and Repair Hub (apps #16-20) under Apps and on the list of our apps to send, + the 🖨️ Digital products page (Scott via Desktop: "add trackers to scott hub")   // v54 12/22: Grant Hub (app #15) under Apps and on the list of our apps to send; v53 12/21: Senior Hub (app #14) under Apps and on the list of our apps to send; v52 12/16: the green Update button at the very top, What's New once, version + Check for updates at the bottom, Collection Hub / CMMG / Photo Hub under Apps   // v51 12/13: the Marvel Bar at the top, hints as you type (marvelbar.js + scottbar.js; Scott "it gave me hints i like that all our aps should do that")   // v50 12/13: App report - every app on one page (Scott: "i also would like scott hub to continue to evolve like the following")   // v49 11/28: my items on every site + sold, under UseMart item views (Scott to the UseMart session: "also total items on all site will need to be on scott hub")   // v48 left this at 47   // v46 11/25: a tile with a problem opens What's wrong first - one row per problem, tap one to go fix or see it (Scott "you should be able to click that and go to where you can fix or see issue")   // v45 11/24 (was "45"): v45 11/24: a mic at the right end of every typing box (/dayhub/voicefill.js; Scott "all aps must have microphone to right on any box") + "Send an app to someone" under the Apps list, Whop links (/dayhub/appsend.js; Scott "forward app install to anyone but sending them to app on whop")   // v44 11/24: UseMart item views at the top (that commit also fixed v43, which left this at 42)   // v42 11/22: Sites & services boxes by group + importance, and top graphs (sites up, page speed, visitors by site) (Scott via Desktop: "Yes, build it i want a few more graphs at top and the square devided by improtance nd group they blong in")   // v41 11/21: traffic graph at the top + Traffic sheet (Scott "like that lil graph to be at top", "by place")   // v40 11/21: "This week" scoreboard band - one number per team (Scott "yes sir lets take what makes sense")   // v39 11/20: eBay + other sites' sales, offers and buyer questions on Email (Scott "let me know on questions and sales")   // v38 11/20: Daily checks panel (Scott via Desktop: "Yes, build it")   // v37 11/20: eBay tile + sheet (Scott "also an ebay info box to my scott hub")   // v36 11/20: Family Hub $25/yr after 30 free days (Scott "Yes, fix all 3")   // v35 11/18: Job Hub $4.99/mo after 30 free days (Scott "4.99 month")   // v34 11/17: Job Hub in the Apps square (Scott via Desktop: "Yes, add it")
async function checkUpdate() {
  try {
    const r = await fetch("version.json?x=" + Date.now(), { cache: "no-store" });
    if (!r.ok) return;
    const j = await r.json();
    UPD_NEW = Number(j.version) > Number(VERSION); if (!UPDATING) paintUpd(); return true;
  } catch (e) { /* offline: the next check tries again */ }
}
// v52: the same bar as in the Hubs (words, look, the very top of the screen, the page moves down by as much).
let UPD_NEW = false;
const WHATS_NEW = "New Grants page: the grants Claude finds every day, what closes soon and what needs you.";   // shown once after an update
// v58 (Scott 12/26: "this is for any app when we update app"): his animated Marvel Corp update shield on Update ready and Updating; the still
// picture when the phone asks for less motion. Pictures: img/ (originals: C:/MarvelApps/docs/app_standard/assets). Weak signal keeps its own sign.
const UPD_BADGE = `<picture class="upd-badge" aria-hidden="true"><source srcset="img/marvel_update_still.webp" media="(prefers-reduced-motion: reduce)"><img src="img/marvel_update.webp" alt="" width="40" height="40" decoding="async"></picture>`;
function paintUpd(icon = "badge", line = "Update ready", small = "Takes a few seconds", go = "Update now") {
  const b = $("#updBar"); b.classList.toggle("hidden", !UPD_NEW); document.body.classList.toggle("upd-on", UPD_NEW); if (!UPD_NEW) return;
  if (document.body.firstElementChild !== b) document.body.prepend(b);      // above the hints bar and everything else
  b.innerHTML = `<span class="upd-in">${icon === "badge" ? UPD_BADGE : `<i>${icon}</i>`}<span class="upd-t"><b>${line}</b><small>${small}</small></span>${go ? `<em>${go}</em>` : ""}</span>`;
  document.body.style.setProperty("--upd-h", b.offsetHeight + "px");
}
addEventListener("resize", () => { if (UPD_NEW && !UPDATING) paintUpd(); });
function verLine(say) { $("#ver").innerHTML = `Scott Hub version ${VERSION} <button type="button" data-act="updcheck">Check for updates</button>${say ? `<br>${say}` : ""}`; }
async function updCheckNow() {
  verLine("Checking…"); const ok = await checkUpdate();
  if (UPD_NEW) { verLine("Update ready: tap the green button at the top"); scrollTo(0, 0); } else verLine(ok ? "You have the newest Scott Hub" : "No connection: try again in a bit");
}
function whatsNew() {
  const had = store.get("scotthub.seen"); store.set("scotthub.seen", VERSION); if (!had || had === VERSION) return;      // a new phone: nothing to tell
  const d = document.createElement("button"); d.type = "button"; d.className = "upd-new"; d.innerHTML = `<b>✅ Updated to version ${VERSION}</b> ${WHATS_NEW} <u>OK</u>`;
  d.onclick = () => d.remove(); document.querySelector("main").prepend(d);
}
verLine(); whatsNew();
let UPDATING = false;
async function applyUpdate() {
  if (UPDATING) return;
  UPDATING = true; paintUpd("badge", "Updating…", "One moment", "");
  // A reload alone can reuse scripts from the browser's 10-minute cache, and then the button just comes back. Fetch this app's own files fresh first.
  const fresh = [...document.querySelectorAll("script[src], link[rel=stylesheet]")].map(el => el.src || el.href).filter(u => new URL(u).origin === location.origin)
    .map(u => fetch(u, { cache: "reload" }).then(r => r.ok).catch(() => false));
  const got = await Promise.race([Promise.all(fresh).then(l => l.every(Boolean)), new Promise(r => setTimeout(() => r(false), 8000))]);
  if (!got) { UPDATING = false; paintUpd("📶", "Weak signal", "Nothing changed. Try again in a bit", "Try again"); return; }   // half new, half old files could break the app: stay as it is
  location.reload();
}

// ── v19 TILES LOOK (switch: scotthub.look; v21: on unless this phone chose "classic") ──
const K_LOOK = "scotthub.look", K_PLACE = "scotthub.place", K_WX = "scotthub.wx";
// v57 12/26 Scott 12/25 "All apps must have light and dark mode ability" + 12/26 "Yes, both" (follow the phone, with a switch): bright or
// dark. "auto" = match the phone's own dark mode (the default), "sun" = sunrise to sunset (how it was v19-v56), "bright" = always bright,
// "dark" = always dark. The Weather sheet has the four buttons.
const K_SHADE = "scotthub.shade", SHADES = [["auto", "📱", "Match my phone"], ["sun", "☀️🌙", "Sunrise to sunset"], ["bright", "☀️", "Always bright"], ["dark", "🌙", "Always dark"]];
const shadeKey = () => { const k = store.get(K_SHADE) || "auto"; return SHADES.some(x => x[0] === k) ? k : "auto"; };
function shadeDay(ph) {
  const k = shadeKey();
  if (k === "bright") return true;
  if (k === "dark") return false;
  if (k === "auto") { try { return !matchMedia("(prefers-color-scheme: dark)").matches; } catch (e) { return ph.day; } }
  return ph.day;
}
const shadeHtml = () => sec("Bright or dark") + `<div class="cbtns shade">${SHADES.map(([k, ic, t]) => `<button class="cb${k === shadeKey() ? " on" : ""}" data-act="shade" data-shade="${k}" aria-pressed="${k === shadeKey()}">${ic} ${t}</button>`).join("")}</div>`
  + `<p class="note">${tilesOn() ? "For the new look." : "The Classic look is always dark; this is for the new look."}</p>`;
const TL_NEEDS_MAX = 3, WX_EVERY_MS = 30 * 60000, WX_RETRY_MS = 5 * 60000;
const WX_URL = "https://api.open-meteo.com/v1/forecast", GEO_URL = "https://geocoding-api.open-meteo.com/v1/search";
const WX_OLD_MS = 3 * 3600000;       // alerts older than this are never shown as an all-clear
let WX = loadJ(K_WX, null), WX_BUSY = false, WX_AGAIN = false, WX_TRIED = 0, PLACE_EDIT = false, PLACE_MSG = "", PLACE_TYPED = null;
const tilesOn = () => store.get(K_LOOK) !== "classic";

// Weather for a town typed once on this phone (same lookups as Day Hub: a ZIP goes to Zippopotam - exact;
// a name to Open-Meteo's US search). Kept to 2 decimals (about a kilometre) - only ever sent to the weather services.
const ZIP5 = /^\s*(\d{5})(?:-\d{4})?\s*$/;
// "Town, ST": Open-Meteo gives the full state name, so a 2-letter state is matched through this list.
const US_ST = Object.fromEntries(("AL Alabama|AK Alaska|AZ Arizona|AR Arkansas|CA California|CO Colorado|CT Connecticut|DE Delaware|" +
  "DC District of Columbia|FL Florida|GA Georgia|HI Hawaii|ID Idaho|IL Illinois|IN Indiana|IA Iowa|KS Kansas|KY Kentucky|LA Louisiana|" +
  "ME Maine|MD Maryland|MA Massachusetts|MI Michigan|MN Minnesota|MS Mississippi|MO Missouri|MT Montana|NE Nebraska|NV Nevada|" +
  "NH New Hampshire|NJ New Jersey|NM New Mexico|NY New York|NC North Carolina|ND North Dakota|OH Ohio|OK Oklahoma|OR Oregon|" +
  "PA Pennsylvania|RI Rhode Island|SC South Carolina|SD South Dakota|TN Tennessee|TX Texas|UT Utah|VT Vermont|VA Virginia|" +
  "WA Washington|WV West Virginia|WI Wisconsin|WY Wyoming").split("|").map(s => [s.slice(0, 2).toLowerCase(), s.slice(3).toLowerCase()]));
async function findPlace(q) {
  const z = ZIP5.exec(q || "");
  if (z) {
    const r = await fetch("https://api.zippopotam.us/us/" + z[1]);
    if (!r.ok) return null;
    const p = arr((await r.json()).places)[0];
    return p ? { lat: Number(p.latitude), lon: Number(p.longitude), label: p["place name"] + ", " + p["state abbreviation"] } : null;
  }
  const name = String(q || "").split(",")[0].trim(), st = (String(q || "").split(",")[1] || "").trim().toLowerCase();
  if (!name) return null;
  const j = await (await fetch(GEO_URL + "?name=" + encodeURIComponent(name) + "&count=10&language=en&countryCode=US")).json();
  const want = US_ST[st] || st, res = arr(j.results).filter(x => x && Number.isFinite(Number(x.latitude)));
  // a state that matches nothing is "not found" (try the ZIP) - never a same-named town somewhere else
  const isSt = a => a === want || (st === "dc" && /^washington,? d\.?c/.test(a));
  const hit = st ? res.find(x => isSt(String(x.admin1 || "").toLowerCase())) : res[0];
  return hit ? { lat: Number(hit.latitude), lon: Number(hit.longitude), label: hit.name + ", " + (hit.admin1 || "US") } : null;
}

async function loadWeather(force) {
  const P = loadJ(K_PLACE, null), now = Date.now();
  if (!P) return;
  if (WX_BUSY) { if (force) WX_AGAIN = true; return; }        // a town saved mid-fetch runs again right after
  const fresh = WX && WX.place === P.label && now - WX.at < (WX.alertsErr ? WX_RETRY_MS : WX_EVERY_MS);
  if (!force && (fresh || now - WX_TRIED < WX_RETRY_MS)) return;
  WX_BUSY = true; WX_TRIED = now;
  const mine = WX && WX.place === P.label ? WX : null;
  let w = null;
  try {
    // unixtime: sunrise / sunset arrive as real instants, so a daylight-saving change can't shift them an hour
    const q = "latitude=" + P.lat + "&longitude=" + P.lon + "&current=temperature_2m,weather_code" +
      "&daily=temperature_2m_max,temperature_2m_min,precipitation_probability_max,sunrise,sunset" +
      "&temperature_unit=fahrenheit&timezone=auto&timeformat=unixtime&forecast_days=2";
    const r = await fetch(WX_URL + "?" + q), j = await r.json(), D = obj(j.daily), C = obj(j.current);
    if (!r.ok || j.error || !isNum(C.temperature_2m)) throw new Error("forecast");   // an error reply never replaces a good forecast
    const ms = s => Number(s) * 1000, hi = arr(D.temperature_2m_max), lo = arr(D.temperature_2m_min);
    w = { at: now, place: P.label, temp: C.temperature_2m, code: C.weather_code, hi: hi[0], lo: lo[0], lo2: lo[1],
      rain: arr(D.precipitation_probability_max)[0],
      sun: arr(D.sunrise).map((s, i) => [ms(s), ms(arr(D.sunset)[i])]).filter(x => x.every(Number.isFinite)),
      alerts: mine ? arr(mine.alerts) : [], alertsAt: mine ? mine.alertsAt : null };       // the last alerts check carries over
    if (isNum(w.hi)) w.hi = Math.max(w.hi, w.temp);        // never a high below now
    if (isNum(w.lo)) w.lo = Math.min(w.lo, w.temp);
  } catch (e) { w = mine ? Object.assign({}, mine) : null; }     // keep the last forecast; try again in 5 min
  if (w) {
    try {       // checked even when the forecast failed. An error reply, a non-US point or a rate limit = "unavailable"
      const ra = await fetch("https://api.weather.gov/alerts/active?point=" + P.lat + "," + P.lon), a = await ra.json();
      if (!ra.ok || !Array.isArray(a.features)) throw new Error("alerts");
      w.alerts = a.features.map(f => obj(f && f.properties)).slice(0, 6)
        .map(p => ({ event: String(p.event || "Weather alert"), headline: String(p.headline || ""), ends: String(p.ends || p.expires || "") }));
      w.alertsAt = now; w.alertsErr = false;
    } catch (e) { w.alertsErr = true; }
    WX = w; store.set(K_WX, JSON.stringify(w));
  }
  WX_BUSY = false;
  render();
  if (WX_AGAIN) { WX_AGAIN = false; loadWeather(true); }
}
const isNum = v => typeof v === "number" && Number.isFinite(v);
const wxMine = () => { const P = loadJ(K_PLACE, null); return !!(P && WX && WX.place === P.label && isNum(WX.temp)); };
// How old the last GOOD alerts check is. Green "No weather alerts" only under 45 min; nothing at all past 3 hours.
const WX_CLEAR_MS = 45 * 60000;
const wxAlertsAge = () => WX && isNum(WX.alertsAt) ? Date.now() - WX.alertsAt : Infinity;
const wxOld = () => wxAlertsAge() > WX_OLD_MS;
// Active NWS alerts for this phone's town (tiles look) from the last good check under 3 hours old - a failed
// re-check keeps showing the last known Warning until its own end time, never hides it.
function wxAlerts() {
  if (!tilesOn() || !wxMine() || wxOld()) return [];
  return arr(WX.alerts).filter(a => a && (!a.ends || !(Date.parse(a.ends) < Date.now())));
}
function wxIcon(code, day) {
  const c = Number(code);
  if (c === 0) return day ? "☀️" : "🌙";
  if (c <= 2) return day ? "🌤️" : "☁️";
  if (c === 3) return "☁️";
  if (c <= 48) return "🌫️";
  if (c <= 67 || (c >= 80 && c <= 82)) return "🌧️";
  if (c <= 77 || c === 85 || c === 86) return "🌨️";
  return "⛈️";
}

// Bright from sunrise to sunset (the forecast's own times); 7 AM - 6 PM by the clock until a town is set.
function dayPhase() {
  const now = Date.now(), p = WX ? arr(WX.sun).find(x => Array.isArray(x) && now < x[1]) : null;
  if (p) return now >= p[0] ? { day: true, next: p[1] } : { day: false, next: p[0] };
  const hr = Number(new Date().toLocaleString("en-US", { timeZone: TZ, hour: "numeric", hour12: false }));
  return { day: hr >= 7 && hr < 18, next: null };
}
function applyLook() {
  const on = tilesOn(), ph = dayPhase(), b = document.body, day = shadeDay(ph);       // v57: the Bright or dark pick
  b.classList.toggle("tl", on); b.classList.toggle("tl-day", on && day); b.classList.toggle("tl-night", on && !day);
  document.documentElement.style.colorScheme = on && day ? "light" : "dark";
  const m = document.querySelector('meta[name="theme-color"]');
  if (m) m.setAttribute("content", on && day ? "#1d4ed8" : "#0b1020");
  return ph;
}
try { matchMedia("(prefers-color-scheme: dark)").addEventListener("change", () => { if (shadeKey() === "auto") applyLook(); }); } catch (e) { /* old browser */ }

// The overnight low after sunset (tomorrow's minimum), the day's low before it - never above the temperature now.
function wxLow() {
  const s = arr(WX.sun)[0], tonight = Array.isArray(s) && Date.now() > s[1] && isNum(WX.lo2);
  return tonight ? Math.min(Number(WX.lo2), WX.temp) : Number(WX.lo);
}
// The alerts line under the weather: red / amber pill for an alert, amber when it can't be trusted, green only when checked and clear.
function wxAlertLine(P) {
  const wa = wxAlerts(), red = wa.some(x => /warning/i.test(x.event)), go = `data-open="weather" role="button" tabindex="0"`;
  const age = wxAlertsAge(), checked = isFinite(age) ? "checked " + ago(age / 60000) : "not checked yet";
  if (wa.length) return `<div class="tl-al ${red ? "bad" : "warn"}" ${go}>⚠️ ${esc(wa.map(x => x.event).join(" · "))}` +
    `${age > WX_CLEAR_MS || WX.alertsErr ? " · " + esc(checked) : ""}</div>`;
  if (WX.alertsErr) return `<div class="tl-al warn" ${go}>Weather alerts unavailable - retrying${isFinite(age) ? " · last " + esc(checked) : ""}</div>`;
  if (age > WX_CLEAR_MS) return `<div class="tl-al warn" ${go}>Weather alerts ${esc(checked)}</div>`;
  return `<div class="tl-al"><span class="dotg"></span>No weather alerts · ${esc(P.label)}</div>`;
}
function renderTlHero() {
  const ph = applyLook(), el = $("#tlHero"), ae = document.activeElement;
  if (!el || !tilesOn() || (ae && ae.tagName === "INPUT" && el.contains(ae))) return;     // never wipe a town being typed
  try {
    const now = new Date(), P = loadJ(K_PLACE, null);
    const [hm, ap] = now.toLocaleTimeString("en-US", { timeZone: TZ, hour: "numeric", minute: "2-digit" }).split(/\s+/);
    const badge = ph.next ? (ph.day ? "🌙 Dark at " : "☀️ Bright at ") + t12(new Date(ph.next).toISOString()) : "";
    let wx;
    if (PLACE_EDIT || !P) wx = `<form class="tl-place" data-placeform><input name="q" autocomplete="off" placeholder="Town, ST or ZIP for weather" ` +
      `value="${esc(PLACE_TYPED != null ? PLACE_TYPED : P ? P.label : "")}"><button type="submit">Save</button>` +
      (P ? `<button type="button" class="tl-cancel" data-act="place-cancel">Cancel</button>` : "") + `</form>` +
      (PLACE_MSG ? `<div class="tl-al">${esc(PLACE_MSG)}</div>` : "");
    else if (wxMine()) {
      const rain = Math.round(Number(WX.rain)), hi = Math.round(Number(WX.hi)), lo = Math.round(wxLow());
      wx = `<div class="tl-wx" data-open="weather" role="button" tabindex="0">${wxIcon(WX.code, ph.day)} ${Math.round(WX.temp)}° now` +
        `${ph.day ? (Number.isFinite(hi) ? " · High " + hi + "°" : "") : (Number.isFinite(lo) ? " · Low " + lo + "°" : "")}${rain >= 30 ? " · 💧 " + rain + "%" : ""}</div>` + wxAlertLine(P);
    } else wx = `<div class="tl-wx" data-open="weather" role="button" tabindex="0">Weather for ${esc(P.label)}…</div>`;
    const f = $("#fresh");
    el.innerHTML = (badge ? `<span class="tl-badge">${esc(badge)}</span>` : "") +
      `<div class="tl-hello">${esc($("#hello").textContent)}</div><div class="tl-clock">${esc(hm)}<small>${esc(ap || "")}</small></div>` +
      `<div class="tl-date">${esc($("#date").textContent)}</div>${wx}<div class="${esc(f.className)}">${esc(f.textContent)}</div>`;
  } catch (e) { el.innerHTML = `<div class="tl-al warn">Clock tile hit a snag: ${esc(e.message || e)}</div>`; }
}

// ── v20 games + birthdays ──
// Today's card (bets.slate: each board pick with its game's start and result), one entry per game. A game that started
// under LIVE_H hours ago with a pick still open is live; older and still open = waiting on a grade. NOTE: the slate is
// every board's picks (FIRE 10, top 10s, props...), not the official record - so no day W-L is ever totaled from it
// here; the Today tile's record (page_stats_tracker) is the one record.
const LIVE_H = 5;
const SPORT_CAL = /razorback|football|baseball|basketball|hockey|soccer|\bnfl\b|\bnba\b|\bnhl\b|\bmlb\b|ncaa/i;   // his teams' calendars
const RES_W = /^(WIN|WON|W)$/i, RES_L = /^(LOSS|LOST|L)$/i, RES_DONE = /^(WIN|WON|W|LOSS|LOST|L|PUSH|P|VOID|CANCELL?ED|NO ACTION)$/i;
// sport + both teams in any order ("A @ B" = "B vs A") - two pages may write the same game either way
const gameKey = (sport, game) => String(sport || "").toLowerCase() + "|" +
  String(game || "").toLowerCase().split(/\s+(?:@|vs\.?|v\.?|at)\s+/).map(s => s.replace(/[^\p{L}\p{N}]+/gu, " ").trim()).sort().join("|");
function gamesToday() {
  const out = [], now = Date.now();
  // one game = same matchup within 3 hours (two pages can stamp the same game minutes apart; a doubleheader stays two)
  arr((mh().bets || {}).slate).filter(x => x && typeof x === "object" && x.start && x.game && Number.isFinite(new Date(x.start).getTime()))
    .sort((a, z) => new Date(a.start) - new Date(z.start)).forEach(x => {
      const t = new Date(x.start).getTime(), key = gameKey(x.sport, x.game);
      let g = out.find(o => o.key === key && t - o.t < 3 * 3600000);
      if (!g) out.push(g = { t, key, start: x.start, game: String(x.game), sport: String(x.sport || ""), bets: [] });
      g.bets.push(x);
    });
  return out.map(x => {
    const r = b => String(b.result || "").trim();
    const open = x.bets.filter(b => !RES_DONE.test(r(b))).length, w = x.bets.filter(b => RES_W.test(r(b))).length, l = x.bets.filter(b => RES_L.test(r(b))).length;
    return Object.assign(x, { open, w, l, state: x.t > now ? "next" : !open ? "done" : now - x.t < LIVE_H * 3600000 ? "live" : "wait" });
  });
}
// A start time, with its day in front when it isn't today (last night's late game, tomorrow's early one).
const gameWhen = x => { const d = new Date(x.start).toLocaleDateString("en-CA", { timeZone: TZ });
  return (d === todayCT() ? "" : new Date(x.start).toLocaleDateString("en-US", { timeZone: TZ, weekday: "short" }) + " ") + t12(x.start); };
// Birthdays / anniversaries: calendar events in the relay's 7 days titled with one of these, plus (relay v7) the next
// 12 months from Google Contacts' Birthdays calendar and his own yearly birthday events (calendar.birthdays). Deduped.
const DATE_RE = /birthday|\bb-?day\b|🎂|anniversary/iu;
function dateEvents() {
  const t = todayCT(), seen = new Set(), out = [];
  const week = calEvents().filter(e => e && DATE_RE.test(String(e.title || "")));
  const year = arr(CAL && CAL.birthdays).filter(b => b && isYmd(b.day)).map(b => ({ title: String(b.title || ""), start: b.day, allDay: true, cal: "Birthdays" }));
  week.concat(year).forEach(e => {
    const k = String(e.title).toLowerCase() + "|" + evDay(e);
    if (evDay(e) >= t && !seen.has(k)) { seen.add(k); out.push(e); }
  });
  return out.sort((a, z) => evDay(a).localeCompare(evDay(z)));
}
// "🎂 Mom's birthday" / "Birthday: Sarah" / "Happy Birthday, Mom!" -> the name; anniversaries keep their title.
const dateWho = e => String(e.title || "").replace(/[🎂🎉🎈️]/gu, "").replace(/['’]s\s+(birthday|b-?day)\b/gi, "")
  .replace(/\b(happy\s+)?(birthday|b-?day)\b/gi, "").replace(/\s{2,}/g, " ").replace(/^[\s\-–—:,|·!]+|[\s\-–—:,|·!]+$/g, "").trim() || String(e.title || "");
const dateIn = e => Math.round((new Date(evDay(e) + "T12:00:00") - new Date(todayCT() + "T12:00:00")) / 86400000);
const dateDay = e => { const n = dateIn(e); return n === 0 ? "Today" : n === 1 ? "Tomorrow" : dayName(evDay(e)); };

// One tile per area: its key number, a pill (green / red / amber) and one line under it. Tapping opens the area's
// sheet. The first six stay put (the daily core); the rest follow what he opens most, as the bubbles do (v17).
function tileList() {
  const m = mh(), d = dk(), b = m.bets || {}, td = b.today || {}, wk = b.week || {}, t5 = b.top5 || {}, h = m.health || {}, T = [];
  const add = (open, icon, title, value, unit, chip, tone, sub, alarm) => T.push({ open, icon, title, value, unit, chip, tone, sub, alarm });
  const pill = n => n == null ? "" : sign(n);
  add("bets", "🎯", "Today", td.record || "-", "", td.units != null ? units(td.units) : "", pill(td.units), td.pending ? td.pending + " still pending" : "nothing pending");
  // v20 Games: next start, live count, picks riding - never a second day record (that is the Today tile's job)
  const G = gamesToday(), nxt = G.filter(x => x.state === "next"), live = G.filter(x => x.state === "live"), wait = G.filter(x => x.state === "wait");
  const riding = G.reduce((s, x) => s + x.open, 0), picks = n => n + " pick" + (n === 1 ? "" : "s");
  if (!G.length) add("games", "🏟️", "Games today", "None", "", "", "", "no picks on today's card yet");
  // v47 (Scott 11/25: "make games amber whenever any waiting"): a game waiting on a grade turns the tile amber even while others are next or live
  else if (nxt.length) add("games", "🏟️", "Games today", gameWhen(nxt[0]), "next", live.length ? live.length + " LIVE" : wait.length ? wait.length + " TO GRADE" : "", "",
                           nxt[0].sport + " · " + nxt[0].game + " · " + picks(riding) + " riding" + (wait.length ? " · " + wait.length + " to grade" : ""), wait.length ? "warn" : "");
  else if (live.length) add("games", "🏟️", "Games today", String(live.length), "live", wait.length ? wait.length + " TO GRADE" : "", "", picks(riding) + " riding" + (wait.length ? " · " + wait.length + " to grade" : ""), wait.length ? "warn" : "");
  else if (wait.length) add("games", "🏟️", "Games today", String(wait.length), "to grade", "", "", picks(riding) + " still open", "warn");
  else add("games", "🏟️", "Games today", "Done", "", "", "", "every pick graded");
  if (finHave()) {
    const F = fin(), tp = obj(F.till_payday), n = arr(F.chase).length, short = Number(tp.total) < 0;
    add("money", "💵", "Till payday", money(tp.total), "", tp.total == null ? "" : short ? "SHORT" : "OK", short ? "neg" : "pos",
        (isYmd(F.next_payday) ? "payday " + dayName(F.next_payday) : "") + (n ? " · " + n + " to chase" : ""), short ? "bad" : "");
  } else {
    const due = dueOpen(d.money || {});
    add("money", "💵", "Bills · 7 days", money(due.reduce((s, x) => s + Number(x.amount || 0), 0)), "", "", "", due.length + " still to pay");
  }
  const te = todayEvents(), nx = te.filter(e => !e.allDay)[0];
  if (nx) {
    const mins = Math.round((new Date(nx.start).getTime() - Date.now()) / 60000);
    add("calendar", "📅", "Next up", t12(nx.start), "", mins <= 0 ? "NOW" : mins <= 120 ? "in " + (mins < 60 ? mins + " min" : Math.round(mins / 6) / 10 + " h") : "", mins <= 60 ? "old" : "", nx.title);
  } else add("calendar", "📅", "Next up", "Clear", "", "", "", te.length ? te.length + " all-day item" + (te.length > 1 ? "s" : "") + " today" : "nothing else today");
  // Systems: "All up" only when nothing at all is wrong - red alerts, a bot down, a silent server, the app not
  // running (the same things What needs you flags); a quiet PC is amber, the server's own report when the PC is off.
  const on = serverOn(), pc = h.pc || {}, sv = h.server || {};
  const bots = Object.values(on ? obj(sv13().bots) : obj(sv.bots)), up = bots.filter(x => x === true).length, down = bots.length - up;
  const fails = on ? svAlerts(sv13()).filter(x => x.severity === "FAIL").length : healthAlerts().shown.filter(x => x.severity === "FAIL").length;
  const silent = !on && sv.alive === false, appOff = !on && pc.active === false, n = fails + down + (silent ? 1 : 0) + (appOff ? 1 : 0);
  const probs = [fails ? fails + " red alert" + (fails > 1 ? "s" : "") : "", down ? down + " bot" + (down > 1 ? "s" : "") + " down" : "",
    silent ? "server silent" : "", appOff ? "app not running" : ""].filter(Boolean).join(" · ");
  const mark = v => v === true ? "✓" : v === false ? "✗" : "?";
  const okLine = "PC " + mark(pc.active) + " · server " + (on ? "✓" : mark(sv.alive)) + " · " + up + "/" + bots.length + " bots";
  if (on) add("health", "🩺", "Systems", "PC off", "", n ? "FIX" : "SERVER", n ? "neg" : "old", probs || "server report · " + up + "/" + bots.length + " bots", n ? "bad" : "warn");
  else if (pcStale()) add("health", "🩺", "Systems", "PC quiet", "", "STALE", "old", "last report " + ago(ageMin(m.generated_at)), "warn");
  else add("health", "🩺", "Systems", n ? String(n) : "All up", n ? (n > 1 ? "problems" : "problem") : "", n ? "FIX" : "OK", n ? "neg" : "pos", probs || okLine, n ? "bad" : "");
  { const C = srvChecks(), L = C.list, bad = L.filter(x => x[1] === false), ok = L.filter(x => x[1] === true).length, upBad = L[0][1] === false;      // v32
    add("server", "🖥️", "Server", bad.length ? String(bad.length) : ok === 4 ? "4/4" : "?", bad.length ? (bad.length > 1 ? "problems" : "problem") : ok === 4 ? "checks OK" : "unknown",
        upBad ? "DOWN" : bad.length ? "CHECK" : watchOn() ? "ALERT ON" : "", upBad || bad.length ? "neg" : "pos", bad.map(x => x[0]).join(" · ") || "bots · watcher · drives", upBad ? "bad" : bad.length ? "warn" : ""); }
  const DT = dateEvents(), d0 = DT[0], bday = d0 && dateIn(d0) === 0, dwk = DT.filter(e => dateIn(e) <= 7).length;      // v20
  const far = CAL && Array.isArray(CAL.birthdays);          // relay v7 sends 12 months; an older relay only 7 days
  add("dates", "🎂", "Birthdays", d0 ? dateDay(d0) : "None", "", bday ? "TODAY" : "", bday ? "old" : "",
      CAL && !CAL.ok ? "calendar can't be read" : d0 ? dateWho(d0) + (dateIn(d0) > 1 ? " · in " + dateIn(d0) + " days" : "") + (dwk > 1 ? " · +" + (dwk - 1) + " more this week" : "")
        : CAL && CAL.birthdays_error ? "birthdays can't be read"
        : far && CAL.birthdays_from && CAL.birthdays_from.contacts === false ? "Contacts birthdays not found"
        : far ? "none saved in the next 12 months" : CAL && CAL.more ? "calendar list cut short - may be missing some" : "none in the next 7 days", bday ? "warn" : "");
  const ideaWait = ideasUnsent().length;     // v23
  const ac = typeof aipCounts === "function" ? aipCounts() : null;     // v43: Claude's list on the tile
  add("claude", "🤖", "Claude", ac && ac.any ? String(ac.waiting + ac.working) : pcStale() ? "PC off" : "PC on", ac && ac.any ? "on the list" : "",
      ideaWait ? ideaWait + " TO SEND" : ac && ac.doneToday ? ac.doneToday + " DONE TODAY" : "", ideaWait ? "old" : "",
      ac && ac.any ? (ac.working ? ac.working + " being built · " : "") + ac.waiting + " waiting · " + (pcStale() ? "PC off" : "PC on") : "talk to Claude · save an idea", "");
  const vw = viewData();     // v24: one square per site
  VIEW_SITES.forEach(([s, name, icon]) => {
    const d = vw[s];
    add("views", icon, name, d ? nViews(obj(d.today).views) : "-", d ? "views today" : "", "", "", d ? nViews(obj(d.month).views) + " this month · " + nViews(obj(d.total).views) + " all time" : "no count yet", "");
  });
  if (ap().enabled) {
    const w = apWaiting(), ready = fx().enabled ? fxList().filter(f => f.status === "fix_ready").length : 0;
    add("approvals", "🗳️", "Approvals", String(w.length), "waiting", ready ? ready + " FIX READY" : w.length ? "YOUR CALL" : "", ready ? "pos" : w.length ? "old" : "",
        w.length ? w[0].id + " " + w[0].ask : "nothing waiting", w.length ? "warn" : "");
  }
  if (umHave()) {
    const U = um(), n = Number(U.waiting) || 0, late = Number(U.over_24h) || 0, it = umItems()[0], age = umAge(), old = age != null && age > UM_STALE_MIN;
    const sd = umDown();      // v48: the site itself is down (relay v11) - that outranks everything on this tile
    add("usemart", "🛒", "UseMart", String(n), "waiting", sd ? "SITE DOWN" : late ? late + " OVER 24 H" : old ? "OLD" : "", sd || late ? "neg" : old ? "old" : "",
        sd ? "usemart.net is down" : old ? "last update " + ago(age) : it ? it.name + ": " + it.topic : "all answered", sd || late ? "bad" : n || old ? "warn" : "");
  }
  add("bets", "📆", "Last 7 days", units(wk.units), "", wk.win_pct != null ? wk.win_pct + "%" : "", pill(wk.units), wk.record || "");
  add("bets", "⭐", "Top 5", t5.wins != null ? t5.wins + "-" + t5.losses + "-" + t5.pushes : "-", "", t5.units != null ? units(t5.units) : "", pill(t5.units), t5.since ? "since " + dayName(t5.since) : "");
  const pg = arr(obj(m.pages).pages).filter(p => p && typeof p === "object"), pend = pg.reduce((s, p) => s + (Number(p.pending) || 0), 0);
  const best = pg.filter(p => obj(p.today).record && p.today.record !== "0-0").sort((a, z) => Number(z.today.units || 0) - Number(a.today.units || 0))[0];
  add("pages", "📊", "Pages", String(pend), "pending", "", "", best ? "best today: " + String(best.page || "").replace(/_/g, " ") + " " + best.today.record : pg.length + " pages");
  const em = d.email || {}, dead = arr(em.inboxes).filter(i => i.status && i.status !== "ok").length, mw = mktWaiting(em.market);   // v39
  add("email", "📧", "Email", String(em.important_count ?? "-"), "important", mw ? mw + " BUYER" + (mw > 1 ? "S" : "") + " WAITING" : dead ? dead + " INBOX OFF" : "",
      mw ? "pos" : dead ? "old" : "",
      (em.recruiter_count || 0) + " recruiter" + (em.recruiter_count === 1 ? "" : "s") + " · " + (em.job_alerts || 0) + " job alerts");
  T[T.length - 1].iss = dead > 0;      // v46: an inbox that can't be read opens What's wrong first
  const adRows = [].concat(...arr((d.ads || {}).sections).filter(s => /^ADS/i.test(s.title)).map(s => arr(s.rows))), adBad = adRows.filter(r => r.state === "FAILED").length;
  add("ads", "📣", "Ads", adRows.length ? (adRows.length - adBad) + "/" + adRows.length : "-", "ran", adRows.length ? adBad ? adBad + " FAILED" : "ALL RAN" : "", adBad ? "neg" : "pos", "yesterday's posting");
  T[T.length - 1].iss = adBad > 0;     // v46: failed posts open What's wrong first (the Ads posted tile below never does)
  const adT = obj(obj(m.ad_counts).total), adS = adSitesToday();    // v25; v59: today = every site's posts, not just Metricool's
  const adHas = !!obj(m.ad_counts).total, adOld = adHas && adCountOld();     // no Metricool list: no week / month, no OLD for it
  if (adHas || adS) add("ads", "📊", "Ads posted", String(adS ? adS.n : adT.today || 0), "today", adOld ? "OLD" : "", adOld ? "old" : "",
    [adS ? "on " + adS.sites + " site" + (adS.sites === 1 ? "" : "s") : "", adHas ? (adT.week || 0) + " this week · " + (adT.month || 0) + " this month" : ""].filter(Boolean).join(" · "));
  const bz = d.business || {}, fn = bz.funnel || {}, dc = obj(obj(bz.followers).discord).count, bk = arr(bz.books)[0];
  const sl = salesSince(salesOf("Winible").concat(salesOf("Whop")), 2);      // v31: real sale emails only (not Whop's announcements)
  add("business", "📈", "Business", String(fn.whop_active ?? "-"), "Whop", sl ? sl + " NEW SALE" + (sl > 1 ? "S" : "") : "", sl ? "pos" : "",
      [dc != null ? "Discord " + dc : "", bk && bk.rank ? "book #" + Number(bk.rank).toLocaleString() : ""].filter(Boolean).join(" · "));
  { const dp = d.digital_products;      // v55: digital products - only once Desktop sends them
    if (dp && typeof dp === "object") { const t = obj(dp.totals), c = obj(dp.counts), nu = arr(dp.needs_you).length;
      add("products", "🖨️", "Products", t.month_sales == null ? "--" : String(t.month_sales), "sold this month", nu ? "NEEDS YOU" : Number(c.SELLING) ? "SELLING" : "", nu ? "old" : Number(c.SELLING) ? "pos" : "",
          arr(dp.products).length + " products · " + (Number(c.SELLING) || 0) + " selling · " + (Number(c.MAKING) || 0) + " being made"); } }
  { const G = d.grants;                 // v60: grants - only once Desktop sends them
    if (G && typeof G === "object") { const c = obj(G.counts), nu = arr(G.needs_you).length, soon = arr(G.grants).filter(grSoon).length,
      due = !G.searched_today && G.search_due;
      add("grants", "💰", "Grants", c.open == null ? "--" : String(c.open), "open", nu ? "NEEDS YOU" : soon ? soon + " CLOSING" : due ? "SEARCH DUE" : G.searched_today ? "SEARCHED" : "",
          nu || soon || due ? "old" : G.searched_today ? "pos" : "",
          dpN(c.watch) + " watching · " + dpN(c.submitted) + " sent in · " + dpN(c.won) + " won"); } }
  { const W = salesOf("Winible"), n2 = salesSince(W, 2), last = W.map(r => r.date).filter(isYmd).sort().pop();      // v31
    add("winible", "🎟️", "Winible", String(salesSince(W, 30)), "new in 30 days", n2 ? n2 + " NEW" : "", n2 ? "pos" : "", last ? "last sale " + dayName(last) : "no sales yet"); }
  { const P = salesOf("Whop"), n2 = salesSince(P, 2), rev = obj(obj(d.cmmg).bank).whop_revenue;      // v31
    add("whop", "💜", "Whop", fn.whop_active != null ? String(fn.whop_active) : "-", "active", n2 ? n2 + " NEW" : "", n2 ? "pos" : "",
        [fn.whop_paid != null ? fn.whop_paid + " paid" : "", rev != null ? money(rev) + " this year" : ""].filter(Boolean).join(" · ") || "no Whop numbers yet"); }
  const c = d.cmmg || {};
  add("cmmg", "🏢", "CMMG", c.company ? money(c.scott_share) : "-", "", "", "",       // always here: the sheet also holds the posted record
      c.company ? "your 50%" + (isYmd(c.last_reconciled) ? " · books " + dayName(c.last_reconciled) : "") : "posted record");
  const hl = m.hot_list || {}, first = arr(hl.top)[0];
  add("todo", "✅", "To-do", String(hl.open_total ?? "-"), "open", "", "", first ? String(first.title).replace(/^[^A-Za-z0-9]+/u, "").replace(/\s*\(you.*$/i, "") : "");
  add("apps", "📱", "Apps", String(SH_APPS.length), "phone apps", "", "", "tap one: QR code + the pitch to show someone");      // v33
  { const V = rpView(), y = obj(obj(obj(V.t).totals).yesterday).uniques;      // v50
    add("report", "📊", "App report", V.t ? String(y ?? 0) : "-", V.t ? (y === 1 ? "visitor yesterday" : "visitors yesterday") : "", V.down.length ? V.down.length + " DOWN" : "", V.down.length ? "neg" : "", "growing · money · coming back · broken"); }
  add("ebay", "🏷️", "eBay", EBAY.feedback.toLocaleString(), "feedback", "STORE LIVE", "pos", EBAY.store + " · " + EBAY.price.split(",")[0]);      // v37
  add("hublooks", "✨", "New looks", HUB_LOOKS.filter(h => store.get(h[0] + ".look") === "tiles").length + " of " + HUB_LOOKS.length, "on", "", "", "in my other Hubs");
  { const P = obj(mh().projects), H = obj(P.headline); if (arr(P.groups).length) add("projects", "🚀", "Projects", H.value || "Open", H.unit || "", "", "", H.sub || "Instagram · app testing · apps"); }   // v28
  if (wsHave()) {      // v30
    const W = wsW(), A = wsA(), B = wsB(), wc = obj(W.counts), bc = obj(B.counts), n = Number(A.count) || 0, ex = Number(A.expire_today) || 0;
    add("stand", "🧭", "Where we stand", W.error || wc.RUNNING == null ? "--" : String(wc.RUNNING), W.error || wc.RUNNING == null ? "" : "running",
        A.error ? "" : ex ? ex + " EXPIRE TODAY" : n ? n + " TO APPROVE" : "", ex ? "neg" : n ? "old" : "",
        B.error ? "board --" : "next up " + (bc["NEXT UP"] ?? arr(B.next_up).length) + " · building " + (bc.BUILDING ?? arr(B.building).length));
  }
  return T;
}
const TL_FIXED = 7;      // Today, Games, Till payday, Next up, Systems, Server (v32), Birthdays
function renderTiles() {
  const g = $("#tiles");
  if (!g || !tilesOn()) return;
  try {       // a malformed row shows here; it never stops load() / the refresh behind it
    const u = loadJ(K_USE, {}), all = tileList(), fixed = all.slice(0, TL_FIXED);
    const rest = all.slice(TL_FIXED).map((t, i) => ({ t, i, n: useCount(u, t.open) }));
    if (rest.reduce((s, x) => s + x.n, 0) >= LEARN_AFTER) rest.sort((a, z) => z.n - a.n || a.i - z.i);
    g.innerHTML = fixed.concat(rest.map(x => x.t)).map(t =>
      `<div class="tl-t${t.alarm ? " " + t.alarm : ""}" data-open="${esc(t.open)}"${tileHasIssues(t) ? ' data-issue="1"' : ""} role="button" tabindex="0">` +
      `<div class="tl-k"><span>${t.icon}</span>${esc(t.title)}</div>` +
      `<div class="tl-v">${esc(t.value)}${t.unit ? `<small>${esc(t.unit)}</small>` : ""}</div>` +
      (t.chip ? `<span class="tl-c ${esc(t.tone || "")}">${esc(t.chip)}</span>` : "") +
      (t.sub ? `<div class="tl-s">${esc(t.sub)}</div>` : "") + `</div>`).join("");
  } catch (e) { g.innerHTML = `<div class="tl-t warn">Tiles hit a snag: ${esc(e.message || e)} - Classic still has everything.</div>`; }
}
// v46 ISSUE LIST (Scott 11/25: "you hit a square there is issue on it opens list of the data in issue you should be able to click
// that and go to where you can fix or see issue"). A tile with a problem opens "What's wrong" first: one row per problem, from the
// same data the tile reads. A row opens the sheet that holds it, scrolled to it and lit up (the Fix it card, the Yes / No, the row),
// or UseMart's Reply link, built here from the item's checked id like the UseMart sheet does. "See everything" = the old sheet.
// A tile with nothing wrong opens its sheet exactly as before.
const ISS_NAME = { health: "Systems", server: "Server", money: "Money", games: "Games", approvals: "Approvals", usemart: "UseMart",
  dates: "Birthdays", ads: "Ads", email: "Email" };
// a row: t = what, s = one line under it, c = bad | warn, go = [sheet, section starts with, row holds this text] or href = a link built here
function issueRows(key) {
  const L = [], add = (c, t, s, go, act, href) => L.push({ c, t, s, go, act, href });
  if (!DATA) return L;
  const m = mh(), d = dk();
  if (key === "health") {
    const on = serverOn(), h = m.health || {}, pc = h.pc || {}, sv = h.server || {};
    if (on) add("warn", "PC is off - the server is reporting", "PC quiet since " + (m.generated_at ? t12(m.generated_at) : "?"), ["health", "🖥️ PC off", ""]);
    else if (pcStale()) add("warn", "PC hasn't reported", "last report " + ago(ageMin(m.generated_at)), ["health", "PC", "Snapshot"]);
    const fl = fx().enabled ? fxList().filter(f => !f.status || f.status === "open") : [];
    (on ? svAlerts(sv13()) : healthAlerts().shown).filter(a => a && a.severity === "FAIL").forEach(a => {
      const f = fl.find(x => x.title === a.title);
      if (f) add("bad", a.title, (a.detail ? a.detail + " · " : "") + "Fix it is ready to tap", ["health", "🔧 Fix it", f.id + " · "], "Fix it");
      else add("bad", a.title, a.detail || "red alert", ["health", on ? "Server alerts" : "Alerts", a.title]);
    });
    Object.entries(on ? obj(sv13().bots) : obj(sv.bots)).filter(([, up]) => up !== true).forEach(([k]) =>
      add("bad", "Bot down: " + k, on ? "from the server's own report" : "from the PC's check", ["health", on ? "🖥️ PC off" : "Server", k]));
    if (!on && sv.alive === false) add("bad", "Server not checking in", "heartbeat " + ago(sv.heartbeat_age_min), ["health", "Server", "Server"]);
    if (!on && pc.active === false) add("bad", "MasterHub app not running", "heartbeat " + ago(pc.heartbeat_age_min), ["health", "PC", "MasterHub app"]);
  } else if (key === "server") {
    srvChecks().list.filter(x => x[1] === false).forEach(([n, , dt]) => add(n === "Server up" ? "bad" : "warn", n + ": problem", dt, ["server", "Checks", n]));
  } else if (key === "money") {
    if (!finHave()) return L;
    const F = fin(), tp = obj(F.till_payday);
    if (Number(tp.total) < 0) add("bad", "Short " + money(-Number(tp.total)) + " till payday", isYmd(F.next_payday) ? "payday " + dayName(F.next_payday) : "", ["money", "⏳ Till payday", ""]);
    arr(F.chase).filter(c => c && typeof c === "object" && c.title).forEach(c => add("warn", "Chase: " + c.title, c.detail || "", ["money", "🔎 Things to chase", c.title]));
  } else if (key === "games") {
    gamesToday().filter(x => x.state === "wait").forEach(x => add("warn", x.sport + " · " + x.game, "started " + gameWhen(x) + " · " + x.open + " to grade", ["games", "⏳ Waiting", x.sport + " · " + x.game]));
  } else if (key === "approvals") {
    if (!ap().enabled) return L;
    apWaiting().forEach(q => add("warn", q.id + " · " + q.ask, q.rec ? "Claude says: " + q.rec : "", ["approvals", "Waiting on you", q.id + " · "], "Yes / No"));
  } else if (key === "usemart") {
    if (umDown()) { const W = umWatch();      // v48
      add("bad", "usemart.net is DOWN" + (W.since ? " since " + t12(W.since) : ""), W.why || "", ["server", "Alert if usemart.net goes down", "usemart.net alert"]); }
    if (!umHave()) return L;
    const age = umAge();
    if (age != null && age > UM_STALE_MIN) add("warn", "No word from UseMart in " + ago(age).replace(/ ago$/, ""), "the numbers may be old", ["usemart", "", ""]);
    umItems().slice().sort((a, z) => (z.over_24h ? 1 : 0) - (a.over_24h ? 1 : 0)).forEach(x =>
      add(x.over_24h ? "bad" : "warn", x.name + " · " + x.topic, "waiting " + ago(Number(x.age_min)).replace(/ ago$/, "") + (x.over_24h ? " · over 24 h" : ""), null, "Reply ↗",
          UM_REPLY + encodeURIComponent(String(x.id).toLowerCase())));      // the id passed umItems' plain-id check
  } else if (key === "dates") {
    dateEvents().filter(e => dateIn(e) === 0).forEach(e => add("warn", "Today: " + dateWho(e), e.title, ["dates", "This week", e.title]));
  } else if (key === "ads") {
    arr((d.ads || {}).sections).filter(s => s && /^ADS/i.test(s.title || "")).forEach(s => arr(s.rows).filter(r => r && r.state === "FAILED").forEach(r =>
      add("bad", "Failed: " + r.task, [r.detail, r.fix ? "fix: " + r.fix : ""].filter(Boolean).join(" · ") || s.title, ["ads", s.title, r.task])));
  } else if (key === "email") {
    arr((d.email || {}).inboxes).filter(i => i && i.status && i.status !== "ok").forEach(i =>
      add("warn", "Inbox off: " + i.inbox, (i.error || "can't be read") + " - mail there isn't being checked", ["email", "Inboxes", i.inbox]));
  }
  return L;
}
function tileHasIssues(t) {
  if (!(t.alarm || t.iss) || !ISS_NAME[t.open]) return false;
  try { return issueRows(t.open).length > 0; } catch (e) { return false; }
}
function issueSheet(key, L) {
  let h = `<p class="note">Tap one to fix it or see it.</p>`;
  h += L.map(r => {
    const inner = `<span class="iss-l">${esc(r.t)}${r.s ? `<small>${esc(r.s)}</small>` : ""}</span><span class="iss-go">${esc(r.act || "See ›")}</span>`;
    return r.href ? `<a class="iss-row ${r.c}" href="${esc(r.href)}" target="_blank" rel="noopener">${inner}</a>`
      : `<button class="iss-row ${r.c}" data-issgo="${esc(r.go[0])}" data-isssec="${esc(r.go[1])}" data-issfind="${esc(r.go[2])}">${inner}</button>`;
  }).join("");
  return h + `<button class="pay undo iss-all" data-issall="${esc(key)}">See everything</button>`;
}
// Open a sheet and light up the item: first the matching row after a section header that starts with `sec`, then anywhere.
// No `find` = the section header itself. Nothing found = the sheet opens at its top, nothing lost.
function issueJump(key, sec, find) {
  $("#sheet").dataset.key = key; openSheet(key);
  const body = $("#sheetBody"), sc = body.closest(".sheet-body"), low = s => String(s || "").trim().toLowerCase();
  if (sc) sc.scrollTop = 0;
  const els = [...body.querySelectorAll(".sec, .row, .ap-q")];
  const look = scoped => { let inSec = !scoped;
    for (const el of els) {
      if (el.classList.contains("sec")) { inSec = !scoped || low(el.textContent).startsWith(low(sec)); if (inSec && scoped && !find) return el; continue; }
      if (inSec && find && el.textContent.includes(find)) return el;
    } return null; };
  const el = (sec && look(true)) || (find && look(false));
  if (!el) return;
  el.classList.add("iss-hl");
  if (el.scrollIntoView) el.scrollIntoView({ block: "center" });
}

function setLook(look) {
  store.set(K_LOOK, look);
  learnEvent("view", { key: "look|" + look, open: "look" + look });     // relay v6: open must be a-z only, 12 max
  render();
  if (look === "tiles") loadWeather();
  window.scrollTo(0, 0);
}
async function savePlace(q) {
  PLACE_TYPED = q; PLACE_MSG = "Looking up " + q + "…"; PLACE_EDIT = true; renderTlHero();
  let P = null;
  try { P = await findPlace(q); } catch (e) { /* offline */ }
  if (!P) { PLACE_MSG = "Couldn't find \"" + q + "\" - try a 5-digit ZIP"; renderTlHero(); return; }     // the typed text stays to fix
  store.set(K_PLACE, JSON.stringify({ lat: Math.round(P.lat * 100) / 100, lon: Math.round(P.lon * 100) / 100, label: P.label }));
  PLACE_EDIT = false; PLACE_MSG = ""; PLACE_TYPED = null; WX = null;
  renderTlHero();
  await loadWeather(true);
}

// ── scene: city at night (no files, no network) ───────────────
function paintScene() {
  let b = "";
  const xs = [0, 34, 60, 98, 130, 168, 196, 236, 262, 300, 330, 366];
  xs.forEach((x, i) => {
    const h = 40 + ((i * 37) % 70), w = 30;
    b += `<rect x="${x}" y="${150 - h}" width="${w}" height="${h}" fill="#0b1020" opacity=".9"/>`;
    for (let y = 150 - h + 8; y < 145; y += 12) for (let wx = x + 6; wx < x + w - 4; wx += 9)
      if ((wx * 7 + y * 3 + i) % 5 < 2) b += `<rect x="${wx}" y="${y}" width="4" height="5" fill="#ff8c00" opacity=".55"/>`;
  });
  const stars = Array.from({ length: 24 }, (_, i) => `<circle cx="${(i * 53) % 400}" cy="${(i * 29) % 70 + 5}" r="1" fill="#fff" opacity=".6"/>`).join("");
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 400 150">${stars}<circle cx="372" cy="16" r="9" fill="#f4ecd0" opacity=".8"/>${b}</svg>`;
  $(".scene").style.backgroundImage = `url("data:image/svg+xml,${encodeURIComponent(svg)}")`;
}

// ── wiring ────────────────────────────────────────────────────
document.addEventListener("click", e => {
  const cf = e.target.closest("[data-calf]");
  if (cf) { CAL_FILTER = cf.dataset.calf; openSheet("calendar"); return; }
  if (e.target.closest("[data-calearly]")) { CAL_EARLY = true; openSheet("calendar"); return; }
  const apb = e.target.closest("[data-ap]");
  if (apb) { if (!apb.disabled) sendTap(apb.dataset.ap, apb.dataset.ans); return; }
  const pd = e.target.closest("[data-paid]"), up = e.target.closest("[data-unpaid]");
  if (pd || up) {
    setPaid((pd || up).dataset[pd ? "paid" : "unpaid"], !!pd);
    renderNeeds(); renderGlance(); openSheet("money");
    return;
  }
  const sz = e.target.closest("[data-snooze]"), dn = e.target.closest("[data-done]"), uh = e.target.closest("[data-unhide]");
  if (sz || dn || uh) {     // v17: Not now / Done / Bring back - handled before the card's own tap
    const how = sz ? "snooze" : dn ? "done" : "unhide";
    hideCard((sz || dn || uh).dataset[sz ? "snooze" : dn ? "done" : "unhide"], how);
    renderNeeds();
    return;
  }
  const ig = e.target.closest("[data-issgo]"), ia = e.target.closest("[data-issall]");     // v46 What's wrong rows
  if (ig) { issueJump(ig.dataset.issgo, ig.dataset.isssec, ig.dataset.issfind); return; }
  if (ia) { $("#sheet").dataset.key = ia.dataset.issall; openSheet(ia.dataset.issall); const sc = $("#sheetBody").closest(".sheet-body"); if (sc) sc.scrollTop = 0; return; }
  const o = e.target.closest("[data-open]");
  if (o) {
    if (o.dataset.key) hideCard(o.dataset.key, "open");   // v17: opening a card says it matters
    recordUse(o.dataset.open);
    if (o.dataset.issue && issueRows(o.dataset.open).length) {      // v46: a tile with a problem lists the problems first
      const k = "issue:" + o.dataset.open; $("#sheet").dataset.key = k; openSheet(k);
      const sc = $("#sheetBody").closest(".sheet-body"); if (sc) sc.scrollTop = 0; return;
    }
    $("#sheet").dataset.key = o.dataset.open; openSheet(o.dataset.open); return;
  }
  const a = e.target.closest("[data-act]");
  if (a && a.dataset.act === "close") { $("#sheet").classList.add("hidden"); $("#sheet").dataset.key = ""; }
  if (a && a.dataset.act === "refresh") { $("#fresh").textContent = "refreshing…"; load(); }
  if (a && a.dataset.act === "update") applyUpdate();     // v21
  if (a && a.dataset.act === "updcheck") updCheckNow();   // v52
  if (a && a.dataset.act === "mailact") { mailTap(a.dataset.do, a.dataset.key, a.dataset.undoes); mailRedraw(); }   // v27
  if (a && a.dataset.act === "hublook") {                 // v22
    const k = a.dataset.hub + ".look";
    store.set(k, store.get(k) === "tiles" ? "classic" : "tiles");
    openSheet("hublooks"); renderTiles();
  }
  if (a && a.dataset.act === "needs-more") { NEEDS_ALL = !NEEDS_ALL; renderNeeds(); }
  if (a && (a.dataset.act === "look-tiles" || a.dataset.act === "look-classic")) setLook(a.dataset.act.slice(5));    // v19
  if (a && a.dataset.act === "shade") { store.set(K_SHADE, a.dataset.shade || "auto"); applyLook(); openSheet("weather"); }    // v57 Bright or dark
  if (a && a.dataset.act === "place-edit") { $("#sheet").classList.add("hidden"); $("#sheet").dataset.key = ""; PLACE_EDIT = true; PLACE_MSG = ""; PLACE_TYPED = null; renderTlHero(); }
  if (a && a.dataset.act === "place-cancel") {          // blur first: on iPhone the text box keeps focus and the redraw would wait
    if (document.activeElement) document.activeElement.blur();
    PLACE_EDIT = false; PLACE_MSG = ""; PLACE_TYPED = null; renderTlHero();
  }
  if (e.target.id === "sheet") { $("#sheet").classList.add("hidden"); $("#sheet").dataset.key = ""; }
});
document.addEventListener("keydown", e => {
  if (e.key === "Escape") $("#sheet").classList.add("hidden");
  if (e.key === "Enter" && e.target.dataset && (e.target.dataset.open || e.target.dataset.act)) e.target.click();
});
document.addEventListener("visibilitychange", () => { if (!document.hidden) load(); });
document.addEventListener("input", e => {           // v23: a half-typed idea survives a refresh or a closed app
  if (e.target.closest && e.target.closest("[data-ideaform]")) store.set(K_IDEADRAFT, e.target.value);
});
document.addEventListener("submit", e => {          // v23: the idea box
  const f = e.target.closest("[data-ideaform]");
  if (!f) return;
  e.preventDefault();
  if (saveIdea(f.elements.idea.value)) { openSheet("claude"); renderTiles(); }
});
document.addEventListener("submit", e => {          // v19: the town for weather
  const f = e.target.closest("[data-placeform]");
  if (!f) return;
  e.preventDefault();
  const q = String(f.elements.q.value || "").trim();
  if (document.activeElement) document.activeElement.blur();
  if (q) savePlace(q);
});

const LOOK_Q = new URLSearchParams(location.search).get("look");      // v19: ?look=tiles|classic from a link
if (LOOK_Q === "tiles" || LOOK_Q === "classic") { store.set(K_LOOK, LOOK_Q); history.replaceState(null, "", location.pathname + location.hash); }
takePassFromLink();
window.addEventListener("hashchange", () => { takePassFromLink(); load(); });   // link opened while the app is up
paintScene();
tickClock();
setInterval(tickClock, 20000);
const cached = JSON.parse(store.get(K_LAST) || "null");
if (cached) { DATA = cached.parts; CAL = cached.cal || null; RELAY_TAPS = cached.taps || []; FETCHED_AT = cached.at; render(); }
load();
setInterval(() => { if (!document.hidden) load(); }, REFRESH_MS);
if ("serviceWorker" in navigator) navigator.serviceWorker.register("sw.js").catch(() => {});
