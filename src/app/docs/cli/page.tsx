import Link from "next/link";
import { CodeBlock } from "@/components/CodeBlock";
import { OnThisPage } from "@/components/OnThisPage";

const HEADINGS = [
  { id: "overview", text: "Overview", level: 2 as const },
  { id: "run", text: "run — execute a program", level: 2 as const },
  { id: "tokens", text: "tokens — show token stream", level: 2 as const },
  { id: "ast", text: "ast — show syntax tree", level: 2 as const },
  { id: "help", text: "help — usage information", level: 2 as const },
  { id: "build-from-source", text: "Build from Source", level: 2 as const },
];

const RUN_EXAMPLE = `# Run a BrainRot source file
brainrot run hello.brl
brainrot run examples/fibonacci.brl

# Output appears directly in your terminal
# Hello, world!
# 0 1 1 2 3 5 8 13`;

const TOKENS_EXAMPLE = `# Show the raw token stream from the Lexer
brainrot tokens hello.brl

# Example output:
# Token{Type:FUNCTION_DECL, Literal:"let_him_cook"}
# Token{Type:IDENT, Literal:"main"}
# Token{Type:LPAREN, Literal:"("}
# Token{Type:RPAREN, Literal:")"}
# Token{Type:LBRACE, Literal:"{"}
# Token{Type:PRINT, Literal:"say_my_name"}
# Token{Type:LPAREN, Literal:"("}
# Token{Type:STRING, Literal:"Hello, world!"}
# Token{Type:RPAREN, Literal:")"}
# Token{Type:RBRACE, Literal:"}"}
# Token{Type:EOF, Literal:""}`;

const AST_EXAMPLE = `# Show the full Abstract Syntax Tree from the Parser
brainrot ast hello.brl

# Example output (condensed):
# Program
# └── FuncDecl: main
#     └── PrintStatement
#         └── StringLiteral: "Hello, world!"`;

const HELP_EXAMPLE = `# Show usage information
brainrot help
brainrot --help
brainrot -h

# Output:
# BrainRot Lang v1.0.0
# Usage: brainrot <command> <file>
#
# Commands:
#   run      Execute a .brl source file
#   tokens   Display the lexer token stream
#   ast      Display the parsed AST
#   help     Show this help message`;

const BUILD_COMMANDS = `# Build for current OS
go build -o brainrot main.go

# Cross-compile for Windows (from Mac/Linux)
GOOS=windows GOARCH=amd64 go build -o brainrot.exe main.go

# Cross-compile for macOS (from Windows)
GOOS=darwin GOARCH=amd64 go build -o brainrot main.go

# Cross-compile for Linux
GOOS=linux GOARCH=amd64 go build -o brainrot main.go

# Run without building
go run main.go run examples/fibonacci.brl`;

export default function CLIPage(): React.ReactElement {
  return (
    <div className="flex gap-12 max-w-[960px] mx-auto">
      <article className="flex-1 min-w-0 prose">
        <h1>CLI Reference</h1>

        <p>
          The BrainRot Lang CLI is a single binary with four commands. Every command takes a{" "}
          <code>.brl</code> source file as its argument.
        </p>

        <h2 id="overview">Overview</h2>

        <div className="overflow-x-auto my-4">
          <table>
            <thead>
              <tr>
                <th>Command</th>
                <th>Description</th>
                <th>Example</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td><code className="font-semibold">run</code></td>
                <td>Execute a <code>.brl</code> source file through the full pipeline</td>
                <td><code>brainrot run hello.brl</code></td>
              </tr>
              <tr>
                <td><code className="font-semibold">tokens</code></td>
                <td>Print the Lexer&apos;s token stream — demonstrates Phase 1</td>
                <td><code>brainrot tokens hello.brl</code></td>
              </tr>
              <tr>
                <td><code className="font-semibold">ast</code></td>
                <td>Print the Parser&apos;s Abstract Syntax Tree — demonstrates Phase 2</td>
                <td><code>brainrot ast hello.brl</code></td>
              </tr>
              <tr>
                <td><code className="font-semibold">help</code></td>
                <td>Show usage information and available commands</td>
                <td><code>brainrot help</code></td>
              </tr>
            </tbody>
          </table>
        </div>

        <h2 id="run">run — execute a program</h2>

        <p>
          The <code>run</code> command is the primary command. It passes the source file through
          the complete pipeline: Lexer → Parser → AST → Interpreter, printing output to stdout.
        </p>

        <CodeBlock code={RUN_EXAMPLE} language="bash" filename="terminal" />

        <div className="border border-black/10 dark:border-white/10 rounded-lg p-4 my-4 bg-black/[0.02] dark:bg-white/[0.02]">
          <p className="text-sm">
            <strong>File format:</strong> BrainRot source files use the <code>.brl</code> extension.
            The file must contain a <code>let_him_cook main()</code> function as the entry point.
          </p>
        </div>

        <h2 id="tokens">tokens — show token stream</h2>

        <p>
          The <code>tokens</code> command runs only the Lexer (Phase 1) and prints every token
          it produces. Use this to see how the DFA-based tokenizer breaks down your source code
          before parsing.
        </p>

        <CodeBlock code={TOKENS_EXAMPLE} language="bash" filename="terminal" />

        <h2 id="ast">ast — show syntax tree</h2>

        <p>
          The <code>ast</code> command runs the Lexer and Parser (Phases 1 &amp; 2) and prints
          the Abstract Syntax Tree. Use this to verify how the parser interpreted your program
          structure, operator precedence, and expression nesting.
        </p>

        <CodeBlock code={AST_EXAMPLE} language="bash" filename="terminal" />

        <h2 id="help">help — usage information</h2>

        <p>
          The <code>help</code> command (or <code>--help</code> / <code>-h</code> flag) prints
          usage information and exits.
        </p>

        <CodeBlock code={HELP_EXAMPLE} language="bash" filename="terminal" />

        <h2 id="build-from-source">Build from Source</h2>

        <p>
          BrainRot Lang is written in Go. You can build it from source with a single command.
          Go&apos;s cross-compilation support means you can build for any target OS from any host OS.
        </p>

        <CodeBlock code={BUILD_COMMANDS} language="bash" filename="terminal" />

        <div className="mt-10 pt-6 border-t border-black/10 dark:border-white/10 flex justify-between">
          <Link
            href="/docs/examples"
            className="inline-flex items-center gap-2 font-medium text-sm underline underline-offset-4 decoration-black/25 dark:decoration-white/25 hover:decoration-black dark:hover:decoration-white"
          >
            ← Examples
          </Link>
          <Link
            href="/docs/flags"
            className="inline-flex items-center gap-2 font-medium text-sm underline underline-offset-4 decoration-black/25 dark:decoration-white/25 hover:decoration-black dark:hover:decoration-white"
          >
            Flags →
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
