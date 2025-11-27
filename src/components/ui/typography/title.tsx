import React, { PropsWithChildren } from "react";
import { cn } from "@/lib/utils";

export type TitleProps = {
  level?:
    | "d1"
    | "d2"
    | "d3"
    | "d4"
    | "d5"
    | "d6"
    | "d7"
    | "h1"
    | "h2"
    | "h3"
    | "h4"
    | "h5"
    | "h6";
  className?: string;
  asChild?: boolean;
};

const titleClass = {
  d1: "display-1",
  d2: "display-2",
  d3: "display-3",
  d4: "display-4",
  d5: "display-5",
  d6: "display-6",
  d7: "display-7",
  h1: "heading-1",
  h2: "heading-2",
  h3: "heading-3",
  h4: "heading-4",
  h5: "heading-5",
  h6: "heading-6",
};

const element = {
  d1: "div",
  d2: "div",
  d3: "div",
  d4: "div",
  d5: "div",
  d6: "div",
  d7: "div",
  h1: "h1",
  h2: "h2",
  h3: "h3",
  h4: "h4",
  h5: "h5",
  h6: "h6",
};





























export function Title({
  children,
  className,
  level = "h1",
  asChild = false,
}: PropsWithChildren<TitleProps>) {
  
  return React.createElement(
    asChild ? "div" : element[level],
    {
      className: cn(titleClass[level], className),
    },
    children,
  );
}
Title.displayName = "Title";
