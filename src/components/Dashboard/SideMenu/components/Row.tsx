import type { ComponentProps, PropsWithChildren } from "react";
import { cn } from "src/utils";

type Props = PropsWithChildren & ComponentProps<"li">;

export function Row({ children, className, ...rest }: Props) {
  return (
    <li
      className={cn(
        "grid grid-cols-[10%_1fr] justify-start items-center gap-x-2",
        className,
      )}
      {...rest}
    >
      {children}
    </li>
  );
}
