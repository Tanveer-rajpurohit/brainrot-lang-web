import Link from "next/link";
import { CodeBlock } from "@/components/CodeBlock";
import { OnThisPage } from "@/components/OnThisPage";

const RELEASE_URL = "https://github.com/Tanveer-rajpurohit/brainrot-lang/releases/tag/v1.0.2";

const HEADINGS = [
  { id: "step-1-download", text: "Step 1 — Download", level: 2 as const },
  { id: "step-2-folder", text: "Step 2 — Create a folder", level: 2 as const },
  { id: "step-3-move", text: "Step 3 — Move the binary", level: 2 as const },
  { id: "step-4-path", text: "Step 4 — Add to PATH", level: 2 as const },
  { id: "step-5-verify", text: "Step 5 — Verify", level: 2 as const },
  { id: "mac-linux", text: "macOS / Linux", level: 2 as const },
  { id: "build-from-source", text: "Build from Source", level: 2 as const },
];

const FOLDER_WIN = `# Create a dedicated folder for BrainRot
mkdir C:\\Users\\USERNAME\\brainrot`;

const MOVE_WIN = `# Move the downloaded exe into the folder
move brainrot.exe C:\\Users\\USERNAME\\brainrot\\`;

const PATH_WIN = `# Add to PATH via Settings:
#   1. Open Settings → System → About → Advanced System Settings
#   2. Click "Environment Variables"
#   3. Under "System variables", find and select "Path"
#   4. Click "Edit" → "New"
#   5. Add: C:\\Users\\USERNAME\\brainrot
#   6. Click OK to save
#
# Or via PowerShell (run as Administrator):
[System.Environment]::SetEnvironmentVariable(
    "Path",
    $env:Path + ";C:\\Users\\USERNAME\\brainrot",
    [System.EnvironmentVariableTarget]::Machine
)`;

const VERIFY = `# Open a NEW terminal and run:
brainrot help

# Expected output:
# Usage: brainrot <command> <file>
#
# Commands:
#   run      Execute a .brl source file
#   tokens   Display the lexer token stream
#   ast      Display the parsed AST
#   help     Show this help message`;

const MAC_LINUX = `# Make the downloaded binary executable
chmod +x brainrot

# Move to a directory on your PATH
sudo mv brainrot /usr/local/bin/

# Verify
brainrot help`;

const BUILD_SOURCE = `# Requires Go 1.21+
git clone https://github.com/Tanveer-rajpurohit/brainrot-lang.git
cd brainrot-lang
go build -o brainrot.exe main.go

# Cross-compile for other platforms:
GOOS=darwin GOARCH=amd64 go build -o brainrot main.go
GOOS=linux GOARCH=amd64 go build -o brainrot main.go`;

export default function InstallPage(): React.ReactElement {
  return (
    <div className="flex gap-12 max-w-[960px] mx-auto">
      <article className="flex-1 min-w-0 prose">
        <h1>Install</h1>
        <p>
          BrainRot Lang ships as a single binary with zero dependencies.
          Download the latest release and add it to your PATH — no build tools required.
        </p>

        <h2 id="step-1-download">Step 1 — Download</h2>
        <p>
          Download <code>brainrot.exe</code> (Windows) or <code>brainrot</code> (macOS/Linux)
          from the latest release:
        </p>
        <p>
          <a href={RELEASE_URL} target="_blank" rel="noopener noreferrer">
            {RELEASE_URL}
          </a>
        </p>

        <h2 id="step-2-folder">Step 2 — Create a folder</h2>
        <p>
          Create a dedicated folder to store the BrainRot binary. On Windows, a common
          location is <code>C:\brainrot</code>.
        </p>
        <CodeBlock code={FOLDER_WIN} language="bash" filename="Windows" />

        <h2 id="step-3-move">Step 3 — Move the binary</h2>
        <p>Move the downloaded <code>brainrot.exe</code> into the folder you just created.</p>
        <CodeBlock code={MOVE_WIN} language="bash" filename="Windows" />

        <h2 id="step-4-path">Step 4 — Add to PATH</h2>
        <p>
          Add the folder to your system&apos;s PATH environment variable so you can run{" "}
          <code>brainrot</code> from any directory.
        </p>
        <CodeBlock code={PATH_WIN} language="bash" filename="Windows — set PATH" />

        <div className="border border-[var(--border)] rounded-lg p-4 my-4 bg-[var(--foreground)]/[0.02]">
          <p className="text-sm">
            <strong>Important:</strong> After adding to PATH, you must open a <strong>new</strong>{" "}
            terminal window for the change to take effect.
          </p>
        </div>

        <h2 id="step-5-verify">Step 5 — Verify</h2>
        <p>Open a new terminal and run <code>brainrot help</code> to verify the installation.</p>
        <CodeBlock code={VERIFY} language="bash" filename="terminal" />

        <h2 id="mac-linux">macOS / Linux</h2>
        <p>
          On macOS or Linux, download the binary from releases, make it executable,
          and move it to a directory on your PATH.
        </p>
        <CodeBlock code={MAC_LINUX} language="bash" filename="Mac / Linux" />

        <h2 id="build-from-source">Build from Source</h2>
        <p>
          If you prefer building from source (requires Go 1.21+), clone the repo and use{" "}
          <code>go build</code>.
        </p>
        <CodeBlock code={BUILD_SOURCE} language="bash" filename="build from source" />

        <div className="mt-10 pt-6 border-t border-[var(--border)] flex justify-end">
          <Link href="/docs/quickstart" className="inline-flex items-center gap-2 font-medium text-sm underline underline-offset-4 decoration-[var(--border)] hover:decoration-[var(--foreground)]">
            Next: Quickstart &rarr;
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
