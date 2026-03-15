import Link from "next/link";
import { CodeBlock } from "@/components/CodeBlock";
import { OnThisPage } from "@/components/OnThisPage";

const HEADINGS = [
  { id: "available-flags", text: "Available Flags", level: 2 as const },
  { id: "usage", text: "Usage", level: 2 as const },
];

const FLAGS_CODE = `# --version / -v : Print the interpreter version
brainrot --version
# BrainRot Lang v1.0.0

# --help / -h : Print usage info
brainrot --help`;

export default function FlagsPage(): React.ReactElement {
  return (
    <div className="flex gap-12 max-w-[960px] mx-auto">
      <article className="flex-1 min-w-0 prose">
        <h1>Flags</h1>
        <p>
          BrainRot Lang CLI supports a small set of global flags. Flags are prefixed with{" "}
          <code>--</code> (long form) or <code>-</code> (short form).
        </p>

        <h2 id="available-flags">Available Flags</h2>
        <div className="overflow-x-auto my-4">
          <table>
            <thead>
              <tr><th>Flag</th><th>Short</th><th>Description</th></tr>
            </thead>
            <tbody>
              <tr>
                <td><code>--help</code></td>
                <td><code>-h</code></td>
                <td>Print usage info and available commands</td>
              </tr>
              <tr>
                <td><code>--version</code></td>
                <td><code>-v</code></td>
                <td>Print interpreter version and exit</td>
              </tr>
            </tbody>
          </table>
        </div>

        <h2 id="usage">Usage</h2>
        <CodeBlock code={FLAGS_CODE} language="bash" filename="terminal" />

        <div className="mt-10 pt-6 border-t border-black/10 dark:border-white/10 flex justify-between">
          <Link href="/docs/cli" className="inline-flex items-center gap-2 font-medium text-sm underline underline-offset-4 decoration-black/25 dark:decoration-white/25 hover:decoration-black dark:hover:decoration-white">
            ← Commands
          </Link>
          <Link href="/docs/grammar" className="inline-flex items-center gap-2 font-medium text-sm underline underline-offset-4 decoration-black/25 dark:decoration-white/25 hover:decoration-black dark:hover:decoration-white">
            Grammar →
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
