const WORDS_WITH_FLAG_VALUES = /--[\w-]+ [^-\s]\S*|\S+/g;

export function CommandWords({ text }: { text: string }) {
  return text.match(WORDS_WITH_FLAG_VALUES)?.flatMap((word, index) => [
    index > 0 ? " " : "",
    <span
      key={index}
      className="inline-block max-w-full indent-0 wrap-anywhere"
    >
      {word}
    </span>,
  ]);
}
