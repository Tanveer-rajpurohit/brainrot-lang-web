"use client";

import Link from "next/link";
import { useState, useEffect, useCallback } from "react";
import { Brain, Search, Menu, X } from "lucide-react";
import { Sidebar } from "@/components/Sidebar";
import { ThemeToggle } from "@/components/ThemeToggle";
import { SearchModal } from "@/components/SearchModal";

type DocsLayoutProps = {
  children: React.ReactNode;
};

export default function DocsLayout({ children }: DocsLayoutProps): React.ReactElement {
  const [searchOpen, setSearchOpen] = useState(false);
  const [mobileNavOpen, setMobileNavOpen] = useState(false);

  const openSearch = useCallback((): void => setSearchOpen(true), []);
  const closeSearch = useCallback((): void => setSearchOpen(false), []);
  const closeMobileNav = useCallback((): void => setMobileNavOpen(false), []);

  useEffect(() => {
    const handler = (e: KeyboardEvent): void => {
      if ((e.ctrlKey || e.metaKey) && e.key === "k") {
        e.preventDefault();
        setSearchOpen((prev) => !prev);
      }
    };
    window.addEventListener("keydown", handler);
    return () => window.removeEventListener("keydown", handler);
  }, []);

  return (
    <div className="min-h-screen bg-[var(--background)] text-[var(--foreground)]">
      {/* Navbar */}
      <header className="fixed top-0 left-0 right-0 z-40 h-14 flex items-center border-b border-[var(--border)] bg-[var(--background)]/80 backdrop-blur-xl">
        <div className="w-[260px] shrink-0 flex items-center px-5 gap-2.5 border-r border-[var(--border)] h-full">
          <Link href="/" className="flex items-center gap-2 font-semibold text-sm tracking-tight">
            <Brain size={17} strokeWidth={1.75} />
            BrainRot Lang
          </Link>
        </div>

        <div className="flex-1 flex items-center justify-end px-5 gap-3">
          <button
            onClick={() => setMobileNavOpen(true)}
            className="lg:hidden w-8 h-8 flex items-center justify-center border border-[var(--border)] rounded-md cursor-pointer hover:bg-[var(--foreground)]/5"
            aria-label="Open navigation"
          >
            <Menu size={15} strokeWidth={1.75} />
          </button>
          <ThemeToggle />
        </div>
      </header>

      {/* Mobile drawer */}
      {mobileNavOpen && (
        <div className="fixed inset-0 z-50 lg:hidden" onClick={closeMobileNav}>
          <div className="absolute inset-0 bg-black/30 dark:bg-black/60 backdrop-blur-sm" />
          <aside
            className="absolute left-0 top-0 h-full w-72 bg-[var(--background)] border-r border-[var(--border)] flex flex-col"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between px-5 h-14 border-b border-[var(--border)] shrink-0">
              <Link href="/" className="flex items-center gap-2 font-semibold text-sm" onClick={closeMobileNav}>
                <Brain size={16} strokeWidth={1.75} />
                BrainRot Lang
              </Link>
              <button
                onClick={closeMobileNav}
                className="w-7 h-7 flex items-center justify-center cursor-pointer hover:bg-[var(--foreground)]/5 rounded-md"
                aria-label="Close navigation"
              >
                <X size={15} strokeWidth={1.75} />
              </button>
            </div>
            <SearchButton onOpen={openSearch} />
            <div className="flex-1 overflow-y-auto">
              <Sidebar />
            </div>
          </aside>
        </div>
      )}

      <div className="flex pt-14">
        {/* Left sidebar */}
        <aside className="hidden lg:flex flex-col fixed left-0 top-14 bottom-0 w-[260px] border-r border-[var(--border)]">
          <SearchButton onOpen={openSearch} />
          <div className="flex-1 overflow-y-auto">
            <Sidebar />
          </div>
        </aside>

        {/* Content */}
        <main className="flex-1 lg:ml-[260px] min-w-0 px-8 py-10">
          {children}
        </main>
      </div>

      {searchOpen && <SearchModal onClose={closeSearch} />}
    </div>
  );
}

type SearchButtonProps = { onOpen: () => void };

const SearchButton = ({ onOpen }: SearchButtonProps): React.ReactElement => (
  <button
    onClick={onOpen}
    className="mx-3 mt-3 mb-1 flex items-center gap-2.5 w-[calc(100%-1.5rem)] px-3 py-2 border border-[var(--border)] rounded-lg text-sm text-[var(--muted)] hover:border-[var(--foreground)]/15 hover:bg-[var(--foreground)]/[0.02] cursor-pointer shrink-0"
    aria-label="Search documentation"
  >
    <Search size={13} strokeWidth={1.75} />
    <span className="flex-1 text-left text-xs">Search docs...</span>
    <kbd className="hidden sm:block text-xs border border-[var(--border)] rounded px-1.5 py-0.5 font-mono leading-none text-[var(--muted)]">
      Ctrl K
    </kbd>
  </button>
);
