#!/usr/bin/env node
import { execFileSync } from "node:child_process";
import { mkdirSync, readdirSync, readFileSync, writeFileSync } from "node:fs";
import { join, resolve } from "node:path";

const VIEWPORTS = [
  { name: "390", width: 390, height: 844 },
  { name: "1280", width: 1280, height: 800 },
];

const MEASURE_JS = `(() => {
  const svgs = [...document.querySelectorAll('[data-diagram-scroll] svg[id^="mermaid-"]')];
  return JSON.stringify(svgs.map((svg, index) => {
    const viewBoxWidth = svg.viewBox.baseVal ? svg.viewBox.baseVal.width : 0;
    const renderedWidth = svg.getBoundingClientRect().width;
    const region = svg.closest("[data-diagram-scroll]") || svg.parentElement;
    const label = svg.querySelector(".nodeLabel") || svg.querySelector("text");
    const fontSize = label ? parseFloat(getComputedStyle(label).fontSize) : 0;
    const effective = viewBoxWidth ? (renderedWidth / viewBoxWidth) * fontSize : 0;
    const clippedLabels = [...svg.querySelectorAll("foreignObject")].filter((label) => {
      const box = label.getBoundingClientRect();
      const range = document.createRange();
      range.selectNodeContents(label.firstElementChild);
      const text = range.getBoundingClientRect();
      return text.left < box.left - 1 || text.right > box.right + 1 ||
        text.top < box.top - 1 || text.bottom > box.bottom + 1;
    }).map((label) => label.textContent);
    const titles = [...svg.querySelectorAll(".cluster-label")];
    const crossedTitles = titles.filter((title) => {
      const box = title.getBoundingClientRect();
      return [...svg.querySelectorAll("path.flowchart-link")].some((edge) => {
        const matrix = edge.getScreenCTM();
        const length = edge.getTotalLength();
        for (let distance = 0; distance <= length; distance++) {
          const point = edge.getPointAtLength(distance).matrixTransform(matrix);
          if (point.x >= box.left && point.x <= box.right &&
              point.y >= box.top && point.y <= box.bottom) return true;
        }
        return false;
      });
    }).map((title) => title.textContent);
    return {
      crossedTitles,
      clippedLabels,
      outsideViewport: region.getBoundingClientRect().left < 0 || region.getBoundingClientRect().right > innerWidth,
      index: index + 1,
      viewBoxWidth: Math.round(viewBoxWidth),
      renderedWidth: Math.round(renderedWidth),
      containerWidth: region.clientWidth,
      fontSize,
      effectivePx: Math.round(effective * 10) / 10,
      overflows: region.scrollWidth > region.clientWidth,
    };
  }));
})()`;

function parseArgs(argv) {
  const args = { base: "http://localhost:3000", out: null, session: "measure-diagrams", screenshots: null, printJs: false };
  for (let i = 0; i < argv.length; i += 1) {
    const flag = argv[i];
    if (flag === "--base") args.base = argv[++i];
    else if (flag === "--out") args.out = argv[++i];
    else if (flag === "--session") args.session = argv[++i];
    else if (flag === "--screenshots") args.screenshots = argv[++i];
    else if (flag === "--print-js") args.printJs = true;
    else throw new Error(`Unknown flag: ${flag}`);
  }
  return args;
}

function postsWithMermaid(postsDir) {
  return readdirSync(postsDir)
    .filter((file) => file.endsWith(".md"))
    .filter((file) => readFileSync(join(postsDir, file), "utf8").includes("```mermaid"))
    .map((file) => file.replace(/\.md$/, ""))
    .sort();
}

function browser(session, ...command) {
  return execFileSync("agent-browser", ["--session", session, ...command], { encoding: "utf8" }).trim();
}

function evalJson(session, script) {
  const raw = browser(session, "eval", "-b", Buffer.from(script).toString("base64"));
  let value = raw;
  while (typeof value === "string") value = JSON.parse(value);
  return value;
}

function screenshotDiagrams(session, dir, slug, viewport, count) {
  mkdirSync(dir, { recursive: true });
  for (let index = 0; index < count; index += 1) {
    evalJson(
      session,
      `JSON.stringify((() => { const svg = document.querySelectorAll('[data-diagram-scroll] svg[id^="mermaid-"]')[${index}]; const target = svg.closest("[data-diagram]") || svg.closest("pre") || svg.parentElement; const top = target.getBoundingClientRect().top + window.scrollY - 80; window.scrollTo({ top, behavior: "instant" }); return true; })())`,
    );
    browser(session, "wait", "300");
    browser(
      session,
      "screenshot",
      "--screenshot-format",
      "jpeg",
      "--screenshot-quality",
      "70",
      join(resolve(dir), `${slug}-${index + 1}-${viewport.name}.jpg`),
    );
  }
}

function toMarkdown(rows, base) {
  const header = [
    `Source: ${base}`,
    "",
    "| post | # | viewport | viewBox w | rendered w | container w | label font px | effective px | scrolls | crossed titles | clipped labels | outside viewport |",
    "| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |",
  ];
  const lines = rows.map(
    (row) =>
      `| ${row.post} | ${row.index} | ${row.viewport} | ${row.viewBoxWidth} | ${row.renderedWidth} | ${row.containerWidth} | ${row.fontSize} | ${row.effectivePx} | ${row.overflows ? "yes" : "no"} | ${row.crossedTitles.join(", ") || "—"} | ${row.clippedLabels.join(", ") || "—"} | ${row.outsideViewport ? "yes" : "no"} |`,
  );
  return [...header, ...lines, ""].join("\n");
}

function main() {
  const args = parseArgs(process.argv.slice(2));
  if (args.printJs) {
    process.stdout.write(`${MEASURE_JS}\n`);
    return;
  }
  const slugs = postsWithMermaid(resolve("posts"));
  const rows = [];
  for (const viewport of VIEWPORTS) {
    browser(args.session, "set", "viewport", String(viewport.width), String(viewport.height));
    for (const slug of slugs) {
      browser(args.session, "open", `${args.base}/blog/${slug}`);
      const source = readFileSync(join("posts", `${slug}.md`), "utf8");
      const expected = source.split("```mermaid").length - 1;
      browser(args.session, "wait", "--fn", `document.querySelectorAll('[data-diagram-scroll] svg[id^="mermaid-"]').length === ${expected} && document.fonts.status === 'loaded'`);
      const diagrams = evalJson(args.session, MEASURE_JS);
      for (const diagram of diagrams) rows.push({ post: slug, viewport: viewport.name, ...diagram });
      if (args.screenshots) screenshotDiagrams(args.session, args.screenshots, slug, viewport, diagrams.length);
    }
  }
  const markdown = toMarkdown(rows, args.base);
  if (args.out) {
    writeFileSync(`${args.out}.json`, `${JSON.stringify({ base: args.base, rows }, null, 2)}\n`);
    writeFileSync(`${args.out}.md`, markdown);
  }
  process.stdout.write(markdown);
  for (const row of rows) {
    if (row.crossedTitles.length || row.clippedLabels.length || row.outsideViewport || row.effectivePx < 12) {
      console.error(row);
      process.exitCode = 1;
    }
  }
}

main();
