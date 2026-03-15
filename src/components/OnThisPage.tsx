"use client";

import { useEffect, useState } from "react";

type Heading = {
  id: string;
  text: string;
  level: 2 | 3;
};

type OnThisPageProps = {
  headings: Heading[];
};

export const OnThisPage = ({ headings }: OnThisPageProps): React.ReactElement => {
  const [active, setActive] = useState<string>("");

  useEffect(() => {
    if (headings.length === 0) return;

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries.filter((e) => e.isIntersecting);
        if (visible.length > 0) {
          const topmost = visible.reduce((a, b) =>
            a.boundingClientRect.top < b.boundingClientRect.top ? a : b
          );
          setActive(topmost.target.id);
        }
      },
      { rootMargin: "-80px 0px -60% 0px", threshold: 0 }
    );

    const elements = headings.flatMap((h) => {
      const el = document.getElementById(h.id);
      return el ? [el] : [];
    });

    elements.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, [headings]);

  if (headings.length === 0) return <></>;

  return (
    <nav aria-label="On this page">
      <p className="text-[11px] font-semibold uppercase tracking-widest text-[var(--muted)] mb-3 px-1">
        On this page
      </p>
      <ul className="flex flex-col">
        {headings.map((heading) => {
          const isActive = active === heading.id;
          return (
            <li key={heading.id}>
              <a
                href={`#${heading.id}`}
                className={[
                  "block text-xs py-1 px-1 transition-colors leading-relaxed border-l-2",
                  heading.level === 3 ? "pl-3" : "",
                  isActive
                    ? "border-[var(--foreground)] font-medium"
                    : "border-transparent text-[var(--muted)] hover:text-[var(--foreground)]",
                ].join(" ")}
              >
                {heading.text}
              </a>
            </li>
          );
        })}
      </ul>
    </nav>
  );
};
