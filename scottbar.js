/* SAVE AS: scottbar.js · LOCATION: C:/MarvelApps/scotthub/scottbar.js
 * v51 SCOTT HUB'S MARVEL BAR (Scott 12/13: "it gave me hints i like that all our aps should do that"): "What would you like to do?" at the top.
 * What it can answer with, from what Scott Hub already holds on this phone (nothing is asked for, nothing is sent):
 *   GO    every square and page here, with today's number beside it ("money", "approvals", "how are the apps doing")
 *   FIND  a bill, who owes you, something to chase, a game, a calendar item, a birthday, an email, a question, a to-do, a page's record, a site
 *   LINK  open any of the apps ("pet hub"), its QR code, how it's doing
 *   ADD   a job for Claude: "tell claude ...", or anything that isn't here. On Claude's list when signed in, else with your ideas.
 * The box itself is marvelbar.js. This file loads last: it reads app.js's and aiprojects.js's own lists, so a page added there shows here
 * once it has a row in SB_GO. test: tests/test_scott_bar.py (also checks that no page is missing from SB_GO).
 */
"use strict";
const sbTry = (f, or) => { try { const r = f(); return r == null ? or : r; } catch (e) { return or; } };
const sbJoin = (...a) => a.filter(Boolean).join(" · ");
const sbId = s => { let h = 5381; for (const c of String(s)) h = (h * 33 ^ c.codePointAt(0)) >>> 0; return h.toString(36); };   // "Last used" keeps this, never the words
const sbOpen = key => () => { const s = $("#sheetBody").closest(".sheet-body"); MarvelBar.tap({ open: key }); if (s) s.scrollTop = 0; };
const sbAct = act => () => MarvelBar.tap({ act });
// Open a page and light up the row that holds these words; one folded away (an inbox, earlier today) is unfolded first
const sbShow = (key, find) => () => {
  if (key === "calendar") { CAL_FILTER = "all"; CAL_EARLY = true; }
  sbOpen(key)(); if (!find) return;
  const el = [...$("#sheetBody").querySelectorAll(".row, .aip-row, .ap-q, .sec")].find(x => x.textContent.includes(find)); if (!el) return;
  const fold = el.closest("details"); if (fold) fold.open = true;
  el.classList.add("iss-hl"); el.scrollIntoView({ block: "center" });
};
// [page, emoji, title, other words for it, show only when, the small line if its square has none]
const SB_GO = [
  ["bets", "🎯", "Bets", "record, today, picks, how am i doing, units, wins, losses, winning, lives, top 5, last 7 days, this week"],
  ["games", "🏟️", "Games today", "games, live games, scores, matchups, to grade, tonight"],
  ["money", "💵", "Money", "bills, cash, bank, banks, payday, till payday, balance, budget, cards, spending, who owes me, owed, chase, what is due"],
  ["calendar", "📅", "Calendar", "schedule, appointments, next up, agenda, events, tomorrow, this week"],
  ["dates", "🎂", "Birthdays & dates", "birthdays, birthday, anniversary, anniversaries, who has a birthday"],
  ["email", "📧", "Email", "mail, inbox, inboxes, recruiters, job offers, messages, buyers, spam"],
  ["approvals", "🗳️", "Approvals", "questions from claude, yes or no, decide, my call, fixes, approve", () => ap().enabled],
  ["claude", "🤖", "Claude", "claudes list, jobs for claude, ideas, idea, ai, talk to claude, being built"],
  ["todo", "✅", "To-do", "todo, hot list, tasks, loose ends, waiting on me"],
  ["health", "🩺", "Systems", "health, is everything running, alerts, red alert, pc, computer, bots, problems, odds credits, masterhub"],
  ["server", "🖥️", "Server", "cmmg server, watcher, drives, is the server up, remote"],
  ["checks", "✅", "Daily checks", "checks, done today, green, boxes"],
  ["sites", "🌐", "Sites & services", "websites, is the site up, uptime, speed, down, cloudflare, backblaze", () => !!stData()],
  ["traffic", "📈", "Traffic", "visitors, live now, places, where are they from, item views, my items, sold", () => !!trData()],
  ["report", "📊", "How the apps are doing", "app report, apps, growing, installs, visitors, making money, is anything broken"],
  ["apps", "📱", "Marvel Corp apps", "apps, phone apps, qr code, qr, show someone, send an app, pitch, app prices"],
  ["views", "👀", "Site views", "page views, visits, how many looks"],
  ["usemart", "🛒", "UseMart support", "usemart, customers, support, reply, waiting on me, site load", () => umHave()],
  ["ebay", "🏷️", "eBay", "ebay store, feedback, selling"],
  ["business", "📈", "Business", "followers, discord, funnel, subscribers, books, sales"],
  ["whop", "💜", "Whop", "subscribers, members, paid, subscription sales"],
  ["products", "🖨️", "Digital products", "printables, planners, digital, etsy, sold this month, products"],   // v56: the v55 page the bar did not know
  ["winible", "🎟️", "Winible", "pick sales, customers"],
  ["cmmg", "🏢", "CMMG", "company, my half, 50%, partner, posted record, company books"],
  ["pages", "📊", "Page status", "pages, page records, pending, fire 10, ice, pro track, prime 4, best page"],
  ["ads", "📣", "Ads & posting", "ads, posts, instagram, facebook, tiktok, failed posts, marketing"],
  ["projects", "🚀", "Projects", "project, app testing, instagram project", () => arr(obj(mh().projects).groups).length > 0],
  ["stand", "🧭", "Where we stand", "programs, businesses, desktop approvals, board, next up, running", () => wsHave()],
  ["weather", "🌤️", "Weather", "temperature, rain, forecast, storm, hot, cold", () => tilesOn() && !!loadJ(K_PLACE, null)],
  ["hublooks", "✨", "New looks", "look, hub looks, switch looks"],
];
const SB_SUB = { weather: "The week ahead", sites: "Every site, and what's slow", traffic: "Who's on the sites right now", checks: "What ran today", views: "Views on each site" };
const sbScroll = sel => () => { $("#sheet").classList.add("hidden"); $("#sheet").dataset.key = ""; const el = $(sel); if (el) window.scrollTo({ top: Math.max(0, el.getBoundingClientRect().top + window.scrollY - 64), behavior: "smooth" }); };
function sbGo() {
  const now = {}; sbTry(tileList, []).forEach(t => { if (!now[t.open] && t.value !== "-") now[t.open] = t; });      // today's number, the same one its square shows
  const line = k => { const t = now[k]; return t && k !== "views" ? sbJoin([t.title, t.value, t.unit].filter(Boolean).join(" "), t.chip) : ""; };
  const L = SB_GO.filter(g => !g[4] || sbTry(g[4], false)).map(([k, ic, t, y]) => ({ id: k, ic, t, y, sub: line(k) || SB_SUB[k] || "", run: sbOpen(k) }));
  L.push({ id: "needs", ic: "🔔", t: "What needs you", y: "what needs me, needs me, urgent, important, anything wrong, what now", sub: sbTry(() => { const n = needs().filter(x => x.open && !cardState(x)).length; return n ? n + (n === 1 ? " thing" : " things") : "All quiet"; }, ""), run: () => { NEEDS_ALL = true; renderNeeds(); sbScroll("#needs")(); } });
  L.push({ id: "refresh", ic: "🔄", t: "Refresh", y: "reload, update the numbers, get the latest", sub: sbTry(() => "Last update " + ago(ageMin(FETCHED_AT)), ""), run: sbAct("refresh") });
  L.push({ id: "shade", ic: "🌓", t: "Bright or dark", y: "dark mode, light mode, night mode, too bright, too dark, theme", sub: "Match my phone, sunrise to sunset, always bright or always dark", run: sbOpen("weather") });   // v57
  if (tilesOn()) L.push({ id: "town", ic: "📍", t: sbTry(() => loadJ(K_PLACE, null), null) ? "Change my town" : "Set my town", y: "weather town, zip, location, city", sub: "For the weather", run: () => { sbAct("place-edit")(); sbScroll("#tlHero")(); } });
  L.push(tilesOn() ? { id: "look", ic: "🎨", t: "Classic look", y: "old look, switch look, change the look, theme", run: sbAct("look-classic") } : { id: "look", ic: "🎨", t: "New look", y: "tiles, squares, switch look, change the look, theme", run: sbAct("look-tiles") });
  return L;
}
function sbFind() {
  const out = [], t = todayCT(), day = s => { const d = String(s || "").slice(0, 10); return !isYmd(d) ? "" : d === t ? "today" : d === addDays(t, 1) ? "tomorrow" : dayName(d); };
  const put = (g, ic, title, sub, key, find, o) => { if (title) out.push({ id: g + "-" + sbId(title + "|" + (find || "") + "|" + (sub || "").slice(0, 24)), g, ic, t: title, sub, run: sbShow(key, find === undefined ? title : find), ...o }); };
  const each = (L, f) => sbTry(() => arr(typeof L === "function" ? L() : L).forEach(x => { if (x) sbTry(() => f(x)); }));
  const F = fin(), mo = obj(dk().money), em = obj(dk().email);
  each(() => arr(F.before_payday), x => put("bill", "💳", String(x.item || ""), sbJoin(money(x.amount), x.account, isYmd(x.when) ? day(x.when) : x.when), "money", undefined, { y: "bill, due, payment", w: 3 }));
  each(() => dueOpen(mo), x => put("bill", "💳", String(x.name || ""), sbJoin(money(x.amount), "due " + day(x.date)), "money", undefined, { y: "bill, due, payment", w: 2 }));
  each(() => arr(F.banks), x => put("bank", "🏦", String(x.name || ""), money(x.balance), "money", undefined, { y: "bank, balance, how much is in" }));
  each(() => arr(F.chase), x => put("chase", "🔎", String(x.title || ""), "Something to chase", "money", undefined, { y: "chase", m: x.detail }));
  each(() => arr(obj(F.owed).people).filter(p => Number(p.owed) > 0), x => put("owed", "🤝", String(x.name || ""), "Owes you " + money(x.owed), "money", undefined, { y: "owes me, owed, how much does owe" }));
  each(gamesToday, x => put("game", "🏟️", x.game, sbJoin(x.sport, x.state === "done" ? x.w + "-" + x.l : x.state === "live" ? "live now" : x.state === "wait" ? "waiting on a grade" : gameWhen(x), x.bets.map(b => b.bet).join(", ")), "games", undefined, { y: "game, pick, " + x.sport, m: x.bets.map(b => b.bet).join(" ") }));
  each(calEvents, x => put("event", "📅", String(x.title || ""), sbJoin(day(evDay(x)), evTime(x), x.where), "calendar", undefined, { y: "event, appointment", m: x.where, w: evDay(x) >= t ? 2 : -8 }));
  each(dateEvents, x => put("date", "🎂", dateWho(x), sbJoin(dateDay(x), dateIn(x) > 1 ? "in " + dateIn(x) + " days" : ""), "dates", String(x.title || ""), { y: "birthday", m: x.title }));
  each(() => apOpen(), x => put("ask", "🗳️", String(x.ask || ""), sbJoin("Question " + x.id, "waiting on you"), "approvals", undefined, { y: "question, approval", m: x.id, w: 3 }));
  each(() => arr(AIP.items), x => put("job", x.status === "done" ? "✅" : x.status === "working" ? "🛠️" : "🤖", String(x.title || ""), x.status === "done" ? "Claude finished it" : x.status === "working" ? "Claude is on it" : "Waiting for Claude", "claude", undefined, { y: "claude job", m: sbJoin(x.notes, x.reply), w: x.status === "done" ? -5 : 2 }));
  each(ideaList, x => put("idea", "💡", String(x.text || ""), "Your idea", "claude", undefined, { y: "idea" }));
  each(() => arr(obj(mh().hot_list).top), x => { const s = String(x.title || "").replace(/^[🔴🟢🟠🔵🟡]\s*/u, ""); put("todo", "✅", s, sbJoin("To-do", x.open ? x.open + " open" : ""), "todo", s, { y: "to do, task", m: x.first }); });
  each(() => arr(obj(obj(dk().business).loose_ends).scott_top), x => put("todo", "✅", String(x), "Waiting on you", "todo", undefined, { y: "to do, task" }));
  each(() => arr(obj(mh().pages).pages), x => { const n = String(x.page || "").replace(/_/g, " "); put("page", "📊", n + " record", sbJoin("today " + (obj(x.today).record || "-"), "7 days " + units(obj(x.week).units), x.pending ? x.pending + " pending" : ""), "pages", n, { y: n + ", page, picks, how is doing" }); });
  each(() => stData().all, x => put("site", x.s === "RED" ? "🔴" : x.s === "AMBER" ? "🟠" : x.s === "GREY" ? "⚪" : "🟢", String(x.n || ""), sbJoin(ST_WORD[x.s], x.l), "sites", undefined, { y: "site, is up, down, working", w: x.s === "RED" ? 8 : -3 }));
  each(() => dcData().boxes, x => put("check", { GREEN: "🟢", AMBER: "🟠", RED: "🔴", GREY: "⚪" }[x.state], String(x.title || x.key || ""), sbJoin(DC_WORD[x.state], x.line), "checks", undefined, { y: "daily check", w: -3 }));
  each(() => healthAlerts().shown, x => put("alert", x.severity === "FAIL" ? "🔴" : "🟠", String(x.title || ""), "Alert on the PC", "health", undefined, { y: "alert, problem", w: 2 }));
  each(umItems, x => put("support", "🛒", x.name + ": " + x.topic, "UseMart, waiting " + ago(Number(x.age_min)), "usemart", String(x.name || ""), { y: "customer, support, message", w: 3 }));
  const mail = new Set(), letter = (x, kind, w) => { const s = String(x.subject || "").trim(), k = s + "|" + (x.from || "") + "|" + (x.date || ""); if (!s || mail.has(k)) return; mail.add(k); put("mail", "📧", s, sbJoin(kind, x.from, day(x.date)), "email", s, { y: "email, mail", m: sbJoin(x.from, x.inbox), w }); };
  each(() => arr(em.important), x => letter(x, "Important", 2)); each(() => arr(em.recruiters), x => letter(x, "Recruiter", 0)); each(() => arr(obj(em.market).rows), x => letter(x, "Sale or buyer", 1));
  each(() => arr(em.inboxes), i => each(() => arr(i.latest), x => letter(x, x.unread ? "New" : "Email", -3)));
  return out;
}
const sbOne = n => String(n).replace(/ /g, "");                                 // "dayhub", typed as one word
// Every app: open it, its own page here (QR code to show someone), how it's doing
function sbLinks() {
  const away = url => () => { const a = document.createElement("a"); a.href = url; a.target = "_blank"; a.rel = "noopener"; document.body.appendChild(a); a.click(); a.remove(); };
  return SH_APPS.map(a => ({ id: "app-" + a.id, ic: "📱", t: a.name, y: a.id + ", " + sbOne(a.name), sub: a.line, run: away(a.url), g: "open" }));
}
const sbApps = () => SH_APPS.map(a => ({ id: "qr-" + a.id, g: "qr", ic: "🔳", t: a.name + " QR code", y: sbOne(a.name) + ", show someone, share, price, pitch, send", sub: shPrice(a), run: sbOpen("app:" + a.id), w: -6 }))
  .concat(RP_APPS.map(([k, ic]) => { const s = sbTry(() => rpView().at(k), null); return { id: "rep-" + k, g: "rep", ic, t: trSiteName(k) + " numbers", y: sbOne(trSiteName(k)) + ", visitors, how is doing, report, stats, up, down", sub: s ? sbJoin((obj(s.today).uniques || 0) + " visitors today", s.up === false ? "DOWN" : "") : "Not counted yet", run: sbOpen("rep:" + k), w: s && s.up === false ? 4 : -5 }; }));
