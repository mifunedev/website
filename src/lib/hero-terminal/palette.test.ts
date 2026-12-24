import { describe, it } from "node:test";
import assert from "node:assert/strict";
import { OPACITY } from "./focus.ts";
import {
  accent,
  CHIP_FILL_ALPHA,
  contrast,
  fadedContrast,
  HERO_BACKGROUND,
  linkLabelColor,
  over,
  REGION_FILL_ALPHA,
  rgbOf,
  STAGE_BACKING,
  STAGE_TEXT,
  type Rgb,
} from "./palette.ts";

const AA = 4.5;
const dim = OPACITY.text.dim;

describe("dimmed diagram text", () => {
  it("measures black on white at 21:1 and equal colors at 1:1", () => {
    assert.ok(Math.abs(contrast([0, 0, 0], [255, 255, 255]) - 21) < 0.5e-5);
    assert.ok(
      Math.abs(contrast(HERO_BACKGROUND, HERO_BACKGROUND) - 1) < 0.5e-5,
    );
  });

  const chipFill = over([255, 255, 255], STAGE_BACKING, CHIP_FILL_ALPHA);
  const regionFill = over(
    rgbOf(accent.consoleHand),
    STAGE_BACKING,
    REGION_FILL_ALPHA.rest,
  );
  const cases: [string, string, Rgb][] = [
    ["node name", STAGE_TEXT.name, STAGE_BACKING],
    ["node sublabel", STAGE_TEXT.label, STAGE_BACKING],
    ["chip text", STAGE_TEXT.label, chipFill],
    ["badge text", STAGE_TEXT.badgeText, rgbOf(STAGE_TEXT.badgeFill)],
    ["passed tests", STAGE_TEXT.passed, STAGE_BACKING],
    ["region title", STAGE_TEXT.region, regionFill],
    ...Object.entries(linkLabelColor).map(
      ([kind, color]): [string, string, Rgb] => [
        `${kind} label`,
        color,
        STAGE_BACKING,
      ],
    ),
  ];

  for (const [name, fg, bg] of cases) {
    it(`keeps the ${name} at AA contrast while dimmed`, () => {
      assert.ok(fadedContrast(fg, bg, dim) >= AA);
    });
  }
});
