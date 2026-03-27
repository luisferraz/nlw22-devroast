"use client";

import { useState } from "react";
import {
  Badge,
  Button,
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
  CodeBlock,
  CodeBlockBody,
  CodeBlockCode,
  CodeBlockHeader,
  CodeBlockMeta,
  CodeBlockTitle,
  DiffLine,
  Navbar,
  NavbarBrand,
  NavbarContent,
  NavbarItem,
  ScoreRing,
  TableCell,
  TableRow,
  Toggle,
} from "@/components/ui";

export default function UiPage() {
  const [isPressed, setIsPressed] = useState(false);

  return (
    <main className="min-h-screen bg-zinc-950 px-6 py-10 text-zinc-100">
      <div className="mx-auto flex w-full max-w-5xl flex-col gap-8">
        <header className="flex flex-col gap-2">
          <p className="text-xs uppercase tracking-[0.2em] text-emerald-400">
            Componentes UI
          </p>
          <h1 className="text-3xl font-semibold">Pagina de verificacao</h1>
          <p className="text-sm text-zinc-400">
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
            <CardDescription>Exemplo com estado controlado</CardDescription>
          </CardHeader>
          <CardContent className="flex items-center gap-3">
            <Toggle
              pressed={isPressed}
              onClick={() => setIsPressed((prev) => !prev)}
            >
              {isPressed ? "On" : "Off"}
            </Toggle>
            <span className="text-sm text-zinc-400">
              Estado atual: {isPressed ? "ativo" : "inativo"}
            </span>
          </CardContent>
          <CardFooter>
            <Button variant="secondary" onClick={() => setIsPressed(false)}>
              Resetar
            </Button>
          </CardFooter>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>Code Block</CardTitle>
            <CardDescription>Bloco de codigo com cabecalho</CardDescription>
          </CardHeader>
          <CardContent>
            <CodeBlock>
              <CodeBlockHeader>
                <CodeBlockTitle>src/lib/utils.ts</CodeBlockTitle>
                <CodeBlockMeta>TypeScript</CodeBlockMeta>
              </CodeBlockHeader>
              <CodeBlockBody>
                <CodeBlockCode>{`export function cn(...classes: string[]) {
  return classes.filter(Boolean).join(" ")
}`}</CodeBlockCode>
              </CodeBlockBody>
            </CodeBlock>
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
                <span className="text-emerald-400">{"//"}</span>
                <span className="text-zinc-100">devroast</span>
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
          <CardContent className="space-y-0 rounded-md border border-zinc-800 p-0">
            <TableRow tone="muted">
              <TableCell width={48} className="text-zinc-500">
                #
              </TableCell>
              <TableCell width={80} className="text-zinc-500">
                Score
              </TableCell>
              <TableCell className="text-zinc-500">Snippet</TableCell>
              <TableCell width={110} className="text-zinc-500">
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
