import { useDeleteImgs } from "@components/Dashboard/ImageUpload/store";
import { ImageOff, X } from "lucide-react";

type Props = {
  id: string;
};

export function ImageError({ id }: Props) {
  const deleteImage = useDeleteImgs();
  const handleDelete = () => deleteImage(id);
  return (
    <div
      className={
        "mb-5 break-inside-avoid group relative flex justify-center items-center flex-col aspect-4/3 bg-primary/10 p-5 text-center rounded-3xl gap-y-2"
      }
    >
      <button
        className="hidden group-hover:grid absolute top-2 right-2 place-items-center p-1 bg-accent rounded-full"
        onClick={handleDelete}
      >
        <X className="text-white size-5" />
      </button>
      <ImageOff className="size-15 " />
      <span className="text-xs">
        La imagen no puede ser procesada por el navegador pero será procesada en
        el servidor
      </span>
    </div>
  );
}
