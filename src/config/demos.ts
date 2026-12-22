export const DEFAULT_DEMOS_PLAYLIST_URL: string =
  "https://www.youtube.com/playlist?list=PLjwsVPlDvIRhxrhwDtB5Gd7EVqsTWl8K_";

const YOUTUBE_ORIGINS = ["https://youtube.com", "https://www.youtube.com"];

function playlistId(value: string): string | null {
  if (!URL.canParse(value)) return null;
  const { origin, pathname, searchParams } = new URL(value);
  const ids = searchParams.getAll("list");
  const isPlaylist =
    YOUTUBE_ORIGINS.includes(origin) &&
    pathname === "/playlist" &&
    ids.length === 1 &&
    /^[\w-]+$/.test(ids[0]);
  return isPlaylist ? ids[0] : null;
}

export function demosPlaylistUrl(
  value: string | undefined = process.env.DEMOS_PLAYLIST_URL,
): string | null {
  const url = (value ?? DEFAULT_DEMOS_PLAYLIST_URL).trim();
  if (url === "") return null;
  const id = playlistId(url);
  if (id === null) {
    throw new Error(
      `DEMOS_PLAYLIST_URL must be empty or a YouTube playlist URL such as https://www.youtube.com/playlist?list=<id>. Received: ${value}`,
    );
  }
  return `https://www.youtube.com/playlist?list=${id}`;
}
