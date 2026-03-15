"use client";

import { useState, useCallback } from "react";
import { Copy, Check } from "lucide-react";
import { tokenizeBrl } from "@/lib/tokenizer";

const TOKEN_CLASS_MAP: Record<string, string> = {
  keyword: "brt-keyword",
  fn: "brt-fn",
  string: "brt-string",
  number: "brt-number",
  comment: "brt-comment",
  operator: "brt-operator",
  paren: "",
  bool: "brt-bool",
  builtin: "brt-builtin",
  text: "",
};

const KANAGAWA_CLASS_MAP: Record<string, string> = {
  keyword: "tok-keyword",
  fn: "tok-fn",
  string: "tok-string",
  number: "tok-number",
  comment: "tok-comment",
  operator: "tok-operator",
  paren: "tok-paren",
  bool: "tok-bool",
  builtin: "tok-builtin",
  text: "",
};

function renderTokens(code: string, classMap: Record<string, string>): React.ReactNode {
  return tokenizeBrl(code).map((token, idx) => {
    const cls = classMap[token.type] ?? "";
    return cls ? (
      <span key={idx} className={cls}>{token.value}</span>
    ) : (
      <span key={idx}>{token.value}</span>
    );
  });
}

type CodeBlockProps = {
  code: string;
  language?: string;
  filename?: string;
  showLineNumbers?: boolean;
  title?: string;
  variant?: "default" | "kanagawa";
};

export const CodeBlock = ({
  code,
  language = "text",
  filename,
  showLineNumbers = false,
  title,
  variant = "default",
}: CodeBlockProps): React.ReactElement => {
  const [copied, setCopied] = useState(false);

  const copyToClipboard = useCallback(async (): Promise<void> => {
    try {
      await navigator.clipboard.writeText(code);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      /* clipboard unavailable */
    }
  }, [code]);

  const lines = code.split("\n");
  const label = title ?? filename ?? language;
  const isKanagawa = variant === "kanagawa";
  const isBrt = language === "brt";
  const classMap = isKanagawa ? KANAGAWA_CLASS_MAP : TOKEN_CLASS_MAP;

  return (
    <div
      className={[
        "my-5 rounded-lg overflow-hidden font-mono",
        isKanagawa
          ? "kanagawa border border-[#2A2A37]"
          : "border border-black/8 dark:border-white/8",
      ].join(" ")}
    >
      {/* Toolbar */}
      <div
        className={[
          "flex items-center justify-between gap-3 px-4 py-2 border-b",
          isKanagawa
            ? "bg-[#16161D] border-[#2A2A37]"
            : "bg-black/[0.02] dark:bg-white/[0.02] border-black/8 dark:border-white/8",
        ].join(" ")}
      >
        <div className="flex items-center gap-2">
          {isKanagawa && (
            <div className="flex items-center gap-1.5 mr-2">
              <span className="w-2.5 h-2.5 rounded-full bg-[#FF5F57]/80" />
              <span className="w-2.5 h-2.5 rounded-full bg-[#FFBD2E]/80" />
              <span className="w-2.5 h-2.5 rounded-full bg-[#28C840]/80" />
            </div>
          )}
          <span
            className={[
              "text-xs font-mono tracking-tight",
              isKanagawa ? "text-[#727169]" : "text-black/40 dark:text-white/40",
            ].join(" ")}
          >
            {label}
          </span>
        </div>

        <button
          onClick={copyToClipboard}
          aria-label={copied ? "Copied" : "Copy code"}
          className={[
            "flex items-center gap-1.5 text-xs px-2.5 py-1 rounded transition-colors cursor-pointer",
            isKanagawa
              ? copied
                ? "text-[#98BB6C] bg-[#98BB6C]/10"
                : "text-[#727169] hover:text-[#DCD7BA] hover:bg-white/5"
              : copied
                ? "text-black dark:text-white bg-black/5 dark:bg-white/5"
                : "text-black/35 dark:text-white/35 hover:text-black dark:hover:text-white hover:bg-black/5 dark:hover:bg-white/5",
          ].join(" ")}
        >
          {copied ? <Check size={12} strokeWidth={2.5} /> : <Copy size={12} strokeWidth={1.75} />}
          <span>{copied ? "Copied" : "Copy"}</span>
        </button>
      </div>

      {/* Code */}
      <pre
        className={[
          "overflow-x-auto text-[13px] leading-[1.75]",
          isKanagawa ? "bg-[#1F1F28]" : "bg-[var(--code-bg)]",
        ].join(" ")}
      >
        <code>
          {showLineNumbers ? (
            <table className="w-full border-collapse">
              <tbody>
                {lines.map((line, idx) => (
                  <tr
                    key={idx}
                    className={
                      isKanagawa
                        ? "hover:bg-white/[0.03]"
                        : "hover:bg-black/[0.02] dark:hover:bg-white/[0.02]"
                    }
                  >
                    <td
                      className={[
                        "select-none text-right pr-4 pl-4 py-0 text-xs w-10 border-r",
                        isKanagawa
                          ? "text-[#727169]/60 border-[#2A2A37]"
                          : "text-black/20 dark:text-white/20 border-black/5 dark:border-white/5",
                      ].join(" ")}
                    >
                      {idx + 1}
                    </td>
                    <td className="pl-4 pr-4 py-0">
                      {isBrt ? renderTokens(line, classMap) : <span>{line}</span>}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          ) : (
            <div className="px-5 py-4">
              {isBrt ? renderTokens(code, classMap) : <span>{code}</span>}
            </div>
          )}
        </code>
      </pre>
    </div>
  );
};
