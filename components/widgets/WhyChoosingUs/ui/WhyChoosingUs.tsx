import React from "react";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
  Container,
} from "@/components/shared/ui";
import Image from "next/image";

interface Props {
  className?: string;
}

export const WhyChoosingUs: React.FC<Props> = ({ className }) => {
  const items = [
    {
      value: "item-1",
      title: "Опыт специалистов 5+ лет",
      content:
        "Наши специалисты имеют опыт работы в сфере окон и дверей более 5 лет.",
    },
    {
      value: "item-2",
      title: "Собственное производство",
      content:
        "Мы изготавливаем изделия по индивидуальным размерам с точностью до 2 мм на собственном производстве. Вы получаете электрокарнизы без наценок и комиссий дилеров.",
      imageSrc: "/why-choosing-us/why-choosing-us-02.png",
      imageAlt:
        "Производство электрокарнизов — индивидуальные размеры с точностью до 2 мм",
    },
    {
      value: "item-3",
      title: "Включённая настройка управления",
      content:
        "Наши специалисты имеют опыт работы в сфере окон и дверей более 5 лет.",
    },
  ];

  return (
    <section className="md:mt-40 mt-20">
      <Container>
        <h2 className="text-graphite text-center font-unbounded font-extralight text-xl sm:text-4xl uppercase">
          почему выбирают нас
        </h2>

        <Accordion type="single" collapsible className="mt-10">
          {items.map((item, index) => (
            <AccordionItem
              key={item.value}
              value={item.value}
              className="border-t border-b-0 border-[#C4C4C4]"
            >
              <AccordionTrigger
                className="group py-[30px] gap-0 text-graphite focus-visible:ring-0 focus-visible:border-transparent text-center"
                icon={
                  <div className="w-[80px] flex sm:flex-1 justify-end">
                    <img
                      src="/why-choosing-us/accordion-arrow.svg"
                      width={20}
                      height={20}
                      className="ml-auto pointer-events-none shrink-0 transition-transform duration-200 group-data-[state=open]:rotate-90"
                      alt=""
                      aria-hidden="true"
                    />
                  </div>
                }
              >
                <div className="w-[80px] flex sm:flex-1 items-baseline">
                  <span className="font-unbounded text-2xl font-normal text-graphite">
                    {String(index + 1).padStart(2, "0")}
                  </span>
                </div>

                <div className="flex sm:flex-1 justify-start">
                  <span className="font-unbounded text-sm sm:text-xl text-center font-extralight text-graphite ">
                    {item.title}
                  </span>
                </div>
              </AccordionTrigger>
              <AccordionContent className="text-graphite/80 flex sm:grid sm:grid-cols-3">
                <div className="sm:block hidden col-span-1" />
                <div className="w-[80px] sm:hidden"></div>
                <div className="sm:col-span-1 w-full flex-1">
                  <p className="font-unbounded text-sm sm:text-xl font-normal text-graphite">
                    {item.content}
                  </p>
                  {item.imageSrc && (
                    <Image
                      src={item.imageSrc}
                      alt={item.imageAlt ?? ""}
                      width={1536}
                      height={1128}
                      sizes="(max-width: 300px) 100vw, (max-width: 767px) 300px, 50vw"
                      className="mt-6 w-full max-w-[300px] md:max-w-full object-cover"
                      priority={false}
                    />
                  )}
                </div>
                <div className="w-[80px] sm:hidden"></div>
                <div className="sm:block hidden col-span-1" />
              </AccordionContent>
            </AccordionItem>
          ))}
        </Accordion>
      </Container>
    </section>
  );
};
