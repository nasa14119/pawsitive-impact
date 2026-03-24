import { useYooptaEditor } from "@yoopta/editor";
import { FloatingBlockActions } from "@yoopta/ui/floating-block-actions";
import { Blocks } from "@yoopta/editor";
import { Plus, Trash2 } from "lucide-react";

export function FloatingAction() {
  const editor = useYooptaEditor();
  const onPlusClick = (blockId: string | null) => {
    if (!blockId) return;
    const block = Blocks.getBlock(editor, { id: blockId });
    if (!block) return;
    editor.insertBlock("Paragraph", {
      at: block.meta.order + 1,
      focus: true,
    });
  };
  const onTrashClick = (blockId: string | null) => {
    if (!blockId) return;
    const block = Blocks.getBlock(editor, { id: blockId });
    if (!block) return;
    editor.deleteBlock({ blockId, focusTarget: "next" });
  };
  return (
    <FloatingBlockActions>
      {({ blockId, hide }) => (
        <>
          <FloatingBlockActions.Button
            onClick={() => onPlusClick(blockId)}
            style={{ padding: 0 }}
          >
            <Plus className="size-5" />
          </FloatingBlockActions.Button>
          <FloatingBlockActions.Button
            onClick={() => {
              onTrashClick(blockId);
              hide();
            }}
            style={{ padding: 0 }}
          >
            <Trash2 className="size-5" />
          </FloatingBlockActions.Button>
        </>
      )}
    </FloatingBlockActions>
  );
}
