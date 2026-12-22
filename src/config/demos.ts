export const DEMOS_PLAYLIST_URL: string = "https://www.youtube.com/playlist?list=PLjwsVPlDvIRhxrhwDtB5Gd7EVqsTWl8K_";

const PLAYLIST_URL_PATTERN =
  /^https:\/\/www\.youtube\.com\/playlist\?list=[\w-]+$/;

export function demosPlaylistUrl(
  value: string = DEMOS_PLAYLIST_URL,
): string | null {
  if (value === "") return null;
  if (!PLAYLIST_URL_PATTERN.test(value)) {
    throw new Error(
      `DEMOS_PLAYLIST_URL must match https://www.youtube.com/playlist?list=<id> with no other parameter. Received: ${value}`,
    );
  }
  return value;
}
