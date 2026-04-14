import { DateInput } from "@components/Dashboard/TextEditor/components/DateInput";
import styles from "../styles/date.module.css";
import { Slash } from "lucide-react";
import { useEffect, useState, type ChangeEventHandler } from "react";
import { useErrorClientCheck } from "@components/Dashboard/TextEditor/hooks/useErrorClientCheck";
function Divider() {
  return (
    <li>
      <Slash className="size-3 -rotate-12" />
    </li>
  );
}
type Input = {
  day: number | null;
  month: number | null;
  year: number | null;
};

export function DateInputManager() {
  const [input, setValue] = useState<Input>({
    day: null,
    month: null,
    year: null,
  });
  const errors = useErrorClientCheck<Input>(input);
  const handleChange = (id: keyof Input): ((num: number | null) => void) => {
    return (num: number | null) => setValue((prev) => ({ ...prev, [id]: num }));
  };
  return (
    <ul className={styles["main-container"]}>
      <li>
        <DateInput
          isActive={!!errors["day"]}
          error={errors["day"]}
          onChange={handleChange("day")}
          className={styles["error-first"]}
        />
      </li>
      <Divider />
      <li>
        <span className="error"></span>
        <DateInput
          isActive={!!errors["month"]}
          onChange={handleChange("month")}
          error={errors["month"]}
        />
      </li>
      <Divider />
      <li>
        <DateInput
          isActive={!!errors["year"]}
          onChange={handleChange("year")}
          error={errors["year"]}
        />
      </li>
    </ul>
  );
}
