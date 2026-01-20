import { Container, Button } from "@/components/shared/ui";
import { cn } from "@/lib/utils";
import styles from "./HeroSection.module.scss";

export const HeroSection = () => {
  return (
    <section className="relative w-full h-screen">
      <video
        className="absolute inset-0 h-full w-full object-cover pointer-events-none"
        autoPlay
        muted
        loop
        playsInline
        aria-hidden="true"
      >
        <source
          src="https://jas3.hb.kz-ast.bizmrg.com/nextLight/test.mp4"
          type="video/mp4"
        />
      </video>

      <Container className="relative z-10 flex h-full w-full pb-[60px] items-end justify-center sm:items-end sm:justify-start">
        <div
          className={cn(
            "w-full max-w-[960px] bg-graphite/40 rounded-[6px] py-5 px-[10px] sm:p-10",
            "flex flex-col items-start gap-5"
          )}
        >
          <h1
            className={cn(
              "text-white text-[24px] max-w-[335px] sm:max-w-none xs:text-[28px] leading-[1.2] md:text-[58px] md:leading-[1.1] font-normal",
              styles.title
            )}
          >
            {"Бесшумные электрокарнизы "}
            <br className="hidden sm:block" />
            <span className="font-extralight">
              {"как в лучших отелях мира"}
            </span>
          </h1>

          <Button
            className="bg-bronze text-white rounded-[6px] w-full max-w-[400px] sm:w-[300px] sm:py-[23px] hover:bg-bronze/90 text-sm font-semibold tracking-[0.05em]"
            aria-label="Заказать бесплатный замер"
          >
            {"бесплатный замер"}
          </Button>

          <p
            className={cn(
              "text-white text-base md:text-[20px] md:leading-[1.24] font-normal",
              styles.subtitle
            )}
          >
            {'Производим и устанавливаем "под Ключ"'}
          </p>
        </div>
      </Container>
    </section>
  );
};
