import Image from "next/image";
import React from "react";
import s from "./GridBlock.module.scss";
import { cn } from "@/lib/utils";

interface GridBlockProps {
  className?: string;
}

const items = [
  {
    title: "Широкие окна",
    description: "Модели с движением с двух сторон",
  },
  {
    title: "Симметричный интерьер",
    description: "Варианты с движением к центру",
  },
  {
    title: "Тяжёлые ткани",
    description: "Распределить нагрузку на две стороны",
  },
  {
    title: "Все варианты с электокарнизом",
  },
];

export const GridBlock: React.FC<GridBlockProps> = ({ className }) => {
  return (
    <section className={className}>
      <div className={s.parent}>
        <div className={s.div1}>
          <h3 className="font-unbounded font-extralight text-graphite text-[20px] sm:text-2xl lg:text-4xl leading-[1.24] pr-8">
            ВАРИАНТЫ ЗАКРЫТИЯ ШТОР
          </h3>
          <div>
            {items.map((item, idx) => (
              <div className="flex items-center gap-2" key={item.title + idx}>
                <p className="text-bronze text-xs lg:text-base xl:text-xl font-unbounded">
                  {item.title}
                </p>
                {item.description && (
                  <>
                    <svg
                      width="31"
                      height="17"
                      viewBox="0 0 31 17"
                      fill="none"
                      xmlns="http://www.w3.org/2000/svg"
                    >
                      <path
                        d="M0.5 7.698C0.223858 7.698 0 7.92186 0 8.198C0 8.47414 0.223858 8.698 0.5 8.698V8.198V7.698ZM0.5 8.198V8.698H30.0133V8.198V7.698H0.5V8.198Z"
                        fill="#3A3931"
                      />
                      <path
                        d="M23.0133 0.500053L23.9491 3.72636C23.9491 3.72636 23.963 3.77291 23.9724 3.79619C24.4565 5.08113 25.4714 6.09138 26.7517 6.57556C26.775 6.58487 26.7983 6.58953 26.8216 6.59884L30.0007 7.3783C30.6664 7.56918 30.6664 8.82688 30.0007 9.01775L26.8216 9.79721C26.8216 9.79721 26.775 9.81118 26.7517 9.82049C25.4668 10.3047 24.4565 11.3196 23.9724 12.5999C23.963 12.6231 23.9584 12.6464 23.9491 12.6697L23.0133 15.896"
                        stroke="#3A3931"
                        strokeLinecap="round"
                      />
                    </svg>

                    <p className="text-graphite text-xs lg:text-base xl:text-xl font-unbounded font-extralight">
                      {item.description}
                    </p>
                  </>
                )}
              </div>
            ))}
          </div>
        </div>
        <div className={s.div2}>
          <div className={s.imgBox}>
            <Image
              src="/figma/sliding/grid-1.png"
              alt=""
              width={373}
              height={150}
              className="w-full"
            />

            <h4 className="text-graphite text-xl text-center font-unbounded font-extralight">
              В одну сторону
            </h4>
          </div>
        </div>
        <div
          className={cn(s.div3, "flex items-center")}
          role="separator"
          aria-hidden
        >
          <div className={cn("bg-white px-5", s.star)}>
            <svg
              width="30"
              height="30"
              viewBox="0 0 30 30"
              fill="none"
              xmlns="http://www.w3.org/2000/svg"
            >
              <path
                d="M15.7803 28.9482C15.5687 29.6839 14.5183 29.6839 14.3066 28.9482L14.3057 28.9463L12.5889 23.043L12.5869 23.0381L12.5869 23.0371C12.5866 23.0362 12.5864 23.0347 12.5859 23.0332C12.5851 23.0303 12.5835 23.0264 12.582 23.0215C12.579 23.0115 12.5743 22.997 12.5693 22.9814C12.5608 22.955 12.546 22.9083 12.5303 22.8691C11.5892 20.3866 9.6214 18.4361 7.1416 17.501L7.1416 17.502C7.09998 17.4859 7.06228 17.4739 7.04492 17.4687C7.03141 17.4647 7.0248 17.4627 7.02246 17.4619L7 17.4531L6.97559 17.4463L1.05567 15.7334L1.05371 15.7334C0.315381 15.5223 0.315383 14.4777 1.05371 14.2666L1.05567 14.2666L6.97559 12.5537L6.98047 12.5527L6.98145 12.5527L6.98242 12.5518C6.98322 12.5515 6.98418 12.5511 6.98535 12.5508C6.98832 12.5499 6.99303 12.5494 6.99805 12.5478C7.008 12.5448 7.02165 12.5401 7.03711 12.5352L7.14063 12.499C9.63057 11.5635 11.5896 9.60408 12.5303 7.13183C12.5485 7.08652 12.5609 7.04361 12.5664 7.02539C12.5702 7.01279 12.5714 7.00648 12.5723 7.0039L12.582 6.98047L12.5889 6.95703L14.3057 1.05371L14.3066 1.05176C14.5183 0.316146 15.5687 0.316085 15.7803 1.05176L15.7803 1.05371L17.498 6.95703L17.499 6.96191L17.5 6.96289C17.5003 6.96378 17.5005 6.96531 17.501 6.9668C17.5019 6.96972 17.5034 6.97364 17.5049 6.97851C17.508 6.98847 17.5116 7.00303 17.5166 7.01855L17.5566 7.13183C18.4979 9.61395 20.4658 11.564 22.9453 12.499L22.9463 12.499C22.9876 12.5149 23.025 12.5262 23.042 12.5312C23.0659 12.5384 23.0668 12.539 23.0645 12.5381L23.0967 12.5508L23.1309 12.5596L28.9492 13.9814C29.2478 14.0688 29.5 14.4429 29.5 15C29.5 15.5573 29.248 15.9323 28.9492 16.0195L23.1309 17.4404L23.1182 17.4434L23.1055 17.4473L23.1045 17.4482L23.0889 17.4521C23.079 17.4552 23.0652 17.4599 23.0498 17.4648C23.0254 17.4726 22.9836 17.4876 22.9463 17.502L22.9453 17.501C20.4553 18.4366 18.4982 20.3968 17.5576 22.8691L17.5566 22.8682C17.5385 22.9135 17.526 22.9564 17.5205 22.9746C17.5166 22.9876 17.5145 22.9936 17.5137 22.9961L17.5049 23.0195L17.498 23.043L15.7803 28.9463L15.7803 28.9482Z"
                stroke="#C4C4C4"
              />
            </svg>
          </div>
        </div>
        <div className={s.div4}>
          <div className={s.imgBox}>
            <Image
              src="/figma/sliding/grid-2.png"
              alt=""
              width={373}
              height={150}
              className="w-full"
            />
            <h4 className="text-graphite text-xl text-center font-unbounded font-extralight">
              2 в одну сторону
            </h4>
          </div>
        </div>
        <div className={s.div5}>
          <div className={s.imgBox}>
            <Image
              src="/figma/sliding/grid-3.png"
              alt=""
              width={373}
              height={150}
              className="w-full"
            />
            <h4 className="text-graphite text-xl text-center font-unbounded font-extralight">
              2 центра
            </h4>
          </div>
        </div>
        <div className={s.div6}>
          <div className={s.imgBox}>
            <Image
              src="/figma/sliding/grid-4.png"
              alt=""
              width={373}
              height={150}
              className="w-full"
            />
            <h4 className="text-graphite text-xl text-center font-unbounded font-extralight">
              В центр
            </h4>
          </div>
        </div>
      </div>
    </section>
  );
};
