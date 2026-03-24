import { useLoadingStore } from "@components/LoadingTooltip/store";
import { Trio } from "ldrs/react";
import "ldrs/react/Trio.css";
import { cn } from "src/utils";

export function LoadingComponent({
  className,
  color = "var(--color-amber-400)",
}: {
  className?: string;
  color?: string;
}) {
  const isLoading = useLoadingStore((s) => s.isLoading);
  if (isLoading)
    return (
      <div
        className={cn(
          "flex items-center gap-x-2 px-2 py-1  rounded-full fixed z-50 bottom-4 left-0 text-sm bg-amber-400/10 text-amber-400 font-semibold",
          className,
        )}
      >
        <Trio size="12" speed="3" color={color} />
        <span>Cargando</span>
      </div>
    );
}
