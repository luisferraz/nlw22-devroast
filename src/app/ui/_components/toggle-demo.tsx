"use client";

import { useState } from "react";
import { Button, Toggle } from "@/components/ui";

function ToggleDemo() {
  const [isPressed, setIsPressed] = useState(false);

  return (
    <>
      <Toggle pressed={isPressed} onPressedChange={setIsPressed}>
        {isPressed ? "On" : "Off"}
      </Toggle>
      <span className="text-sm text-zinc-400">
        Estado atual: {isPressed ? "ativo" : "inativo"}
      </span>
      <Button variant="secondary" onClick={() => setIsPressed(false)}>
        Resetar
      </Button>
    </>
  );
}

export { ToggleDemo };
