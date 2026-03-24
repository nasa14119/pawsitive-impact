import { useEventFile } from "@components/Dashboard/ImageUpload/hooks/useEventFile";
import type { PropsWithChildren } from "react";
import { cn } from "src/utils";

type Props = {} & PropsWithChildren;

export function DropZone({ children }: Props) {
  const isOver = useEventFile();
  return (
    <div
      className={cn(
        [!isOver && "hidden"],
        "fixed inset-0 bg-primary/10 backdrop-blur-3xl z-50",
      )}
    >
      {children}
    </div>
  );
  0;
}
