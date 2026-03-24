import { useState, type ChangeEventHandler, type ComponentProps } from "react";
import { cn } from "src/utils";

type Props = {
  title?: string;
} & Omit<ComponentProps<"label">, "htmlFor">;
type HandleChange = ChangeEventHandler<HTMLInputElement>;
export function MainHeader({ title = "", className, ...rest }: Props) {
  const [inputValue, setInput] = useState<string>(title);
  const handleChange: HandleChange = (e) => {
    const inp = e.target.value;
    setInput(inp);
  };
  const isEmpty = !inputValue;
  return (
    <label
      htmlFor="header-editor"
      className={cn(
        "py-2 border-b-2 border-black flex flex-col",
        {
          "border-accent": isEmpty,
        },
        className,
      )}
      {...rest}
    >
      <input
        value={inputValue}
        className="font-title font-semibold text-4xl placeholder:italic placeholder:px-3 placeholder:opacity-10 focus:outline-0 caret-neutral-300 px-2"
        onChange={handleChange}
        id="header-editor"
        placeholder="titulo"
      />
    </label>
  );
}
