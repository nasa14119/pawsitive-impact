import { useShallow } from "zustand/react/shallow";
import { uuid } from "@components/Dashboard/ImageUpload/uuid";
import { create } from "zustand";
import { useState } from "react";
export type Image =
  | {
      src: File;
      id: string;
      type: "local";
    }
  | { src: ImageUrl["url"]; id: string; type: "url" | "stored" };
export type ImageUrl = { filename: string; url: string };
type Store = {
  imgs: Image[];
  append: (file: File[]) => void;
  appendUrl: (url: ImageUrl) => void;
  delete: (id: string) => void;
};
const useStore = create<Store>((set) => ({
  imgs: [],
  append: (files) => {
    const newImgs = files.map<Image>((img) => ({
      src: img,
      id: uuid(),
      type: "local",
    }));
    set(({ imgs }) => ({
      imgs: [...newImgs, ...imgs],
    }));
  },
  appendUrl: ({ filename, url }) =>
    set(({ imgs }) => {
      const newImge: Image = { id: filename, src: url, type: "url" };
      return { imgs: [newImge, ...imgs] };
    }),
  delete: (param) => {
    set(({ imgs }) => ({
      imgs: imgs.filter(({ id }) => id !== param),
    }));
  },
}));
export const useImgsStore = () => useStore((state) => state.imgs);
export const useAppendImgs = () => useStore((state) => state.append);
export const useAppendUrl = () => useStore((state) => state.appendUrl);
export const useDeleteImgs = () => useStore((state) => state.delete);

type HeicCache = {
  cache: Record<string, Blob>;
  set: (id: string, value: Blob) => void;
};
export const useHeicCache = create<HeicCache>((set) => ({
  cache: {},
  set: (id, value) => {
    set(({ cache }) => ({ cache: { ...cache, [id]: value } }));
  },
}));
export const useHeicCacheStore = () =>
  useHeicCache(useShallow((s) => ({ cache: s.cache, setCache: s.set })));

type Selection = {
  selection: Set<string>;
  setSelection(setItmes: Selection["selection"]): void;
};
const useSelect = create<Selection>((set) => ({
  selection: new Set(),
  setSelection: (selection) => {
    set({ selection: new Set(selection) });
  },
}));
export const useSelectItems = () => useSelect((s) => s.selection);
export const useSelectorSetter = () => useSelect((s) => s.setSelection);
export const useSelector = (id: string): [boolean, () => void] => {
  const selectionItems = useSelectItems();
  const setSelection = useSelectorSetter();
  const [isSelected, setState] = useState(false);
  return [
    selectionItems.has(id),
    () => {
      setState((prev) => {
        const state = !prev;
        if (state) {
          selectionItems.add(id);
          setSelection(selectionItems);
          return state;
        }
        selectionItems.delete(id);
        setSelection(selectionItems);
        return state;
      });
    },
  ];
};
