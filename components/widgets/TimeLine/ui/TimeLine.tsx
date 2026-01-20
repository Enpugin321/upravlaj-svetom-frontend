import { Container, AspectRatio, Title } from "@/components/shared/ui";
import { cn } from "@/lib/utils";
import styles from "./TimeLine.module.scss";
import Image from "next/image";

export const TimeLine = () => {
  return (
    <Container className="mt-10 flex flex-col items-center gap-5 justify-center">
      <Title title="как мы работаем" />
      <div className={styles.timeline}>
        <ul>
          <li>
            <div className={styles.content}>
              <h3 className="text-[57px] sm:text-[160px] text-start text-graphite/10 font-normal font-unbounded z-10 ">
                01
              </h3>
              <div
                className={cn(
                  styles.text_container,
                  "text-start absolute z-20 bg-white"
                )}
              >
                <h4 className="text-graphite text-base sm:text-2xl font-normal font-unbounded">
                  Бесплатный замер
                </h4>
                <p className="text-graphite text-[10px] sm:text-base font-light font-manrope">
                  Наш специалист приедет к вам, проведет замеры и поможет
                  выбрать оптимальное решение, учитывая все ваши пожелания
                </p>
              </div>
            </div>
            <div
              className={cn(
                styles.time,
                "w-full md:max-w-none md:w-full md:flex md:h-full md:items-center"
              )}
            >
              <AspectRatio ratio={16 / 9}>
                <Image
                  src="/timeline/timeline-1.png"
                  alt="Timeline photo"
                  fill
                  sizes="(max-width: 320px) 240vw, (max-width: 767px) 240px"
                  className="object-cover rounded-[1.78px] md:rounded-[4.95px]"
                />
              </AspectRatio>
            </div>
          </li>

          <li>
            <div className={styles.content}>
              <h3 className="text-[57px] sm:text-[160px] text-start text-graphite/10 font-normal font-unbounded z-10 ">
                02
              </h3>
              <div
                className={cn(
                  styles.text_container,
                  "text-start absolute z-20 bg-white"
                )}
              >
                <h4 className="text-graphite text-base sm:text-2xl font-normal font-unbounded">
                  Подготовка ремонта
                </h4>
                <p className="max-w-[289px] sm:max-w-[414px] text-graphite text-[10px] sm:text-base font-light font-manrope">
                  Делаем техническое задание для ваших строителей, чтобы
                  правильно подготовить ремонт к установке электрокарнизов
                </p>
              </div>
            </div>
            <div
              className={cn(
                styles.time,
                "w-full md:max-w-none md:w-full md:flex md:h-full md:items-center"
              )}
            >
              <AspectRatio ratio={16 / 9}>
                <Image
                  src="/timeline/timeline-2.png"
                  alt="Timeline photo"
                  fill
                  sizes="(max-width: 320px) 240vw, (max-width: 767px) 240px"
                  className="object-cover rounded-[1.78px] md:rounded-[4.95px]"
                />
              </AspectRatio>
            </div>
          </li>

          <li>
            <div className={styles.content}>
              <h3 className="text-[57px] sm:text-[160px] text-start text-graphite/10 font-normal font-unbounded z-10 ">
                03
              </h3>
              <div
                className={cn(
                  styles.text_container,
                  "text-start absolute z-20 bg-white"
                )}
              >
                <h4 className="text-graphite text-base sm:text-2xl font-normal font-unbounded">
                  Производство
                </h4>
                <p className="text-graphite text-[10px] sm:text-base font-light font-manrope">
                  Изготавливаем продукцию на современном оборудовании,
                  гарантируя высокое качество и точное соответствие размерам
                </p>
              </div>
            </div>
            <div
              className={cn(
                styles.time,
                "w-full md:max-w-none md:w-full md:flex md:h-full md:items-center"
              )}
            >
              <AspectRatio ratio={16 / 9}>
                <Image
                  src="/timeline/timeline-3.png"
                  alt="Timeline photo"
                  fill
                  sizes="(max-width: 320px) 240vw, (max-width: 767px) 240px"
                  className="object-cover rounded-[1.78px] md:rounded-[4.95px]"
                />
              </AspectRatio>
            </div>
          </li>

          <li>
            <div className={styles.content}>
              <h3 className="text-[57px] sm:text-[160px] text-start text-graphite/10 font-normal font-unbounded z-10 ">
                04
              </h3>
              <div
                className={cn(
                  styles.text_container,
                  "text-start absolute z-20 bg-white"
                )}
              >
                <h4 className="text-graphite text-base sm:text-2xl font-normal font-unbounded">
                  Монтаж и настройка
                </h4>
                <p className="text-graphite text-[10px] sm:text-base font-light font-manrope">
                  Установим все изделия без пыли и грязи. Настроим управление
                  любым удобным способом сразу или после ремонта
                </p>
              </div>
            </div>
            <div
              className={cn(
                styles.time,
                "w-full md:max-w-none md:w-full md:flex md:h-full md:items-center"
              )}
            >
              <AspectRatio ratio={16 / 9}>
                <Image
                  src="/timeline/timeline-1.png"
                  alt="Timeline photo"
                  fill
                  sizes="(max-width: 320px) 240vw, (max-width: 767px) 240px"
                  className="object-cover rounded-[1.78px] md:rounded-[4.95px]"
                />
              </AspectRatio>
            </div>
          </li>
        </ul>
      </div>
    </Container>
  );
};
