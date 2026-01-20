import Image from "next/image";
import React from "react";

type FormItem = {
  title: string;
  src: string;
  alt: string;
};

const items: FormItem[] = [
  {
    title: "Прямой карниз",
    src: "/figma/forms/form-straight.png",
    alt: "Прямой карниз",
  },
  {
    title: "Угловой карниз",
    src: "/figma/forms/form-angled.png",
    alt: "Угловой карниз",
  },
  {
    title: "Изогнутый карниз",
    src: "/figma/forms/form-curved.png",
    alt: "Изогнутый карниз",
  },
];

interface Props {
  className?: string;
}

export const FormsBlock: React.FC<Props> = ({ className }) => {
  return (
    <section className="mt-16">
      <div className="flex justify-between items-center gap-5">
        <h2 className="text-start text-2xl sm:text-3xl md:text-[36px] leading-[1.24] tracking-[0.04em] font-unbounded uppercase font-extralight text-graphite">
          ФОРМЫ <br /> КАРНИЗА
        </h2>
        <p className="max-w-[440px] text-graphite text-[10px] sm:text-base leading-[1.12] tracking-[0.05em] font-light">
          Электрокарниз доступен в любом доме независимо от планировки. Мы
          предоставляем возможность создавать системы электрокарнизов любой
          формы, которые идеально сочетаются с вашим интерьером
        </p>
        <div className="hidden sm:block w-[217px]" />
      </div>

      <div className="mt-8 border border-[#C4C4C4] rounded-[6px] p-6 md:p-10">
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-10">
          {items.map((item, index) => (
            <div
              key={item.title}
              className={[
                "flex flex-col gap-5 md:gap-6",
                index > 0 ? "md:border-l md:border-[#C4C4C4] md:pl-10" : "",
              ].join(" ")}
            >
              <h3 className="text-[20px] leading-[1.24] font-unbounded font-extralight text-graphite">
                {item.title}
              </h3>

              <div className="w-full aspect-square md:aspect-auto md:h-[171px] overflow-hidden rounded-[6px]">
                <Image
                  src={item.src}
                  alt={item.alt}
                  width={640}
                  height={171}
                  className="w-full h-full object-cover"
                  priority={false}
                />
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
