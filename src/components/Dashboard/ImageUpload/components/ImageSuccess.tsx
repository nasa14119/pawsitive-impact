import { ImageError } from "@components/Dashboard/ImageUpload/components/ImageError";
import {
  useDeleteImgs,
  useSelector,
} from "@components/Dashboard/ImageUpload/store";
import { Check, X } from "lucide-react";
import {
  useState,
  type ImgHTMLAttributes,
  type MouseEventHandler,
} from "react";
import { cn } from "src/utils";
type Props = {
  src: ImgHTMLAttributes<HTMLImageElement>["src"];
  id: string;
};
export function ImageSuccess({ src, id }: Props) {
  const deleteImage = useDeleteImgs();
  const handleDelete: MouseEventHandler<HTMLButtonElement> = (e) => {
    deleteImage(id);
    e.stopPropagation();
  };
  const [isSelected, setIsSelected] = useSelector(id);
  const [hasError, setHasError] = useState(false);
  if (hasError) return <ImageError id={id} />;
  return (
    <div
      className={cn(
        "mb-5 break-inside-avoid group relative rounded-xl overflow-hidden border-2 border-transparent",
        isSelected && " border-blue-400",
      )}
      onClick={() => setIsSelected()}
    >
      <button
        className={cn(
          "hidden absolute top-2 right-2 place-items-center p-1 bg-accent rounded-full",
          !isSelected && "group-hover:grid",
        )}
        onClick={handleDelete}
      >
        <X className="text-white size-5" />
      </button>
      <img
        src={src}
        alt={id}
        onError={() => setHasError(true)}
        className="w-full object-cover"
        draggable={false}
      />
      {isSelected && (
        <div className="absolute right-2 bottom-2  text-background bg-blue-400 rounded-full size-7 grid place-items-center">
          <Check className="size-5" />
        </div>
      )}
    </div>
  );
}
