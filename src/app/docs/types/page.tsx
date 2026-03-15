import Link from "next/link";
import { CodeBlock } from "@/components/CodeBlock";
import { OnThisPage } from "@/components/OnThisPage";

const HEADINGS = [
  { id: "data-types", text: "Data Types", level: 2 as const },
  { id: "type-coercion", text: "Type Coercion", level: 2 as const },
  { id: "arrays", text: "Arrays", level: 2 as const },
];

const TYPES_CODE = `let_him_cook main() {
    trust_me_bro i = 42           # INT
    trust_me_bro f = 3.14         # FLOAT
    trust_me_bro s = "hello"      # STRING
    trust_me_bro b = fr_fr        # BOOLEAN (true)
    trust_me_bro n = ghosted      # NIL
    trust_me_bro arr = [1, 2, 3]  # ARRAY

    say_my_name(i + 1)    # 43
    say_my_name(f * 2.0)  # 6.28
    say_my_name(s + "!")  # hello!
}`;

const ARRAY_CODE = `let_him_cook main() {
    trust_me_bro nums = [10, 20, 30, 40, 50]

    # Access elements by index
    say_my_name(nums[0])   # 10
    say_my_name(nums[2])   # 30

    # Arrays can hold mixed types
    trust_me_bro mixed = [1, "two", fr_fr, ghosted]
    say_my_name(mixed[1])  # two
}`;

export default function TypesPage(): React.ReactElement {
  return (
    <div className="flex gap-12 max-w-[960px] mx-auto">
      <article className="flex-1 min-w-0 prose">
        <h1>Types</h1>
        <p>
          BrainRot Lang is dynamically typed — variable types are determined at runtime. There are
          seven built-in types.
        </p>

        <h2 id="data-types">Data Types</h2>
        <div className="overflow-x-auto my-4">
          <table>
            <thead>
              <tr><th>Type</th><th>BrainRot</th><th>Example</th><th>Notes</th></tr>
            </thead>
            <tbody>
              <tr><td>Integer</td><td><code>INT</code></td><td><code>42</code></td><td>64-bit signed</td></tr>
              <tr><td>Float</td><td><code>FLOAT</code></td><td><code>3.14</code></td><td>64-bit float</td></tr>
              <tr><td>String</td><td><code>STRING</code></td><td><code>&quot;hello&quot;</code></td><td>UTF-8, double-quoted</td></tr>
              <tr><td>Boolean</td><td><code>fr_fr</code> / <code>cap</code></td><td><code>fr_fr</code></td><td>true / false</td></tr>
              <tr><td>Nil</td><td><code>ghosted</code></td><td><code>ghosted</code></td><td>absence of value</td></tr>
              <tr><td>Array</td><td><code>[...]</code></td><td><code>[1, 2, 3]</code></td><td>dynamic, mixed types</td></tr>
              <tr><td>Function</td><td><code>let_him_cook</code></td><td>—</td><td>first-class values</td></tr>
            </tbody>
          </table>
        </div>

        <CodeBlock code={TYPES_CODE} language="brl" filename="types.brl" />

        <h2 id="type-coercion">Type Coercion</h2>
        <p>
          BrainRot Lang does <strong>not</strong> do implicit type coercion. Adding an integer to a
          string will produce a runtime type error. Arithmetic between INT and FLOAT auto-promotes
          to FLOAT.
        </p>

        <h2 id="arrays">Arrays</h2>
        <p>
          Arrays are ordered collections created with bracket syntax. They support mixed types and
          integer indexing. Array bounds are checked at runtime.
        </p>
        <CodeBlock code={ARRAY_CODE} language="brl" filename="arrays.brl" />

        <div className="mt-10 pt-6 border-t border-black/10 dark:border-white/10 flex justify-end">
          <Link href="/docs/examples" className="inline-flex items-center gap-2 font-medium text-sm underline underline-offset-4 decoration-black/25 dark:decoration-white/25 hover:decoration-black dark:hover:decoration-white">
            Next: Examples →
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
