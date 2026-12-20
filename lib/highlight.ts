export type TokenKind = "keyword" | "string" | "type" | "muted" | "plain";

export interface Token {
  kind: TokenKind;
  text: string;
}

export interface Line {
  number: number;
  tokens: (Token & { column: number })[];
}

const KEYWORDS = new Set([
  "async",
  "await",
  "break",
  "case",
  "class",
  "const",
  "default",
  "else",
  "enum",
  "extends",
  "false",
  "final",
  "for",
  "if",
  "import",
  "late",
  "null",
  "required",
  "return",
  "static",
  "switch",
  "this",
  "true",
  "var",
  "void",
  "while",
]);

const LEXEME =
  /'(?:[^'\\]|\\.)*'|"(?:[^"\\]|\\.)*"|\/\/.*|[A-Za-z_]\w*|=>|\|\||\s+|./g;
const PUNCTUATION = /^(?:=>|\|\||[{}()[\];,.:=+!?<>-])$/;
const INTERPOLATION = /(\$\{[^}]*\}|\$[A-Za-z_]\w*)/;

function classify(lexeme: string): Token[] {
  if (lexeme.startsWith("'") || lexeme.startsWith('"')) {
    return lexeme
      .split(INTERPOLATION)
      .filter(Boolean)
      .map((part) => ({
        kind: part.startsWith("$") ? "plain" : "string",
        text: part,
      }));
  }
  if (lexeme.startsWith("//")) return [{ kind: "muted", text: lexeme }];
  if (KEYWORDS.has(lexeme)) return [{ kind: "keyword", text: lexeme }];
  if (/^[A-Z]\w*$/.test(lexeme)) return [{ kind: "type", text: lexeme }];
  if (PUNCTUATION.test(lexeme)) return [{ kind: "muted", text: lexeme }];
  return [{ kind: "plain", text: lexeme }];
}

function merge(tokens: Token[]): Token[] {
  const merged: Token[] = [];
  for (const token of tokens) {
    const last = merged.at(-1);
    if (last && (last.kind === token.kind || token.text.trim() === "")) {
      last.text += token.text;
    } else {
      merged.push({ ...token });
    }
  }
  return merged;
}

export function highlight(code: string): Line[] {
  return code.split("\n").map((source, index) => {
    let column = 0;
    const tokens = merge(
      (source.match(LEXEME) ?? []).flatMap((lexeme) => classify(lexeme)),
    ).map((token) => {
      const positioned = { ...token, column };
      column += token.text.length;
      return positioned;
    });
    return { number: index + 1, tokens };
  });
}
