import type {
  CreateYooptaEditorOptions,
  PluginElementRenderProps,
} from "@yoopta/editor";
import { Blocks, createYooptaEditor, useBlockData } from "@yoopta/editor";
import Paragraph from "@yoopta/paragraph";
import { HeadingTwo, HeadingThree } from "@yoopta/headings";
import Link from "@yoopta/link";
import { Bold, Italic, Strike, Underline } from "@yoopta/marks";
import { useMemo } from "react";
import { NumberedList, BulletedList, useNumberListCount } from "@yoopta/lists";
const NumberRender = (props: PluginElementRenderProps) => {
  const { attributes, children, blockId } = props;
  const block = useBlockData(blockId);
  const count = useNumberListCount(block);

  return (
    <div {...attributes} className="my-0 ml-4 list-decimal leading-7">
      <span contentEditable={false}>{count}.</span>
      <span {...attributes} className="pl-2">
        {children}
      </span>
    </div>
  );
};
const PLUGIN: CreateYooptaEditorOptions["plugins"] = [
  Paragraph.extend({
    elements: {
      paragraph: { placeholder: "Escribe aqui... ## titulo 2, ### titulo 3" },
    },
  }),
  Link,
  HeadingTwo,
  HeadingThree,
  BulletedList.extend({
    elements: {
      "bulleted-list": { placeholder: "Presione intro para salir " },
    },
  }),
  NumberedList.extend({
    elements: {
      "numbered-list": {
        render: (props) => <NumberRender {...props} />,
        placeholder: "Presione intro para salir",
      },
    },
  }),
];
const MARKS: CreateYooptaEditorOptions["marks"] = [
  Bold,
  Italic,
  Underline,
  Strike,
];
export const useEmptyEditor = () => {
  return useMemo(() => {
    const editor = createYooptaEditor({ plugins: PLUGIN, marks: MARKS });
    return editor;
  }, [PLUGIN, MARKS]);
};
