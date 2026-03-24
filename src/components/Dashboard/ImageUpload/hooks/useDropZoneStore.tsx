import { useAppendImgs } from "@components/Dashboard/ImageUpload/store";
import { useDropzone } from "react-dropzone";

export const useDropZoneStore = () => {
  const appendFile = useAppendImgs();
  const { ...rest } = useDropzone({
    multiple: true,
    onDrop: appendFile,
    accept: { "image/*": [] },
    noClick: true,
    maxFiles: 0,
  });
  return rest;
};
