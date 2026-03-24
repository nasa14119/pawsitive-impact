import {
  useDeleteImgs,
  useSelectItems,
  useSelectorSetter,
} from "@components/Dashboard/ImageUpload/store";
import { Trash2 } from "lucide-react";

export function DeleteSelection() {
  const stack = useSelectItems();
  const setStack = useSelectorSetter();
  const deleteImg = useDeleteImgs();
  const handleDelete = () => {
    stack.forEach(deleteImg);
    stack.clear();
    setStack(stack);
  };
  if (stack.size > 0)
    return (
      <div
        className="cursor-poi fixed z-50 bg-accent bottom-5 right-25 h-10 w-40 flex items-center justify-between text-white font-medium px-5 rounded-4xl font-title"
        onClick={handleDelete}
      >
        <Trash2 className="size-5" />
        <span>{stack.size} imagenes</span>
      </div>
    );
}
