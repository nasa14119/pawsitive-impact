import { InputCustom } from "@components/Dashboard/Input";
import { useRef } from "react";
import { useForm, type SubmitHandler } from "react-hook-form";
type FormDataType = {
  user: string;
  password: string;
};
export function FormAuth() {
  const { register, handleSubmit } = useForm<FormDataType>();
  const onSubmit: SubmitHandler<FormDataType> = (...rest) => {
    console.log(rest);
  };
  return (
    <form
      action=""
      className="size-full flex flex-col justify-evenly gap-5 sm:gap-0"
      onSubmit={handleSubmit(onSubmit)}
    >
      <InputCustom body="usuario" {...register("user", { required: true })} />
      <InputCustom
        body="contraseña"
        {...register("password", { required: true })}
      />
      <button className="bg-accent/50 rounded-4xl w-full px-2 py-4 text-white focus:outline-0 focus:bg-accent focus:border-0 duration-200 ease-out transition-all">
        Login
      </button>
    </form>
  );
}
