import type * as React from "react";
import { cn } from "@/lib/utils";

type DivProps = React.ComponentProps<"div">;

function Navbar({ className, ...props }: DivProps) {
  return (
    <div
      className={cn(
        "flex h-14 w-full items-center gap-3 border-b border-border-default bg-bg-base px-4",
        className,
      )}
      {...props}
    />
  );
}

function NavbarBrand({ className, ...props }: DivProps) {
  return (
    <div
      className={cn("flex items-center gap-2 font-mono text-sm", className)}
      {...props}
    />
  );
}

function NavbarContent({ className, ...props }: DivProps) {
  return (
    <div
      className={cn("ml-auto flex items-center gap-4", className)}
      {...props}
    />
  );
}

function NavbarItem({ className, ...props }: DivProps) {
  return <div className={cn("text-sm text-fg-muted", className)} {...props} />;
}

export { Navbar, NavbarBrand, NavbarContent, NavbarItem };
