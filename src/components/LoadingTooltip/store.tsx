import { uuid } from "@components/Dashboard/ImageUpload/uuid";
import { useRef } from "react";
import { create } from "zustand";
type Store = {
  isLoading: boolean;
  stack: Set<string>;
  startLoading: () => void;
  stopLoading: () => void;
};
export const useLoadingStore = create<Store>((set) => ({
  isLoading: false,
  stack: new Set(),
  startLoading: () => set({ isLoading: true }),
  stopLoading: () => set({ isLoading: false }),
}));
export const useLoaderFn = () => {
  const { isLoading, startLoading, stopLoading, stack } = useLoadingStore();
  let id = useRef("");
  const handleStart = () => {
    if (id.current && stack.has(id.current)) {
      stack.delete(id.current);
    }
    id.current = uuid();
    stack.add(id.current);
    if (isLoading) return;
    startLoading();
  };
  const handleStopLoading = () => {
    stack.delete(id.current);
    id.current = "";
    if (stack.size === 0) {
      stopLoading();
    }
  };
  return { start: handleStart, stop: handleStopLoading, isLoading };
};
