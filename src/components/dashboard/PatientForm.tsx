import { useState, type FormEvent } from "react";
import { useNavigate } from "@tanstack/react-router";
import { motion } from "framer-motion";
import { User, Stethoscope, Activity, Phone, FileText, UserCheck, Save, X } from "lucide-react";
import { toast } from "sonner";
import { doctors, type Patient } from "@/lib/mock-data";
import { cn } from "@/lib/utils";

export interface PatientFormValues {
  name: string;
  age: string;
  gender: "M" | "F";
  bloodPressure: string;
  heartRate: string;
  spo2: string;
  temperature: string;
  respiratoryRate: string;
  medicalHistory: string;
  allergies: string;
  medications: string;
  doctor: string;
  emergencyName: string;
  emergencyPhone: string;
  emergencyRelation: string;
  notes: string;
}

export const emptyPatient: PatientFormValues = {
  name: "", age: "", gender: "F",
  bloodPressure: "", heartRate: "", spo2: "", temperature: "", respiratoryRate: "",
  medicalHistory: "", allergies: "", medications: "",
  doctor: doctors[0],
  emergencyName: "", emergencyPhone: "", emergencyRelation: "Spouse",
  notes: "",
};

export function patientToForm(p: Patient): PatientFormValues {
  return {
    name: p.name, age: String(p.age), gender: p.gender,
    bloodPressure: p.bloodPressure, heartRate: String(p.heartRate),
    spo2: String(p.spo2), temperature: String(p.temperature),
    respiratoryRate: String(p.respiratoryRate),
    medicalHistory: p.medicalHistory, allergies: p.allergies, medications: p.medications,
    doctor: p.doctor,
    emergencyName: p.emergencyContact.name, emergencyPhone: p.emergencyContact.phone,
    emergencyRelation: p.emergencyContact.relation,
    notes: "",
  };
}

interface Props {
  initial?: PatientFormValues;
  mode: "create" | "edit";
  onSaved?: () => void;
}

