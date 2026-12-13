/* SAVE AS: relay_birthdays_check.js · LOCATION: C:/MarvelApps/scotthub/tests/relay_birthdays_check.js
 * Relay v12 (Scott 12/13 "Yes, make it one"): birthdays also come from My Hubs. Runs relay/Code.gs in Node with fake calendars.
 * RUN: node tests/relay_birthdays_check.js    Exit 0 = all passed. */
"use strict";
const fs = require("fs"), path = require("path"), vm = require("vm");
const SRC = fs.readFileSync(path.join(__dirname, "..", "relay", "Code.gs"), "utf8");
let OK = 0, FAIL = 0;
const check = (name, cond, extra) => { if (cond) OK++; else FAIL++; console.log((cond ? "  PASS  " : "  FAIL  ") + name + (extra ? "  (" + extra + ")" : "")); };
const ymd = d => d.getFullYear() + "-" + String(d.getMonth() + 1).padStart(2, "0") + "-" + String(d.getDate()).padStart(2, "0");
const ev = (title, day) => ({ getTitle: () => title, isAllDayEvent: () => true, getAllDayStartDate: () => new Date(day + "T00:00:00"), getStartTime: () => new Date(day + "T00:00:00"), getEndTime: () => new Date(day + "T23:59:00"), getLocation: () => "" });
const cal = (name, desc, evs, bad) => ({ getName: () => name, getDescription: () => desc, isHidden: () => false, getTimeZone: () => "America/Chicago",
  getEvents: (a, b) => { if (bad) throw new Error("calendar not readable"); return evs.filter(e => e.getStartTime() >= a && e.getStartTime() < b); } });
function run(main, others, opt) {
  opt = opt || {};
  const ctx = { Date, JSON, Math, Number, String, Array, Object, Error, RegExp, isNaN, parseInt,
    CacheService: { getScriptCache: () => ({ get: () => null, put: () => {} }) }, Session: { getScriptTimeZone: () => "America/Chicago" },
    Utilities: { formatDate: d => ymd(d) }, PropertiesService: { getScriptProperties: () => ({ getProperty: () => null }) },
    CalendarApp: { getCalendarById: () => null, getDefaultCalendar: () => main, getAllCalendars: () => [main, ...others], getAllOwnedCalendars: () => { if (opt.noOwned) throw new Error("no list"); return [main, ...others]; } } };
  vm.createContext(ctx); vm.runInContext(SRC + "\n;this.__r = readBirthdays(new Date('2026-12-13T00:00:00'));", ctx); return ctx.__r;
}
const MARK = "Made by your Hub apps. Please leave this line: my-hubs-calendar-1 2026-12-13T21:50:52.510Z abc";
const B = [ev("🎂 Darren's birthday", "2027-01-15"), ev("🎂 Mom's birthday", "2027-11-27")], car = ev("💳 Auto due", "2027-01-04");
let r = run(cal("me", "", [car]), [cal("My Hubs", MARK, [...B, car])]);
check("only on My Hubs: both birthdays, in order, no car payment", r.ok && r.list.map(x => x.day).join() === "2027-01-15,2027-11-27", JSON.stringify(r));
check("it says where they came from", r.from.hubs === true && r.from.mine === true && r.from.contacts === false);
r = run(cal("me", "", [...B]), [cal("My Hubs", MARK, [...B])]);
check("on both calendars: each once", r.list.length === 2, r.list.length);
r = run(cal("me", "", [...B]), []);
check("no My Hubs: the main calendar as before", r.ok && r.list.length === 2 && r.from.hubs === false);
r = run(cal("me", "", []), [cal("Renamed", MARK, [...B])]);
check("renamed: still found", r.list.length === 2);
r = run(cal("me", "", []), [cal("My Hubs", "somebody's own calendar", [...B])]);
check("the name alone is not enough", r.list.length === 0 && r.from.hubs === false);
r = run(cal("me", "", [...B]), [cal("My Hubs", MARK, [], true)]);
check("My Hubs can't be read: the main one still counts", r.ok && r.list.length === 2 && r.from.hubs === false);
r = run(cal("me", "", [...B]), [], { noOwned: true });
check("the list of calendars fails: the main one still counts", r.ok && r.list.length === 2);
r = run(cal("me", "", [], true), [cal("My Hubs", MARK, [...B])]);
check("the main one can't be read: My Hubs still counts", r.ok && r.list.length === 2);
r = run(cal("me", "", [], true), [], { noOwned: true });
check("nothing can be read: it says so", r.ok === false && !!r.error, r.error);
console.log(`\n${OK} passed, ${FAIL} failed`); process.exit(FAIL ? 1 : 0);
