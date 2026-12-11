import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowLeft } from "lucide-react";
import { AppLayout } from "@/components/layout/AppLayout";
import { PageHeader } from "@/components/dashboard/Card";
import { PatientForm } from "@/components/dashboard/PatientForm";

export const Route = createFileRoute("/patients/new")({
  head: () => ({ meta: [{ title: "Add Patient — CarePulse Risk AI" }] }),
  component: AddPatient,
});

function AddPatient() {
  return (
    <AppLayout>
      <Link to="/patients" className="inline-flex items-center gap-1.5 text-sm text-muted-foreground hover:text-foreground mb-3">
        <ArrowLeft className="h-4 w-4" /> Back to patients
      </Link>
      <PageHeader title="Add Patient" subtitle="Register a new patient with full clinical profile" />
      <PatientForm mode="create" />
    </AppLayout>
  );
}
