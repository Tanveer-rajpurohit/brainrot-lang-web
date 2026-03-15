import Link from "next/link";
import { CodeBlock } from "@/components/CodeBlock";
import { OnThisPage } from "@/components/OnThisPage";

const HEADINGS = [
  { id: "what-is-brainrot-lang", text: "What is BrainRot Lang?", level: 2 as const },
  { id: "compiler-pipeline", text: "Compiler Pipeline", level: 2 as const },
  { id: "quick-example", text: "Quick Example", level: 2 as const },
  { id: "how-it-works", text: "How It Works", level: 3 as const },
];

const HELLO_CODE = `let_him_cook main() {
    trust_me_bro name = "world"
    say_my_name("Hello, " + name + "!")

    chat_is_this_real (1 == 1) {
        say_my_name("fr fr this is real")
    } nah_bro {
        say_my_name("cap")
    }
}`;

const PIPELINE_ASCII = `Source Code (.brl)
       │
       ▼
┌─────────────┐
│    Lexer    │  lexer/lexer.go
│             │  Reads chars → Token stream
└──────┬──────┘
       │  [VAR][IDENT][ASSIGN][INT][EOF]
       ▼
┌─────────────┐
│   Parser    │  parser/parser.go
│             │  Token stream → AST
└──────┬──────┘
       │  VarStatement{ Name:"x", Value:IntegerLiteral{42} }
       ▼
┌─────────────┐
│     AST     │  parser/ast.go
│             │  Abstract Syntax Tree (20+ node types)
└──────┬──────┘
       │
       ▼
┌─────────────┐
│ Interpreter │  interpreter/evalStmt.go
│             │  Tree-walks AST → executes directly
└──────┬──────┘
       │
       ▼
  Terminal Output`;

export default function IntroductionPage(): React.ReactElement {
  return (
    <div className="flex gap-12 max-w-[960px] mx-auto">
      <article className="flex-1 min-w-0 prose">
        <h1 id="what-is-brainrot-lang">What is BrainRot Lang?</h1>

        <p>
          BrainRot Lang is a fully functional interpreted programming language built from scratch
          in Go. It replaces traditional programming keywords with internet meme slang —{" "}
          <code>trust_me_bro</code> instead of <code>var</code>,{" "}
          <code>chat_is_this_real</code> instead of <code>if</code>,{" "}
          <code>let_him_cook</code> instead of <code>function</code>.
        </p>

        <p>
          Despite the meme syntax, BrainRot Lang is a complete, working language that demonstrates
          every major phase of compiler design — lexical analysis, syntax parsing, AST construction,
          and tree-walking interpretation.
        </p>

        <div className="border border-black/10 dark:border-white/10 rounded-lg p-5 my-6 bg-black/[0.02] dark:bg-white/[0.02]">
          <p className="text-sm font-medium mb-2">Why an interpreter and not a compiler?</p>
          <p className="text-sm text-black/60 dark:text-white/60">
            BrainRot Lang uses a <strong>tree-walking interpreter</strong> — after the source code is
            lexed and parsed into an AST, the interpreter executes the AST directly in memory.
            This is the same approach used by early Python and Ruby. The front-end pipeline (Lexer →
            Parser → AST) is identical to any compiler; only the back-end differs.
          </p>
        </div>

        <h2 id="compiler-pipeline">Compiler Pipeline</h2>

        <p>
          Every BrainRot program passes through four phases before producing output:
        </p>

        <CodeBlock code={PIPELINE_ASCII} language="text" filename="pipeline" />

        <p>
          The Lexer implements a DFA (Deterministic Finite Automaton) to scan source characters into
          tokens. The Parser uses Recursive Descent to build an AST from the token stream. The
          Interpreter tree-walks the AST, maintaining an Environment (symbol table) for variable
          scoping.
        </p>

        <h2 id="quick-example">Quick Example</h2>

        <p>
          Here is a complete BrainRot program that declares a variable, prints a greeting, and
          uses conditional logic:
        </p>

        <CodeBlock code={HELLO_CODE} language="brl" filename="hello.brl" />

        <h3 id="how-it-works">How It Works</h3>

        <p>The interpreter evaluates this program by:</p>

        <ol>
          <li>
            <strong>Lexing</strong> — scanning <code>let_him_cook</code>, <code>trust_me_bro</code>,
            <code>say_my_name</code>, etc. into a flat token list.
          </li>
          <li>
            <strong>Parsing</strong> — building a tree: <code>FuncDecl → VarDecl → PrintStmt → IfStmt</code>
          </li>
          <li>
            <strong>Interpreting</strong> — calling <code>main()</code>, binding <code>name = "world"</code>,
            printing, then evaluating the condition.
          </li>
        </ol>

        <div className="mt-10 pt-6 border-t border-black/10 dark:border-white/10 flex justify-end">
          <Link
            href="/docs/install"
            className="inline-flex items-center gap-2 font-medium text-sm underline underline-offset-4 decoration-black/25 dark:decoration-white/25 hover:decoration-black dark:hover:decoration-white"
          >
            Next: Install →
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
