import React, { Suspense } from "react";
import { cn } from "@/lib/utils";
import { CaseShowcase } from "@/components/widgets/CaseShowcase";
import { getCaseCount, getCases } from "@/lib/api/case";
import { Title } from "@/components/shared/ui";
import { CaseShowcaseSkeleton } from "./CaseShowcaseSkeleton";

interface Props {
  className?: string;
}

export const ShowcaseWrapper: React.FC<Props> = async ({ className }) => {
  const caseCount = await getCaseCount();
  const initialData = await getCases(1, 4, ["previewImage"]);

  return (
    <section
      className={cn(
        className,
        "flex flex-col gap-5 items-center justify-center"
      )}
    >
      <Title title="наши проекты" />
      <Suspense
        fallback={<CaseShowcaseSkeleton caseCount={caseCount} count={4} />}
      >
        <CaseShowcase initialData={initialData} caseCount={caseCount} />
      </Suspense>
    </section>
  );
};
