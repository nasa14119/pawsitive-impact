import { Calendar } from "@components/HeroSection/HeroDesktop/Calendar";
import { useCurrent } from "@components/HeroSection/hooks/useCurrent";

export function MainContent() {
  const [{ description, title }] = useCurrent();
  return (
    <main className="size-full grid md:grid-rows-[20%_1fr]">
      <div className="hidden md:grid place-content-center">
        <h1 className="text-accent  text-center text-4xl font-bold uppercase">
          Eventos
        </h1>
      </div>
      <div className="flex flex-col  items-center md:grid-rows-[auto_1fr_auto]">
        <h2 className="text-center text-4xl ">{title}</h2>
        <p className="w-[45ch] mx-auto text-center">{description}</p>
        <Calendar />
      </div>
    </main>
  );
}
