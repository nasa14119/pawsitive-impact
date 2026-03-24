import { ImageSuccess } from "@components/Dashboard/ImageUpload/components/ImageSuccess";
import type { Image } from "../store";
import { ImageHEIC } from "@components/Dashboard/ImageUpload/components/ImageHEIC";
type Props = {
  img: Image;
};
const notSupportedImage = ["image/heic", "image/heif"];

export function ImageItem({ img }: Props) {
  const { id, src, type } = img;
  if (type === "url") {
    return <ImageSuccess src={src} id={id} />;
  }
  if (notSupportedImage.includes(src.type)) {
    return <ImageHEIC src={src} id={id} />;
  }
  return <ImageSuccess src={URL.createObjectURL(src)} id={id} />;
}
