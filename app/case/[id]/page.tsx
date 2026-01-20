import CasePage from "@/components/pages/CasePage";
import { getCase } from "@/lib/api/case";
import { notFound } from "next/navigation";

export default async function CasePageServer({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  const fullCase = await getCase(id);
  console.log(fullCase);

  if (!fullCase) {
    return notFound();
  }
  try {
    return <CasePage caseData={fullCase} />;
  } catch (error) {
    console.error(error);
  }
}
