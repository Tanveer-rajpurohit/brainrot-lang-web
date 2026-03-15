import Link from "next/link";
import { CodeBlock } from "@/components/CodeBlock";
import { OnThisPage } from "@/components/OnThisPage";

const HEADINGS = [
  { id: "ast-overview", text: "AST Overview", level: 2 as const },
  { id: "node-types", text: "Node Types", level: 2 as const },
  { id: "viewing-the-ast", text: "Viewing the AST", level: 2 as const },
];

const AST_OUTPUT = `# Given this source:
# trust_me_bro x = 42
# say_my_name(x + 1)

# brainrot ast example.brl outputs:
Program
├── VarStatement
│   ├── Name: Identifier("x")
│   └── Value: IntegerLiteral(42)
└── PrintStatement
    └── InfixExpression(+)
        ├── Left: Identifier("x")
        └── Right: IntegerLiteral(1)`;

const AST_GO = `// Every AST node implements one of two interfaces:

type Expression interface {
    expressionNode()
    TokenLiteral() string
}

type Statement interface {
    statementNode()
    TokenLiteral() string
}

// Example node — VarStatement
type VarStatement struct {
    Token token.Token  // the trust_me_bro token
    Name  *Identifier
    Value Expression
}`;

export default function ASTPage(): React.ReactElement {
  return (
    <div className="flex gap-12 max-w-[960px] mx-auto">
      <article className="flex-1 min-w-0 prose">
        <h1>AST</h1>
        <p>
          The Abstract Syntax Tree (AST) is the data structure produced by the Parser. It captures
          the complete structure of a BrainRot program as a tree of typed nodes. The Interpreter
          then walks this tree to execute the program.
        </p>

        <h2 id="ast-overview">AST Overview</h2>
        <p>
          BrainRot&apos;s AST is defined in <code>parser/ast.go</code> and has 20+ node types. Every node
          implements either the <code>Expression</code> or <code>Statement</code> interface.
        </p>
        <CodeBlock code={AST_GO} language="text" filename="ast.go (excerpt)" />

        <h2 id="node-types">Node Types</h2>
        <div className="overflow-x-auto my-4">
          <table>
            <thead>
              <tr><th>Node</th><th>Type</th><th>Description</th></tr>
            </thead>
            <tbody>
              <tr><td><code>Program</code></td><td>Root</td><td>Top-level container</td></tr>
              <tr><td><code>VarStatement</code></td><td>Statement</td><td><code>trust_me_bro x = ...</code></td></tr>
              <tr><td><code>AssignStatement</code></td><td>Statement</td><td><code>x = ...</code> / <code>x += ...</code></td></tr>
              <tr><td><code>PrintStatement</code></td><td>Statement</td><td><code>say_my_name(...)</code></td></tr>
              <tr><td><code>IfStatement</code></td><td>Statement</td><td>if / else-if / else branches</td></tr>
              <tr><td><code>WhileStatement</code></td><td>Statement</td><td><code>on_repeat</code> loop</td></tr>
              <tr><td><code>ForStatement</code></td><td>Statement</td><td><code>run_it_back</code> loop</td></tr>
              <tr><td><code>FuncDecl</code></td><td>Statement</td><td>Function definition</td></tr>
              <tr><td><code>ReturnStatement</code></td><td>Statement</td><td><code>take_this</code></td></tr>
              <tr><td><code>BreakStatement</code></td><td>Statement</td><td><code>mission_abort</code></td></tr>
              <tr><td><code>ContinueStatement</code></td><td>Statement</td><td><code>skip_this_one</code></td></tr>
              <tr><td><code>IntegerLiteral</code></td><td>Expression</td><td><code>42</code></td></tr>
              <tr><td><code>FloatLiteral</code></td><td>Expression</td><td><code>3.14</code></td></tr>
              <tr><td><code>StringLiteral</code></td><td>Expression</td><td><code>"hello"</code></td></tr>
              <tr><td><code>BooleanLiteral</code></td><td>Expression</td><td><code>fr_fr</code> / <code>cap</code></td></tr>
              <tr><td><code>NilLiteral</code></td><td>Expression</td><td><code>ghosted</code></td></tr>
              <tr><td><code>ArrayLiteral</code></td><td>Expression</td><td><code>[1, 2, 3]</code></td></tr>
              <tr><td><code>Identifier</code></td><td>Expression</td><td>Variable reference</td></tr>
              <tr><td><code>InfixExpression</code></td><td>Expression</td><td>Binary operator</td></tr>
              <tr><td><code>PrefixExpression</code></td><td>Expression</td><td>Unary <code>!</code> / <code>-</code></td></tr>
              <tr><td><code>CallExpression</code></td><td>Expression</td><td>Function call</td></tr>
              <tr><td><code>IndexExpression</code></td><td>Expression</td><td>Array index <code>arr[i]</code></td></tr>
            </tbody>
          </table>
        </div>

        <h2 id="viewing-the-ast">Viewing the AST</h2>
        <p>Use the <code>ast</code> command to print the full tree for any source file:</p>
        <CodeBlock code={AST_OUTPUT} language="bash" filename="terminal" />

        <div className="mt-10 pt-6 border-t border-black/10 dark:border-white/10 flex justify-between">
          <Link href="/docs/grammar" className="inline-flex items-center gap-2 font-medium text-sm underline underline-offset-4 decoration-black/25 dark:decoration-white/25 hover:decoration-black dark:hover:decoration-white">
            ← Grammar
          </Link>
          <Link href="/docs/errors" className="inline-flex items-center gap-2 font-medium text-sm underline underline-offset-4 decoration-black/25 dark:decoration-white/25 hover:decoration-black dark:hover:decoration-white">
            Errors →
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
