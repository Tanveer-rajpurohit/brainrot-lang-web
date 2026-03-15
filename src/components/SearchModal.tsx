"use client";

import { useEffect, useState, useCallback, useRef } from "react";
import Link from "next/link";
import { Search, FileText, ArrowUp, ArrowDown, CornerDownLeft } from "lucide-react";
import { navSections, type NavItem } from "@/lib/nav";

const allItems: NavItem[] = navSections.flatMap((s) => s.items);

type SearchModalProps = {
  onClose: () => void;
};

export const SearchModal = ({ onClose }: SearchModalProps): React.ReactElement => {
  const [query, setQuery] = useState("");
  const [activeIdx, setActiveIdx] = useState(0);
  const inputRef = useRef<HTMLInputElement>(null);
  const prevQueryRef = useRef(query);

  const results = query.trim()
    ? allItems.filter((item) =>
        item.title.toLowerCase().includes(query.toLowerCase())
      )
    : allItems.slice(0, 8);

  if (prevQueryRef.current !== query) {
    prevQueryRef.current = query;
    setActiveIdx(0);
  }

  useEffect(() => {
    inputRef.current?.focus();
  }, []);

  const handleKeyDown = useCallback(
    (e: React.KeyboardEvent<HTMLInputElement>): void => {
      if (e.key === "ArrowDown") {
        e.preventDefault();
        setActiveIdx((i) => Math.min(i + 1, results.length - 1));
      } else if (e.key === "ArrowUp") {
        e.preventDefault();
        setActiveIdx((i) => Math.max(i - 1, 0));
      } else if (e.key === "Enter" && results[activeIdx]) {
        const href = results[activeIdx]?.href;
        if (href) window.location.href = href;
        onClose();
      } else if (e.key === "Escape") {
        onClose();
      }
    },
    [results, activeIdx, onClose]
  );

  return (
    <div
      className="fixed inset-0 z-50 flex items-start justify-center pt-20 px-4"
      onClick={onClose}
    >
      <div className="absolute inset-0 bg-black/20 dark:bg-black/60 backdrop-blur-sm" />

      <div
        className="relative w-full max-w-lg bg-[var(--background)] border border-[var(--border)] rounded-xl overflow-hidden shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Input row */}
        <div className="flex items-center gap-3 px-4 py-3.5 border-b border-[var(--border)]">
          <Search size={15} className="text-[var(--muted)] shrink-0" strokeWidth={1.75} />
          <input
            ref={inputRef}
            type="text"
            placeholder="Search documentation..."
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            onKeyDown={handleKeyDown}
            className="flex-1 bg-transparent text-sm outline-none placeholder:text-[var(--muted)]"
          />
          <kbd className="hidden sm:block text-xs border border-[var(--border)] rounded px-1.5 py-0.5 font-mono text-[var(--muted)]">
            ESC
          </kbd>
        </div>

        {/* Results */}
        <ul className="max-h-64 overflow-y-auto">
          {results.length === 0 ? (
            <li className="px-4 py-8 text-sm text-center text-[var(--muted)]">
              No results for &ldquo;{query}&rdquo;
            </li>
          ) : (
            results.map((item, idx) => (
              <li key={item.href}>
                <Link
                  href={item.href}
                  onClick={onClose}
                  className={[
                    "flex items-center gap-3 px-4 py-2.5 text-sm transition-colors",
                    idx === activeIdx
                      ? "bg-[var(--foreground)]/5"
                      : "text-[var(--muted)] hover:bg-[var(--foreground)]/[0.02]",
                  ].join(" ")}
                >
                  <FileText size={13} className="text-[var(--muted)] shrink-0" strokeWidth={1.5} />
                  <span>{item.title}</span>
                </Link>
              </li>
            ))
          )}
        </ul>

        {/* Footer */}
        <div className="flex items-center gap-4 px-4 py-2.5 border-t border-[var(--border)] text-xs text-[var(--muted)]">
          <span className="flex items-center gap-1">
            <ArrowUp size={10} />
            <ArrowDown size={10} />
            navigate
          </span>
          <span className="flex items-center gap-1">
            <CornerDownLeft size={10} />
            select
          </span>
        </div>
      </div>
    </div>
  );
};
