import { twMerge } from "tailwind-merge";
import type { ClassValue } from "clsx";
import clsx from "clsx";
export const cn = (...styles: ClassValue[]) => twMerge(clsx(styles));
