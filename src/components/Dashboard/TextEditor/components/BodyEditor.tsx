import styles from "../styles/editor.module.css";
import YooptaEditor from "@yoopta/editor";
import { useEmptyEditor } from "../hooks/useEmptyEditor";
import { FloatingAction } from "../components/FloatingAction";
import { FloatingToolbar } from "../components/FloatingToolbar";
import { useSelectionShortcut } from "@components/Dashboard/TextEditor/hooks/useSelectionShortcut";
import { ToolBar } from "@components/Dashboard/TextEditor/components/ToolBar";
import { DateInputManager } from "./DateInputManager";
export function BodyEditor() {
  const editor = useEmptyEditor();
  useSelectionShortcut(editor);
  return (
    <>
      <div className="flex justify-between">
        <DateInputManager />
        <ToolBar editor={editor} />
      </div>
      <div className="rounded-xl bg-gray-200 relative">
        <YooptaEditor
          editor={editor}
          className={styles["editor-container"]}
          onChange={(value) => {
            // console.log(value);
          }}
        >
          <FloatingAction />
          <FloatingToolbar />
        </YooptaEditor>
      </div>
    </>
  );
}
