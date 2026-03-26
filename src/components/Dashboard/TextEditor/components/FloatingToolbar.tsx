import { Blocks, Marks, useBlockData, useYooptaEditor } from "@yoopta/editor";
import { FloatingToolbar as YooptaToolbar } from "@yoopta/ui/floating-toolbar";
import {
  Bold,
  CaseLower,
  Heading2,
  Heading3,
  Italic,
  List,
  ListOrdered,
  Strikethrough,
  TextAlignCenter,
  TextAlignEnd,
  TextAlignStart,
  Underline,
} from "lucide-react";
import styles from "../styles/floatToolbar.module.css";
export function FloatingToolbar() {
  const editor = useYooptaEditor();
  const block = editor.getBlock({ at: editor.path.current });
  if (!block || (editor.path.selected && editor.path.selected?.length > 0))
    return null;
  return (
    <YooptaToolbar>
      <YooptaToolbar.Content className={styles["container-group"]}>
        <YooptaToolbar.Group>
          <YooptaToolbar.Button
            onClick={() => {
              Blocks.toggleBlock(editor, "Paragraph");
            }}
            active={block.type === "Paragraph"}
          >
            <CaseLower />
          </YooptaToolbar.Button>
          <YooptaToolbar.Button
            onClick={() => Blocks.toggleBlock(editor, "HeadingTwo")}
            active={block.type === "HeadingTwo"}
          >
            <Heading2 />
          </YooptaToolbar.Button>
          <YooptaToolbar.Button
            onClick={() => Blocks.toggleBlock(editor, "HeadingThree")}
            active={block.type === "HeadingThree"}
          >
            <Heading3 />
          </YooptaToolbar.Button>
          <YooptaToolbar.Button
            onClick={() => Blocks.toggleBlock(editor, "NumberedList")}
            active={block.type === "NumberedList"}
          >
            <ListOrdered />
          </YooptaToolbar.Button>
          <YooptaToolbar.Button
            onClick={() => Blocks.toggleBlock(editor, "BulletedList")}
            active={block.type === "BulletedList"}
          >
            <List />
          </YooptaToolbar.Button>
        </YooptaToolbar.Group>
        <YooptaToolbar.Separator />
        <YooptaToolbar.Group>
          <YooptaToolbar.Button
            onClick={() => Marks.toggle(editor, { type: "bold" })}
            active={Marks.isActive(editor, { type: "bold" })}
          >
            <Bold />
          </YooptaToolbar.Button>
          <YooptaToolbar.Button
            onClick={() => Marks.toggle(editor, { type: "italic" })}
            active={Marks.isActive(editor, { type: "italic" })}
          >
            <Italic />
          </YooptaToolbar.Button>
          <YooptaToolbar.Button
            onClick={() => Marks.toggle(editor, { type: "underline" })}
            active={Marks.isActive(editor, { type: "underline" })}
          >
            <Underline />
          </YooptaToolbar.Button>
          <YooptaToolbar.Button
            onClick={() => Marks.toggle(editor, { type: "strike" })}
            active={Marks.isActive(editor, { type: "strike" })}
          >
            <Strikethrough />
          </YooptaToolbar.Button>
        </YooptaToolbar.Group>
        <YooptaToolbar.Separator />
        <YooptaToolbar.Group>
          <YooptaToolbar.Button
            active={block.meta.align === "left"}
            onClick={() =>
              Blocks.updateBlock(editor, block.id, {
                meta: { ...block.meta, align: "left" },
              })
            }
          >
            <TextAlignStart />
          </YooptaToolbar.Button>
        </YooptaToolbar.Group>
        <YooptaToolbar.Group>
          <YooptaToolbar.Button
            active={block.meta.align === "center"}
            onClick={() =>
              Blocks.updateBlock(editor, block.id, {
                meta: { ...block.meta, align: "center" },
              })
            }
          >
            <TextAlignCenter />
          </YooptaToolbar.Button>
        </YooptaToolbar.Group>
        <YooptaToolbar.Group>
          <YooptaToolbar.Button
            active={block.meta.align === "right"}
            onClick={() =>
              Blocks.updateBlock(editor, block.id, {
                meta: { ...block.meta, align: "right" },
              })
            }
          >
            <TextAlignEnd />
          </YooptaToolbar.Button>
        </YooptaToolbar.Group>
      </YooptaToolbar.Content>
    </YooptaToolbar>
  );
}
