"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";
import { ChevronDown } from "lucide-react";
import { navSections } from "@/lib/nav";

export const Sidebar = (): React.ReactElement => {
  const pathname = usePathname();
  const [openSections, setOpenSections] = useState<Record<string, boolean>>({
    "Get Started": true,
    Language: true,
    CLI: true,
    Reference: true,
  });

  const toggleSection = (title: string): void => {
    setOpenSections((prev) => ({ ...prev, [title]: !prev[title] }));
  };

  return (
    <nav className="flex flex-col gap-0.5 py-3 px-3" aria-label="Documentation navigation">
      {navSections.map((section) => {
        const isOpen = openSections[section.title] ?? true;
        return (
          <div key={section.title} className="mb-1">
            <button
              onClick={() => toggleSection(section.title)}
              className="flex items-center justify-between w-full text-left px-2 py-1.5 mb-0.5 rounded-md hover:bg-[var(--foreground)]/5 cursor-pointer group"
            >
              <span className="text-[11px] font-semibold uppercase tracking-widest text-[var(--muted)]">
                {section.title}
              </span>
              <ChevronDown
                size={12}
                strokeWidth={2.5}
                className={[
                  "text-[var(--muted)] opacity-50 transition-transform duration-200",
                  isOpen ? "rotate-0" : "-rotate-90",
                ].join(" ")}
              />
            </button>

            {isOpen && (
              <ul className="flex flex-col">
                {section.items.map((item) => {
                  const isActive =
                    item.href === "/docs"
                      ? pathname === "/docs"
                      : pathname === item.href ||
                        pathname.startsWith(item.href + "/");

                  return (
                    <li key={item.href}>
                      <Link
                        href={item.href}
                        className={[
                          "flex items-center text-[13px] rounded-md px-3 py-1.5 my-[1px] transition-colors",
                          isActive
                            ? "border-l-2 border-[var(--foreground)] font-medium bg-[var(--foreground)]/[0.04] pl-2.5"
                            : "text-[var(--muted)] hover:text-[var(--foreground)] hover:bg-[var(--foreground)]/[0.03]",
                        ].join(" ")}
                      >
                        {item.title}
                      </Link>
                    </li>
                  );
                })}
              </ul>
            )}
          </div>
        );
      })}
    </nav>
  );
};
