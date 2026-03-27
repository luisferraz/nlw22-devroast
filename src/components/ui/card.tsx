import type * as React from "react";
import { cn } from "@/lib/utils";

type CardProps = React.ComponentProps<"div">;

function Card({ className, ...props }: CardProps) {
  return (
    <div
      className={cn(
        "rounded-lg border border-border-default bg-bg-base text-fg-primary",
        className,
      )}
      {...props}
    />
  );
}

function CardHeader({ className, ...props }: CardProps) {
  return (
    <div className={cn("flex flex-col gap-2 p-5", className)} {...props} />
  );
}

function CardTitle({ className, ...props }: CardProps) {
  return (
    <div
      className={cn("text-sm font-semibold text-fg-primary", className)}
      {...props}
    />
  );
}

function CardDescription({ className, ...props }: CardProps) {
  return <div className={cn("text-sm text-fg-muted", className)} {...props} />;
}

function CardContent({ className, ...props }: CardProps) {
  return <div className={cn("px-5 pb-5", className)} {...props} />;
}

function CardFooter({ className, ...props }: CardProps) {
  return (
    <div
      className={cn("flex items-center gap-3 px-5 pb-5", className)}
      {...props}
    />
  );
}

export {
  Card,
  CardHeader,
  CardTitle,
  CardDescription,
  CardContent,
  CardFooter,
};
