/* SAVE AS: relay_report_check.js · LOCATION: C:/MarvelApps/scotthub/tests/relay_report_check.js
 * Relay v13 the morning report (Scott 12/13). Runs relay/Code.gs in Node with a made-up counter, clock and mailbox. Nothing is sent.
 * RUN: node tests/relay_report_check.js    Exit 0 = all passed. */
"use strict";
const fs = require("fs"), path = require("path"), vm = require("vm");
const SRC = fs.readFileSync(path.join(__dirname, "..", "relay", "Code.gs"), "utf8");
let OK = 0, FAIL = 0;
const check = (n, c, x) => { if (c) OK++; else FAIL++; console.log((c ? "  PASS  " : "  FAIL  ") + n + (c || x === undefined ? "" : "  (" + String(x).slice(0, 400) + ")")); };
const back = (d, n) => new Date(Date.parse(d + "T12:00:00Z") - n * 86400000).toISOString().slice(0, 10);
const ct = (d, f) => { const g = o => new Intl.DateTimeFormat("en-US", Object.assign({ timeZone: "America/Chicago" }, o)).format(d);
  return f === "yyyy-MM-dd" ? new Intl.DateTimeFormat("en-CA", { timeZone: "America/Chicago" }).format(d) : f === "H" ? String(Number(g({ hour: "numeric", hourCycle: "h23" }))) : g({ weekday: "long", month: "long", day: "numeric" }); };
const feed = (day, o) => { o = o || {}; const S = (site, t, y, v) => ({ site, today: { views: t, uniques: t }, yesterday: { views: y * 2, uniques: y }, up: !(o.down || []).includes(site), days: [6, 5, 4, 3, 2, 1, 0].map(i => ({ day: back(day, i), views: i === 1 ? y * 2 : v })) });
  return { on: true, counting: true, day, item_views: { today: 5, yesterday: 984, days7: 3899, all_time: 9 }, my_items: { usemart: 295, sold_today: 2, sold_7d: 5 }, totals: {}, sites: [S("usemart.net", 1, 3, 4), S("dayhub", 0, 2, 1), S("pethub", 0, 0, 0), S("scotthub", 9, 9, 9)] }; };
