import {
  useState,
  type ChangeEvent,
  type ChangeEventHandler,
  type ComponentProps,
} from "react";
import { tw } from "src/utils";
type Props = {
  body: string;
  name: string;
  className?: any;
  setValue: (inp: string) => void;
} & Omit<ComponentProps<"input">, "className">;
function nomralizeClassName(
  cn: string | Record<string, string>
): Record<string, string> {
  if (!cn) return { root: "", label: "" };
  if (typeof cn === "string") return { root: cn, label: "" };
  if ("label" in cn) return cn;
  return { ...cn, label: "" };
}
export function InputCustom({
  body,
  setValue,
  className,
  name,
  value,
  ...rest
}: Props) {
  const [text, setText] = useState(value);
  const handleChange: ChangeEventHandler = (
    e: ChangeEvent<HTMLInputElement>
  ) => {
    const value = e.target.value;
    setValue(value);
    setText(value);
  };
  const { label, root } = nomralizeClassName(className);
  return (
    <label className={tw("relative block w-full", label)}>
      <input
        type="text"
        name={name}
        autoComplete={name}
        value={text}
        onChange={handleChange}
        className={tw(
          "peer bg-white/20 px-5 pt-6 pb-3 rounded-xl w-full focus:outline-0 focus:bg-white/40 caret-primary-900",
          root
        )}
        placeholder=" "
        {...rest}
      />

      <span
        className="
          absolute left-5 
          text-sm text-primary/70
          transition-all duration-200
          pointer-events-none

          peer-placeholder-shown:top-1/2 
          peer-placeholder-shown:-translate-y-1/2
          peer-placeholder-shown:text-base

          peer-focus:top-2 
          peer-focus:translate-y-0
          peer-focus:text-xs

          top-2 translate-y-0
        "
      >
        {body}
      </span>
    </label>
  );
}
