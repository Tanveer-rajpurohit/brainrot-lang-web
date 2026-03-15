import Link from "next/link";
import { CodeBlock } from "@/components/CodeBlock";
import { OnThisPage } from "@/components/OnThisPage";

const HEADINGS = [
  { id: "hello-world", text: "Hello World", level: 2 as const },
  { id: "ifelse", text: "Conditionals", level: 2 as const },
  { id: "loops", text: "Loops", level: 2 as const },
  { id: "fibonacci", text: "Fibonacci", level: 2 as const },
  { id: "fizzbuzz", text: "FizzBuzz", level: 2 as const },
  { id: "closures", text: "Closures", level: 2 as const },
  { id: "arrays", text: "Array Operations", level: 2 as const },
];

const HELLO_CODE = `let_him_cook main() {
    trust_me_bro name = "Walter White"
    trust_me_bro age = 52
    trust_me_bro alive = fr_fr

    say_my_name("my name is " + name)
}`;

const IFELSE_CODE = `let_him_cook main() {
    trust_me_bro score = 85

    chat_is_this_real (score >= 90) {
        say_my_name("S tier no cap W rizz")
    } wait_hold_up (score >= 75) {
        say_my_name("pretty mid ngl but you tried")
    } wait_hold_up (score >= 60) {
        say_my_name("sus ahh score fr")
    } nah_bro {
        say_my_name("massive L ratio bro ur cooked")
    }
}`;

const FOR_CODE = `let_him_cook main() {
    say_my_name("starting the grind fr fr")

    run_it_back (trust_me_bro i = 0; i < 5; i += 1) {
        say_my_name("done " + i)
    }

    say_my_name("grind complete W")
}`;

const FIB_CODE = `let_him_cook fib(n) {
    chat_is_this_real (n <= 1) {
        take_this n
    }
    take_this fib(n - 1) + fib(n - 2)
}

let_him_cook main() {
    say_my_name("Fibonacci sequence:")
    run_it_back (trust_me_bro i = 0; i < 10; i += 1) {
        say_my_name(fib(i))
    }
}`;

const FIZZBUZZ_CODE = `let_him_cook main() {
    run_it_back (trust_me_bro i = 1; i <= 30; i += 1) {
        chat_is_this_real (i % 15 == 0) {
            say_my_name("FizzBuzz")
        } wait_hold_up (i % 3 == 0) {
            say_my_name("Fizz")
        } wait_hold_up (i % 5 == 0) {
            say_my_name("Buzz")
        } nah_bro {
            say_my_name(i)
        }
    }
}`;

const CLOSURE_CODE = `let_him_cook make_counter() {
    trust_me_bro count = 0
    let_him_cook increment() {
        count += 1
        take_this count
    }
    take_this increment
}

let_him_cook main() {
    trust_me_bro counter = make_counter()
    say_my_name(counter())  # 1
    say_my_name(counter())  # 2
    say_my_name(counter())  # 3
}`;

const ARRAY_CODE = `let_him_cook sum(arr, len) {
    trust_me_bro total = 0
    run_it_back (trust_me_bro i = 0; i < len; i += 1) {
        total += arr[i]
    }
    take_this total
}

let_him_cook main() {
    trust_me_bro nums = [10, 20, 30, 40, 50]
    trust_me_bro result = sum(nums, 5)
    say_my_name(result)  # 150
}`;

export default function ExamplesPage(): React.ReactElement {
  return (
    <div className="flex gap-12 max-w-[960px] mx-auto">
      <article className="flex-1 min-w-0 prose">
        <h1>Examples</h1>
        <p>Complete working programs that demonstrate BrainRot Lang features. These are actual working test scripts transcribed from the core compiler repository.</p>

        <h2 id="hello-world">Hello World</h2>
        <p>Variables and printing. Getting the absolute basics down. <code>fr_fr</code></p>
        <CodeBlock code={HELLO_CODE} language="brl" filename="hello.brl" />

        <h2 id="ifelse">Conditionals</h2>
        <p>A simple grade evaluator that shows how to chain multiple logical checks utilizing BrainRot slang.</p>
        <CodeBlock code={IFELSE_CODE} language="brl" filename="ifelse.brl" />

        <h2 id="loops">Loops</h2>
        <p>Starting the grand hustle with a classic for-loop structure. Keep grinding.</p>
        <CodeBlock code={FOR_CODE} language="brl" filename="for.brl" />

        <h2 id="fibonacci">Fibonacci</h2>
        <p>Classic recursive Fibonacci sequence using <code>let_him_cook</code> and <code>take_this</code>.</p>
        <CodeBlock code={FIB_CODE} language="brl" filename="fibonacci.brl" />

        <h2 id="fizzbuzz">FizzBuzz</h2>
        <p>The canonical interview problem, BrainRot style.</p>
        <CodeBlock code={FIZZBUZZ_CODE} language="brl" filename="fizzbuzz.brl" />

        <h2 id="closures">Closures</h2>
        <p>
          BrainRot functions capture their definition-time environment (closure). Here a counter
          factory returns a function that closes over a private <code>count</code> variable.
        </p>
        <CodeBlock code={CLOSURE_CODE} language="brl" filename="closures.brl" />

        <h2 id="arrays">Array Operations</h2>
        <p>Pass arrays to functions and iterate with <code>run_it_back</code>.</p>
        <CodeBlock code={ARRAY_CODE} language="brl" filename="arrays.brl" />

        <div className="mt-10 pt-6 border-t border-[var(--border)] flex justify-end">
          <Link href="/docs/cli" className="inline-flex items-center gap-2 font-medium text-sm underline underline-offset-4 decoration-[var(--border)] hover:decoration-[var(--foreground)]">
            Next: CLI Commands →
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
