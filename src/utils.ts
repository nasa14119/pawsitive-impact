import { twMerge } from "tailwind-merge";
import type { ClassValue } from "clsx";
import clsx from "clsx";
import type { CSSProperties } from "react";
export const cn = (...styles: ClassValue[]) => twMerge(clsx(styles));
export type StylesWithVariables<T extends `--${string}` = never> =
  CSSProperties &
    Record<`--${string}`, string | undefined> &
    Partial<Record<T, string | undefined>>;
export const extractCssVariables = (
  styles: StylesWithVariables,
): StylesWithVariables => {
  if (!styles) return styles;
  const variables = Object.keys(styles).filter((v): v is `--${string}` =>
    v.trim().startsWith("--"),
  );
  return variables.reduce((prev, key) => ({ ...prev, [key]: styles[key] }), {});
};
