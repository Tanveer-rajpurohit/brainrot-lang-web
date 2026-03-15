import Link from "next/link";
import { CodeBlock } from "@/components/CodeBlock";
import { OnThisPage } from "@/components/OnThisPage";

const HEADINGS = [
  { id: "error-format", text: "Error Format", level: 2 as const },
  { id: "error-categories", text: "Error Categories", level: 2 as const },
  { id: "parser-errors", text: "Parser Errors", level: 2 as const },
  { id: "runtime-errors", text: "Runtime Errors", level: 2 as const },
  { id: "cli-errors", text: "CLI Errors", level: 2 as const },
  { id: "all-runtime-messages", text: "All Runtime Messages", level: 2 as const },
  { id: "error-recovery", text: "Error Recovery", level: 2 as const },
];

const ERROR_FORMAT = `# Every error follows this format:

[SKILL ISSUE]
  [Runtime Error]
  Line 3 → variable 'x' is ghosted (not defined)

# Parser errors use the same structure:

[SKILL ISSUE]
  [Parser Error]
  Line 5 → expected '}' but got 'EOF'`;

const PARSER_ERR = `# Missing closing brace
let_him_cook main() {
    say_my_name("hello")

# Output:
# [SKILL ISSUE]
#   [Parser Error]
#   Line 4 → expected '}' but got 'EOF'`;

const PARSER_ERR_2 = `# Bad for-loop initializer
let_him_cook main() {
    run_it_back ("hello"; i < 10; i += 1) {
        say_my_name(i)
    }
}

# Output:
# [SKILL ISSUE]
#   [Parser Error]
#   Line 2 → expected variable declaration or assignment but got '"hello"'`;

const RUNTIME_UNDEFINED = `let_him_cook main() {
    say_my_name(x)
}

# Output:
# [SKILL ISSUE]
#   [Runtime Error]
#   Line 2 → variable 'x' is ghosted (not defined)`;

const RUNTIME_REDECLARE = `let_him_cook main() {
    trust_me_bro x = 10
    trust_me_bro x = 20
}

# Output:
# [SKILL ISSUE]
#   [Runtime Error]
#   Line 3 → variable 'x' already declared in this scope
#            — you can't declare it twice`;

const RUNTIME_NO_MAIN = `# No main function defined
trust_me_bro x = 42
say_my_name(x)

# Output:
# [SKILL ISSUE]
#   [Runtime Error]
#   Line 0 → no main() found — BrainRot Lang needs
#            'let_him_cook main() { ... }'`;

const RUNTIME_ARG_COUNT = `let_him_cook add(a, b) {
    take_this a + b
}

let_him_cook main() {
    say_my_name(add(1, 2, 3))
}

# Output:
# [SKILL ISSUE]
#   [Runtime Error]
#   Line 6 → function expects 2 args but got 3`;

const RUNTIME_NOT_FUNC = `let_him_cook main() {
    trust_me_bro x = 42
    x(1, 2)
}

# Output:
# [SKILL ISSUE]
#   [Runtime Error]
#   Line 3 → '42' is not a function bro`;

const RUNTIME_ARRAY = `let_him_cook main() {
    trust_me_bro arr = [1, 2, 3]
    say_my_name(arr[10])
}

# Output:
# [SKILL ISSUE]
#   [Runtime Error]
#   Line 3 → index 10 out of bounds (array length 3)`;

const CLI_ERR = `# No file argument provided:
$ brainrot run

# Output (in red):
# File nahi bhejega ke Meh kya ladle meow ghop ghop ghop

# Unknown command:
$ brainrot yeet

# Output:
# Unknown command: yeet`;

