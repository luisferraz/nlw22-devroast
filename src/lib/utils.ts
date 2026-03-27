import { twMerge } from "tailwind-merge";

type ClassNameValue = string | false | null | undefined;

export function cn(...classes: ClassNameValue[]) {
  return twMerge(classes.filter(Boolean).join(" "));
}
