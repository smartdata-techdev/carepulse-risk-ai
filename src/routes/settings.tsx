import { createFileRoute } from "@tanstack/react-router";
import { Sun, Moon, Bell, User } from "lucide-react";
import { useTheme } from "@/lib/theme";
import { AppLayout } from "@/components/layout/AppLayout";
import { PageHeader } from "@/components/dashboard/Card";
import { ToggleSwitch } from "@/components/ui/toggle-switch";
import { useState } from "react";
import { cn } from "@/lib/utils";
import { toast } from "sonner";

export const Route = createFileRoute("/settings")({
  head: () => ({ meta: [{ title: "Settings — CarePulse Risk AI" }] }),
  component: SettingsPage,
});

function SettingsPage() {
  const { theme, toggle } = useTheme();
  const [notif, setNotif] = useState({ critical: true, daily: true, weekly: false, sound: true });

  return (
    <AppLayout>
      <PageHeader title="Settings" subtitle="Manage your profile, notifications and appearance" />

      <div className="grid gap-4 lg:grid-cols-2">
        <Section icon={User} title="Profile">
          <Field label="Full name" defaultValue="Dr. Elena Reyes" />
          <Field label="Email" type="email" defaultValue="elena@carepulse.ai" />
          <Field label="Specialty" defaultValue="Cardiology" />
          <button onClick={() => toast.success("Profile updated")}
            className="px-4 h-10 rounded-lg bg-primary text-primary-foreground text-sm font-semibold hover:opacity-90">Save changes</button>
        </Section>

        <Section icon={theme === "light" ? Moon : Sun} title="Appearance">
          <div className="flex items-center justify-between p-3 rounded-xl bg-muted/40">
            <div className="min-w-0">
              <div className="font-medium text-sm">Dark mode</div>
              <div className="text-xs text-muted-foreground">Switch between light and dark theme</div>
            </div>
            <ToggleSwitch checked={theme === "dark"} onChange={toggle} ariaLabel="Toggle dark mode" />
          </div>
        </Section>

        <Section icon={Bell} title="Notifications" className="lg:col-span-2">
          {([
            ["critical", "Critical alerts", "Notify me immediately for critical patients"],
            ["daily", "Daily digest", "Summary every morning at 8am"],
            ["weekly", "Weekly report", "Department analytics every Monday"],
            ["sound", "Sound notifications", "Play a chime when new alerts arrive"],
          ] as const).map(([k, label, desc]) => (
            <Toggle key={k} label={label} desc={desc} value={notif[k]}
              onChange={v => { setNotif({ ...notif, [k]: v }); toast.success(`${label} ${v ? "enabled" : "disabled"}`); }} />
          ))}
        </Section>
      </div>
    </AppLayout>
  );
}

function Section({ icon: Icon, title, children, className = "" }:
  { icon: any; title: string; children: React.ReactNode; className?: string }) {
  return (
    <div className={cn("glass-card rounded-2xl p-5 space-y-3", className)}>
      <div className="flex items-center gap-2 mb-1">
        <div className="h-8 w-8 rounded-lg bg-primary/10 text-primary flex items-center justify-center">
          <Icon className="h-4 w-4" />
        </div>
        <h3 className="font-bold">{title}</h3>
      </div>
      {children}
    </div>
  );
}

function Field({ label, className = "", ...props }:
  { label: string; className?: string } & React.InputHTMLAttributes<HTMLInputElement>) {
  return (
    <div className={className}>
      <label className="text-xs font-semibold">{label}</label>
      <input {...props} className="mt-1 w-full h-10 px-3 rounded-lg bg-muted/40 border border-border focus:border-primary/50 outline-none text-sm transition" />
    </div>
  );
}

function Toggle({ label, desc, value, onChange }:
  { label: string; desc: string; value: boolean; onChange: (v: boolean) => void }) {
  return (
    <div className="flex items-center justify-between p-3 rounded-xl hover:bg-accent/40 gap-3">
      <div className="min-w-0">
        <div className="font-medium text-sm">{label}</div>
        <div className="text-xs text-muted-foreground">{desc}</div>
      </div>
      <ToggleSwitch checked={value} onChange={onChange} ariaLabel={label} />
    </div>
  );
}
