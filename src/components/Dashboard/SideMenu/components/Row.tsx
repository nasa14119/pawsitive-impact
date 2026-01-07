import type { ComponentProps, PropsWithChildren } from "react";
import { tw } from "src/utils";

type Props = PropsWithChildren & ComponentProps<"li">;

export function Row({ children, className, ...rest }: Props) {
  return (
    <li
      className={tw(
        "grid grid-cols-[10%_1fr] justify-start items-center",
        className
      )}
      {...rest}
    >
      {children}
    </li>
  );
}
