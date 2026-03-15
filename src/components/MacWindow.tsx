"use client";

import { useState, useCallback } from "react";
import { Copy, Check } from "lucide-react";
import { tokenizeBrl } from "@/lib/tokenizer";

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

type MacWindowProps = {
  filename?: string;
  code: string;
  language?: string;
  className?: string;
};

export const MacWindow = ({
  filename = "fibonacci.brl",
  code,
  language = "brl",
  className = "",
}: MacWindowProps): React.ReactElement => {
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

  return (
    <div
      className={[
        "rounded-xl overflow-hidden kanagawa border border-[#2A2A37] shadow-2xl shadow-black/20",
        className,
      ].join(" ")}
    >
      {/* Title bar */}
      <div className="flex items-center px-5 py-3 bg-[#16161D] border-b border-[#2A2A37]">
        <div className="flex items-center gap-2">
          <span className="w-3 h-3 rounded-full bg-[#FF5F57]" />
          <span className="w-3 h-3 rounded-full bg-[#FFBD2E]" />
          <span className="w-3 h-3 rounded-full bg-[#28C840]" />
        </div>
        
        <span className="flex-1 text-center text-xs font-mono text-[#727169] select-none ml-6">
          {filename}
        </span>
        
        <button
          onClick={copyToClipboard}
          className="flex items-center justify-center w-8 h-8 rounded-md transition-colors text-[#727169] hover:text-[#DCD7BA] hover:bg-white/5 cursor-pointer -mr-2"
          aria-label="Copy code snippet"
          title="Copy code"
        >
          {copied ? <Check size={14} strokeWidth={2.5} className="text-[#98BB6C]" /> : <Copy size={14} strokeWidth={1.75} />}
        </button>
      </div>

      {/* Code body with line numbers */}
      <div className="overflow-x-auto bg-[#1F1F28] py-4">
        <table className="w-full border-collapse">
          <tbody>
            {lines.map((line, idx) => (
              <tr key={idx} className="hover:bg-white/[0.02]">
                <td className="select-none text-right pr-4 pl-5 py-0 text-[#727169]/40 text-xs w-10 border-r border-[#2A2A37]/40 font-mono leading-[1.9]">
                  {idx + 1}
                </td>
                <td className="pl-5 pr-6 py-0 font-mono text-[13px] leading-[1.9] whitespace-pre">
                  {language === "brl" ? renderKanagawa(line) : <span>{line}</span>}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};

function renderKanagawa(code: string): React.ReactNode {
  return tokenizeBrl(code).map((token, idx) => {
    const cls = KANAGAWA_CLASS_MAP[token.type] ?? "";
    return cls ? (
      <span key={idx} className={cls}>{token.value}</span>
    ) : (
      <span key={idx}>{token.value}</span>
    );
  });
}
