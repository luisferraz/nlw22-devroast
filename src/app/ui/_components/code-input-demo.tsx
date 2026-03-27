"use client";

import { useState } from "react";
import { CodeInput } from "@/components/ui";

function CodeInputDemo() {
  const [code, setCode] = useState(
    `function greet(name) {
  return "Hello, " + name + "!";
}`,
  );

  return (
    <CodeInput value={code} onChange={setCode} language="javascript" />
  );
}

export { CodeInputDemo };