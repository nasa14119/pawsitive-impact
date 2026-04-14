import { format } from "@formkit/tempo";
import { useEffect, useState } from "react";
import z, { keyof } from "zod";
const currentYear = Number(format(new Date(), "YY"));
const validator = z.object({
  day: z
    .number({ error: "Campo faltante" })
    .min(1, { error: "Tiene que ser al menos 1" })
    .max(31, { error: "Tiene que ser menor a 31" }),
  month: z
    .number({ error: "Campo faltante" })
    .min(1, { error: "Tiene que ser al menos 1" })
    .max(12, { error: "Tiene que ser menor o igual a 12" }),
  year: z
    .number({ error: "Campo faltante" })
    .min(currentYear, `El año actual es ${currentYear}`)
    .max(currentYear + 10, `El año no puede ser mayor a ${currentYear + 10}`),
});
type ErrorMessages<T> = Partial<Record<keyof T, string>>;
export const useErrorClientCheck = <T extends object>(
  param: Record<keyof T, any>,
): ErrorMessages<T> => {
  const [errors, setErrorMessages] = useState<ErrorMessages<T>>({});
  const isEmpty = Object.values(param).every((v) => v === null);
  useEffect(() => {
    if (isEmpty) {
      setErrorMessages({});
      return;
    }
    const { success, error } = validator.safeParse(param);
    if (success) {
      setErrorMessages({});
      return;
    }
    const formatedError = Object.entries(
      z.flattenError(error).fieldErrors,
    ).reduce((prev, [key, value]) => ({ ...prev, [key]: value[0] }), {});
    setErrorMessages(formatedError);
  }, [param, isEmpty]);
  if (isEmpty) return {};
  return errors;
};
