import styles from "../styles/editor.module.css";
import YooptaEditor, { Blocks } from "@yoopta/editor";
import { SlashCommandMenu } from "@yoopta/ui";
import { useEmptyEditor } from "../hooks/useEmptyEditor";
import { FloatingAction } from "../components/FloatingAction";
import { FloatingToolbar } from "../components/FloatingToolbar";
import { useSelectionShortcut } from "@components/Dashboard/TextEditor/hooks/useSelectionShortcut";
export function BodyEditor() {
  const editor = useEmptyEditor();
  useSelectionShortcut(editor);
  return (
    <div className="rounded-xl bg-gray-200 relative">
      <YooptaEditor
        editor={editor}
        className={styles["editor-container"]}
        onChange={(value) => {}}
        placeholder="Escribe aqui..."
      >
        <FloatingAction />
        <FloatingToolbar />
        <SlashCommandMenu />
      </YooptaEditor>
    </div>
  );
}
