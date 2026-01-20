import {
  Container,
  Button,
  Badge,
  Breadcrumb,
  BreadcrumbItem,
  BreadcrumbLink,
  BreadcrumbList,
  BreadcrumbPage,
  BreadcrumbSeparator,
} from "@/components/shared/ui";
import { FullCaseType } from "@/components/shared/types/CaseTypes";
import { CaseGallery, RoomsRender } from "@/components/widgets";
import { priceToText } from "@/lib/utils";
import Link from "next/link";

export const CasePage = ({ caseData }: { caseData: FullCaseType }) => {
  const { title, deadlines, price, images, tags, rooms } = caseData;
  const formattedPrice = priceToText(price);
  return (
    <main className="pt-24 min-h-[200vh] pb-24">
      <Container className="space-y-40">
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-[10px]">
          <div className="sm:col-span-2">
            <Breadcrumb>
              <BreadcrumbList>
                <BreadcrumbItem>
                  <BreadcrumbLink asChild>
                    <Link href="/">управляй-светом.рф</Link>
                  </BreadcrumbLink>
                </BreadcrumbItem>
                <BreadcrumbSeparator>/</BreadcrumbSeparator>
                <BreadcrumbItem>
                  <BreadcrumbPage>{title}</BreadcrumbPage>
                </BreadcrumbItem>
              </BreadcrumbList>
            </Breadcrumb>
          </div>
          <div>
            <CaseGallery images={images ?? []} />
          </div>
          <div className="flex flex-col h-full gap-4">
            <div className="border border-gray-custom flex-1 rounded-[6px] sm:p-10 sm:gap-10 flex flex-col">
              <div className="flex flex-col sm:gap-10 pb-10">
                <h1 className="text-3xl font-normal font-unbounded">{title}</h1>

                <div>
                  <h3 className="text-xl font-extralight font-unbounded mb-[10px] text-graphite">
                    Изделия
                  </h3>
                  <div className="flex flex-wrap gap-[10px]">
                    {tags?.PRODUCT.map((tag) => (
                      <Badge
                        key={tag.id}
                        className="bg-bronze/10 border-bronze/20 text-bronze font-light"
                      >
                        {tag.label}
                      </Badge>
                    ))}
                  </div>
                </div>

                <div>
                  <h3 className="text-xl font-extralight font-unbounded mb-[10px] text-graphite">
                    Способы управления
                  </h3>

                  <div className="flex flex-wrap gap-[10px]">
                    {tags?.CONTROL_METHOD.map((tag) => (
                      <Badge
                        key={tag.id}
                        className="bg-graphite/10 border-graphite/20 text-[#737373] font-light"
                      >
                        {tag.label}
                      </Badge>
                    ))}
                  </div>
                </div>

                <div>
                  <h3 className="text-xl font-extralight font-unbounded mb-[10px] text-graphite">
                    Виды работ
                  </h3>
                  <div className="flex flex-wrap gap-[10px]">
                    {tags?.TYPE_OF_WORK.map((tag) => (
                      <Badge
                        key={tag.id}
                        className="bg-bronze/10 border-bronze/20 text-bronze font-light"
                      >
                        {tag.label}
                      </Badge>
                    ))}
                  </div>
                </div>
              </div>

              <div className="flex flex-col gap-10 mt-auto">
                <div className="w-full h-px  bg-gray-custom" />

                <div className="flex gap-16">
                  <div>
                    <h4 className="text-xl font-unbounded font-extralight text-graphite ">
                      Сроки
                    </h4>
                    <h3 className="text-2xl font-unbounded text-graphite">
                      {deadlines}
                    </h3>
                  </div>
                  <div>
                    <h4 className="text-xl font-unbounded font-extralight text-graphite ">
                      Стоимость
                    </h4>
                    <h3 className="text-2xl font-unbounded text-graphite">
                      {formattedPrice}
                    </h3>
                  </div>
                </div>
              </div>
            </div>
            <Button className="w-full py-[21px] bg-bronze hover:bg-bronze/90 hover:cursor-pointer text-white font-semibold text-sm">
              рассчитать ваш проект
            </Button>
          </div>
        </div>

        <RoomsRender rooms={rooms ?? []} />
      </Container>
    </main>
  );
};
