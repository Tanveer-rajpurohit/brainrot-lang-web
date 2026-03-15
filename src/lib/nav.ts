export type NavItem = {
  title: string;
  href: string;
};

export type NavSection = {
  title: string;
  items: NavItem[];
};

export const navSections: NavSection[] = [
  {
    title: "Get Started",
    items: [
      { title: "Introduction", href: "/docs" },
      { title: "Install", href: "/docs/install" },
      { title: "Quickstart", href: "/docs/quickstart" },
    ],
  },
  {
    title: "Language",
    items: [
      { title: "Keywords", href: "/docs/keywords" },
      { title: "Syntax", href: "/docs/syntax" },
      { title: "Types", href: "/docs/types" },
      { title: "Examples", href: "/docs/examples" },
    ],
  },
  {
    title: "CLI",
    items: [
      { title: "Commands", href: "/docs/cli" },
      { title: "Flags", href: "/docs/flags" },
    ],
  },
  {
    title: "Reference",
    items: [
      { title: "Grammar", href: "/docs/grammar" },
      { title: "AST", href: "/docs/ast" },
      { title: "Errors", href: "/docs/errors" },
    ],
  },
];
