import { InputCustom } from "@components/Dashboard/Input";
import { useRef } from "react";

export function FormAuth() {
  const formData = useRef({
    user: "",
    password: "",
  });
  const handleInput = (name: keyof (typeof formData)["current"]) => {
    return (val: string) => {
      formData.current[name] = val;
    };
  };
  return (
    <form
      action=""
      onSubmit={(e) => {
        e.preventDefault();
        console.log(formData.current);
      }}
      className="size-full flex flex-col justify-evenly gap-5 sm:gap-0"
    >
      <InputCustom body="usuario" name="user" setValue={handleInput("user")} />
      <InputCustom
        body="contraseña"
        name="password"
        setValue={handleInput("password")}
      />
      <button className="bg-accent/50 rounded-4xl w-full px-2 py-4 text-white focus:outline-0 focus:bg-accent focus:border-0 duration-200 ease-out transition-all">
        Login
      </button>
    </form>
  );
}
