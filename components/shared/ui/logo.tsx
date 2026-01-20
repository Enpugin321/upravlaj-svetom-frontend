import Image from "next/image";

export const Logo = () => {
  return (
    <div className="flex items-center gap-[8px] md:gap-[10px]">
      <Image
        src="/topbar/logo.svg"
        alt="Логотип"
        width={32}
        height={32}
        priority
        className="md:hidden"
      />
      <Image
        src="/topbar/logo.svg"
        alt="Логотип"
        width={39}
        height={39}
        priority
        className="hidden md:block"
      />
      <span className="text-[14px] md:text-[16px] font-bold text-graphite leading-none">
        управляй <br /> светом
      </span>
    </div>
  );
};
