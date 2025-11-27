import { createElement, PropsWithChildren } from "react";
import { cn } from "@/lib/utils";

export type TextProps = {
  level?: "xl" | "l" | "m" | "s" | "xs" | "2xs" | "3xs";
  strong?: boolean;
  className?: string;
  asSpan?: boolean;
};

const fontSize = {
  xl: "text-xl", 
  l: "text-l", 
  m: "text-m", 
  s: "text-s", 
  xs: "text-xs", 
  "2xs": "text-2xs", 
  "3xs": "text-3xs", 
};


















export function Text({
  children,
  className = "",
  level = "m",
  strong = false,
  asSpan = false,
}: PropsWithChildren<TextProps>) {
  return createElement(
    asSpan ? "span" : "div",
    {
      className:
        cn("bp-text", strong && "font-medium", className) +
        " " +
        fontSize[level],
    },
    children,
  );
}
Text.displayName = "Text";
