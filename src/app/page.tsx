"use client";

import Link from "next/link";
import { useState, useEffect, useRef } from "react";
import { Brain, Github, ArrowRight, Terminal, Cpu, Globe, Zap, BookOpen, Download } from "lucide-react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { MacWindow } from "@/components/MacWindow";
import { ThemeToggle } from "@/components/ThemeToggle";

gsap.registerPlugin(ScrollTrigger);

const EDITOR_CODE = `trust_me_bro MAX = 100

let_him_cook isPrime(n) {
    chat_is_this_real (n < 2) {
        take_this cap
    }
    run_it_back (trust_me_bro i = 2; i * i <= n; i += 1) {
        chat_is_this_real (n % i == 0) {
            take_this cap
        }
    }
    take_this fr_fr
}

let_him_cook main() {
    trust_me_bro count = 0
    run_it_back (trust_me_bro n = 2; n <= MAX; n += 1) {
        chat_is_this_real (isPrime(n)) {
            say_my_name(n)
            count += 1
        }
    }
    say_my_name("Total primes: ")
    say_my_name(count)
}`;

const KEYWORD_MAP = [
  { brl: "trust_me_bro", std: "var", desc: "Variable declaration" },
  { brl: "let_him_cook", std: "function", desc: "Function definition" },
  { brl: "chat_is_this_real", std: "if", desc: "Conditional" },
  { brl: "nah_bro", std: "else", desc: "Else branch" },
  { brl: "run_it_back", std: "for", desc: "For loop" },
  { brl: "take_this", std: "return", desc: "Return value" },
  { brl: "say_my_name", std: "print", desc: "Print to stdout" },
  { brl: "fr_fr", std: "true", desc: "Boolean true" },
  { brl: "cap", std: "false", desc: "Boolean false" },
];

const FEATURES = [
  {
    icon: Cpu,
    title: "Full Interpreter Pipeline",
    desc: "Lexer, Parser, AST builder, and tree-walking evaluator — built from scratch in Go. Every stage of compilation, laid bare.",
  },
  {
    icon: Zap,
    title: "14 Meme Keywords",
    desc: "trust_me_bro for var. let_him_cook for function. chat_is_this_real for if. Every keyword is internet slang you already know.",
  },
  {
    icon: Globe,
    title: "Cross-Platform Binary",
    desc: "Single static binary. No runtime, no dependencies. Cross-compile to Windows, macOS, or Linux in one command.",
  },
  {
    icon: BookOpen,
    title: "Educational Design",
    desc: "Clean Go source code that teaches real compiler concepts — scoping, closures, recursion, error recovery — through a language that makes you laugh.",
  },
];

type OsTab = "windows" | "mac" | "linux";

const RELEASE_URL = "https://github.com/Tanveer-rajpurohit/brainrot-lang/releases/tag/v1.0.2";

const INSTALL_CMDS: Record<OsTab, { cmd: string; label: string }> = {
  windows: {
    label: "PowerShell",
    cmd: `# 1. Download brainrot.exe from GitHub Releases
#    ${RELEASE_URL}

# 2. Create a folder and move the exe
mkdir C:\\Users\\USERNAME\\brainrot
move brainrot.exe C:\\Users\\USERNAME\\brainrot\\

# 3. Add C:\\Users\\USERNAME\\brainrot to your system PATH
#    Settings → System → About → Advanced System Settings
#    → Environment Variables → Path → New → C:\\Users\\USERNAME\\brainrot

# 4. Open a new terminal and verify
brainrot help`,
  },
  mac: {
    label: "Terminal",
    cmd: `# 1. Download the binary from GitHub Releases
#    ${RELEASE_URL}

# 2. Make it executable and move to PATH
chmod +x brainrot
sudo mv brainrot /usr/local/bin/

# 3. Verify
brainrot help`,
  },
  linux: {
    label: "Terminal",
    cmd: `# 1. Download the binary from GitHub Releases
#    ${RELEASE_URL}

# 2. Make it executable and move to PATH
chmod +x brainrot
sudo mv brainrot /usr/local/bin/

# 3. Verify
brainrot help`,
  },
};

