import { test } from "node:test";
import assert from "node:assert/strict";
import { demosPlaylistUrl } from "./demos.ts";

test("an empty playlist URL hides the demos link", () => {
  assert.equal(demosPlaylistUrl(""), null);
});

test("an exact playlist URL passes unchanged", () => {
  const url = "https://www.youtube.com/playlist?list=PLtest_demo-000";
  assert.equal(demosPlaylistUrl(url), url);
});

for (const url of [
  "https://www.youtube.com/@ryaneggz",
  "https://www.youtube.com/watch?v=abc",
  "http://www.youtube.com/playlist?list=PLabc",
  "https://www.youtube.com/playlist?list=...",
  "https://www.youtube.com/playlist?list=PLabc&si=xyz",
]) {
  test(`the playlist guard rejects ${url}`, () => {
    assert.throws(() => demosPlaylistUrl(url), /DEMOS_PLAYLIST_URL must match/);
  });
}

test("the shipped playlist URL is empty or valid", () => {
  assert.doesNotThrow(() => demosPlaylistUrl());
});
