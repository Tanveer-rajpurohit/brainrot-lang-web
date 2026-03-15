import Link from "next/link";
import { CodeBlock } from "@/components/CodeBlock";
import { OnThisPage } from "@/components/OnThisPage";

const HEADINGS = [
  { id: "program-structure", text: "Program Structure", level: 2 as const },
  { id: "expressions", text: "Expressions", level: 2 as const },
  { id: "operators", text: "Operators", level: 2 as const },
  { id: "comments", text: "Comments", level: 2 as const },
];

const STRUCTURE_CODE = `# Every program needs exactly one main() entry point
let_him_cook main() {
    # all executable code goes here
}

# Functions and globals can be defined outside main()
trust_me_bro GLOBAL_MAX = 100

let_him_cook helper(x) {
    take_this x * 2
}`;

const EXPR_CODE = `let_him_cook main() {
    # Arithmetic
    trust_me_bro a = 2 + 3 * 4     # 14 (precedence)
    trust_me_bro b = (2 + 3) * 4   # 20

    # Comparison
    trust_me_bro big = a > b        # cap (false)

    # Logical
    trust_me_bro both = fr_fr && fr_fr   # fr_fr
    trust_me_bro either = cap || fr_fr   # fr_fr

    # Exponentiation
    trust_me_bro sq = 2 ** 8  # 256

    # Increment / decrement
    a++
    b--
}`;

const COMMENT_CODE = `# This is a single-line comment
let_him_cook main() {
    # BrainRot only supports single-line comments
    # using the hash (#) symbol
    say_my_name("no multi-line comments, fr fr")
}`;

export default function SyntaxPage(): React.ReactElement {
  return (
    <div className="flex gap-12 max-w-[960px] mx-auto">
      <article className="flex-1 min-w-0 prose">
        <h1>Syntax</h1>
        <p>
          BrainRot Lang syntax closely follows C-family conventions — curly braces, semicolons in
          for loops, and standard operator precedence — with meme keywords replacing the usual ones.
        </p>

        <h2 id="program-structure">Program Structure</h2>
        <p>
          Every program must have exactly one <code>let_him_cook main()</code> as the entry point.
          Global variables and helper functions may be defined outside <code>main()</code>.
        </p>
        <CodeBlock code={STRUCTURE_CODE} language="brl" filename="structure.brl" />

        <h2 id="expressions">Expressions</h2>
        <p>
          BrainRot supports standard arithmetic, comparison, and logical expressions. Operator
          precedence follows the standard order (exponentiation → multiply/divide → add/subtract →
          comparison → logical AND → logical OR).
        </p>
        <CodeBlock code={EXPR_CODE} language="brl" filename="expressions.brl" />

        <h2 id="operators">Operators</h2>
        <div className="overflow-x-auto my-4">
          <table>
            <thead>
              <tr><th>Category</th><th>Operators</th></tr>
            </thead>
            <tbody>
              <tr><td>Arithmetic</td><td><code>+ - * / % **</code></td></tr>
              <tr><td>Assignment</td><td><code>= += -= *= /=</code></td></tr>
              <tr><td>Comparison</td><td><code>== != &lt; &gt; &lt;= &gt;=</code></td></tr>
              <tr><td>Logical</td><td><code>&amp;&amp; || !</code></td></tr>
              <tr><td>Increment</td><td><code>++ --</code></td></tr>
            </tbody>
          </table>
        </div>

        <h2 id="comments">Comments</h2>
        <p>BrainRot Lang supports single-line comments using the <code>#</code> character.</p>
        <CodeBlock code={COMMENT_CODE} language="brl" filename="comments.brl" />

        <div className="mt-10 pt-6 border-t border-black/10 dark:border-white/10 flex justify-end">
          <Link href="/docs/types" className="inline-flex items-center gap-2 font-medium text-sm underline underline-offset-4 decoration-black/25 dark:decoration-white/25 hover:decoration-black dark:hover:decoration-white">
            Next: Types →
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
