import { createFileRoute, Link, notFound } from "@tanstack/react-router";
import { ArrowLeft } from "lucide-react";
import { AppLayout } from "@/components/layout/AppLayout";
import { PageHeader } from "@/components/dashboard/Card";
import { PatientForm, patientToForm } from "@/components/dashboard/PatientForm";
import { patients } from "@/lib/mock-data";

export const Route = createFileRoute("/patients/$id/edit")({
  loader: ({ params }) => {
    const patient = patients.find(p => p.id === params.id);
    if (!patient) throw notFound();
    return { patient };
  },
  head: ({ params }) => ({ meta: [{ title: `Edit ${params.id} — CarePulse Risk AI` }] }),
  notFoundComponent: () => (
    <AppLayout><div className="text-center py-16"><h2 className="text-xl font-bold">Patient not found</h2></div></AppLayout>
  ),
  errorComponent: ({ error }) => (
    <AppLayout><div className="text-center py-16"><h2 className="text-xl font-bold">Error</h2><p className="text-sm text-muted-foreground">{error instanceof Error ? error.message : "An unexpected error occurred."}</p></div></AppLayout>
  ),
  component: EditPatient,
});

function EditPatient() {
  const { patient } = Route.useLoaderData();
  return (
    <AppLayout>
      <Link to="/patients/$id" params={{ id: patient.id }}
        className="inline-flex items-center gap-1.5 text-sm text-muted-foreground hover:text-foreground mb-3">
        <ArrowLeft className="h-4 w-4" /> Back to patient
      </Link>
      <PageHeader title={`Edit ${patient.name}`} subtitle={`${patient.id} · ${patient.ward}`} />
      <PatientForm mode="edit" initial={patientToForm(patient)} />
    </AppLayout>
  );
}
