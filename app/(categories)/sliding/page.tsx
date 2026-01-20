import Link from "next/link";
import Image from "next/image";
import {
  Breadcrumb,
  BreadcrumbItem,
  BreadcrumbLink,
  BreadcrumbList,
  BreadcrumbPage,
  BreadcrumbSeparator,
  Container,
  Button,
  VectorIcon,
} from "@/components/shared/ui";
import { AspectRatio } from "@/components/shared/ui/aspect-ratio";
import { FormsBlock } from "@/components/widgets/sliding/FormsBlock";
import { DeviceScheme } from "@/components/widgets/sliding/DeviceScheme";
import { GridBlock } from "@/components/widgets/sliding/GridBlock";

export default function Sliding() {
  return (
    <main className="pt-16 pb-24 lg:min-h-[200vh]">
      <Container className="py-4">
        <Breadcrumb>
          <BreadcrumbList className="tracking-wider font-light">
            <BreadcrumbItem>
              <BreadcrumbLink asChild>
                <Link href="/">управляй-светом.рф</Link>
              </BreadcrumbLink>
            </BreadcrumbItem>
            <BreadcrumbSeparator>/</BreadcrumbSeparator>
            <BreadcrumbItem>
              <BreadcrumbPage>раздвижные</BreadcrumbPage>
            </BreadcrumbItem>
          </BreadcrumbList>
        </Breadcrumb>
        <section className="mt-8 w-full flex flex-col gap-6 lg:flex-row lg:gap-10">
          <div className="flex flex-col gap-2 sm:gap-3 justify-between w-full">
            <div>
              <h1 className="text-2xl sm:text-3xl md:text-[32px] lg:text-[36px] leading-[1.24] tracking-[0.04em] font-unbounded uppercase font-extralight text-graphite">
                Электрокарнизы <br className="hidden md:block" />
                для раздвижных штор
              </h1>
              <p className="mt-2 font-unbounded text-base sm:text-lg md:text-xl lg:text-[24px] leading-tight text-black">
                Производим и устанавливаем под ключ
              </p>
            </div>

            <div className="gap-10 lg:flex lg:items-end lg:justify-end">
              <div className="w-full">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-x-6 gap-y-2">
                  {[
                    "Изготовим по индивидуальным размерам",
                    "Демонтаж старых карнизов",
                    "Мотор полностью спрятан за тканью",
                    "Бесшумная работа",
                    "Управление Алисой, Пультом и через умный дом",
                    "Touch Motion - потяните и штора поедет сама",
                  ].map((label) => (
                    <div key={label} className="flex items-center gap-2">
                      <Image
                        src="/icons/StarIcon.svg"
                        width={24}
                        height={24}
                        alt=""
                        aria-hidden
                      />
                      <span className="text-base sm:text-lg md:text-xl lg:text-[20px] leading-[1.24] font-unbounded font-extralight text-graphite">
                        {label}
                      </span>
                    </div>
                  ))}
                </div>
                <div className="mt-10 w-full">
                  <Button className="bg-bronze text-white rounded-[6px] px-6 py-[23px] tracking-[0.05em] font-semibold w-full hover:bg-bronze/90">
                    заказать бесплатный замер
                  </Button>
                </div>
              </div>
            </div>
          </div>

          <div className="w-full lg:max-w-[426px] overflow-hidden relative rounded-[6px] mt-8 lg:mt-0">
            <AspectRatio ratio={426 / 570} />
            <Image
              src="https://optim.tildacdn.com/tild6461-6532-4463-a231-623936633530/-/format/webp/photo.png.webp"
              alt="Пример электрокарниза для раздвижных штор"
              fill
              className="object-cover"
            />
          </div>
        </section>
        <FormsBlock />

        <div className="flex flex-col items-center mt-16">
          <div className="flex items-center gap-2">
            <VectorIcon
              colorHex="#3a3931"
              width={16}
              height={16}
              className="rotate-180"
            />
            <h2 className="text-graphite font-unbounded font-extralight text-xl mb-1">
              устройство электрокарниза
            </h2>
            <VectorIcon colorHex="#3a3931" width={16} height={16} />
          </div>
        </div>
        <DeviceScheme className="mt-6" />
        <GridBlock className="mt-16" />
      </Container>
    </main>
  );
}
