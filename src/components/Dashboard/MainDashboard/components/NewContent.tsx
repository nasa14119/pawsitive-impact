import {
  Dialog,
  DialogContent,
  DialogTitle,
  DialogTrigger,
} from "@components/Dashboard/Dialog";
import { RiAddLine } from "@remixicon/react";
import { cn } from "src/utils";

export function NewContent() {
  return (
    <Dialog>
      <DialogTrigger className="fixed bottom-5 right-10" asChild>
        <RiAddLine
          className={cn(
            "size-10 rounded-full bg-primary-200 text-primary z-60 transition-transform duration-300 ease-out",
            "data-[state=open]:rotate-45",
            "data-[state=closed]:rotate-0",
          )}
        />
      </DialogTrigger>
      <DialogContent
        className={"bg-white border-white"}
        showCloseButton={false}
      >
        <DialogTitle className="font-title">Agregar Evento</DialogTitle>
      </DialogContent>
    </Dialog>
  );
}
