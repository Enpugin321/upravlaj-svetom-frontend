"use client";

import { cn } from "@/lib/utils";
import { useScroll, useMotionValueEvent } from "motion/react";
import styles from "./TopBar.module.scss";
import { useEffect, useState, useRef } from "react";
import { useClickAway } from "react-use";
import { Button, Logo, Container } from "@/components/shared/ui";
import Image from "next/image";
import Link from "next/link";

export const TopBar = () => {
  const { scrollYProgress } = useScroll();
  const [visible, setVisible] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const menuRef = useRef<HTMLDivElement>(null);
  useClickAway(menuRef, () => setMenuOpen(false));

  useMotionValueEvent(scrollYProgress, "change", (latest) => {
    setVisible(latest > 0.15);
    setMenuOpen(false);
  });

  useEffect(() => {
    console.log(scrollYProgress.get());
  }, [scrollYProgress]);

  return (
    <header
      ref={menuRef}
      className={cn(
        "absolute top-0 left-0 right-0 w-full h-16 md:h-20 bg-white z-50",
        visible && styles.topbar
      )}
    >
      <Container className="flex h-full items-center justify-between">
        <Link href="/">
          <Logo />
        </Link>
        <nav aria-label="Основная навигация" className="hidden md:block">
          <ul className="flex items-center gap-[40px]">
            {["каталог", "портфолио", "сотрудничество"].map((item) => (
              <li key={item}>
                <a
                  href="#"
                  className="text-[14px] font-semibold tracking-[0.05em] text-graphite transition-colors hover:text-graphite/80"
                >
                  {item}
                </a>
              </li>
            ))}
          </ul>
        </nav>

        <div className="flex items-center gap-4">
          <Button
            variant="outline"
            className="hidden md:inline-flex h-12 rounded-[6px] border-[#C4C4C4] px-6 text-[14px] font-semibold tracking-[0.05em] text-graphite"
          >
            посчитать стоимость
          </Button>
          <button
            type="button"
            className="md:hidden"
            aria-label="Открыть меню"
            aria-expanded={menuOpen}
            aria-controls="mobile-menu"
            onClick={() => setMenuOpen((v) => !v)}
          >
            <Image
              src="/topbar/burger.svg"
              alt="Меню"
              width={32}
              height={34}
              priority
            />
          </button>
        </div>
      </Container>

      {/* Mobile dropdown menu */}
      <div
        id="mobile-menu"
        className={cn(
          "md:hidden absolute left-0 right-0 top-full border-b border-border bg-white shadow-md",
          menuOpen ? styles.mobileMenuEnter : "hidden"
        )}
      >
        <Container className="py-4">
          <ul className="flex flex-col items-center gap-4">
            {["каталог", "портфолио", "сотрудничество"].map((item) => (
              <li key={item}>
                <a
                  href="#"
                  className="block py-2 text-[14px] font-semibold tracking-[0.05em] text-graphite"
                  onClick={() => setMenuOpen(false)}
                >
                  {item}
                </a>
              </li>
            ))}
          </ul>
          <div className="mt-4">
            <Button
              variant="outline"
              className="h-12 w-full rounded-[6px] border-[#C4C4C4] px-6 text-[14px] font-semibold tracking-[0.05em] text-graphite"
              onClick={() => setMenuOpen(false)}
            >
              посчитать стоимость
            </Button>
          </div>
        </Container>
      </div>
    </header>
  );
};