function detectOs(): OsTab {
  if (typeof navigator === "undefined") return "windows";
  const ua = navigator.userAgent.toLowerCase();
  if (ua.includes("mac")) return "mac";
  if (ua.includes("linux")) return "linux";
  return "windows";
}

export default function HomePage(): React.ReactElement {
  const [osTab, setOsTab] = useState<OsTab>(detectOs);

  const editorSectionRef = useRef<HTMLDivElement>(null);
  const editorWindowRef = useRef<HTMLDivElement>(null);
  const featuresRef = useRef<HTMLDivElement>(null);
  const installRef = useRef<HTMLDivElement>(null);
  const keywordsRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.fromTo(
        "[data-hero]",
        { opacity: 0, y: 40 },
        { opacity: 1, y: 0, duration: 0.8, stagger: 0.12, ease: "power3.out" }
      );

      if (editorSectionRef.current && editorWindowRef.current) {
        gsap.fromTo(
          editorWindowRef.current,
          { scale: 0.85, opacity: 0, y: 60 },
          {
            scale: 1,
            opacity: 1,
            y: 0,
            duration: 1.2,
            ease: "power2.out",
            scrollTrigger: {
              trigger: editorSectionRef.current,
              start: "top 80%",
              end: "top 20%",
              scrub: 1,
            },
          }
        );
      }

      if (featuresRef.current) {
        gsap.fromTo(
          featuresRef.current.children,
          { opacity: 0, y: 50 },
          {
            opacity: 1,
            y: 0,
            duration: 0.6,
            stagger: 0.1,
            ease: "power2.out",
            scrollTrigger: {
              trigger: featuresRef.current,
              start: "top 85%",
              once: true,
            },
          }
        );
      }

      if (keywordsRef.current) {
        gsap.fromTo(
          keywordsRef.current,
          { opacity: 0, y: 30 },
          {
            opacity: 1,
            y: 0,
            duration: 0.7,
            ease: "power2.out",
            scrollTrigger: {
              trigger: keywordsRef.current,
              start: "top 85%",
              once: true,
            },
          }
        );
      }

      if (installRef.current) {
        gsap.fromTo(
          installRef.current,
          { opacity: 0, y: 30 },
          {
            opacity: 1,
            y: 0,
            duration: 0.7,
            ease: "power2.out",
            scrollTrigger: {
              trigger: installRef.current,
              start: "top 85%",
              once: true,
            },
          }
        );
      }
    });

    return () => ctx.revert();
  }, []);

  return (
    <div className="min-h-screen bg-[var(--background)] text-[var(--foreground)]">
      {/* ── Navbar ── */}
      <header className="fixed top-0 left-0 right-0 z-40 h-16 flex items-center justify-between px-6 border-b border-[var(--border)] bg-[var(--background)]/80 backdrop-blur-xl">
        <Link href="/" className="flex items-center gap-2.5 font-semibold text-sm tracking-tight">
          <Brain size={18} strokeWidth={1.75} />
          BrainRot Lang
        </Link>
        <nav className="flex items-center gap-5">
          <Link
            href="/docs"
            className="text-sm font-medium text-[var(--muted)] hover:text-[var(--foreground)] transition-colors"
          >
            Docs
          </Link>
          <a
            href="https://github.com/Tanveer-rajpurohit/brainrot-lang"
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-2 text-sm font-medium text-[var(--muted)] hover:text-[var(--foreground)] transition-colors"
          >
            <Github size={16} strokeWidth={1.75} />
            GitHub
          </a>
          <ThemeToggle />
        </nav>
      </header>

      <main className="pt-16">
        {/* ── Hero Section ── */}
        <section className="relative overflow-hidden">
          <div className="max-w-5xl mx-auto px-6 pt-24 pb-20 lg:pt-36 lg:pb-28">
            <div className="flex flex-col items-center text-center gap-6">
              <div data-hero className="opacity-0">
                <span className="inline-flex items-center gap-2 text-xs font-mono border border-[var(--border)] rounded-full px-4 py-1.5 text-[var(--muted)]">
                  <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse" />
                  Open Source &middot; Built in Go
                </span>
              </div>

              <h1
                data-hero
                className="text-5xl sm:text-6xl lg:text-7xl font-bold tracking-[-0.04em] leading-[0.92] opacity-0 max-w-3xl capitalize"
              >
                Brainrot programming language
              </h1>

              <p
                data-hero
                className="text-base lg:text-lg text-[var(--muted)] leading-relaxed max-w-xl opacity-0"
              >
                Where internet memes meet compiler design. A fully functional
                interpreted language built from scratch in Go.
              </p>

              {/* OS-specific install command */}
              <div
                data-hero
                className="w-full max-w-md opacity-0"
              >
                <a
                  href={RELEASE_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-2 px-4 py-3 rounded-lg border border-[var(--border)] bg-[var(--code-bg)] font-mono text-sm hover:border-[var(--foreground)]/30 transition-colors"
                >
                  <Download size={14} className="text-[var(--muted)] shrink-0" strokeWidth={1.75} />
                  <code className="flex-1 truncate text-[var(--muted)]">
                    {osTab === "windows"
                      ? "brainrot.exe — Download from GitHub Releases"
                      : "brainrot — Download from GitHub Releases"}
                  </code>
                  <span className="text-xs text-[var(--muted)] opacity-50 shrink-0 capitalize">
                    {osTab}
                  </span>
                </a>
              </div>

              <div data-hero className="flex flex-wrap gap-3 justify-center opacity-0">
                <Link
                  href="/docs"
                  className="inline-flex items-center gap-2 px-6 py-2.5 bg-[var(--foreground)] text-[var(--background)] font-medium text-sm rounded-lg hover:opacity-90 transition-opacity"
                >
                  Get Started
                  <ArrowRight size={14} strokeWidth={2} />
                </Link>
                <a
                  href="https://github.com/Tanveer-rajpurohit/brainrot-lang"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 px-6 py-2.5 border border-[var(--border)] font-medium text-sm rounded-lg hover:bg-[var(--foreground)]/5 transition-colors"
                >
                  <Github size={14} strokeWidth={1.75} />
                  Source Code
                </a>
              </div>
            </div>
          </div>
        </section>

        {/* ── Scroll-Triggered Editor Section ── */}
        <section ref={editorSectionRef} className="py-16 lg:py-24">
          <div className="max-w-5xl mx-auto px-6">
            <div className="text-center mb-12">
              <h2 className="text-2xl sm:text-3xl font-bold tracking-tight">
                Code that speaks Gen-Z
              </h2>
              <p className="text-[var(--muted)] mt-3 max-w-lg mx-auto">
                Real programming — variables, functions, loops, recursion, closures —
                but every keyword is internet slang.
              </p>
            </div>

            <div ref={editorWindowRef} className="opacity-0">
              <MacWindow filename="primes.brl" code={EDITOR_CODE} language="brl" />
            </div>
          </div>
        </section>

        {/* ── Features Grid ── */}
        <section className="py-16 lg:py-24 border-t border-[var(--border)]">
          <div className="max-w-5xl mx-auto px-6">
            <div ref={featuresRef} className="grid sm:grid-cols-2 gap-6">
              {FEATURES.map((feature) => (
                <div
                  key={feature.title}
                  className="group border border-[var(--border)] rounded-xl p-6 hover:bg-[var(--foreground)]/[0.02] transition-colors opacity-0"
                >
                  <div className="flex items-start gap-4">
                    <div className="w-10 h-10 rounded-lg border border-[var(--border)] flex items-center justify-center shrink-0 group-hover:border-[var(--foreground)]/20 transition-colors">
                      <feature.icon size={18} strokeWidth={1.5} className="text-[var(--muted)]" />
                    </div>
                    <div>
                      <h3 className="font-semibold text-sm mb-1">{feature.title}</h3>
                      <p className="text-sm text-[var(--muted)] leading-relaxed">{feature.desc}</p>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* ── Keyword Translation ── */}
        <section className="py-16 lg:py-24 border-t border-[var(--border)]">
          <div className="max-w-5xl mx-auto px-6">
            <div className="text-center mb-12">
              <h2 className="text-2xl sm:text-3xl font-bold tracking-tight">
                Keyword translation table
              </h2>
              <p className="text-[var(--muted)] mt-3 max-w-lg mx-auto">
                Every keyword maps 1:1 to a standard programming concept. Learn
                the vibes, understand the code.
              </p>
            </div>

            <div ref={keywordsRef} className="opacity-0 max-w-2xl mx-auto">
              <div className="border border-[var(--border)] rounded-xl overflow-hidden">
                <table className="w-full text-sm">
                  <thead>
                    <tr className="border-b border-[var(--border)] bg-[var(--foreground)]/[0.02]">
                      <th className="text-left px-5 py-3 font-semibold text-xs uppercase tracking-wider text-[var(--muted)]">
                        BrainRot
                      </th>
                      <th className="text-left px-5 py-3 font-semibold text-xs uppercase tracking-wider text-[var(--muted)]">
                        Standard
                      </th>
                      <th className="text-left px-5 py-3 font-semibold text-xs uppercase tracking-wider text-[var(--muted)] hidden sm:table-cell">
                        Purpose
                      </th>
                    </tr>
                  </thead>
                  <tbody>
                    {KEYWORD_MAP.map((row) => (
                      <tr key={row.brl} className="border-b last:border-b-0 border-[var(--border)] hover:bg-[var(--foreground)]/[0.02]">
                        <td className="px-5 py-2.5 font-mono font-semibold text-[#6f42c1] dark:text-[#957FB8]">
                          {row.brl}
                        </td>
                        <td className="px-5 py-2.5 font-mono text-[var(--muted)]">
                          {row.std}
                        </td>
                        <td className="px-5 py-2.5 text-[var(--muted)] hidden sm:table-cell">
                          {row.desc}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          </div>
        </section>

        {/* ── Installation Guide ── */}
        <section className="py-16 lg:py-24 border-t border-[var(--border)]">
          <div className="max-w-5xl mx-auto px-6">
            <div ref={installRef} className="opacity-0">
              <div className="text-center mb-12">
                <h2 className="text-2xl sm:text-3xl font-bold tracking-tight">
                  Install in 3 steps
                </h2>
                <p className="text-[var(--muted)] mt-3 max-w-lg mx-auto">
                  Download the binary, move it, add to PATH. No build tools required.
                </p>
              </div>

              <div className="max-w-2xl mx-auto">
                {/* OS tabs */}
                <div className="flex gap-1 p-1 rounded-lg bg-[var(--foreground)]/[0.04] w-fit mx-auto mb-6">
                  {(["windows", "mac", "linux"] as OsTab[]).map((tab) => (
                    <button
                      key={tab}
                      onClick={() => setOsTab(tab)}
                      className={[
                        "px-4 py-1.5 text-sm font-medium rounded-md transition-all cursor-pointer capitalize",
                        osTab === tab
                          ? "bg-[var(--background)] text-[var(--foreground)] shadow-sm"
                          : "text-[var(--muted)] hover:text-[var(--foreground)]",
                      ].join(" ")}
                    >
                      {tab}
                    </button>
                  ))}
                </div>

                {/* Terminal window */}
                <div className="border border-[var(--border)] rounded-xl overflow-hidden">
                  <div className="flex items-center gap-2 px-4 py-3 border-b border-[var(--border)] bg-[var(--foreground)]/[0.02]">
                    <Terminal size={13} className="text-[var(--muted)]" strokeWidth={1.75} />
                    <span className="text-xs font-mono text-[var(--muted)]">
                      {INSTALL_CMDS[osTab].label}
                    </span>
                  </div>
                  <pre className="bg-[var(--code-bg)] text-sm font-mono leading-[1.85] px-5 py-5 overflow-x-auto">
                    <code>{INSTALL_CMDS[osTab].cmd}</code>
                  </pre>
                </div>

                {/* Steps */}
                <div className="mt-8 grid gap-4">
                  <a
                    href={RELEASE_URL}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex gap-4 items-start p-3 -m-3 rounded-lg hover:bg-[var(--foreground)]/[0.03] transition-colors"
                  >
                    <div className="w-7 h-7 rounded-full border border-[var(--border)] flex items-center justify-center shrink-0 text-xs font-mono font-bold text-[var(--muted)]">
                      1
                    </div>
                    <div>
                      <p className="text-sm font-medium">Download the binary</p>
                      <p className="text-sm text-[var(--muted)]">
                        Go to GitHub Releases and download the exe for your OS.
                      </p>
                    </div>
                  </a>
                  <div className="flex gap-4 items-start">
                    <div className="w-7 h-7 rounded-full border border-[var(--border)] flex items-center justify-center shrink-0 text-xs font-mono font-bold text-[var(--muted)]">
                      2
                    </div>
                    <div>
                      <p className="text-sm font-medium">Move to a folder</p>
                      <p className="text-sm text-[var(--muted)]">
                        {osTab === "windows"
                          ? "Create C:\\Users\\USERNAME\\brainrot, move brainrot.exe there, and add it to your system PATH."
                          : "Move the binary to /usr/local/bin/ and make it executable with chmod +x."}
                      </p>
                    </div>
                  </div>
                  <div className="flex gap-4 items-start">
                    <div className="w-7 h-7 rounded-full border border-[var(--border)] flex items-center justify-center shrink-0 text-xs font-mono font-bold text-[var(--muted)]">
                      3
                    </div>
                    <div>
                      <p className="text-sm font-medium">Verify</p>
                      <p className="text-sm text-[var(--muted)]">
                        Run <code className="bg-[var(--code-bg)] border border-[var(--border)] px-1.5 py-0.5 rounded text-xs font-mono">brainrot help</code> in
                        a new terminal.
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* ── CTA ── */}
        <section className="py-20 lg:py-28 border-t border-[var(--border)]">
          <div className="max-w-5xl mx-auto px-6 text-center">
            <h2 className="text-3xl sm:text-4xl font-bold tracking-tight mb-4">
              Ready to cook?
            </h2>
            <p className="text-[var(--muted)] mb-8 max-w-md mx-auto">
              Read the docs, explore the source, or just start writing .brl files.
            </p>
            <div className="flex flex-wrap gap-3 justify-center">
              <Link
                href="/docs"
                className="inline-flex items-center gap-2 px-6 py-3 bg-[var(--foreground)] text-[var(--background)] font-medium text-sm rounded-lg hover:opacity-90 transition-opacity"
              >
                <BookOpen size={15} strokeWidth={1.75} />
                Read the Docs
              </Link>
              <a
                href="https://github.com/Tanveer-rajpurohit/brainrot-lang"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-6 py-3 border border-[var(--border)] font-medium text-sm rounded-lg hover:bg-[var(--foreground)]/5 transition-colors"
              >
                <Download size={15} strokeWidth={1.75} />
                Download Source
              </a>
            </div>
          </div>
        </section>
      </main>

      {/* ── Footer ── */}
      <footer className="border-t border-[var(--border)] py-8 px-6">
        <div className="max-w-5xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-4">
          <div className="flex items-center gap-2 font-medium text-sm">
            <Brain size={15} strokeWidth={1.75} />
            BrainRot Lang
          </div>
          <p className="text-xs text-[var(--muted)]">
            Built with love and sigma rizz. MIT License.
          </p>
        </div>
      </footer>
    </div>
  );
}
