import { Blocks, type YooEditor, type YooptaPath } from "@yoopta/editor";
import { useEffect, useEffectEvent, useRef, useState } from "react";
import type { BasePoint } from "slate";

type Props = {
  editor: YooEditor;
};
type CurrentPath = {
  [K in keyof YooptaPath]-?: NonNullable<YooptaPath[K]>;
};
type Anchor = BasePoint | null;
export const useSelectionShortcut = (editor: Props["editor"]) => {
  const [anchorBlock, setAnchor] = useState<Anchor>();
  const isDown = useRef(false);
  const getBlock = (i: number) => Blocks.getBlock(editor, { at: i });

  const toogleBlock = (index: number) => {
    const next = new Set(editor.path.selected ?? []);
    if (next.has(index)) {
      next.delete(index);
    } else {
      next.add(index);
    }
    editor.setPath({
      ...editor.path,
      selected: [...next],
    });
  };

  const getBlockId = (i: number) =>
    Blocks.getBlock(editor, { at: i })?.id ?? "";
  const setPath = useEffectEvent((newIndex: number) => {
    editor.setPath({
      current: newIndex,
      selected: editor.path.selected,
      source: "native-selection",
      selection: {
        anchor: { ...(anchorBlock as BasePoint) },
        focus: { path: [newIndex, 0], offset: 0 },
      },
    });
    Blocks.focusBlock(editor, getBlockId(newIndex), {
      shouldUpdateBlockPath: false,
    });
  });
  const changePathDown = useEffectEvent(() => {
    const { current: currentIndex } = {
      ...editor.path,
    } as CurrentPath;
    if (
      !getBlock(currentIndex + 1) &&
      editor.path?.selected?.includes(currentIndex)
    )
      return;
    toogleBlock(currentIndex);
    if (!getBlock(currentIndex + 1)) {
      setPath(currentIndex);
      return;
    }
    setPath(currentIndex + 1);
  });
  const changePathUp = useEffectEvent(() => {
    const { current: currentIndex } = {
      ...editor.path,
    } as CurrentPath;
    toogleBlock(currentIndex);
    if (!getBlock(currentIndex - 1)) {
      setPath(currentIndex);
      return;
    }
    setPath(currentIndex - 1);
  });
  useEffect(() => {
    if (!editor) return;
    const modifierDown = (e: KeyboardEvent) => {
      if (!e.shiftKey) return;
      !isDown.current &&
        setAnchor({ path: [editor.path.current as number, 0], offset: 0 });
      !isDown.current && (isDown.current = true);
    };
    const modifierUp = (e: KeyboardEvent) => {
      if (!e.shiftKey) return;
      isDown.current = false;
    };
    const keyDownHandler = (e: KeyboardEvent) => {
      if (editor.path.current === null) return;
      if (!e.shiftKey) return;
      if (e.key === "ArrowDown") {
        changePathDown();
      }
    };
    const keyUpHandler = (e: KeyboardEvent) => {
      if (editor.path.current === null) return;
      if (!e.shiftKey) return;
      if (e.key === "ArrowUp") {
        changePathUp();
      }
    };
    window.addEventListener("keydown", keyDownHandler);
    window.addEventListener("keydown", keyUpHandler);
    window.addEventListener("keydown", modifierDown);
    window.addEventListener("keyup", modifierUp);
    return () => {
      window.removeEventListener("keydown", keyDownHandler);
      window.removeEventListener("keydown", keyUpHandler);
      window.removeEventListener("keydown", modifierDown);
      window.removeEventListener("keyup", modifierUp);
    };
  }, []);
};
