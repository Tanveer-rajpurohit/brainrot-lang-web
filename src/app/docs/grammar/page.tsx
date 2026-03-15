import Link from "next/link";
import { CodeBlock } from "@/components/CodeBlock";
import { OnThisPage } from "@/components/OnThisPage";

const HEADINGS = [
  { id: "context-free-grammar", text: "Context-Free Grammar", level: 2 as const },
  { id: "expression-grammar", text: "Expression Grammar", level: 2 as const },
  { id: "precedence", text: "Operator Precedence", level: 2 as const },
];

const STMT_GRAMMAR = `statement      → varDecl | assignStmt | printStmt | ifStmt
               | whileStmt | forStmt | funcDecl | returnStmt
               | breakStmt | continueStmt | exprStmt

varDecl        → "trust_me_bro" IDENT "=" expression
assignStmt     → IDENT ("=" | "+=" | "-=" | "*=" | "/=") expression
printStmt      → "say_my_name" "(" expression ")"
ifStmt         → "chat_is_this_real" expression "{" statement* "}"
                 ("wait_hold_up" expression "{" statement* "}")*
                 ("nah_bro" "{" statement* "}")?
whileStmt      → "on_repeat" expression "{" statement* "}"
forStmt        → "run_it_back" "(" varDecl ";" expression ";" assignStmt ")"
                 "{" statement* "}"
funcDecl       → "let_him_cook" IDENT "(" params? ")" "{" statement* "}"
returnStmt     → "take_this" expression?
breakStmt      → "mission_abort"
continueStmt   → "skip_this_one"`;

const EXPR_GRAMMAR = `expression     → or_expr
or_expr        → and_expr ("||" and_expr)*
and_expr       → equality ("&&" equality)*
equality       → comparison (("==" | "!=") comparison)*
comparison     → term (("<" | ">" | "<=" | ">=") term)*
term           → factor (("+" | "-") factor)*
factor         → unary (("*" | "/" | "%" | "**") unary)*
unary          → ("!" | "-") unary | postfix
postfix        → primary ("++" | "--")?
primary        → INT | FLOAT | STRING | "fr_fr" | "cap" | "ghosted"
               | IDENT | IDENT "(" arguments? ")" | "(" expression ")"
               | IDENT "[" expression "]" | "[" elements? "]"`;

export default function GrammarPage(): React.ReactElement {
  return (
    <div className="flex gap-12 max-w-[960px] mx-auto">
      <article className="flex-1 min-w-0 prose">
        <h1>Grammar</h1>
        <p>
          BrainRot Lang&apos;s formal grammar is a Context-Free Grammar (CFG). The parser implements it
          as a Recursive Descent parser — each grammar rule becomes one function in{" "}
          <code>parser/parseFunc.go</code> and <code>parser/parseExpr.go</code>.
        </p>

        <h2 id="context-free-grammar">Context-Free Grammar</h2>
        <p>Statement-level production rules:</p>
        <CodeBlock code={STMT_GRAMMAR} language="text" filename="grammar.ebnf" />

        <h2 id="expression-grammar">Expression Grammar</h2>
        <p>Expression rules encode operator precedence through the function call chain:</p>
        <CodeBlock code={EXPR_GRAMMAR} language="text" filename="expr.ebnf" />

        <h2 id="precedence">Operator Precedence</h2>
        <p>
          Operator precedence is implemented by the expression grammar chain — functions lower in
          the chain parse operators with higher precedence. From lowest to highest:
        </p>
        <div className="overflow-x-auto my-4">
          <table>
            <thead>
              <tr><th>Level</th><th>Operator(s)</th><th>Associativity</th></tr>
            </thead>
            <tbody>
              <tr><td>1 (lowest)</td><td><code>||</code></td><td>Left</td></tr>
              <tr><td>2</td><td><code>&amp;&amp;</code></td><td>Left</td></tr>
              <tr><td>3</td><td><code>== !=</code></td><td>Left</td></tr>
              <tr><td>4</td><td><code>&lt; &gt; &lt;= &gt;=</code></td><td>Left</td></tr>
              <tr><td>5</td><td><code>+ -</code></td><td>Left</td></tr>
              <tr><td>6</td><td><code>* / %</code></td><td>Left</td></tr>
              <tr><td>7</td><td><code>**</code></td><td>Right</td></tr>
              <tr><td>8</td><td><code>! -</code> (unary)</td><td>Right</td></tr>
              <tr><td>9 (highest)</td><td><code>++ --</code> (postfix)</td><td>Left</td></tr>
            </tbody>
          </table>
        </div>

        <div className="mt-10 pt-6 border-t border-black/10 dark:border-white/10 flex justify-between">
          <Link href="/docs/flags" className="inline-flex items-center gap-2 font-medium text-sm underline underline-offset-4 decoration-black/25 dark:decoration-white/25 hover:decoration-black dark:hover:decoration-white">
            ← Flags
          </Link>
          <Link href="/docs/ast" className="inline-flex items-center gap-2 font-medium text-sm underline underline-offset-4 decoration-black/25 dark:decoration-white/25 hover:decoration-black dark:hover:decoration-white">
            AST →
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
