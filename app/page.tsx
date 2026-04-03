import {
  HeroSection,
  GalleryGrid,
  TimeLine,
  ShowcaseWrapper,
  WhyChoosingUs,
  ControlMetods,
} from "@/components/widgets";
import { QuizClient } from "@/components/widgets/Quiz/ui/QuizClient";
import type { QuizStep } from "@/components/widgets/Quiz/types";

const quizSteps: QuizStep[] = [
  {
    id: "roomType",
    type: "single",
    title: "Выберите тип штор с электроприводом",
    options: [
      {
        id: "sliding",
        label: "Раздвижные",
        imageUrl:
          "https://optim.tildacdn.com/tild6135-3636-4262-b761-363435386435/-/format/webp/_2.jpg.webp",
      },
      {
        id: "roman",
        label: "Римские",
        imageUrl:
          "https://optim.tildacdn.com/tild6135-3636-4262-b761-363435386435/-/format/webp/_2.jpg.webp",
      },
      {
        id: "pleated",
        label: "Плетёные",
        imageUrl:
          "https://optim.tildacdn.com/tild6135-3636-4262-b761-363435386435/-/format/webp/_2.jpg.webp",
      },
      {
        id: "roller",
        label: "Роллы",
        imageUrl:
          "https://optim.tildacdn.com/tild6135-3636-4262-b761-363435386435/-/format/webp/_2.jpg.webp",
      },
      {
        id: "panel",
        label: "Панельные",
        imageUrl:
          "https://optim.tildacdn.com/tild6135-3636-4262-b761-363435386435/-/format/webp/_2.jpg.webp",
      },
    ],
    required: true,
  },
  {
    id: "styles",
    type: "chips",
    title: "Какой стиль вам ближе?",
    options: [
      { id: "modern", label: "Современный" },
      { id: "classic", label: "Классика" },
      { id: "loft", label: "Лофт" },
    ],
  },
  {
    id: "budget",
    type: "slider",
    title: "Какой бюджет?",
    min: 10000,
    max: 200000,
    step: 1000,
    range: false,
  },
  {
    id: "width",
    type: "number",
    title: "Ширина окна",
    min: 50,
    max: 400,
    subtitle: "в сантиметрах",
    required: true,
  },
  {
    id: "notes",
    type: "text",
    title: "Комментарий",
    placeholder: "Опишите пожелания...",
    maxLength: 300,
  },
  {
    id: "contact",
    type: "contact",
    title: "Оставьте контакты",
    subtitle: "Мы свяжемся для уточнения деталей",
    required: true,
  },
];

export default function Home() {
  return (
    <>
      <main>
        <HeroSection />
        <GalleryGrid />
        <TimeLine />
        <ShowcaseWrapper />
        <WhyChoosingUs />
        <ControlMetods />
        <section className="py-10">
          <QuizClient steps={quizSteps} />
        </section>
        <footer className="">abc</footer>
      </main>
    </>
  );
}
