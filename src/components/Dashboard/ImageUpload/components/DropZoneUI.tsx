import { useAppendImgs } from "@components/Dashboard/ImageUpload/store";
import { ImageUp } from "lucide-react";
import { useDropzone } from "react-dropzone";
export function DropZoneUI() {
  const appendFile = useAppendImgs();
  const { getRootProps, getInputProps } = useDropzone({
    onDrop: appendFile,
    accept: { "image/*": [] },
  });
  return (
    <div className="size-full flex justify-center items-center px-10 py-5">
      <div
        {...getRootProps({
          className:
            "size-full border-5 rounded-lg border-dashed border-primary flex justify-center items-center",
        })}
      >
        <input {...getInputProps()} />
        <ImageUp className="text-primary size-20" />
      </div>
    </div>
  );
}
