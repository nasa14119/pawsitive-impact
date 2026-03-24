import { useDropZoneStore } from "@components/Dashboard/ImageUpload/hooks/useDropZoneStore";
import { LucideMonitorUp } from "lucide-react";

export function DropZoneInfo() {
  const { getRootProps, getInputProps, open } = useDropZoneStore();
  return (
    <div
      className="border-2 mx-2 bg-primary-900/10 border-dashed border-primary rounded-sm flex justify-center items-center py-5 flex-col cursor-pointer gap-y-2"
      {...getRootProps()}
      onClick={open}
    >
      <span className="text-primary-900 font-title text-sm">
        Arrastra las imagenes o:
      </span>
      <div className="text-xs flex justify-center items-center flex-col text-primary">
        <div className="rounded-full bg-primary/20  p-2">
          <LucideMonitorUp />
        </div>
        <span>Cargar archivos</span>
      </div>
      <input {...getInputProps()} />
    </div>
  );
}
