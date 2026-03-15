const BRL_KEYWORDS = new Set([
  "trust_me_bro", "chat_is_this_real", "wait_hold_up",
  "nah_bro", "on_repeat", "run_it_back", "let_him_cook", "take_this",
  "ghosted", "mission_abort", "skip_this_one",
]);

const BRL_BOOLEANS = new Set(["fr_fr", "cap"]);

const BRL_BUILTINS = new Set(["say_my_name"]);

type TokenType =
  | "keyword"
  | "fn"
  | "string"
  | "number"
  | "comment"
  | "operator"
  | "paren"
  | "bool"
  | "builtin"
  | "text";

type BrlToken = {
  type: TokenType;
  value: string;
};

const OPERATORS = new Set([
  "+", "-", "*", "/", "%", "=", "!", "<", ">",
  "&", "|", "^", "~", "?", ":",
]);

const PARENS = new Set(["(", ")", "{", "}", "[", "]"]);

export function tokenizeBrl(code: string): BrlToken[] {
  const tokens: BrlToken[] = [];
  let i = 0;

  while (i < code.length) {
    const ch = code[i] ?? "";

    if (ch === "#") {
      let j = i;
      while (j < code.length && code[j] !== "\n") j++;
      tokens.push({ type: "comment", value: code.slice(i, j) });
      i = j;
      continue;
    }

    if (ch === '"') {
      let j = i + 1;
      while (j < code.length && code[j] !== '"') {
        if (code[j] === "\\") j++;
        j++;
      }
      if (j < code.length) j++;
      tokens.push({ type: "string", value: code.slice(i, j) });
      i = j;
      continue;
    }

    if (/[0-9]/.test(ch)) {
      let j = i;
      while (j < code.length && /[0-9.]/.test(code[j] ?? "")) j++;
      tokens.push({ type: "number", value: code.slice(i, j) });
      i = j;
      continue;
    }

    if (/[a-zA-Z_]/.test(ch)) {
      let j = i;
      while (j < code.length && /[a-zA-Z0-9_]/.test(code[j] ?? "")) j++;
      const word = code.slice(i, j);

      if (BRL_KEYWORDS.has(word)) {
        tokens.push({ type: "keyword", value: word });
      } else if (BRL_BOOLEANS.has(word)) {
        tokens.push({ type: "bool", value: word });
      } else if (BRL_BUILTINS.has(word)) {
        tokens.push({ type: "builtin", value: word });
      } else {
        const next = code.slice(j).match(/^\s*\(/);
        tokens.push({ type: next ? "fn" : "text", value: word });
      }
      i = j;
      continue;
    }

    if (OPERATORS.has(ch)) {
      let j = i + 1;
      while (j < code.length && OPERATORS.has(code[j] ?? "")) j++;
      tokens.push({ type: "operator", value: code.slice(i, j) });
      i = j;
      continue;
    }

    if (PARENS.has(ch)) {
      tokens.push({ type: "paren", value: ch });
      i++;
      continue;
    }

    tokens.push({ type: "text", value: ch });
    i++;
  }

  return tokens;
}

export type { BrlToken, TokenType };