export default function ErrorsPage(): React.ReactElement {
  return (
    <div className="flex gap-12 max-w-[960px] mx-auto">
      <article className="flex-1 min-w-0 prose">
        <h1>Errors</h1>
        <p>
          BrainRot Lang uses <strong>error recovery</strong> — the parser
          collects all errors instead of stopping at the first one. All errors
          follow a consistent <code>[SKILL ISSUE]</code> branded format.
        </p>

        <h2 id="error-format">Error Format</h2>
        <p>
          Every error in BrainRot Lang follows the same structure — a{" "}
          <code>[SKILL ISSUE]</code> header, followed by the error phase and
          the line number with a descriptive message.
        </p>
        <CodeBlock code={ERROR_FORMAT} language="bash" filename="error-format" />

        <h2 id="error-categories">Error Categories</h2>
        <div className="overflow-x-auto my-4">
          <table>
            <thead>
              <tr>
                <th>Category</th>
                <th>When</th>
                <th>Source</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td><strong>Parser errors</strong></td>
                <td>Token stream violates grammar rules</td>
                <td><code>parser/parser.go</code></td>
              </tr>
              <tr>
                <td><strong>Runtime errors</strong></td>
                <td>Valid syntax but invalid execution</td>
                <td><code>interpreter/</code></td>
              </tr>
              <tr>
                <td><strong>CLI errors</strong></td>
                <td>Missing file argument or unknown command</td>
                <td><code>main.go</code></td>
              </tr>
            </tbody>
          </table>
        </div>
        <p>
          The lexer does not produce error messages directly — it emits{" "}
          <code>ILLEGAL</code> tokens for unrecognized characters, which the
          parser then reports as syntax errors.
        </p>

        <h2 id="parser-errors">Parser Errors</h2>
        <p>
          Parser errors occur when the token stream does not match the expected
          grammar. The parser uses error recovery — it continues parsing after
          an error to find additional issues in a single run.
        </p>
        <CodeBlock code={PARSER_ERR} language="brl" filename="missing-brace.brl" />
        <CodeBlock code={PARSER_ERR_2} language="brl" filename="bad-for-init.brl" />

        <h2 id="runtime-errors">Runtime Errors</h2>
        <p>
          Runtime errors occur during AST interpretation — when the program is
          syntactically valid but semantically incorrect.
        </p>

        <h3>Undefined variable</h3>
        <CodeBlock code={RUNTIME_UNDEFINED} language="brl" filename="undefined-var.brl" />

        <h3>Variable redeclaration</h3>
        <CodeBlock code={RUNTIME_REDECLARE} language="brl" filename="redeclare.brl" />

        <h3>Missing main function</h3>
        <CodeBlock code={RUNTIME_NO_MAIN} language="brl" filename="no-main.brl" />

        <h3>Argument count mismatch</h3>
        <CodeBlock code={RUNTIME_ARG_COUNT} language="brl" filename="arg-mismatch.brl" />

        <h3>Calling a non-function</h3>
        <CodeBlock code={RUNTIME_NOT_FUNC} language="brl" filename="not-a-function.brl" />

        <h3>Array out of bounds</h3>
        <CodeBlock code={RUNTIME_ARRAY} language="brl" filename="array-bounds.brl" />

        <h2 id="cli-errors">CLI Errors</h2>
        <p>
          CLI-level errors are printed in red and use a distinctive meme message
          when no file argument is provided.
        </p>
        <CodeBlock code={CLI_ERR} language="bash" filename="cli-errors" />

        <h2 id="all-runtime-messages">All Runtime Messages</h2>
        <p>Complete list of runtime error messages from the interpreter:</p>
        <div className="overflow-x-auto my-4">
          <table>
            <thead>
              <tr>
                <th>Error</th>
                <th>Cause</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td><code>variable &apos;x&apos; is ghosted (not defined)</code></td>
                <td>Using an undeclared variable</td>
              </tr>
              <tr>
                <td><code>variable &apos;x&apos; already declared in this scope</code></td>
                <td>Redeclaring a variable in the same scope</td>
              </tr>
              <tr>
                <td><code>++ / -- can only be used on variables</code></td>
                <td>Postfix operator on a non-identifier</td>
              </tr>
              <tr>
                <td><code>++ / -- can only be used on integers</code></td>
                <td>Postfix operator on a non-integer value</td>
              </tr>
              <tr>
                <td><code>index operator used on non-array value</code></td>
                <td>Using <code>[]</code> on a non-array</td>
              </tr>
              <tr>
                <td><code>array index must be an integer</code></td>
                <td>Non-integer array index</td>
              </tr>
              <tr>
                <td><code>index N out of bounds (array length M)</code></td>
                <td>Index exceeds array size</td>
              </tr>
              <tr>
                <td><code>no main() found</code></td>
                <td>Program has no <code>let_him_cook main()</code></td>
              </tr>
              <tr>
                <td><code>&apos;value&apos; is not a function bro</code></td>
                <td>Calling a non-function value</td>
              </tr>
              <tr>
                <td><code>function expects N args but got M</code></td>
                <td>Wrong number of arguments</td>
              </tr>
              <tr>
                <td><code>function &apos;f&apos; already defined at line N</code></td>
                <td>Duplicate function definition</td>
              </tr>
              <tr>
                <td><code>not allowed outside main()</code></td>
                <td>Statement outside a function or variable declaration</td>
              </tr>
            </tbody>
          </table>
        </div>

        <h2 id="error-recovery">Error Recovery</h2>
        <p>
          The parser implements error recovery by synchronizing on statement
          boundaries. When it encounters an unexpected token, it records the
          error and advances to the next statement start token (typically{" "}
          <code>trust_me_bro</code>, <code>let_him_cook</code>,{" "}
          <code>chat_is_this_real</code>, etc.) to continue parsing.
        </p>
        <p>
          This means the parser reports <em>all</em> syntax errors in your
          program in a single run — you don&apos;t need to fix one error and
          re-run to discover the next one. Multiple errors are printed under a{" "}
          <code>[PARSER ERRORS]</code> header in red.
        </p>

        <div className="mt-10 pt-6 border-t border-black/10 dark:border-white/10 flex justify-start">
          <Link
            href="/docs/ast"
            className="inline-flex items-center gap-2 font-medium text-sm underline underline-offset-4 decoration-black/25 dark:decoration-white/25 hover:decoration-black dark:hover:decoration-white"
          >
            &larr; AST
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
