import Link from "next/link";
import { CodeBlock } from "@/components/CodeBlock";
import { OnThisPage } from "@/components/OnThisPage";

const HEADINGS = [
  { id: "keywords-table", text: "All 14 Keywords", level: 2 as const },
  { id: "variables", text: "Variables", level: 2 as const },
  { id: "functions", text: "Functions", level: 2 as const },
  { id: "conditionals", text: "Conditionals", level: 2 as const },
  { id: "loops", text: "Loops", level: 2 as const },
  { id: "literals", text: "Literals", level: 2 as const },
  { id: "control-flow", text: "Control Flow", level: 2 as const },
];

const VAR_CODE = `# Declare a variable
trust_me_bro x = 42
trust_me_bro name = "sigma"
trust_me_bro score = 3.14

# Reassign
x = x + 1
say_my_name(x)   # prints 43`;

const FUNC_CODE = `let_him_cook greet(person) {
    say_my_name("yo " + person)
}

let_him_cook add(a, b) {
    take_this a + b
}

let_him_cook main() {
    greet("world")
    trust_me_bro result = add(3, 4)
    say_my_name(result)   # prints 7
}`;

const IF_CODE = `let_him_cook main() {
    trust_me_bro score = 85

    chat_is_this_real (score >= 90) {
        say_my_name("S tier")
    } wait_hold_up (score >= 70) {
        say_my_name("A tier")
    } nah_bro {
        say_my_name("L")
    }
}`;

const WHILE_CODE = `let_him_cook main() {
    trust_me_bro i = 0
    on_repeat (i < 5) {
        say_my_name(i)
        i += 1
    }
}`;

const FOR_CODE = `let_him_cook main() {
    run_it_back (trust_me_bro i = 0; i < 10; i += 1) {
        chat_is_this_real (i == 5) {
            skip_this_one   # continue — skip 5
        }
        chat_is_this_real (i == 8) {
            mission_abort   # break — stop at 8
        }
        say_my_name(i)
    }
}`;

const LITERALS_CODE = `let_him_cook main() {
    trust_me_bro count = 42         # integer
    trust_me_bro pi = 3.14          # float
    trust_me_bro msg = "rizz"       # string
    trust_me_bro isReal = fr_fr     # boolean true
    trust_me_bro isCap = cap        # boolean false
    trust_me_bro nothing = ghosted  # nil
    trust_me_bro nums = [1, 2, 3]   # array
}`;

