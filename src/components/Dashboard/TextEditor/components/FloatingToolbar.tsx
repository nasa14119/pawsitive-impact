import { Marks, useYooptaEditor } from "@yoopta/editor";
import { FloatingToolbar as YooptaToolbar } from "@yoopta/ui/floating-toolbar";
import { Bold, Italic, Strikethrough, Underline } from "lucide-react";
import styles from "../styles/floatToolbar.module.css";
export function FloatingToolbar() {
  const editor = useYooptaEditor();
  return (
    <YooptaToolbar>
      <YooptaToolbar.Content className={styles["container-group"]}>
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
      </YooptaToolbar.Content>
    </YooptaToolbar>
  );
}
