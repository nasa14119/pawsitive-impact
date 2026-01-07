import { useState, type ChangeEvent, type ChangeEventHandler } from "react";
type Props = {
  body: string;
  name: string;
  setValue: (inp: string) => void;
};
export function InputCustom({ body, setValue }: Props) {
  const [text, setText] = useState("");
  const handleChange: ChangeEventHandler = (
    e: ChangeEvent<HTMLInputElement>
  ) => {
    const value = e.target.value;
    setValue(value);
    setText(value);
  };
  return (
    <label className="relative block w-full">
      <input
        type="text"
        value={text}
        onChange={handleChange}
        className="peer bg-white/20 px-5 pt-6 pb-3 rounded-xl w-full focus:outline-0 focus:bg-white/40 caret-primary-900"
        placeholder=" "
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
