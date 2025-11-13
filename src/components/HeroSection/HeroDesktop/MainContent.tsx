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
      <div className="flex flex-col justify-center items-center">
        <h2 className="text-center text-4xl ">{title}</h2>
        <p className="w-[45ch] mx-auto text-center">{description}</p>
        <div className="mt-10 bg-amber-500/20 h-64 aspect-14/9"></div>
      </div>
    </main>
  );
}