function world(opt) {
  const props = {}, mail = [], w = { props, mail, feed: null, code: 200, boom: false };
  const ctx = { Date, JSON, Math, Number, String, Array, Object, Error, RegExp, isNaN, parseInt, isFinite, Logger: { log() {} },
    UrlFetchApp: { fetch: u => { if (w.code === 0) throw new Error("no answer"); return { getResponseCode: () => w.code, getContentText: () => JSON.stringify(/health/.test(u) ? { ok: true } : w.feed) }; } },
    MailApp: { sendEmail: (to, subject, body, o) => { if (w.boom) throw new Error("mail is full"); mail.push({ to, subject, body, html: (o || {}).htmlBody }); } },
    Session: { getEffectiveUser: () => ({ getEmail: () => "scott@example.com" }), getScriptTimeZone: () => "America/Chicago" }, Utilities: { formatDate: (d, z, f) => ct(d, f) },
    PropertiesService: { getScriptProperties: () => P } };
  const P = { getProperty: k => (k in props ? props[k] : null), setProperty: (k, v) => { if (Buffer.byteLength(String(v)) > 9000) throw new Error("too big"); props[k] = String(v); }, deleteProperty: k => { delete props[k]; }, getProperties: () => Object.assign({}, props) };
  vm.createContext(ctx); vm.runInContext(SRC + "\n;this.tick = reportTick; this.part = reportPart; this.letter = rpLetter; this.serverCheck = checkServer;", ctx);
  w.ctx = ctx; w.P = P; w.tick = iso => ctx.tick(P, new Date(iso)); return w;
}
// 12/14 in Central time is UTC-6
let w = world(); w.feed = feed("2026-12-14");
check("just after midnight: yesterday is saved, no email", w.tick("2026-12-14T06:10:00Z") === "saved" && w.mail.length === 0 && !!w.props["rp_2026-12-13"]);
let y = JSON.parse(w.props["rp_2026-12-13"]);
check("...visitors, pages, UseMart's counts; Scott Hub itself is left out", y.u["usemart.net"] === 3 && y.v.dayhub === 4 && y.iv === 984 && y.sold7 === 5 && !("scotthub" in y.u), JSON.stringify(y));
check("...the five days before it too, pages only", JSON.parse(w.props["rp_2026-12-08"]).v["usemart.net"] === 4 && !JSON.parse(w.props["rp_2026-12-08"]).u && !w.props["rp_2026-12-07"] && !w.props["rp_2026-12-14"], Object.keys(w.props));
check("6:50 AM: nothing to do", w.tick("2026-12-14T12:50:00Z") === "" && !w.mail.length);
check("7:00 AM: one email, to himself", w.tick("2026-12-14T13:00:00Z") === "mailed" && w.mail.length === 1 && w.mail[0].to === "scott@example.com");
let m = w.mail[0];
check("...the subject says it's all running and how many came", /all running/.test(m.subject) && /5 visitors yesterday/.test(m.subject), m.subject);
check("...the four questions are answered", ["Is anything broken?", "Are we growing?", "Are we making money?", "Are people coming back?"].every(q => m.body.includes(q) && m.html.includes(q)));
check("...six days is not a week: it doesn't call it growth", /needs a full week/.test(m.body), m.body);
check("...what isn't counted says so, no made-up zero", /App sales aren't connected yet/.test(m.body) && /Not counted yet\./.test(m.body) && /Google Play installs/.test(m.body) && !/\$0/.test(m.body));
check("...busy apps in the list, a quiet one on one line", /Day Hub: 2/.test(m.body) && /Nobody yesterday: Pet Hub\./.test(m.body) && !/this week|in 7 days\n/.test(m.body) && !m.html.includes("Pages opened, 7 days"), m.body);
check("...no 'null', 'undefined' or 'NaN' anywhere", !/null|undefined|NaN/.test(m.body + m.html + m.subject));
check("7:10 and 11:50 AM: never twice", w.tick("2026-12-14T13:10:00Z") === "" && w.tick("2026-12-14T17:50:00Z") === "" && w.mail.length === 1);
check("the phone gets the days and when it was sent", w.ctx.part(w.P).days.length === 6 && w.ctx.part(w.P).mailed_at === "2026-12-14T13:00:00.000Z");
for (let i = 15; i <= 30; i++) { w.feed = feed("2026-12-" + i); w.tick(`2026-12-${i}T06:10:00Z`); w.tick(`2026-12-${i}T13:00:00Z`); }
m = w.mail[w.mail.length - 1];
check("two full weeks later: this week next to last week", w.mail.length === 17 && /70 pages opened in 7 days, the same as the week before \(70\)/.test(m.body) && /Nobody this week: Pet Hub\./.test(m.body) && /Day Hub: 2, 28/.test(m.body) && m.html.includes("Pages opened, 7 days"), m.body);
delete w.props["rp_2026-12-25"]; w.feed = feed("2026-12-31"); w.tick("2026-12-31T06:10:00Z");
check("a day it missed this week is filled in from the counter", !!w.props["rp_2026-12-25"]);
delete w.props["rp_2026-12-20"]; w.tick("2026-12-31T13:00:00Z"); m = w.mail[w.mail.length - 1];
check("a day missing the week before: it doesn't compare", /once there are two full weeks/.test(m.body) && !/fewer|more than/.test(m.body), m.body);
for (let i = 0; i < 100; i++) w.props["rp_" + back("2026-12-01", i)] = "{}";
w.feed = feed("2027-01-01"); w.tick("2027-01-01T06:10:00Z");
check("old days are dropped, under 10 weeks kept", Object.keys(w.props).filter(k => /^rp_\d/.test(k)).length <= 71 && !w.props["rp_" + back("2027-01-01", 71)]);
w = world(); w.code = 0;
check("the counter is silent at 7: it waits", w.tick("2026-12-14T13:00:00Z") === "no counts" && !w.mail.length);
check("...at 8 it sends anyway and says so", w.tick("2026-12-14T14:00:00Z") === "mailed" && /couldn't be read/.test(w.mail[0].body) && /couldn't be checked/.test(w.mail[0].body) && !/null|undefined|NaN/.test(w.mail[0].body + w.mail[0].html), w.mail[0] && w.mail[0].body);
w = world(); w.feed = feed("2026-12-14", { down: ["dayhub", "scotthub"] }); w.props.um_state = "down"; w.props.um_why = "answers 502 <b>";
w.tick("2026-12-14T13:00:00Z"); m = w.mail[0];
check("something's down: the subject and the top say it", /⚠️ Marvel Corp: 2 things to look at/.test(m.subject) && /usemart\.net is down: answers 502/.test(m.body) && /Day Hub's page isn't answering/.test(m.body) && !/scotthub/i.test(m.body), m.subject + m.body);
check("...odd characters can't break the page", m.html.includes("&lt;b&gt;") && !m.html.includes("502 <b>"));
w = world(); w.feed = feed("2026-12-13");
check("a counter on another day is not believed", w.tick("2026-12-14T06:10:00Z") === "no counts" && !Object.keys(w.props).some(k => /^rp_\d/.test(k)));
w = world(); w.feed = feed("2026-12-14"); w.tick("2026-12-14T19:00:00Z");
check("switched on in the afternoon: saves, no late email", !w.mail.length && !!w.props.rp_saved);
w = world(); w.feed = feed("2026-12-14"); w.boom = true; let threw = false; try { w.tick("2026-12-14T13:00:00Z"); } catch (e) { threw = true; }
w.boom = false; check("the mailbox refuses: it tries again in 10 minutes", threw && w.tick("2026-12-14T13:10:00Z") === "mailed" && w.mail.length === 1);
w = world(); w.feed = { on: true, counting: true, day: ct(new Date(), "yyyy-MM-dd"), sites: "broken" }; w.ctx.serverCheck();
check("a broken feed never stops the server watch", !!w.props.watch_checked_at);
console.log(`\n${OK} passed, ${FAIL} failed`); if (process.argv[2]) fs.writeFileSync(process.argv[2], (() => { const z = world(); for (let i = 14; i <= 30; i++) { z.feed = feed("2026-12-" + i); z.tick(`2026-12-${i}T13:00:00Z`); } return z.mail.pop().html; })());
process.exit(FAIL ? 1 : 0);
