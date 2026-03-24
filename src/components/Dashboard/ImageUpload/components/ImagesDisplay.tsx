import { ImageItem } from "@components/Dashboard/ImageUpload/components/ImageItem";
import { useImgsStore } from "@components/Dashboard/ImageUpload/store";

export function ImagesDisplay() {
  const imgs = useImgsStore();
  const hasImages = imgs && imgs.length > 0;
  return (
    <div className="size-full columns-1 sm:columns-2 lg:columns-3 gap-5 px-2 lg:px-5 my-5">
      {hasImages &&
        imgs.map((img, index) => <ImageItem key={index} img={img} />)}
    </div>
  );
}
