import { ImageError } from "@components/Dashboard/ImageUpload/components/ImageError";
import { ImageSuccess } from "@components/Dashboard/ImageUpload/components/ImageSuccess";
import { useHeicCacheStore } from "@components/Dashboard/ImageUpload/store";
import { useLoaderFn } from "@components/LoadingTooltip/store";
import { useEffect, useState } from "react";
type Props = {
  src: File;
  id: string;
};

export function ImageHEIC({ src, id }: Props) {
  const [result, setSrc] = useState<string | null>(null);
  const { start: startLoading, stop: stopLoading } = useLoaderFn();
  const [hasError, setHasError] = useState(false);
  const { cache, setCache } = useHeicCacheStore();
  useEffect(() => {
    let revokedUrl: string | null = null;
    const convert = async () => {
      try {
        if (cache[id]) {
          const objectUrl = URL.createObjectURL(cache[id]);
          revokedUrl = objectUrl;
          setSrc(objectUrl);
          return;
        }
        startLoading();
        console.time("start_convertion");
        const heic2any = (await import("heic2any")).default;
        const blob = await heic2any({
          blob: src,
          toType: "image/png",
        });
        const pngFile = new File([blob as Blob], src.name + ".png", {
          type: "image/png",
        });
        const objectUrl = URL.createObjectURL(pngFile);
        revokedUrl = objectUrl;
        setCache(id, pngFile);
        setSrc(objectUrl);
      } catch (error) {
        console.error(error);
        setSrc(null);
        setHasError(true);
      } finally {
        stopLoading();
      }
    };
    convert();
    return () => {
      if (revokedUrl) URL.revokeObjectURL(revokedUrl);
      setSrc(null);
    };
  }, [src]);
  if (hasError) return <ImageError id={id} />;
  if (result === null) return null;
  return <ImageSuccess src={result} id={id} />;
}
