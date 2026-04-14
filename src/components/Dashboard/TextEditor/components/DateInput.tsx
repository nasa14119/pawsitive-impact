import {
  useMemo,
  useState,
  type ChangeEvent,
  type ComponentProps,
  type FocusEventHandler,
} from "react";
import { cn, extractCssVariables, type StylesWithVariables } from "src/utils";
type Props = {
  isActive?: boolean;
  error?: string;
  style?: StylesWithVariables<"--color-danger" | "--color-idle">;
  onChange: (value: number | null) => void;
} & Omit<ComponentProps<"input">, "onChange" | "style">;
const isNumeric = (val: string) => /^[+-]?\d+(\.\d+)?$/.test(val.trim());
export function DateInput({
  className,
  isActive = true,
  error,
  style,
  onChange,
  ...rest
}: Props) {
  const [isFocused, setFocus] = useState(false);
  const [inp, setValue] = useState<string>("");
  const handleChange = (e: ChangeEvent<HTMLInputElement>) => {
    const value = e.target.value;
    if (!value) {
      onChange(null);
      setValue("");
      return;
    }
    if (!isNumeric(value) || value.length > 2) {
      return;
    }
    const num = Number(value);
    setValue(value);
    onChange(num <= 0 ? null : num);
  };
  const handleFocus: FocusEventHandler<HTMLInputElement> = (e) => {
    setFocus(true);
    rest?.onFocus && rest.onFocus(e);
  };
  const handleBlur: FocusEventHandler<HTMLInputElement> = (e) => {
    setFocus(false);
    rest?.onBlur && rest.onBlur(e);
  };
  return (
    <label data-active={isActive} style={extractCssVariables({ ...style })}>
      <input
        className={cn(className)}
        placeholder="00"
        type="text"
        value={inp}
        onChange={handleChange}
        inputMode="numeric"
        onFocus={handleFocus}
        onBlur={handleBlur}
        style={style}
        {...rest}
      />
      {error && isFocused && <span className="error">{error}</span>}
    </label>
  );
}
