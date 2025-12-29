import { ImageDisplay } from "@components/HeroSection/HeroDesktop/ImageDisplay";
import { MainContent } from "@components/HeroSection/HeroDesktop/MainContent";
import { NextBtn, PrevBtn } from "@components/HeroSection/components/Controls";
import { useData } from "@components/HeroSection/hooks/useData";
export function HeroDesktop({}) {
  const data = useData();
  if (!data || data.length <= 0) return null;
  return (
    <section className="size-full lg:max-w-7xl mx-auto p-2 grid md:grid-cols-[60%_1fr] lg:grid-cols-2 grid-rows-[auto_1fr_auto] md:grid-rows-1 gap-2 overflow-scroll  group [scrollbar-width:none]">
      <h1 className="md:hidden text-accent  text-center text-4xl font-bold ">
        Eventos
      </h1>
      <ImageDisplay />
      <aside className="grid text-primary-900 grid-rows-[1fr_auto]">
        <MainContent />
        <div className="absolute top-1/2 inset-x-0 -translate-y-1/2 md:translate-y-0 md:static flex justify-between mx-auto w-4/5 md:w-2/5 mb-10 md:mb-0 py-5">
          <PrevBtn className="hover:scale-110 transition-transform duration-200 focus:scale-100" />
          <NextBtn className="hover:scale-110 transition-transform duration-200 focus:scale-100" />
        </div>
      </aside>
    </section>
  );
}
