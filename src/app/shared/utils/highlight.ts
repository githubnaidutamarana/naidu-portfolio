/** A run of code and the CSS class that colors it ('' = plain text). */
export interface CodeToken {
  type: string;
  text: string;
}

/*
 * One left-to-right pass where the first matching alternative wins, so a keyword inside a
 * string or comment is never re-colored. Covers what the C# and JavaScript samples use.
 */
const TOKEN = new RegExp(
  [
    String.raw`(?<comment>\/\/[^\n]*)`,
    String.raw`(?<string>'(?:\\.|[^'\\\n])*'|"(?:\\.|[^"\\\n])*")`,
    String.raw`(?<attr>(?<=\[)[A-Z]\w*(?=[\](]))`,
    String.raw`(?<keyword>\b(?:public|private|readonly|class|async|await|return|const|let|var|function|new|this|int|true|false|null)\b)`,
    String.raw`(?<fn>\b[A-Za-z_]\w*(?=\())`,
    String.raw`(?<type>\b[A-Z]\w*)`,
    String.raw`(?<number>\b\d+\b)`,
  ].join('|'),
  'g',
);

/** Splits code into tokens for syntax coloring. Joining every token's text gives back the input. */
export function highlight(code: string): CodeToken[] {
  const tokens: CodeToken[] = [];
  let last = 0;
  for (const match of code.matchAll(TOKEN)) {
    const start = match.index ?? 0;
    if (start > last) tokens.push({ type: '', text: code.slice(last, start) });
    const [kind] = Object.entries(match.groups ?? {}).find(([, value]) => value !== undefined) ?? [''];
    tokens.push({ type: kind ? `tok-${kind}` : '', text: match[0] });
    last = start + match[0].length;
  }
  if (last < code.length) tokens.push({ type: '', text: code.slice(last) });
  return tokens;
}
