#!/usr/bin/env node
import { execFileSync } from "node:child_process";
import { mkdirSync, readdirSync, readFileSync, writeFileSync } from "node:fs";
import { join, resolve } from "node:path";

const VIEWPORTS = [
  { name: "360", width: 360, height: 640 },
  { name: "1440", width: 1440, height: 900 },
  { name: "390", width: 390, height: 844 },
  { name: "1280", width: 1280, height: 720 },
];

const MEASURE_JS = `(() => {
  const svgs = [...document.querySelectorAll('[data-diagram-scroll] svg[id^="mermaid-"]')];
  const figures = [...document.querySelectorAll("figure.hand-flow")];
  const flows = figures.map((figure, index) => {
    const box = figure.getBoundingClientRect();
    const elements = [figure, ...figure.querySelectorAll("*")];
    const fontSize = Math.min(...elements.map(el => parseFloat(getComputedStyle(el).fontSize)));
    const clippedLabels = elements.filter(el => {
      const rect = el.getBoundingClientRect();
      return rect.left < box.left || rect.right > box.right || rect.top < box.top || rect.bottom > box.bottom ||
        el.scrollWidth > el.clientWidth || el.scrollHeight > el.clientHeight;
    }).map(el => el.textContent.trim());
    return {
      index: svgs.length + index + 1,
      figure: true,
      renderedWidth: Math.round(box.width),
      renderedHeight: Math.ceil(box.height),
      containerWidth: figure.parentElement.clientWidth,
      fontSize,
      effectivePx: fontSize,
      crossedTitles: [],
      clippedLabels,
      outsideViewport: box.left < 0 || box.right > innerWidth || box.height > innerHeight - 64,
      overflows: document.documentElement.scrollWidth > innerWidth,
    };
  });
  const mermaid = svgs.map((svg, index) => {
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
      renderedHeight: Math.ceil(region.getBoundingClientRect().height),
      viewBoxWidth: Math.round(viewBoxWidth),
      renderedWidth: Math.round(renderedWidth),
      containerWidth: region.clientWidth,
      fontSize,
      effectivePx: Math.round(effective * 10) / 10,
      overflows: region.scrollWidth > region.clientWidth,
    };
  });
  return JSON.stringify([...mermaid, ...flows]);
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

function hasDiagram(source) {
  return source.includes("```mermaid") || source.includes('<figure class="not-prose hand-flow"');
}

function postsWithDiagrams(postsDir) {
  return readdirSync(postsDir)
    .filter((file) => file.endsWith(".md"))
    .filter((file) => hasDiagram(readFileSync(join(postsDir, file), "utf8")))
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
      `JSON.stringify((() => { const target = document.querySelectorAll('[data-diagram], figure.hand-flow')[${index}]; const top = target.getBoundingClientRect().top + window.scrollY - 80; window.scrollTo({ top, behavior: "instant" }); return true; })())`,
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
    "| post | # | viewport | viewBox w | rendered w | rendered h | container w | label font px | effective px | scrolls | crossed titles | clipped labels | outside viewport |",
    "| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |",
  ];
  const lines = rows.map(
    (row) =>
      `| ${row.post} | ${row.index} | ${row.viewport} | ${row.viewBoxWidth ?? "—"} | ${row.renderedWidth} | ${row.renderedHeight} | ${row.containerWidth} | ${row.fontSize} | ${row.effectivePx} | ${row.overflows ? "yes" : "no"} | ${row.crossedTitles.join(", ") || "—"} | ${row.clippedLabels.join(", ") || "—"} | ${row.outsideViewport ? "yes" : "no"} |`,
  );
  return [...header, ...lines, ""].join("\n");
}

function main() {
  const args = parseArgs(process.argv.slice(2));
  if (args.printJs) {
    process.stdout.write(`${MEASURE_JS}\n`);
    return;
  }
  const slugs = postsWithDiagrams(resolve("posts"));
  const rows = [];
  for (const viewport of VIEWPORTS) {
    browser(args.session, "set", "viewport", String(viewport.width), String(viewport.height));
    for (const slug of slugs) {
      browser(args.session, "open", `${args.base}/blog/${slug}`);
      const source = readFileSync(join("posts", `${slug}.md`), "utf8");
      const expected = source.split("```mermaid").length - 1;
      browser(args.session, "wait", "--fn", `document.querySelectorAll('[data-diagram-scroll] svg[id^="mermaid-"]').length === ${expected} && document.fonts.status === 'loaded'`);
      const diagrams = evalJson(args.session, MEASURE_JS);
      const figureCount = source.split('<figure class="not-prose hand-flow"').length - 1;
      if (diagrams.filter(row => row.figure).length !== figureCount || diagrams.length !== expected + figureCount) {
        throw new Error(`Diagram count mismatch: ${slug} at ${viewport.name}`);
      }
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
    const invalidFigure = row.figure && (row.overflows || row.fontSize < 14 || !row.renderedWidth ||
      !row.renderedHeight || (Number(row.viewport) >= 1280 && row.renderedHeight > 400));
    if (invalidFigure || row.crossedTitles.length || row.clippedLabels.length || row.outsideViewport || row.effectivePx < 12) {
      console.error(row);
      process.exitCode = 1;
    }
  }
}

main();
