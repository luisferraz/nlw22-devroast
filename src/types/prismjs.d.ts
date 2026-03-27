declare module "prismjs/components/prism-core" {
  export function highlight(code: string, grammar: unknown): string;
  export const languages: {
    js: unknown;
    javascript: unknown;
    ts: unknown;
    typescript: unknown;
    css: unknown;
    html: unknown;
    markup: unknown;
    json: unknown;
    sql: unknown;
    python: unknown;
  };
}

declare module "prismjs/components/prism-clike" {
  const clike: unknown;
  export default clike;
}

declare module "prismjs/components/prism-javascript" {
  const javascript: unknown;
  export default javascript;
}

declare module "prismjs/components/prism-typescript" {
  const typescript: unknown;
  export default typescript;
}

declare module "prismjs/components/prism-css" {
  const css: unknown;
  export default css;
}

declare module "prismjs/components/prism-markup" {
  const markup: unknown;
  export default markup;
}

declare module "prismjs/components/prism-json" {
  const json: unknown;
  export default json;
}

declare module "prismjs/components/prism-sql" {
  const sql: unknown;
  export default sql;
}

declare module "prismjs/components/prism-python" {
  const python: unknown;
  export default python;
}
