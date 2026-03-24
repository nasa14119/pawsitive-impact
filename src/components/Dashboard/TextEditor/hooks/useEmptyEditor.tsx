import type { CreateYooptaEditorOptions } from "@yoopta/editor";
import { createYooptaEditor } from "@yoopta/editor";
import Paragraph from "@yoopta/paragraph";
import { HeadingTwo, HeadingThree } from "@yoopta/headings";
import Link from "@yoopta/link";
import { Bold, Italic, Strike, Underline } from "@yoopta/marks";
import { useMemo } from "react";

const PLUGIN: CreateYooptaEditorOptions["plugins"] = [
  Paragraph,
  Link,
  HeadingTwo,
  HeadingThree,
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