// ADD: a job for Claude. Said to Claude ("tell claude to ...", "idea: ...") = first in the list; anything else that isn't here = the last line.
const SB_TOLD = /^\s*(?:hey\s+|please\s+)?(?:(?:tell|ask|have|get|let)\s+claude(?:\s+to)?|claude[,:]|(?:new\s+)?(?:idea|job)(?:\s+for\s+claude)?\s*:|(?:add|save|new)\s+(?:an?\s+)?(?:idea|job)(?:\s+for\s+claude)?\s*:?|add\s+to\s+claude'?s?\s+list\s*:?)\s+/i;
const sbSigned = () => !!(typeof AIP !== "undefined" && AIP.ready && AIP.user);
async function sbGive(text) {
  const t = text.slice(0, 1).toUpperCase() + text.slice(1);
  if (sbSigned()) {
    try { const r = await aipCall("POST", "/v1/projects", { title: cutChars(t, 200), notes: t.length > 200 ? cutChars(t, 2000) : "" }); if (r && r.item) AIP.items.push(r.item); MarvelBar.toast("On Claude's list ✓"); aipPull(); return; }
    catch (e) { /* no signal: it waits with your ideas and goes out by itself */ }
  }
  MarvelBar.toast(saveIdea(t) ? "Saved with your ideas ✓ Claude gets it when the PC is on" : "That didn't save. Try again"); renderTiles();
}
function sbAdd(text, Q, best) {
  const told = SB_TOLD.test(text), say = text.replace(SB_TOLD, "").trim();
  if (!say || (!told && (Q.words.length < 2 || best >= 88))) return [];
  return [{ ic: "🤖", t: `Give Claude this job: “${say.length > 90 ? cutChars(say, 88) + "…" : say}”`, sub: sbSigned() ? "Goes on Claude's list" : "Saved with your ideas, Claude picks them up", sure: told, run: () => sbGive(say) }];
}
MarvelBar.start({
  id: "scotthub", name: "Scott Hub", color: "#ff8c00",
  dark: () => !document.body.classList.contains("tl-day"),
  before: () => $("#tlTop"),
  here: () => $("#setup").classList.contains("hidden"),
  go: sbGo, find: () => sbFind().concat(sbApps()), links: sbLinks, add: sbAdd,
  now: h => [sbTry(() => apWaiting().length, 0) ? "approvals" : "", "needs", h < 11 ? "calendar" : h >= 17 ? "games" : "money", "money", "report"].filter(Boolean),
  foot: "Find anything in Scott Hub, open an app, or give Claude a job. What you type stays on this phone.",
});
