import Image from "next/image";
import Link from "next/link";
import fs from "fs";
import path from "path";

import { Container } from "@/components/shared/ui";
import { cn } from "@/lib/utils";
import { CatalogItem } from "@/components/entities";
import { AnimatedArrow, Title } from "@/components/shared/ui";

import styles from "./GalleryGrid.module.scss";

type GalleryImage = {
  src: string;
  alt: string;
};

function getGalleryImages(): GalleryImage[] {
  const galleryDir = path.join(process.cwd(), "public", "gallery-grid");
  if (!fs.existsSync(galleryDir)) return [];

  const files = fs
    .readdirSync(galleryDir)
    .filter((f) => /\.(png|jpe?g|webp|avif)$/i.test(f))
    .sort();

  return files.map((fileName, index) => ({
    src: `/gallery-grid/${fileName}`,
    alt: `Галерея изображение ${index + 1}`,
  }));
}

export function GalleryGrid() {
  const images = getGalleryImages();
  // Ensure we render 8 image tiles; repeat from start if fewer files exist
  const targetImageCount = 8;
  const imagesForGrid: GalleryImage[] = [];
  // Метаданные: уникальные подписи и ссылки для каждой плитки
  const itemsMeta: { title: string; href: string }[] = [
    { title: "Раздвижные шторы", href: "/sliding" },
    { title: "Рулонные шторы", href: "#roller" },
    { title: "Римские шторы", href: "#roman" },
    { title: "Жалюзи вертикальные", href: "#vertical" },
    { title: "Жалюзи горизонтальные", href: "#horizontal" },
    { title: "День-ночь", href: "#day-night" },
    { title: "Шторы плиссе", href: "#plisse" },
    { title: "Карнизы", href: "#cornices" },
  ];
  if (images.length > 0) {
    for (let i = 0; i < targetImageCount; i++) {
      imagesForGrid.push(images[i % images.length]);
    }
  }

  if (imagesForGrid.length === 0) return null;

  return (
    <section aria-label="Галерея" className={styles.section}>
      <Container
        className={cn(
          "pt-20 pb-10 md:pt-12 md:pb-12 lg:pt-16 lg:pb-16 flex flex-col gap-6 items-center justify-center"
        )}
      >
        <Title title="мы производим" />
        <div
          className={cn(
            styles.grid,
            "w-full grid grid-cols-2 sm:grid-cols-3 border-t border-l border-gray-custom"
          )}
        >
          {imagesForGrid.map((img, idx) => {
            const meta = itemsMeta[idx % itemsMeta.length];
            return (
              <CatalogItem
                key={img.src + idx}
                img={img.src}
                title={meta.title}
                href={meta.href}
                className="border-l-0 border-t-0"
              />
            );
          })}
          {/* 9th CTA tile */}
          <Link
            href="#"
            aria-label="Нестандартное окно — подобрать"
            className={cn(
              styles.tile,
              styles.cta,
              "border border-gray-custom border-l-0 border-t-0 aspect-square group"
            )}
          >
            <h3 className={cn("text-base md:text-2xl", styles.ctaTitle)}>
              Нестандартное окно?
            </h3>
            <div className={cn("w-full flex justify-start", styles.ctaLinkRow)}>
              <span>подобрать</span>

              <div className="hidden md:block">
                <AnimatedArrow
                  initialLength={100}
                  finalLength={130}
                  direction="right"
                  durationMs={300}
                />
              </div>
            </div>
          </Link>
        </div>
      </Container>
    </section>
  );
}
