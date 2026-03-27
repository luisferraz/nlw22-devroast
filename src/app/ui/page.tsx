import {
  Badge,
  Button,
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
  CodeBlock,
  DiffLine,
  Navbar,
  NavbarBrand,
  NavbarContent,
  NavbarItem,
  ScoreRing,
  TableCell,
  TableRow,
} from "@/components/ui";
import { CodeInputDemo } from "./_components/code-input-demo";
import { ToggleDemo } from "./_components/toggle-demo";

export default function UiPage() {
  return (
    <main className="min-h-screen bg-bg-base px-6 py-10 text-fg-primary">
      <div className="mx-auto flex w-full max-w-5xl flex-col gap-8">
        <header className="flex flex-col gap-2">
          <p className="text-xs uppercase tracking-[0.2em] text-accent-green">
            Componentes UI
          </p>
          <h1 className="text-3xl font-semibold">Pagina de verificacao</h1>
          <p className="text-sm text-fg-muted">
            Preview dos componentes genericos em `src/components/ui`.
          </p>
        </header>

        <Card>
          <CardHeader>
            <CardTitle>Buttons</CardTitle>
            <CardDescription>Variantes e tamanhos</CardDescription>
          </CardHeader>
          <CardContent className="flex flex-wrap items-center gap-3">
            <Button variant="primary">Primary</Button>
            <Button variant="secondary">Secondary</Button>
            <Button variant="ghost">Ghost</Button>
            <Button size="sm">Small</Button>
            <Button size="lg">Large</Button>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>Badges</CardTitle>
            <CardDescription>Tons de status</CardDescription>
          </CardHeader>
          <CardContent className="flex flex-wrap items-center gap-3">
            <Badge tone="critical">Critical</Badge>
            <Badge tone="warning">Warning</Badge>
            <Badge tone="good">Good</Badge>
            <Badge tone="neutral">Neutral</Badge>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>Toggle</CardTitle>
            <CardDescription>
              Exemplo com estado controlado via Base UI
            </CardDescription>
          </CardHeader>
          <CardContent className="flex flex-wrap items-center gap-3">
            <ToggleDemo />
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>Code Block</CardTitle>
            <CardDescription>
              Bloco de codigo server-side com Shiki (vesper)
            </CardDescription>
          </CardHeader>
          <CardContent>
            <CodeBlock
              code={`export function cn(...classes: string[]) {
  return classes.filter(Boolean).join(" ")
}`}
              lang="typescript"
              meta="TypeScript"
              title="src/lib/utils.ts"
            />
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>Code Input</CardTitle>
            <CardDescription>
              Editor client-side com highlight via PrismJS
            </CardDescription>
          </CardHeader>
          <CardContent>
            <CodeInputDemo />
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>Diff Line</CardTitle>
            <CardDescription>Linhas de diff para revisao</CardDescription>
          </CardHeader>
          <CardContent className="space-y-1">
            <DiffLine lineNumber={12} tone="removed">
              const total = items.reduce((sum, item) =&gt; sum + item.value, 0);
            </DiffLine>
            <DiffLine lineNumber={12} tone="added">
              const total = items.reduce((acc, item) =&gt; acc + item.value, 0);
            </DiffLine>
            <DiffLine lineNumber={13} tone="context">
              return total;
            </DiffLine>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>Navbar</CardTitle>
            <CardDescription>Estrutura base para navegacao</CardDescription>
          </CardHeader>
          <CardContent>
            <Navbar>
              <NavbarBrand>
                <span className="text-accent-green">{"//"}</span>
                <span className="text-fg-primary">devroast</span>
              </NavbarBrand>
              <NavbarContent>
                <NavbarItem>Leaderboard</NavbarItem>
                <NavbarItem>Roasts</NavbarItem>
              </NavbarContent>
            </Navbar>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>Score Ring</CardTitle>
            <CardDescription>Indicador circular de score</CardDescription>
          </CardHeader>
          <CardContent className="flex items-center gap-6">
            <ScoreRing label="quality" size={160} value={87} />
            <ScoreRing label="tests" size={160} value={64} />
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>Table Row</CardTitle>
            <CardDescription>
              Linha e celulas para tabelas flexiveis
            </CardDescription>
          </CardHeader>
          <CardContent className="space-y-0 rounded-md border border-border-default p-0">
            <TableRow tone="muted">
              <TableCell width={48} className="text-fg-subtle">
                #
              </TableCell>
              <TableCell width={80} className="text-fg-subtle">
                Score
              </TableCell>
              <TableCell className="text-fg-subtle">Snippet</TableCell>
              <TableCell width={110} className="text-fg-subtle">
                Lang
              </TableCell>
            </TableRow>
            <TableRow tone="interactive">
              <TableCell width={48}>1</TableCell>
              <TableCell width={80}>98</TableCell>
              <TableCell>useMemo for heavy list computation</TableCell>
              <TableCell width={110}>React</TableCell>
            </TableRow>
            <TableRow tone="interactive">
              <TableCell width={48}>2</TableCell>
              <TableCell width={80}>91</TableCell>
              <TableCell>Avoid mutating reducer state</TableCell>
              <TableCell width={110}>TypeScript</TableCell>
            </TableRow>
          </CardContent>
        </Card>
      </div>
    </main>
  );
}
