import { useAppendUrl } from "@components/Dashboard/ImageUpload/store";
import { uuid } from "@components/Dashboard/ImageUpload/uuid";
import { useLoaderFn } from "@components/LoadingTooltip/store";
import { useEffect, useState } from "react";
type ImageUrl = Parameters<ReturnType<typeof useAppendUrl>>[0];
async function getFile({ dataTransfer }: DragEvent): Promise<ImageUrl | null> {
  if (!dataTransfer || !dataTransfer.items) return null;
  const types = [...dataTransfer.types];
  const id = uuid();
  const url_list = dataTransfer.getData("text/uri-list");
  const html = dataTransfer.getData("text/html");
  const {
    promise: urlImage,
    reject: errorImage,
    resolve: isLoad,
  } = Promise.withResolvers<ImageUrl["url"]>();
  if (types.includes("text/uri-list")) {
    const testImage = new Image();
    testImage.onerror = () => errorImage(new Error("Error loading image"));
    testImage.onload = () => {
      isLoad(url_list);
    };
    testImage.src = url_list;
  } else {
    errorImage(new Error("No url found"));
  }
  try {
    const src = await urlImage;
    return { filename: id, url: src };
  } catch {
    if (!types.includes("text/html")) {
      return null;
    }
    const parser = new DOMParser();
    const doc = parser.parseFromString(html, "text/html");
    const img = doc.querySelector("img");
    if (!img) return null;
    const src = img.getAttribute("src");
    if (!src) return null;
    return { filename: id, url: src };
  }
}
export const useEventFile = () => {
  const [isOver, setIsOver] = useState(false);
  const appendFile = useAppendUrl();
  const { start: startLoading, stop: stopLoader } = useLoaderFn();
  useEffect(() => {
    const onDragOver = (e: DragEvent) => {
      e.preventDefault();
      setIsOver(true);
    };
    const onDragLeave = (e: any) => {
      e.preventDefault();
      setIsOver(false);
    };
    const onDrop = (e: DragEvent) => {
      e.preventDefault();
      setIsOver(false);
      if (e.dataTransfer?.types.includes("Files")) {
        return;
      }
      startLoading();
      getFile(e)
        .then((file) => file && appendFile(file))
        .finally(stopLoader);
    };
    window.addEventListener("dragover", onDragOver);
    window.addEventListener("dragleave", onDragLeave);
    window.addEventListener("drop", onDrop);
    return () => {
      window.removeEventListener("dragover", onDragOver);
      window.removeEventListener("dragleave", onDragLeave);
      window.removeEventListener("drop", onDrop);
    };
  }, []);
  return isOver;
};