export function PatientForm({ initial, mode, onSaved }: Props) {
  const [v, setV] = useState<PatientFormValues>(initial ?? emptyPatient);
  const [errors, setErrors] = useState<Partial<Record<keyof PatientFormValues, string>>>({});
  const [dirty, setDirty] = useState(false);
  const navigate = useNavigate();

  const set = <K extends keyof PatientFormValues>(k: K, val: PatientFormValues[K]) => {
    setV(prev => ({ ...prev, [k]: val }));
    setDirty(true);
  };

  function validate(): boolean {
    const e: Partial<Record<keyof PatientFormValues, string>> = {};
    if (!v.name.trim()) e.name = "Name required";
    if (!v.age || +v.age < 0 || +v.age > 130) e.age = "Valid age required";
    if (!v.heartRate) e.heartRate = "Required";
    if (!v.spo2) e.spo2 = "Required";
    if (!v.bloodPressure.trim()) e.bloodPressure = "Required";
    if (v.emergencyPhone && !/^[+\d\s().-]{7,}$/.test(v.emergencyPhone)) e.emergencyPhone = "Invalid phone";
    setErrors(e);
    return Object.keys(e).length === 0;
  }

  function handleSubmit(e: FormEvent) {
    e.preventDefault();
    if (!validate()) {
      toast.error("Please fix the highlighted fields");
      return;
    }
    toast.success(mode === "create" ? "Patient added successfully" : "Patient updated");
    setDirty(false);
    onSaved?.();
    setTimeout(() => navigate({ to: "/patients" }), 400);
  }

  function handleCancel() {
    if (dirty && !confirm("You have unsaved changes. Discard them?")) return;
    navigate({ to: "/patients" });
  }

  return (
    <form onSubmit={handleSubmit} className="pb-24">
      {dirty && (
        <div className="mb-4 px-4 py-2.5 rounded-xl bg-warning/10 text-warning text-xs font-medium border border-warning/20">
          You have unsaved changes
        </div>
      )}

      <div className="grid gap-4 lg:grid-cols-2">
        <Section icon={User} title="Basic Information">
          <Field label="Full name" value={v.name} onChange={e => set("name", e.target.value)} error={errors.name} />
          <div className="grid grid-cols-2 gap-3">
            <Field label="Age" type="number" value={v.age} onChange={e => set("age", e.target.value)} error={errors.age} />
            <SelectField label="Gender" value={v.gender} onChange={e => set("gender", e.target.value as "M" | "F")}
              options={[{ v: "F", l: "Female" }, { v: "M", l: "Male" }]} />
          </div>
        </Section>

        <Section icon={UserCheck} title="Doctor Assignment">
          <SelectField label="Assigned doctor" value={v.doctor} onChange={e => set("doctor", e.target.value)}
            options={doctors.map(d => ({ v: d, l: d }))} />
        </Section>

        <Section icon={Activity} title="Vitals" className="lg:col-span-2">
          <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
            <Field label="Blood Pressure (mmHg)" placeholder="120/80" value={v.bloodPressure}
              onChange={e => set("bloodPressure", e.target.value)} error={errors.bloodPressure} />
            <Field label="Heart Rate (bpm)" type="number" value={v.heartRate}
              onChange={e => set("heartRate", e.target.value)} error={errors.heartRate} />
            <Field label="SpO2 (%)" type="number" value={v.spo2}
              onChange={e => set("spo2", e.target.value)} error={errors.spo2} />
            <Field label="Temperature (°C)" type="number" step="0.1" value={v.temperature}
              onChange={e => set("temperature", e.target.value)} />
            <Field label="Respiratory Rate" type="number" value={v.respiratoryRate}
              onChange={e => set("respiratoryRate", e.target.value)} />
          </div>
        </Section>

        <Section icon={Stethoscope} title="Medical Information" className="lg:col-span-2">
          <div className="grid gap-3 lg:grid-cols-3">
            <Field label="Medical history" value={v.medicalHistory} onChange={e => set("medicalHistory", e.target.value)} />
            <Field label="Allergies" value={v.allergies} onChange={e => set("allergies", e.target.value)} />
            <Field label="Current medications" value={v.medications} onChange={e => set("medications", e.target.value)} />
          </div>
        </Section>

        <Section icon={Phone} title="Emergency Contact">
          <Field label="Contact name" value={v.emergencyName} onChange={e => set("emergencyName", e.target.value)} />
          <div className="grid grid-cols-2 gap-3">
            <Field label="Phone" value={v.emergencyPhone} onChange={e => set("emergencyPhone", e.target.value)} error={errors.emergencyPhone} />
            <SelectField label="Relation" value={v.emergencyRelation}
              onChange={e => set("emergencyRelation", e.target.value)}
              options={["Spouse", "Parent", "Child", "Sibling", "Other"].map(r => ({ v: r, l: r }))} />
          </div>
        </Section>

        <Section icon={FileText} title="Clinical Notes">
          <textarea
            value={v.notes}
            onChange={e => set("notes", e.target.value)}
            placeholder="Initial assessment, observations, plan…"
            className="w-full min-h-32 p-3 rounded-xl bg-muted/40 border border-border outline-none focus:border-primary/50 text-sm resize-none"
          />
        </Section>
      </div>

      {/* Sticky footer */}
      <motion.div
        initial={{ y: 60 }} animate={{ y: 0 }}
        className="fixed bottom-0 left-0 right-0 z-20 border-t border-border bg-background/85 backdrop-blur-xl">
        <div className="max-w-7xl mx-auto px-4 md:px-6 lg:px-8 py-3 flex items-center justify-end gap-3">
          <button type="button" onClick={handleCancel}
            className="inline-flex items-center gap-1.5 px-4 h-10 rounded-xl border border-border text-sm font-semibold hover:bg-accent transition">
            <X className="h-4 w-4" /> Cancel
          </button>
          <button type="submit"
            className="inline-flex items-center gap-1.5 px-5 h-10 rounded-xl bg-primary text-primary-foreground text-sm font-semibold hover:opacity-90 transition shadow-soft">
            <Save className="h-4 w-4" /> {mode === "create" ? "Save patient" : "Update patient"}
          </button>
        </div>
      </motion.div>
    </form>
  );
}

function Section({ icon: Icon, title, children, className = "" }:
  { icon: any; title: string; children: React.ReactNode; className?: string }) {
  return (
    <div className={cn("glass-card rounded-2xl p-5 space-y-3", className)}>
      <div className="flex items-center gap-2">
        <div className="h-8 w-8 rounded-lg bg-primary/10 text-primary flex items-center justify-center">
          <Icon className="h-4 w-4" />
        </div>
        <h3 className="font-bold">{title}</h3>
      </div>
      {children}
    </div>
  );
}

function Field({ label, error, className = "", ...props }:
  { label: string; error?: string; className?: string } & React.InputHTMLAttributes<HTMLInputElement>) {
  return (
    <div className={className}>
      <label className="text-xs font-semibold">{label}</label>
      <input {...props} className={cn(
        "mt-1 w-full h-10 px-3 rounded-lg bg-muted/40 border outline-none text-sm transition",
        error ? "border-destructive focus:border-destructive" : "border-border focus:border-primary/50"
      )} />
      {error && <div className="text-[11px] text-destructive mt-1">{error}</div>}
    </div>
  );
}

function SelectField({ label, options, ...props }:
  { label: string; options: { v: string; l: string }[] } & React.SelectHTMLAttributes<HTMLSelectElement>) {
  return (
    <div>
      <label className="text-xs font-semibold">{label}</label>
      <select {...props}
        className="mt-1 w-full h-10 px-3 rounded-lg bg-muted/40 border border-border outline-none focus:border-primary/50 text-sm transition">
        {options.map(o => <option key={o.v} value={o.v}>{o.l}</option>)}
      </select>
    </div>
  );
}
