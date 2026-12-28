import { execFileSync } from "node:child_process";
import { appendFileSync, mkdirSync, readFileSync, writeFileSync } from "node:fs";

const [out, page, size, loads, kind = "compare"] = process.argv.slice(2);
mkdirSync(out, { recursive: true });
const SITES = { original: "http://localhost:3001", branch: "http://localhost:3000" };
const MODES = { Automatic: null, Light: "light", Dark: "dark", System: "system" };
const session = `atr-flash-${kind}`;
const ab = (...args) => execFileSync("agent-browser", ["--session", session, ...args], { encoding: "utf8", timeout: 40000, stdio: ["ignore", "pipe", "pipe"] }).trim();
const js = (code) => JSON.parse(ab("eval", code));
const init = `${out}/init.js`;
writeFileSync(init, `Date.prototype.getHours = () => 21;
window.__changes = [];
window.__frames = [];
requestAnimationFrame(function tick() { window.__frames.push(performance.now()); if (window.__frames.length < 20) requestAnimationFrame(tick); });
new MutationObserver(() => {
  const value = document.documentElement ? document.documentElement.className : "";
  const last = window.__changes.at(-1);
  if (!last || last.value !== value) window.__changes.push({ value, time: performance.now() });
}).observe(document, { subtree: true, attributeFilter: ["class"] });
${kind === "break" ? `new PerformanceObserver((list, observer) => {
  if (!list.getEntriesByName("first-paint").length) return;
  observer.disconnect();
  setTimeout(() => { const names = document.documentElement.classList; names.toggle("light"); names.toggle("dark"); }, 50);
}).observe({ type: "paint", buffered: true });
` : ""}`);
const SETTLED = `new Promise((resolve) => { const started = Date.now(); (function poll() { const paint = performance.getEntriesByType("paint").some((p) => p.name === "first-paint"); const hydrated = [...document.querySelectorAll("button")].some((b) => Object.keys(b).some((k) => k.startsWith("__reactProps$"))); if (document.readyState === "complete" && paint && hydrated) setTimeout(() => resolve(true), 300); else if (Date.now() - started > 15000) resolve(false); else setTimeout(poll, 50); })(); })`;

function measure(site, mode, load) {
  const free = Math.floor(Number(/MemAvailable:\s+(\d+)/.exec(readFileSync("/proc/meminfo", "utf8"))[1]) / 1024);
  if (free < 700) { console.log(`STOP: ${free} MiB available`); process.exitCode = 94; return false; }
  ab("open", SITES[site] + page);
  const value = MODES[mode];
  js(`(["theme-choice","theme","theme-auto"].forEach((k)=>localStorage.removeItem(k)), ${value ? `localStorage.setItem("theme-choice","${value}"),` : ""} true)`);
  ab("reload");
  const settled = js(SETTLED);
  const t = js(`({paint:performance.getEntriesByType("paint").find((p)=>p.name==="first-paint")?.startTime??null,changes:window.__changes,firstFrame:window.__frames[0]??null})`);
  if (!settled || t.paint === null || !t.changes.length || t.firstFrame === null) throw new Error(`${site} ${mode} ${load}: incomplete ${JSON.stringify(t)}`);
  const last = t.changes.at(-1);
  const strict = last.time <= t.paint;
  const withinClockStep = last.time < t.paint + 4 && last.time <= t.firstFrame;
  const row = { page, size, mode, load, site, changes: t.changes.length, change: +last.time.toFixed(1), firstFrame: +t.firstFrame.toFixed(1), firstPaint: t.paint, delay: +(last.time - t.paint).toFixed(1), late: !strict && !withinClockStep, exception: !strict && withinClockStep, theme: last.value.split(" ").at(-1) };
  appendFileSync(`${out}/loads.jsonl`, JSON.stringify(row) + "\n");
  if (row.late || kind === "break") console.log(`${row.late ? "FAIL" : "PASS"} ${JSON.stringify(row)}`);
  return true;
}

const began = Date.now();
let errors = 0;
outer: for (const mode of kind === "break" ? ["Automatic"] : Object.keys(MODES)) {
  try {
    ab("open", "--init-script", init, "about:blank");
    ab("set", "viewport", ...size.split("x"));
    ab("set", "media", "light");
    for (let load = 1; load <= Number(loads); load++) {
      const order = load % 2 ? ["original", "branch"] : ["branch", "original"];
      for (const site of kind === "break" ? ["branch"] : order) {
        try { if (!measure(site, mode, load)) break outer; }
        catch (e) { errors++; console.log(`ERROR ${e.message.slice(0, 400)}`); }
      }
    }
  } finally { try { ab("close"); } catch (e) { console.log(`close failed: ${e.message}`); } }
}
console.log(`${kind} ${page} ${size}: ${errors} load(s) without a reading, ${((Date.now() - began) / 1000).toFixed(0)} s`);
if (errors) process.exitCode ||= 1;
