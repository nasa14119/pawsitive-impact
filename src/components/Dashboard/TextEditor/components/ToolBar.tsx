import { Blocks, type YooEditor, type YooptaBlockData } from "@yoopta/editor";
import type { TypesBlock } from "../types";
import styles from "../styles/toolbar.module.css";
import {
  CaseLower,
  Heading2,
  Heading3,
  List,
  ListOrdered,
  TextAlignCenter,
  TextAlignEnd,
  TextAlignStart,
} from "lucide-react";
import { useEffect, useState } from "react";
import { cn } from "src/utils";
type CurrentBlock = (YooptaBlockData & { type: TypesBlock }) | null;
type CurrentAlign = "left" | "right" | "center" | "";
export function ToolBar({
  editor,
  className,
}: {
  editor: YooEditor;
  className?: string;
}) {
  const [block, setBlock] = useState<CurrentBlock>(null);
  const currentType: TypesBlock | "" = block ? block.type : "";
  const currentAlign: CurrentAlign = block?.meta.align ?? "";
  useEffect(() => {
    editor.on("path-change", (e) => {
      if (editor.path.selected && e.selected) {
        setBlock(editor.getBlock({ at: e.selected[0] }) as CurrentBlock);
        return;
      }
      setBlock(editor.getBlock({ at: e.current }) as CurrentBlock);
    });
  }, []);
  const handleTypeChange = (change: TypesBlock) => {
    return () => {
      if (!currentType || !block) return;
      if (!editor.path.selected) {
        Blocks.toggleBlock(editor, change);
        Blocks.focusBlock(editor, block.id, { shouldUpdateBlockPath: false });
        return;
      }
      [...editor.path.selected].forEach((i) => {
        editor.toggleBlock(change, { at: i });
      });
    };
  };
  const handleAlignChange = (change: Exclude<CurrentAlign, "">) => {
    return () => {
      if (!currentType || !block) return;
      if (!editor.path.selected) {
        Blocks.updateBlock(editor, block.id, {
          meta: { ...block.meta, align: change },
        });
        Blocks.focusBlock(editor, block.id, { shouldUpdateBlockPath: false });
        return;
      }
      [...editor.path.selected].forEach((i) => {
        const iteration = editor.getBlock({ at: i });
        if (!iteration) return;
        Blocks.updateBlock(editor, iteration.id, {
          meta: { ...iteration.meta, align: change },
        });
      });
      Blocks.focusBlock(editor, block.id, { shouldUpdateBlockPath: false });
    };
  };
  return (
    <ul className={cn(styles["toolbar-container"], className)}>
      {/* Type */}
      <li
        data-active={currentType === "Paragraph"}
        onClick={handleTypeChange("Paragraph")}
      >
        <CaseLower />
      </li>
      <li
        data-active={currentType === "HeadingTwo"}
        onClick={handleTypeChange("HeadingTwo")}
      >
        <Heading2 />
      </li>
      <li
        data-active={currentType === "HeadingThree"}
        onClick={handleTypeChange("HeadingThree")}
      >
        <Heading3 />
      </li>
      <li
        data-active={currentType === "NumberedList"}
        onClick={handleTypeChange("NumberedList")}
      >
        <ListOrdered />
      </li>
      <li
        data-active={currentType === "BulletedList"}
        onClick={handleTypeChange("BulletedList")}
      >
        <List />
      </li>
      <span className={styles["separator"]}></span>
      {/* Text */}
      <li
        data-active={currentAlign === "left"}
        onClick={handleAlignChange("left")}
      >
        <TextAlignStart />
      </li>
      <li
        data-active={currentAlign === "center"}
        onClick={handleAlignChange("center")}
      >
        <TextAlignCenter />
      </li>
      <li
        data-active={currentAlign === "right"}
        onClick={handleAlignChange("right")}
      >
        <TextAlignEnd />
      </li>
    </ul>
  );
}