export default function KeywordsPage(): React.ReactElement {
  return (
    <div className="flex gap-12 max-w-[960px] mx-auto">
      <article className="flex-1 min-w-0 prose">
        <h1>Keywords</h1>

        <p>
          BrainRot Lang has 14 reserved keywords. Every single one is internet meme slang with a
          direct equivalent in conventional programming languages.
        </p>

        <h2 id="keywords-table">All 14 Keywords</h2>

        <div className="overflow-x-auto my-4">
          <table>
            <thead>
              <tr>
                <th>BrainRot Keyword</th>
                <th>Meaning</th>
                <th>Equivalent</th>
                <th>Meme Origin</th>
              </tr>
            </thead>
            <tbody>
              {KEYWORDS.map((kw) => (
                <tr key={kw.keyword}>
                  <td>
                    <code className="font-semibold">{kw.keyword}</code>
                  </td>
                  <td>{kw.meaning}</td>
                  <td><code>{kw.equivalent}</code></td>
                  <td className="text-black/60 dark:text-white/60 text-xs">{kw.origin}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        <h2 id="variables">Variables</h2>
        <p>
          Use <code>trust_me_bro</code> to declare a variable. BrainRot Lang is dynamically typed —
          no type annotation needed. Variables are reassigned without the keyword.
        </p>
        <CodeBlock code={VAR_CODE} language="brl" filename="variables.brl" />

        <h2 id="functions">Functions</h2>
        <p>
          Define functions with <code>let_him_cook</code>. Functions are first-class values and
          support closures. Every program needs a <code>let_him_cook main()</code> entry point.
          Return values with <code>take_this</code>.
        </p>
        <CodeBlock code={FUNC_CODE} language="brl" filename="functions.brl" />

        <h2 id="conditionals">Conditionals</h2>
        <p>
          <code>chat_is_this_real</code> is <code>if</code>, <code>wait_hold_up</code> is{" "}
          <code>else if</code>, and <code>nah_bro</code> is <code>else</code>. You can chain as
          many <code>wait_hold_up</code> branches as needed.
        </p>
        <CodeBlock code={IF_CODE} language="brl" filename="conditionals.brl" />

        <h2 id="loops">Loops</h2>
        <p>
          <code>on_repeat</code> is a while loop. <code>run_it_back</code> is a C-style for loop
          with init, condition, and update.
        </p>
        <CodeBlock code={WHILE_CODE} language="brl" filename="while.brl" />
        <CodeBlock code={FOR_CODE} language="brl" filename="for.brl" />

        <h2 id="literals">Literals</h2>
        <p>
          BrainRot Lang supports integers, floats, strings, booleans (<code>fr_fr</code> /{" "}
          <code>cap</code>), nil (<code>ghosted</code>), and arrays.
        </p>
        <CodeBlock code={LITERALS_CODE} language="brl" filename="literals.brl" />

        <h2 id="control-flow">Control Flow</h2>
        <p>
          Inside loops, use <code>mission_abort</code> to break out and <code>skip_this_one</code>{" "}
          to continue to the next iteration. Use <code>take_this</code> to return from a function
          (with or without a value).
        </p>

        <div className="mt-10 pt-6 border-t border-black/10 dark:border-white/10 flex justify-between">
          <Link
            href="/docs/syntax"
            className="inline-flex items-center gap-2 font-medium text-sm underline underline-offset-4 decoration-black/25 dark:decoration-white/25 hover:decoration-black dark:hover:decoration-white"
          >
            ← Syntax
          </Link>
          <Link
            href="/docs/types"
            className="inline-flex items-center gap-2 font-medium text-sm underline underline-offset-4 decoration-black/25 dark:decoration-white/25 hover:decoration-black dark:hover:decoration-white"
          >
            Types →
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

type KeywordRow = {
  keyword: string;
  meaning: string;
  equivalent: string;
  origin: string;
};

const KEYWORDS: KeywordRow[] = [
  { keyword: "trust_me_bro", meaning: "Variable declaration", equivalent: "var / let", origin: '"trust me bro" — unverified claim' },
  { keyword: "say_my_name", meaning: "Print to stdout", equivalent: "print / console.log", origin: 'Breaking Bad — Heisenberg moment' },
  { keyword: "chat_is_this_real", meaning: "If statement", equivalent: "if", origin: 'Twitch chat questioning reality' },
  { keyword: "wait_hold_up", meaning: "Else-if branch", equivalent: "else if", origin: '"wait hold up" — sudden realization' },
  { keyword: "nah_bro", meaning: "Else branch", equivalent: "else", origin: '"nah bro" — disagreement/fallback' },
  { keyword: "on_repeat", meaning: "While loop", equivalent: "while", origin: 'Something on repeat / Spotify loop' },
  { keyword: "run_it_back", meaning: "For loop", equivalent: "for", origin: '"run it back" — replay something' },
  { keyword: "let_him_cook", meaning: "Function declaration", equivalent: "function / func / def", origin: '"let him cook" — let someone do their thing' },
  { keyword: "take_this", meaning: "Return statement", equivalent: "return", origin: '"take this" — handing something over' },
  { keyword: "fr_fr", meaning: "Boolean true", equivalent: "true", origin: '"for real for real" — genuine truth' },
  { keyword: "cap", meaning: "Boolean false", equivalent: "false", origin: '"cap" — a lie / false statement' },
  { keyword: "ghosted", meaning: "Null / nil value", equivalent: "null / nil / None", origin: '"ghosted" — disappeared without trace' },
  { keyword: "mission_abort", meaning: "Break out of loop", equivalent: "break", origin: '"mission abort" — stop everything' },
  { keyword: "skip_this_one", meaning: "Continue to next iteration", equivalent: "continue", origin: '"skip this one" — ignore current' },
];
