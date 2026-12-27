import { test } from "node:test";
import assert from "node:assert/strict";
import { DEFAULT_DEMOS_PLAYLIST_URL, demosPlaylistUrl } from "./demos.ts";

const PLAYLIST_URL = "https://www.youtube.com/playlist?list=PLtest_demo-000";

function withEnv(value: string | undefined, run: () => void) {
  const original = process.env.DEMOS_PLAYLIST_URL;
  const apply = (next: string | undefined) => {
    if (next === undefined) delete process.env.DEMOS_PLAYLIST_URL;
    else process.env.DEMOS_PLAYLIST_URL = next;
  };
  apply(value);
  try {
    run();
  } finally {
    apply(original);
  }
}

test("an unset variable uses the committed default", () => {
  withEnv(undefined, () => {
    assert.equal(
      demosPlaylistUrl(),
      demosPlaylistUrl(DEFAULT_DEMOS_PLAYLIST_URL),
    );
  });
});

test("the committed default is empty or a reduced playlist URL", () => {
  assert.equal(
    demosPlaylistUrl(DEFAULT_DEMOS_PLAYLIST_URL),
    DEFAULT_DEMOS_PLAYLIST_URL || null,
  );
});

for (const value of ["", "  "]) {
  test(`the empty variable ${JSON.stringify(value)} hides the link`, () => {
    withEnv(value, () => assert.equal(demosPlaylistUrl(), null));
  });
}

for (const value of [
  PLAYLIST_URL,
  ` ${PLAYLIST_URL}\n`,
  "https://youtube.com/playlist?list=PLtest_demo-000",
  "https://youtube.com/playlist?list=PLtest_demo-000&si=xyz",
  "https://www.youtube.com/playlist?si=xyz&list=PLtest_demo-000#top",
]) {
  test(`the variable ${JSON.stringify(value)} gives the reduced URL`, () => {
    withEnv(value, () => assert.equal(demosPlaylistUrl(), PLAYLIST_URL));
  });
}

for (const value of [
  "https://www.youtube.com/@mifunedev",
  "https://www.youtube.com/watch?v=abc",
  "https://www.youtube.com/watch?v=abc&list=PLabc",
  "http://www.youtube.com/playlist?list=PLabc",
  "https://example.com/playlist?list=PLabc",
  "https://www.youtube.com.example.com/playlist?list=PLabc",
  "https://www.youtube.com/playlist",
  "https://www.youtube.com/playlist?list=",
  "https://www.youtube.com/playlist?list=...",
  "https://www.youtube.com/playlist?list=<playlist-id>",
  "https://www.youtube.com/playlist?list=PLabc&list=PLdef",
  "https://www.youtube.com/playlist/?list=PLabc",
  "not a url",
]) {
  test(`the variable ${JSON.stringify(value)} is an error`, () => {
    withEnv(value, () => {
      assert.throws(
        () => demosPlaylistUrl(),
        (error: Error) =>
          error.message.includes("DEMOS_PLAYLIST_URL must be") &&
          error.message.includes(
            "https://www.youtube.com/playlist?list=<id>",
          ) &&
          error.message.endsWith(`Received: ${value}`),
      );
    });
  });
}
