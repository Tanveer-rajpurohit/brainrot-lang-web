import Link from "next/link";
import { CodeBlock } from "@/components/CodeBlock";
import { OnThisPage } from "@/components/OnThisPage";

const HEADINGS = [
  { id: "first-program", text: "First Program", level: 2 as const },
  { id: "run-it", text: "Run It", level: 2 as const },
  { id: "next-steps", text: "Next Steps", level: 2 as const },
];

const HELLO_BRL = `let_him_cook main() {
    say_my_name("Hello, BrainRot!")
    trust_me_bro x = 42
    say_my_name(x)
}`;

const RUN_CMD = `brainrot run hello.brl
# Hello, BrainRot!
# 42`;

export default function QuickstartPage(): React.ReactElement {
  return (
    <div className="flex gap-12 max-w-[960px] mx-auto">
      <article className="flex-1 min-w-0 prose">
        <h1>Quickstart</h1>
        <p>Write and run your first BrainRot program in under a minute.</p>

        <h2 id="first-program">First Program</h2>
        <p>Create a file named <code>hello.brl</code> with the following content:</p>
        <CodeBlock code={HELLO_BRL} language="brl" filename="hello.brl" />

        <h2 id="run-it">Run It</h2>
        <CodeBlock code={RUN_CMD} language="bash" filename="terminal" />

        <h2 id="next-steps">Next Steps</h2>
        <ul>
          <li>Learn all <Link href="/docs/keywords">14 Keywords</Link></li>
          <li>Explore the <Link href="/docs/syntax">Syntax reference</Link></li>
          <li>Browse <Link href="/docs/examples">Examples</Link></li>
        </ul>

        <div className="mt-10 pt-6 border-t border-black/10 dark:border-white/10 flex justify-end">
          <Link href="/docs/keywords" className="inline-flex items-center gap-2 font-medium text-sm underline underline-offset-4 decoration-black/25 dark:decoration-white/25 hover:decoration-black dark:hover:decoration-white">
            Next: Keywords →
          </Link>
        </div>
      </article>
      <aside className="hidden xl:block w-[200px] shrink-0">
        <div className="sticky top-24">
          <OnThisPage headings={HEADINGS} />
        </div>
      </aside>
    </div>
  );
}
