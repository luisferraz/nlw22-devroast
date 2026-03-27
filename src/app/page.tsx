"use client";

import { useState } from "react";
import {
  Badge,
  Button,
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
  CodeInput,
  TableCell,
  TableRow,
  Toggle,
} from "@/components/ui";

const defaultCode = `function calculateTotal(items) {
  let total = 0
  for (const item of items) {
    total += item.price
  }

  if (total > 100) {
    console.log("wohoo big spender")
    total = total * 0.9
  }

  // TODO: remember to add validation
  // TODO: refactor this process (someday)

  return total
}`;

function Home() {
  const [code, setCode] = useState(defaultCode);

  return (
    <main className="px-6 pb-16 pt-16">
      <div className="mx-auto flex w-full max-w-5xl flex-col gap-8">
        <section className="flex flex-col items-center gap-3 text-center">
          <h1 className="font-mono text-4xl font-bold text-fg-primary sm:text-5xl">
            <span className="text-accent-green">$</span> paste your code. get
            roasted.
          </h1>
          <p className="font-mono text-sm text-fg-muted">
            {
              "// drop your code below and we'll rate it - brutally honest or full roast mode"
            }
          </p>
        </section>

        <section className="mx-auto w-full max-w-4xl">
          <CodeInput
            value={code}
            onChange={(value) => setCode(value)}
            language="javascript"
          />
        </section>

        <section className="mx-auto flex w-full max-w-4xl flex-wrap items-center justify-between gap-4">
          <div className="flex items-center gap-3">
            <Toggle defaultPressed>roast mode</Toggle>
            <span className="text-xs text-fg-subtle">
              enable extra brutal analysis
            </span>
          </div>
          <Button size="lg">paste_my_code</Button>
        </section>

        <section className="flex items-center justify-center gap-4 text-xs text-fg-subtle">
          <span>2,847 codes roasted</span>
          <span>·</span>
          <span>avg score: 4.2/10</span>
        </section>

        <section className="pt-10">
          <div className="mb-4 flex items-center justify-between gap-3">
            <div className="flex items-center gap-2">
              <span className="font-mono text-sm text-accent-green">
                {"//"}
              </span>
              <h2 className="font-mono text-sm text-fg-primary">
                shame_leaderboard
              </h2>
            </div>
            <Badge tone="neutral">view all</Badge>
          </div>

          <Card>
            <CardHeader className="pb-3">
              <CardTitle>Top embarrassing snippets</CardTitle>
              <CardDescription>
                {"// the worst code on the internet, ranked by shame"}
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-0 rounded-md border border-border-default p-0">
              <TableRow tone="muted">
                <TableCell width={48} className="text-fg-subtle">
                  #
                </TableCell>
                <TableCell width={80} className="text-fg-subtle">
                  score
                </TableCell>
                <TableCell className="text-fg-subtle">code</TableCell>
                <TableCell width={100} className="text-fg-subtle">
                  lang
                </TableCell>
              </TableRow>

              <TableRow tone="interactive">
                <TableCell width={48}>1</TableCell>
                <TableCell width={80} className="text-status-danger-fg">
                  1.2
                </TableCell>
                <TableCell>
                  <div className="flex flex-col gap-0.5">
                    <span>eval(input("enter your code"))</span>
                    <span className="text-xs text-fg-subtle">
                      why would you do this?
                    </span>
                  </div>
                </TableCell>
                <TableCell width={100}>javascript</TableCell>
              </TableRow>

              <TableRow tone="interactive">
                <TableCell width={48}>2</TableCell>
                <TableCell width={80} className="text-status-danger-fg">
                  1.9
                </TableCell>
                <TableCell>
                  <div className="flex flex-col gap-0.5">
                    <span>if (x == "true") return true;</span>
                    <span className="text-xs text-fg-subtle">
                      strict equality exists for a reason
                    </span>
                  </div>
                </TableCell>
                <TableCell width={100}>typescript</TableCell>
              </TableRow>

              <TableRow tone="interactive">
                <TableCell width={48}>3</TableCell>
                <TableCell width={80} className="text-status-danger-fg">
                  2.1
                </TableCell>
                <TableCell>
                  <div className="flex flex-col gap-0.5">
                    <span>SELECT * FROM users WHERE id = " + id</span>
                    <span className="text-xs text-fg-subtle">
                      hello sql injection my old friend
                    </span>
                  </div>
                </TableCell>
                <TableCell width={100}>sql</TableCell>
              </TableRow>
            </CardContent>
          </Card>
        </section>
      </div>
    </main>
  );
}

export default Home;
