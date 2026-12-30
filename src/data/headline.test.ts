import { describe, it } from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { HEADLINE, HEADLINE_PARTS, HOME_TITLE } from "./headline.ts";

const read = (path: string) =>
  readFileSync(new URL(`../../${path}`, import.meta.url), "utf8");

const titlesOf = (source: string) =>
  [...source.matchAll(/^\s*(?:title|default): (?!\{$)(.+),$/gm)].map(
    (match) => match[1],
  );

const HEADLINE_IMPORT = /import \{[^}]+\} from "@\/data\/headline";/;

describe("headline", () => {
  it("gives the literal headline and home title", () => {
    assert.equal(HEADLINE, "On-demand cloud computers for AI agents");
    assert.equal(
      HOME_TITLE,
      "AGRO by Mifune: on-demand cloud computers for AI agents",
    );
  });

  it("is the full text of the hero h1", () => {
    const source = read("src/sections/HeroSection.tsx");
    const headings = [...source.matchAll(/<h1[^>]*>([\s\S]*?)<\/h1>/g)];
    assert.equal(headings.length, 1);
    const text = headings[0][1]
      .replace(/<[^>]+>/g, "")
      .replace(/\{" "\}/g, " ")
      .replace(
        /\{HEADLINE_PARTS\.(\w+)\}/g,
        (_, part: keyof typeof HEADLINE_PARTS) => HEADLINE_PARTS[part],
      )
      .replace(/\s+/g, " ")
      .trim();
    assert.equal(text, HEADLINE);
    assert.doesNotMatch(headings[0][1], /On-demand|computers|AI agents/);
    assert.match(source, HEADLINE_IMPORT);
  });

  it("is in each title of the home page", () => {
    const source = read("src/app/page.tsx");
    assert.deepEqual(titlesOf(source), [
      "{ absolute: HOME_TITLE }",
      "HOME_TITLE",
      "HOME_TITLE",
    ]);
    assert.match(source, HEADLINE_IMPORT);
    assert.doesNotMatch(source, /const HOME_TITLE/);
  });

  it("is the default title of the root layout", () => {
    const source = read("src/app/layout.tsx");
    assert.match(source, /^const APP_DEFAULT_TITLE = HEADLINE;$/m);
    assert.deepEqual(titlesOf(source), [
      "APP_DEFAULT_TITLE",
      "APP_NAME",
      "APP_DEFAULT_TITLE",
      "APP_DEFAULT_TITLE",
    ]);
    assert.match(source, HEADLINE_IMPORT);
  });

  for (const file of ["public/llms.txt", "public/llm.txt"])
    it(`is the tagline of ${file}`, () => {
      assert.deepEqual(read(file).match(/^> .+$/gm), [`> ${HEADLINE}.`]);
    });
});
