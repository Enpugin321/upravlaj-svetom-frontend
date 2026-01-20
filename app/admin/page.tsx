import React from "react";
import { cn } from "@/lib/utils";
import { Container } from "@/components/shared/ui";
import { AdminCreateCaseForm } from "@/components/widgets/admin/CreateCaseForm";

export default function Page() {
  return (
    <Container className="py-6">
      <h1 className={cn("text-2xl font-bold mb-6")}>Admin</h1>
      <AdminCreateCaseForm />
    </Container>
  );
}
